'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { createRequire } = require('node:module');

// node-gyp 12.4.0 uses tar's pre-v8 writable stream API for downloaded headers.
// Keep its checksum Transform and pipeline error propagation; pass the resulting
// async iterable to tar 8. File-based extraction already uses the supported API.
const originalHash = 'f0a0017fec48692a8eb8922b6eaff8d12f4a4eb1af4e42f23efa3e8797dff2c3';
const preparedHash = '5f3d8897b46b486c40bd4262ceee7d3781958f147c59055e466a984369447bac';
const before = '              tar.extract({\n                strip: 1,';
const after = '              // Make App: tar 8 consumes the checksummed async iterable.\n' +
  '              async input => tar.extract({\n                input,\n                strip: 1,';

function hash(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

function prepareSource(text) {
  const normalized = text.replace(/\r\n/g, '\n');
  if (hash(normalized) === preparedHash) return { source: normalized, changed: false };
  if (hash(normalized) !== originalHash) {
    throw new Error('Unrecognized node-gyp header installer. Review the build-tool adaptation before updating dependencies.');
  }
  const source = normalized.replace(before, after);
  if (hash(source) !== preparedHash) throw new Error('Build-tool adaptation did not match the reviewed source.');
  return { source, changed: true };
}

async function prepare(root = path.resolve(__dirname, '..')) {
  // Production-only installs do not include the builder or node-gyp.
  const fromRoot = createRequire(path.join(root, 'package.json'));
  let builderFile;
  try { builderFile = fromRoot.resolve('app-builder-lib/package.json'); }
  catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') return { skipped: true, reason: 'Build tools are not installed.' };
    throw error;
  }
  const fromBuilder = createRequire(builderFile);
  const gypFile = fromRoot.resolve('node-gyp/package.json');
  const fromGyp = createRequire(gypFile);
  const readPackage = async file => JSON.parse(await fs.readFile(file, 'utf8'));
  const builder = await readPackage(builderFile);
  const gyp = await readPackage(gypFile);
  const builderTar = await readPackage(fromBuilder.resolve('tar/package.json'));
  const gypTar = await readPackage(fromGyp.resolve('tar/package.json'));
  if (builder.version !== '26.18.0' || gyp.version !== '12.4.0' ||
      builderTar.version !== '8.1.2' || gypTar.version !== '8.1.2') {
    throw new Error('Unexpected build-tool versions. Install the checked-in lockfile and review security updates before building.');
  }
  const installer = path.join(path.dirname(gypFile), 'lib/install.js');
  const result = prepareSource(await fs.readFile(installer, 'utf8'));
  if (result.changed) await fs.writeFile(installer, result.source);
  return { passed: true, changed: result.changed, nodeGyp: gyp.version, tar: gypTar.version };
}

if (require.main === module) prepare().then(result => console.log(JSON.stringify(result))).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

module.exports = { prepare, prepareSource };
