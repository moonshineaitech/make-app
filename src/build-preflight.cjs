'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { filter, ignoredOutputs } = require('./project-filter.cjs');

function sizeLabel(bytes) {
  if (bytes < 1024) return Math.ceil(bytes) + ' B';
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024, index = 0;
  while (value >= 1024 && index < units.length - 1) { value /= 1024; index++; }
  return value.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' ' + units[index];
}

// Only the ignore list is read while measuring files, never source file bodies.
// Links are skipped, and a
// bounded/partial scan is explicitly a lower bound, never an export-size claim.
async function footprint(record, { maxEntries = 12000, maxMs = 1200, signal } = {}) {
  const started = Date.now(), queue = [''];
  const result = { bytes: 0, files: 0, complete: true, linksSkipped: 0, unreadable: 0 };
  let excluded;
  try { excluded = await ignoredOutputs(record); }
  catch { excluded = new Set(); result.complete = false; result.unreadable++; }
  let entries = 0;
  while (queue.length) {
    signal?.throwIfAborted();
    if (entries >= maxEntries || Date.now() - started >= maxMs) { result.complete = false; break; }
    const relative = queue.shift(), file = path.join(record.root, relative);
    let stat;
    try { stat = await fs.lstat(file); }
    catch { result.complete = false; result.unreadable++; continue; }
    entries++;
    if (stat.isSymbolicLink()) { result.complete = false; result.linksSkipped++; continue; }
    try { if (relative && (excluded.has(relative.split(path.sep)[0]) || !await filter(file, relative, { prefix: 'project' }))) continue; }
    catch { result.complete = false; result.unreadable++; continue; }
    if (stat.isFile()) { result.bytes += stat.size; result.files++; }
    else if (stat.isDirectory()) {
      // opendir streams large directory listings; do not enqueue an unbounded
      // readdir result before the entry/time limits have a chance to apply.
      try {
        for await (const child of await fs.opendir(file)) {
          signal?.throwIfAborted();
          if (queue.length + entries >= maxEntries || Date.now() - started >= maxMs) { result.complete = false; break; }
          queue.push(path.join(relative, child.name));
        }
      } catch (error) { signal?.throwIfAborted(); result.complete = false; result.unreadable++; }
    }
  }
  if (record.workspaceFolders?.length) result.complete = false;
  return result;
}

async function capacity(directory) {
  let existing = path.resolve(directory);
  for (;;) {
    try {
      const stat = await fs.stat(existing);
      if (!stat.isDirectory()) existing = path.dirname(existing);
      const info = await fs.statfs(existing);
      const bytes = Number(info.bavail) * Number(info.bsize);
      return { availableBytes: Number.isFinite(bytes) ? Math.max(0, Math.min(Number.MAX_SAFE_INTEGER, bytes)) : null };
    } catch (error) {
      if (error.code !== 'ENOENT') return { availableBytes: null };
      const parent = path.dirname(existing);
      if (parent === existing) return { availableBytes: null };
      existing = parent;
    }
  }
}

async function assertSpace(directory, minimumBytes, { probe = capacity, signal, location = 'save location', subject = 'The app runtime alone' } = {}) {
  signal?.throwIfAborted();
  const result = await probe(directory);
  signal?.throwIfAborted();
  if (result.availableBytes !== null && result.availableBytes < minimumBytes) {
    const error = new Error('Not enough free space in the ' + location + '. ' + subject + ' needs at least ' +
      sizeLabel(minimumBytes) + '; ' + sizeLabel(result.availableBytes) + ' is available. Free space or choose a different location, then try again.');
    error.code = 'ENOSPC';
    throw error;
  }
  return result;
}

function settingNames(values) {
  return [...new Set(values.filter(name => typeof name === 'string' && /^[A-Za-z_][A-Za-z0-9_]{0,99}$/.test(name)))].sort().slice(0, 50);
}

async function exampleSettings(root) {
  const names = [];
  for (const name of ['.env.example', '.env.sample', '.env.template', '.env.local.example']) {
    const file = path.join(root, name);
    try {
      const stat = await fs.lstat(file);
      if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 65536) continue;
      const text = await fs.readFile(file, 'utf8');
      for (const match of text.matchAll(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=/gm)) names.push(match[1]);
    } catch {}
  }
  return settingNames(names);
}

async function review(record, { destinationDirectory, temporaryDirectory, tools = {}, ...scanOptions } = {}) {
  if (record.kind === 'selection' || record.plan?.configured === false || typeof record.root!=='string' || !path.isAbsolute(record.root)) return { executionStarted: false, checks: [] };
  const source = await footprint(record, scanOptions);
  const requiredSettings = settingNames(record.plan?.requiredEnv || []);
  const suggestedSettings = (await exampleSettings(record.root)).filter(name => !requiredSettings.includes(name));
  const summary = 'Project files: ' + (source.complete ? '' : 'at least ') + sizeLabel(source.bytes) +
    (source.complete ? ' measured.' : ' measured; some files were not counted.');
  const checks = [{ id: 'project-files', status: 'info', message: summary + ' This is not the final export size; runtimes, build outputs and dependencies can add space.' }];
  if (record.nodeMajor || record.toolchains?.length || record.plan?.setup?.length) checks.push({ id: 'preparation', status: 'info', message: 'First creation may download runtime or build packages. Setup runs in a temporary project copy.' });
  if (requiredSettings.length) checks.push({ id: 'required-settings', status: 'notice', message: 'Required settings: ' + requiredSettings.join(', ') + '. Each recipient needs their own values or account; Unsloppable.io does not supply them.' });
  if (suggestedSettings.length) checks.push({ id: 'example-settings', status: 'info', message: 'Settings named in example files: ' + suggestedSettings.join(', ') + '. Review which your app actually needs. Values are not included in this report.' });
  if (record.plan && (requiredSettings.length || suggestedSettings.length)) checks.push({ id: 'recipient-settings', status: 'info', message: 'Recipients can enter supported runtime settings in the exported app. Browser build-time settings still belong to your project build.' });
  if (record.plan?.services?.length) checks.push({ id: 'services', status: 'info', message: 'This project starts multiple services. Local services need their supported runtimes; external APIs and databases still need to be available.' });
  if (record.adapter === 'godot') {
    const found = await require('./godot-export.cjs').editor(record.root, tools.godotEditor).then(() => true, () => false);
    checks.push({ id: 'godot', status: found ? 'info' : 'notice', message: found ? 'Godot editor file found. Its engine version and matching export templates will be checked during creation.' : 'Godot editor not found. In Export, choose the Godot editor and matching release template before creating this game.' });
  }
  for (const [directory, label, id] of [[destinationDirectory, 'Default save location', 'save-space'], [temporaryDirectory, 'Temporary build location', 'temporary-space']]) {
    if (!directory) continue;
    const disk = await capacity(directory);
    checks.push({ id, status: disk.availableBytes === null ? 'notice' : 'info', message: disk.availableBytes === null ? label + ': free space could not be measured; space will be checked where supported during creation.' : label + ': ' + sizeLabel(disk.availableBytes) + ' available. Build copies, tools and output can need more space than the measured project files.' });
  }
  return { executionStarted: false, networkRequested: false, source, summary, requiredSettings, suggestedSettings, checks };
}

module.exports = { footprint, capacity, assertSpace, review, sizeLabel, exampleSettings };
