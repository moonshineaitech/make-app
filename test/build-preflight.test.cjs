const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const preflight=require('../src/build-preflight.cjs');
async function fixture(t){const root=await fs.mkdtemp(path.join(os.tmpdir(),'make-app-preflight-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));return root;}

test('project measurement shares export exclusions and leaves source unchanged',async t=>{
 const root=await fixture(t);for(const name of ['.git','work','assets'])await fs.mkdir(path.join(root,name));
 await fs.writeFile(path.join(root,'.gitignore'),'work/\n');await fs.writeFile(path.join(root,'.git/history'),'skip');await fs.writeFile(path.join(root,'work/huge'),'skip');await fs.writeFile(path.join(root,'.env'),'SECRET=never-report');await fs.writeFile(path.join(root,'private.key'),'skip');await fs.writeFile(path.join(root,'assets/data.bin'),Buffer.alloc(2048));
 const before=(await fs.stat(path.join(root,'assets/data.bin'))).mtimeMs;
 const report=await preflight.footprint({root,plan:{run:{command:['node','main.js']}}});
 assert.equal(report.complete,true);assert.equal(report.files,2);assert.equal(report.bytes,2054);assert.equal((await fs.stat(path.join(root,'assets/data.bin'))).mtimeMs,before);
});

test('large scans and linked folders report honest lower bounds without following links',async t=>{
 const root=await fixture(t),source=path.join(root,'source');await fs.mkdir(source);for(let n=0;n<20;n++)await fs.writeFile(path.join(source,n+'.txt'),'hello');
 const limited=await preflight.footprint({root:source},{maxEntries:4,maxMs:10000});assert.equal(limited.complete,false);assert.ok(limited.files<=3&&limited.bytes<=15);
 const outside=path.join(root,'outside');await fs.mkdir(outside);await fs.writeFile(path.join(outside,'private'),Buffer.alloc(50000));await fs.symlink(outside,path.join(source,'linked'),process.platform==='win32'?'junction':'dir');
 const linked=await preflight.footprint({root:source},{maxMs:10000});assert.equal(linked.complete,false);assert.equal(linked.linksSkipped,1);assert.equal(linked.bytes,100);
 const controller=new AbortController();controller.abort(Error('Stopped'));await assert.rejects(preflight.footprint({root:source},{signal:controller.signal}),/Stopped/);
});

test('oversized ignore lists cannot cause an unbounded content read or a complete-size claim',async t=>{
 const root=await fixture(t);await fs.writeFile(path.join(root,'.gitignore'),Buffer.alloc(1024*1024+1,35));
 await assert.rejects(require('../src/project-filter.cjs').ignoredOutputs({root}),/1 MB/);
 const result=await preflight.footprint({root},{maxMs:10000});assert.equal(result.complete,false);assert.equal(result.unreadable,1);
});

test('the review reports setting names, never example or real secret values',async t=>{
 const root=await fixture(t);await fs.writeFile(path.join(root,'.env.example'),'API_KEY=example-secret\nexport DATABASE_URL=postgres://alice:password@localhost/db\nOPTIONAL_FLAG=true\n');await fs.writeFile(path.join(root,'.env'),'PRIVATE_SECRET=real-secret');
 const result=await preflight.review({root,nodeMajor:24,plan:{requiredEnv:['API_KEY','INVALID-NAME'],setup:[{}],services:[{id:'api'}]}},{maxMs:10000,temporaryDirectory:root,destinationDirectory:path.join(root,'not-created')});
 assert.deepEqual(result.requiredSettings,['API_KEY']);assert.deepEqual(result.suggestedSettings,['DATABASE_URL','OPTIONAL_FLAG']);assert.equal(result.executionStarted,false);assert.equal(result.networkRequested,false);
 for(const secret of ['example-secret','alice','password','real-secret','PRIVATE_SECRET','postgres://'])assert.ok(!JSON.stringify(result).includes(secret),secret);
 assert.ok(result.checks.some(c=>c.id==='save-space'));await assert.rejects(fs.access(path.join(root,'not-created')));
});

test('disk guard rejects a known shortfall and treats unsupported measurements as unknown',async t=>{
 const root=await fixture(t);
 await assert.rejects(preflight.assertSpace(root,1024,{probe:async()=>({availableBytes:512})}),error=>error.code==='ENOSPC'&&/save location/.test(error.message));
 assert.equal((await preflight.assertSpace(root,1024,{probe:async()=>({availableBytes:null})})).availableBytes,null);
 assert.ok((await preflight.capacity(path.join(root,'missing/deeper'))).availableBytes>0);
});

test('Godot review locates an editor file without executing it or certifying its version',async t=>{
 const root=await fixture(t),editor=path.join(root,'fake-editor.exe');await fs.writeFile(editor,'not an executable');
 const result=await preflight.review({root,adapter:'godot',plan:{}},{tools:{godotEditor:editor},maxMs:10000});
 const check=result.checks.find(c=>c.id==='godot');assert.equal(check.status,'info');assert.match(check.message,/version.*templates.*checked/);assert.equal(result.executionStarted,false);
});

test('low destination capacity fails before snapshot preparation or output writes',async t=>{
 const root=await fixture(t),source=path.join(root,'project'),output=path.join(root,'App.exe');await fs.mkdir(source);await fs.writeFile(path.join(source,'index.html'),'<h1>Ready</h1>');for(const name of ['runtime.exe','stub.exe'])await fs.writeFile(path.join(root,name),'fixture');
 const bundle=require('../src/standalone-package.cjs'),savedPrepare=bundle.prepare,savedAssert=preflight.assertSpace;let prepared=false;
 bundle.prepare=async()=>{prepared=true;throw Error('Should not prepare');};preflight.assertSpace=async()=>{const error=Error('Not enough free space');error.code='ENOSPC';throw error;};
 try{await assert.rejects(require('../src/executable.cjs').make(source,output,{platform:'win32',template:path.join(root,'runtime.exe'),stub:path.join(root,'stub.exe'),prepareRuntime:false}),error=>error.code==='ENOSPC');assert.equal(prepared,false);await assert.rejects(fs.access(output));assert.deepEqual(await fs.readdir(source),['index.html']);}
 finally{bundle.prepare=savedPrepare;preflight.assertSpace=savedAssert;}
});

test('temporary-space checks stop source-copy preparation before runtime downloads',async t=>{
 const root=await fixture(t);await fs.writeFile(path.join(root,'app.py'),'print("ready")');
 const record=await require('../src/core.cjs').detect(root),saved=preflight.assertSpace;let location;
 preflight.assertSpace=async(_directory,minimum,options)=>{location=options.location;assert.ok(minimum>0);const error=Error('Insufficient temporary space');error.code='ENOSPC';throw error;};
 try{await assert.rejects(require('../src/standalone-package.cjs').prepare(record),error=>error.code==='ENOSPC');assert.equal(location,'temporary build location');assert.deepEqual(await fs.readdir(root),['app.py']);}
 finally{preflight.assertSpace=saved;}
});
