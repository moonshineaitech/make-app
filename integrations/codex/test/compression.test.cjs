const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{EventEmitter}=require('node:events');
test('harness creation forwards the selected compression without running the project',async t=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'make-app-harness-compression-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));const before=process.env.APPDOCK_BUILDER;process.env.APPDOCK_BUILDER=process.execPath;t.after(()=>{if(before===undefined)delete process.env.APPDOCK_BUILDER;else process.env.APPDOCK_BUILDER=before;});const calls=[];
 t.mock.method(require('node:child_process'),'spawn',(command,args)=>{calls.push({command,args});const child=new EventEmitter();child.kill=()=>{};queueMicrotask(async()=>{try{const result=args.find(a=>a.startsWith('--result-file=')).slice(14),profile=args.find(a=>a.startsWith('--compression=')).slice(14);await fs.writeFile(result,JSON.stringify({compressionProfile:profile,executionStarted:false}));child.emit('exit',0);}catch(error){child.emit('error',error);}});return child;});
 const service=require('../server/service.cjs'),extension=require('../server/runtime/platform.cjs').host().extension;
 for(const compression of [undefined,'fast','compact']){const result=await service.make({path:root,output:path.join(root,'out'+extension),compression});assert.equal(result.compressionProfile,compression||'balanced');assert.equal(result.executionStarted,false);assert.ok(calls.at(-1).args.includes('--compression='+(compression||'balanced')));}
 const count=calls.length;await assert.rejects(service.make({path:root,compression:'invalid'}),/Choose balanced/);assert.equal(calls.length,count);
});
test('coding-tool CLI accepts named compression with either option spelling',()=>{
 const {argumentsFor}=require('../scripts/make-app.cjs');assert.equal(argumentsFor(['make','project','--compression','compact']).options.compression,'compact');assert.equal(argumentsFor(['make','project','--compression=fast']).options.compression,'fast');
});
