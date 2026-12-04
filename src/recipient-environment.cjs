const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const blocked = /^(?:APPDOCK(?:_|$)|MAKE_APP(?:_|$)|ELECTRON(?:_|$)|NODE_OPTIONS$|NODE_PATH$|PATH$|PATHEXT$|LD_|DYLD_|__proto__$|constructor$|prototype$)/i;
function names(record) {
  const managed = new Set(Object.keys(record.bundledEnvironment || {}).map(name => name.toUpperCase()));
  return [...new Set([...(Array.isArray(record.plan?.requiredEnv) ? record.plan.requiredEnv : []), ...(Array.isArray(record.recipientSettingNames) ? record.recipientSettingNames : [])])]
    .filter(name => typeof name === 'string' && /^[A-Za-z_][A-Za-z0-9_]{0,99}$/.test(name) && !blocked.test(name) && !managed.has(name.toUpperCase()))
    .sort().slice(0, 50);
}
function validate(record, payload) {
  if (!payload || typeof payload !== 'object' || typeof payload.remember !== 'boolean' ||
      !payload.values || typeof payload.values !== 'object' || Array.isArray(payload.values) ||
      !Array.isArray(payload.remove) || payload.remove.length > 50) throw Error('Choose settings and a storage option.');
  const allowed = new Set(names(record)), entries = Object.entries(payload.values);
  if (entries.length > 50) throw Error('Too many settings.');
  let bytes = 0;
  for (const [name, value] of entries) {
    if (!allowed.has(name) || typeof value !== 'string' || value.includes('\0') || Buffer.byteLength(value) > 16384)
      throw Error('Only the app’s listed settings can be changed. Each value must be at most 16 KB.');
    bytes += Buffer.byteLength(value);
  }
  if (bytes > 131072 || payload.remove.some(name => typeof name !== 'string' || !allowed.has(name)))
    throw Error('The settings request is invalid or too large.');
  if (payload.remove.some(name => Object.hasOwn(payload.values, name) && payload.values[name] !== ''))
    throw Error('Choose a new value or remove it, not both.');
  return { values: Object.fromEntries(entries.filter(([, value]) => value !== '')), remove: [...new Set(payload.remove)], remember: payload.remember };
}
async function encryptionAvailable(storage, platform = process.platform) {
  try {
    if (!await storage.isAsyncEncryptionAvailable()) return false;
    return platform !== 'linux' || ['gnome_libsecret', 'kwallet', 'kwallet5', 'kwallet6'].includes(storage.getSelectedStorageBackend());
  } catch { return false; }
}
function create({ directory, appId, storage, platform = process.platform }) {
  if (!path.isAbsolute(directory) || typeof appId !== 'string' || !appId || appId.length > 128)
    throw Error('Invalid app settings profile.');
  const file = path.join(directory, 'recipient-environment.json');
  let loaded, session = {}, pending = Promise.resolve();
  const available = () => encryptionAvailable(storage, platform);
  async function read() {
    if (loaded) return loaded;
    let stat;
    try { stat = await fs.lstat(file); } catch (error) { if (error.code === 'ENOENT') return loaded = {}; throw error; }
    if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 1048576) throw Error('The saved settings file is invalid. It was left untouched.');
    if (!await available()) throw Error('Saved settings cannot be unlocked on this computer. Enable its secure credential storage and try again.');
    try {
      const envelope = JSON.parse(await fs.readFile(file, 'utf8'));
      if (envelope.schemaVersion !== 1 || envelope.appId !== appId || typeof envelope.encrypted !== 'string') throw Error('Invalid envelope');
      const result = await storage.decryptStringAsync(Buffer.from(envelope.encrypted, 'base64'));
      const values = JSON.parse(result.result);
      if (!values || typeof values !== 'object' || Array.isArray(values) ||
          Object.entries(values).some(([name, value]) => !/^[A-Za-z_][A-Za-z0-9_]{0,99}$/.test(name) || blocked.test(name) ||
            typeof value !== 'string' || value.includes('\0') || Buffer.byteLength(value) > 16384)) throw Error('Invalid settings');
      if (Object.keys(values).length > 50) throw Error('Too many values');
      return loaded = values;
    } catch { throw Error('Saved settings could not be read. They were left untouched; use the original computer profile or restore its backup.'); }
  }
  async function values() { return { ...await read(), ...session }; }
  async function state(record, effective = {}) {
    const saved = await read(), current = { ...effective, ...saved, ...session };
    return { fields: names(record).map(name => ({ name, required: record.plan?.requiredEnv?.includes(name) || false,
      configured: typeof current[name] === 'string' && current[name] !== '', stored: Object.hasOwn(saved, name) })),
      rememberAvailable: await available() };
  }
  async function persist(next) {
    await fs.mkdir(directory, { recursive: true, mode: 0o700 });
    const existing = await fs.lstat(file).catch(error => { if (error.code !== 'ENOENT') throw error; });
    if (existing && (!existing.isFile() || existing.isSymbolicLink())) throw Error('The saved settings file is redirected. It was left untouched.');
    if (!Object.keys(next).length) { if (existing) await fs.unlink(file); return; }
    if (!await available()) throw Error('Secure storage is unavailable. Choose “Use for this session” instead.');
    const encrypted = await storage.encryptStringAsync(JSON.stringify(next));
    const temporary = file + '.' + crypto.randomUUID() + '.tmp';
    try {
      await fs.writeFile(temporary, JSON.stringify({ schemaVersion: 1, appId, encrypted: encrypted.toString('base64') }), { flag: 'wx', mode: 0o600 });
      await fs.rename(temporary, file);
    } finally { await fs.rm(temporary, { force: true }); }
  }
  function save(record, payload) {
    const change = validate(record, payload);
    const operation = pending.catch(() => {}).then(async () => {
      const old = await read(), next = { ...old }, memory = { ...session };
      for (const name of change.remove) { delete next[name]; delete memory[name]; }
      for (const [name, value] of Object.entries(change.values)) {
        if (change.remember) { next[name] = value; delete memory[name]; }
        else { delete next[name]; memory[name] = value; }
      }
      if (JSON.stringify(next) !== JSON.stringify(old)) await persist(next);
      loaded = next; session = memory;
      return { saved: true, remembered: change.remember, changed: Object.keys(change.values).length + change.remove.length };
    });
    pending = operation; return operation;
  }
  function reset() {
    const operation = pending.catch(() => {}).then(async () => {
      const existing = await fs.lstat(file).catch(error => { if (error.code !== 'ENOENT') throw error; });
      if (existing && (!existing.isFile() || existing.isSymbolicLink())) throw Error('The saved settings file is redirected. It was left untouched.');
      if (existing) await fs.rename(file, file + '.previous-' + crypto.randomUUID());
      loaded = {}; session = {};
      return { reset: true, previousRetained: !!existing };
    });
    pending = operation; return operation;
  }
  return { values, state, save, available, reset };
}
module.exports = { names, validate, encryptionAvailable, create };
