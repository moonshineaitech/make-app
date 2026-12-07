const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{EventEmitter}=require('node:events');
test('harness ZIP option is forwarded and an incapable builder is reported without discarding the app',async t=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'make-app-harness-zip-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));const before=process.env.APPDOCK_BUILDER;process.env.APPDOCK_BUILDER=process.execPath;t.after(()=>{if(before===undefined)delete process.env.APPDOCK_BUILDER;else process.env.APPDOCK_BUILDER=before;});let capable=true;const calls=[];
 t.mock.method(require('node:child_process'),'spawn',(command,args)=>{calls.push(args);const child=new EventEmitter();child.kill=()=>{};queueMicrotask(async()=>{try{const output=args.find(a=>a.startsWith('--output=')).slice(9),file=args.find(a=>a.startsWith('--result-file=')).slice(14);await fs.writeFile(file,JSON.stringify({executable:output,compressionProfile:'balanced',zipRequested:args.includes('--zip'),zipCreated:capable,downloadFile:output+'.zip'}));child.emit('exit',0);}catch(error){child.emit('error',error);}});return child;});
 const service=require('../server/service.cjs'),output=path.join(root,'App'+require('../server/runtime/platform.cjs').host().extension);
 const zipped=await service.make({path:root,output,zip:true});assert.equal(zipped.zipCreated,true);assert.ok(calls.at(-1).includes('--zip'));assert.equal(zipped.executable,output);
 await service.make({path:root,output});assert.equal(calls.at(-1).includes('--zip'),false);
 capable=false;await assert.rejects(service.make({path:root,output,zip:true}),e=>e.code==='ZIP_NOT_CREATED'&&e.createdFile===output);
 const count=calls.length;await assert.rejects(service.make({path:root,output,zip:'true'}),/on or off/);await assert.rejects(service.make({path:root,format:'web',zip:true}),/desktop/);assert.equal(calls.length,count);
});
test('coding-tool CLI accepts the ZIP switch',()=>{
 const {argumentsFor}=require('../scripts/make-app.cjs');assert.equal(argumentsFor(['make','project','--zip']).options.zip,true);assert.equal(argumentsFor(['make','project','--zip=false']).options.zip,false);assert.equal(argumentsFor(['make','project']).options.zip,undefined);assert.throws(()=>argumentsFor(['make','project','--zip=maybe']),/Use --zip/);
});
