const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const receiver=require('../src/receiver-template.cjs'),{allowed}=require('../src/receiver-entry.cjs'),version=require('../package.json').version;
async function fixture(t){const root=await fs.mkdtemp(path.join(os.tmpdir(),'receiver-test-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));return root;}
test('receiver entry permits its embedded app and rejects creator commands and source-less launch',()=>{
 const spec=path.resolve('fixture.json'),base={argv:['--direct-project-app'],env:{APPDOCK_EMBEDDED_SPEC:spec},platform:'win32',resourcesPath:path.resolve('resources'),exists:()=>true};
 assert.equal(allowed(base),true);for(const flag of['--creator-smoke','--make-executable','--library','--open-project=/tmp/p','--project-smoke'])assert.equal(allowed({...base,argv:[flag]}),false);
 assert.equal(allowed({...base,env:{}}),false);assert.equal(allowed({...base,env:{APPDOCK_EMBEDDED_SPEC:'relative.json'}}),false);
 assert.equal(allowed({...base,platform:'darwin',env:{}}),true);
});
test('receiver selection checks version, host, bytes and digest before returning a local template',async t=>{
 const root=await fixture(t),folder=receiver.readyRoot(root);await fs.mkdir(folder,{recursive:true});const file=path.join(folder,'receiver.exe');await fs.writeFile(file,'a receiver');
 const meta={schemaVersion:1,kind:'electron-receiver',version,platform:process.platform,arch:process.arch,artifact:'receiver.exe',...await receiver.digest(file)};
 const write=()=>fs.writeFile(path.join(folder,'manifest.json'),JSON.stringify(meta));await write();assert.equal((await receiver.resolve({root,resourcesPath:null})).template,file);
 await fs.writeFile(file,'bad bytes');await assert.rejects(receiver.resolve({root,resourcesPath:null}),/damaged/);await fs.writeFile(file,'a receiver');
 for(const change of[{version:'0.0.0'},{arch:'unknown'},{platform:'other'},{artifact:'../outside'},{artifact:'C:\\outside'},{bytes:0}]){const saved={...meta};Object.assign(meta,change);await write();await assert.rejects(receiver.resolve({root,resourcesPath:null}),/damaged/);Object.assign(meta,saved);}
});
test('missing optional development receiver falls back, required packaged receiver fails with repair guidance',async t=>{
 const root=await fixture(t);assert.equal(await receiver.resolve({root,resourcesPath:null,required:false}),null);await assert.rejects(receiver.resolve({root,resourcesPath:null,required:true}),/Re-download/);
 const controller=new AbortController();controller.abort(Error('Cancelled'));await assert.rejects(receiver.resolve({root,resourcesPath:null,signal:controller.signal}),/Cancelled/);
});
test('receiver bundle hashing covers content and link destinations, refusing escaped links',async t=>{
 const root=await fixture(t),bundle=path.join(root,'app');await fs.mkdir(bundle);await fs.writeFile(path.join(bundle,'main'),'first');const before=await receiver.digest(bundle);await fs.writeFile(path.join(bundle,'main'),'second');assert.notEqual((await receiver.digest(bundle)).sha256,before.sha256);
 try{await fs.symlink(root,path.join(bundle,'outside'),process.platform==='win32'?'junction':'dir');}catch(error){if(['EPERM','EACCES'].includes(error.code)){t.skip('Link unavailable');return;}throw error;}
 await assert.rejects(receiver.digest(bundle),/escapes/);
});
test('receiver UI staging keeps controls and fonts without creator scene imports',async t=>{
 const root=await fixture(t),source=path.join(root,'src/ui');await fs.mkdir(source,{recursive:true});const {prepare,uiFiles}=require('../scripts/receiver-files.cjs');
 for(const name of uiFiles)await fs.writeFile(path.join(source,name),name==='standalone.css'?"@import 'design.css';@import 'aero.css';":name.endsWith('.html')?'<link rel="stylesheet" href="studio-themes.css"><script src="studio-themes.js"></script><script src="direct.js"></script>':'content');
 const staged=await prepare(root);assert.ok(!(await fs.readFile(path.join(staged,'standalone.css'),'utf8')).includes('aero.css'));const html=await fs.readFile(path.join(staged,'direct.html'),'utf8');assert.ok(!html.includes('studio-themes'));assert.ok(html.includes('direct.js'));assert.ok((await fs.readFile(path.join(source,'standalone.css'),'utf8')).includes('aero.css'));
});
test('desktop build plans receiver before creator and rejects cross-host or cross-CPU assumptions',()=>{
 const {plan}=require('../scripts/build-desktop.cjs');for(const host of[['win32','x64'],['darwin','arm64'],['linux','x64'],['linux','arm64']]){const p=plan([], ...host);assert.ok(p.receiverArgs.includes('electron-builder.receiver.cjs'));assert.ok(p.creatorArgs.includes('electron-builder.config.cjs'));}
 assert.throws(()=>plan(['--mac'],'win32','x64'));assert.throws(()=>plan(['--arm64'],'linux','x64'));assert.throws(()=>plan(['--universal'],'darwin','arm64'));
 assert.throws(()=>plan(['--x64','--arm64'],'darwin','x64'));assert.throws(()=>plan(['--win','--linux'],'win32','x64'));
 const production=plan(['--win','portable','--config','electron-builder.production.cjs'],'win32','x64');assert.ok(production.receiverArgs.includes('--config.forceCodeSigning=true'));assert.ok(production.receiverArgs.includes('--config.win.signExecutable=true'));
 for(const request of [['--publish','never'],['--publish','never','--publish','never'],['--publish=always'],['-p','always']]){const p=plan(request,'linux','x64');assert.deepEqual(p.creatorArgs,['--config','electron-builder.config.cjs','--publish','never']);}
});

test('repeat receiver builds replace recognized output and preserve unknown folders or failed builds',async t=>{
 const root=await fixture(t),source=path.join(root,'template.exe'),{publishReceiver}=require('../scripts/build-desktop.cjs');await fs.writeFile(source,'first receiver');
 await publishReceiver(source,{buildRoot:root});await fs.writeFile(source,'second receiver');const latest=await publishReceiver(source,{buildRoot:root});
 const ready=await receiver.resolve({root,resourcesPath:null});assert.equal(await fs.readFile(ready.template,'utf8'),'second receiver');assert.equal(ready.bytes,latest.bytes);
 await assert.rejects(publishReceiver(path.join(root,'absent'),{buildRoot:root}));assert.equal(await fs.readFile(ready.template,'utf8'),'second receiver');
 assert.deepEqual((await fs.readdir(path.join(root,'release'))),[path.basename(receiver.readyRoot(root))]);
 await fs.writeFile(path.join(receiver.readyRoot(root),'manifest.json'),'{}');await assert.rejects(publishReceiver(source,{buildRoot:root}),/Preserving/);assert.equal(await fs.readFile(ready.template,'utf8'),'second receiver');
});

test('Mac delivery keeps its internal executable while branding the app and archive',async t=>{
 const root=await fixture(t),directory=path.join(root,'release/mac-arm64'),original=path.join(directory,'Make App.app'),binary=path.join(original,'Contents/MacOS/Make App');await fs.mkdir(path.dirname(binary),{recursive:true});await fs.writeFile(binary,'native executable');
 const {finalizeMac,findMacBundle}=require('../scripts/build-desktop.cjs');let archived;
 const app=await finalizeMac({buildRoot:root,arch:'arm64',archive:async(folder,file)=>{archived=path.basename(folder);await fs.writeFile(file,archived);}});
 assert.equal(path.basename(app),'Unsloppable.io.app');assert.equal(archived,'Unsloppable.io.app');assert.equal(await fs.readFile(path.join(app,'Contents/MacOS/Make App'),'utf8'),'native executable');assert.equal(await findMacBundle(directory),app);assert.equal(await fs.readFile(path.join(root,'release','Unsloppable-'+version+'-macOS-arm64.zip'),'utf8'),'Unsloppable.io.app');
 await fs.mkdir(path.join(directory,'Unrelated.app'));await assert.rejects(findMacBundle(directory),/one complete Mac app/);
});

test('receiver identity survives the actual builder omitting empty directory trees',async t=>{
 const root=await fixture(t),source=path.join(root,'source/Receiver.app'),destination=path.join(root,'copied/Receiver.app');await fs.mkdir(path.join(source,'Contents/Resources/Empty/Nested'),{recursive:true});const file=path.join(source,'Contents/Resources/runtime');await fs.writeFile(file,'receiver content');
 await require('builder-util').copyDir(source,destination);await assert.rejects(fs.stat(path.join(destination,'Contents/Resources/Empty')),{code:'ENOENT'});assert.deepEqual(await receiver.digest(source),await receiver.digest(destination));
 await fs.unlink(path.join(destination,'Contents/Resources/runtime'));await fs.writeFile(path.join(destination,'Contents/Resources/runtime'),'changed content');assert.notEqual((await receiver.digest(source)).sha256,(await receiver.digest(destination)).sha256);
 if(process.platform!=='win32'){await fs.copyFile(file,path.join(destination,'Contents/Resources/runtime'));await fs.chmod(path.join(destination,'Contents/Resources/runtime'),0o755);assert.notEqual((await receiver.digest(source)).sha256,(await receiver.digest(destination)).sha256,'Executable permission changes remain part of receiver identity');}
});
