const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs/promises'), path = require('node:path'), os = require('node:os'), crypto = require('node:crypto');
const settings = require('../src/recipient-environment.cjs');
const record = { plan: { requiredEnv: ['SERVICE_TOKEN'] }, recipientSettingNames: ['SERVICE_URL', 'SERVICE_TOKEN'] };
test('bundled runtime paths are not editable recipient settings',()=>{
 const scoped={plan:{requiredEnv:['SERVICE_TOKEN']},recipientSettingNames:['JAVA_HOME','PYTHONPATH','SERVICE_URL'],bundledEnvironment:{JAVA_HOME:{path:'tools/java'},PYTHONPATH:{paths:['project/python']}}};
 assert.deepEqual(settings.names(scoped),['SERVICE_TOKEN','SERVICE_URL']);assert.throws(()=>settings.validate(scoped,{values:{JAVA_HOME:'different-runtime'},remove:[],remember:true}));
});
test('failure messages and nested details are scrubbed before persistence without changing the original error',()=>{
 const diagnostics=require('../src/diagnostics.cjs'),value='fixture-private-value-0291',error=Object.assign(new Error('Failed request '+value),{code:'ENOENT',name:'RuntimeError',appdockFailure:{message:'token '+value,details:{attempts:['URL?key='+value]}}});
 const clean=diagnostics.safeFailure(error,[value]);assert.equal(clean.code,'ENOENT');assert.equal(clean.name,'RuntimeError');assert.ok(!clean.stack.includes(value));assert.ok(!JSON.stringify(clean.appdockFailure).includes(value));assert.ok(error.message.includes(value));assert.ok(error.appdockFailure.details.attempts[0].includes(value));
});
test('process status and on-disk run events redact recipient values',async t=>{
 const {directory}=await fixture(t),value='fixture-private-status-0291',session=new(require('../src/engine.cjs').ProjectSession)({id:'fixture',root:directory,plan:{mode:'tool',run:['node','main.cjs']},recipientSettingNames:['MY_SETTING']},{env:{MY_SETTING:value}});
 session.setState('app','failed',{message:'Cannot spawn '+value,details:{url:'https://example.invalid/?key='+value}});await session.receipt.queue;
 assert.ok(!JSON.stringify(session.statuses).includes(value));const saved=await fs.readFile(session.receipt.file,'utf8');assert.ok(!saved.includes(value));assert.match(session.statuses.app.message,/\[redacted\]/);assert.equal(JSON.parse(saved).events[0].message,undefined);
});
test('reset retains unreadable credentials beside the profile and keeps app data intact',async t=>{
 const {file,directory,storage}=await fixture(t);await fs.writeFile(file,'unreadable-encrypted-file');const data=path.join(directory,'app-data');await fs.mkdir(data);await fs.writeFile(path.join(data,'saved-note.txt'),'keep this note');
 const store=settings.create({directory,appId:'fixture-app',storage});await assert.rejects(store.values());assert.deepEqual(await store.reset(),{reset:true,previousRetained:true});assert.deepEqual(await store.values(),{});
 const prior=(await fs.readdir(directory)).find(name=>name.startsWith('recipient-environment.json.previous-'));assert.equal(await fs.readFile(path.join(directory,prior),'utf8'),'unreadable-encrypted-file');assert.equal(await fs.readFile(path.join(data,'saved-note.txt'),'utf8'),'keep this note');
 await store.save(record,{values:{SERVICE_TOKEN:'new-own-value'},remove:[],remember:true});assert.equal((await store.values()).SERVICE_TOKEN,'new-own-value');
});
test('example setting metadata contains names only, while author values stay outside the export',async t=>{
 const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),root=await fs.mkdtemp(path.join(os.tmpdir(),'make-app-setting-metadata-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));
 await fs.writeFile(path.join(root,'package.json'),JSON.stringify({name:'settings-metadata',scripts:{start:'node server.cjs'}}));await fs.writeFile(path.join(root,'server.cjs'),'console.log("app");');await fs.writeFile(path.join(root,'.env.example'),'SERVICE_URL=https://example.invalid/private-value\nSERVICE_TOKEN=author-example-value\nNODE_OPTIONS=--inspect\n');
 const record=await require('../src/core.cjs').detect(root),bundle=await require('../src/standalone-package.cjs').prepare(record,{prepareRuntime:false});t.after(bundle.cleanup);
 assert.deepEqual(bundle.record.recipientSettingNames,['SERVICE_TOKEN','SERVICE_URL']);assert.ok(!JSON.stringify(bundle.record).includes('author-example-value'));assert.ok(!JSON.stringify(bundle.record).includes('private-value'));
 const hydrated=await require('../src/standalone-package.cjs').materialize({schemaVersion:2,record:bundle.record,bundle:{...bundle.descriptor,offset:0}},path.join(root,'receiving'),{file:bundle.file});
 await assert.rejects(fs.access(path.join(hydrated.root,'.env.example')));
});
test('recipient settings are scrubbed from reports even with a non-secret variable name',()=>{
 const value='fixture-auth-value-not-for-a-report',diagnostics=require('../src/diagnostics.cjs');
 const report=diagnostics.support({root:'fixture',plan:{mode:'web'},recipientSettingNames:['MY_SETTING']},{environment:{MY_SETTING:value},log:'Print '+value});
 assert.ok(!JSON.stringify(report).includes(value));assert.match(report.recentOutput,/\[redacted\]/);
});
function encryption({ available = true, backend = 'gnome_libsecret' } = {}) {
  const key = crypto.randomBytes(32);
  return { isAsyncEncryptionAvailable: async () => available, getSelectedStorageBackend: () => backend,
    encryptStringAsync: async text => { const iv = crypto.randomBytes(12), cipher = crypto.createCipheriv('aes-256-gcm', key, iv); return Buffer.concat([iv, cipher.update(text), cipher.final(), cipher.getAuthTag()]); },
    decryptStringAsync: async data => { const cipher = crypto.createDecipheriv('aes-256-gcm', key, data.subarray(0, 12)); cipher.setAuthTag(data.subarray(-16)); return { result: Buffer.concat([cipher.update(data.subarray(12, -16)), cipher.final()]).toString() }; } };
}
async function fixture(t, storage = encryption()) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'recipient-settings-test-')); t.after(() => fs.rm(directory, { recursive: true, force: true }));
  return { directory, file: path.join(directory, 'recipient-environment.json'), storage, store: settings.create({ directory, appId: 'fixture-app', storage }) };
}
test('recipient settings persist encrypted and expose names and status without values', async t => {
  const { store, file, directory, storage } = await fixture(t), value = 'fixture-only-secret-731';
  await store.save(record, { values: { SERVICE_TOKEN: value }, remove: [], remember: true });
  const raw = await fs.readFile(file, 'utf8'); assert.ok(!raw.includes(value)); assert.ok(!raw.includes('SERVICE_TOKEN'));
  const state = await store.state(record); assert.equal(state.fields.find(f => f.name === 'SERVICE_TOKEN').configured, true); assert.ok(!JSON.stringify(state).includes(value));
  assert.equal((await settings.create({ directory, appId: 'fixture-app', storage }).values()).SERVICE_TOKEN, value);
  await assert.rejects(settings.create({ directory, appId: 'different-app', storage }).values(), /left untouched/);
});
test('session-only values do not create a file and disappear in a new process store', async t => {
  const { store, directory, storage, file } = await fixture(t, encryption({ available: false }));
  await store.save(record, { values: { SERVICE_TOKEN: 'session-only' }, remove: [], remember: false });
  assert.equal((await store.values()).SERVICE_TOKEN, 'session-only'); await assert.rejects(fs.access(file));
  assert.deepEqual(await settings.create({ directory, appId: 'fixture-app', storage }).values(), {});
  await assert.rejects(store.save(record, { values: { SERVICE_TOKEN: 'do-not-write' }, remove: [], remember: true }), /session/);
  assert.equal((await store.values()).SERVICE_TOKEN, 'session-only'); await assert.rejects(fs.access(file));
});
test('changing a remembered value to session-only removes its old persisted value', async t => {
  const { store, file, directory, storage } = await fixture(t);
  await store.save(record, { values: { SERVICE_TOKEN: 'old-value', SERVICE_URL: 'https://example.test' }, remove: [], remember: true });
  await store.save(record, { values: { SERVICE_TOKEN: 'temporary-new-value' }, remove: [], remember: false });
  assert.equal((await store.values()).SERVICE_TOKEN, 'temporary-new-value');
  const reopened = settings.create({ directory, appId: 'fixture-app', storage }); assert.deepEqual(await reopened.values(), { SERVICE_URL: 'https://example.test' });
  await store.save(record, { values: {}, remove: ['SERVICE_URL', 'SERVICE_TOKEN'], remember: false }); assert.deepEqual(await store.values(), {}); await assert.rejects(fs.access(file));
});
test('blank keeps existing settings and requested deletion removes both storage and session', async t => {
  const { store } = await fixture(t);
  await store.save(record, { values: { SERVICE_TOKEN: 'kept' }, remove: [], remember: true });
  await store.save(record, { values: { SERVICE_TOKEN: '' }, remove: [], remember: true }); assert.equal((await store.values()).SERVICE_TOKEN, 'kept');
  await store.save(record, { values: {}, remove: ['SERVICE_TOKEN'], remember: true }); assert.deepEqual(await store.values(), {});
});
test('only bounded declared setting names can be submitted; runtime controls are excluded', () => {
  const reserved = { plan: { requiredEnv: ['TOKEN', 'PATH', 'NODE_OPTIONS', 'APPDOCK_DATA', 'LD_PRELOAD', 'DYLD_LIBRARY_PATH', '__proto__'] }, recipientSettingNames: ['TOKEN', 'GOOD_URL'] };
  assert.deepEqual(settings.names(reserved), ['GOOD_URL', 'TOKEN']);
  for (const values of [{ UNKNOWN: 'x' }, { PATH: 'x' }, { SERVICE_TOKEN: 'x\0y' }, { SERVICE_TOKEN: 'x'.repeat(16385) }, { SERVICE_TOKEN: '😀'.repeat(5000) }])
    assert.throws(() => settings.validate(record, { values, remove: [], remember: true }));
  assert.throws(() => settings.validate(record, { values: { SERVICE_TOKEN: 'x' }, remove: ['SERVICE_TOKEN'], remember: true }));
  assert.throws(() => settings.validate(record, { values: {}, remove: ['UNKNOWN'], remember: true }));
});
test('Linux plaintext and unknown storage backends never qualify as encrypted persistence', async () => {
  for (const backend of ['basic_text', 'unknown']) assert.equal(await settings.encryptionAvailable(encryption({ backend }), 'linux'), false);
  for (const backend of ['gnome_libsecret', 'kwallet6']) assert.equal(await settings.encryptionAvailable(encryption({ backend }), 'linux'), true);
});
test('corrupt saved files and encryption failures preserve prior data', async t => {
  const { store, file, directory, storage } = await fixture(t);
  await store.save(record, { values: { SERVICE_TOKEN: 'original' }, remove: [], remember: true });
  const before = await fs.readFile(file);
  storage.encryptStringAsync = async () => { throw Error('Storage locked'); };
  await assert.rejects(store.save(record, { values: { SERVICE_TOKEN: 'new-value' }, remove: [], remember: true }));
  assert.deepEqual(await fs.readFile(file), before); assert.equal((await store.values()).SERVICE_TOKEN, 'original');
  await fs.writeFile(file, '{bad-json');
  await assert.rejects(settings.create({ directory, appId: 'fixture-app', storage }).values(), /left untouched/);
  assert.equal(await fs.readFile(file, 'utf8'), '{bad-json');
});
test('serialized independent setting edits retain both values', async t => {
  const { store } = await fixture(t);
  await Promise.all([store.save(record, { values: { SERVICE_TOKEN: 'one' }, remove: [], remember: true }), store.save(record, { values: { SERVICE_URL: 'two' }, remove: [], remember: true })]);
  assert.deepEqual(await store.values(), { SERVICE_TOKEN: 'one', SERVICE_URL: 'two' });
});
test('redirected settings files cannot be read or overwritten', async t => {
  const { file, directory, storage } = await fixture(t), outside = path.join(directory, 'outside'); await fs.writeFile(outside, 'untouched');
  try { await fs.symlink(outside, file); } catch (error) { if (['EPERM', 'EACCES'].includes(error.code)) { t.skip('Link creation unavailable in sandbox'); return; } throw error; }
  const store = settings.create({ directory, appId: 'fixture-app', storage });
  await assert.rejects(store.values(), /invalid/); await assert.rejects(store.save(record, { values: { SERVICE_TOKEN: 'x' }, remove: [], remember: true }), /invalid/);
  assert.equal(await fs.readFile(outside, 'utf8'), 'untouched');
});
