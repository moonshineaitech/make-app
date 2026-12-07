const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{run}=require('../src/command-export.cjs');
test('native CLI writes actionable compiler failure JSON even when its process exits unsuccessfully',async t=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'repair-command-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));const file=path.join(root,'result.json'),source=path.join(root,'project');
 const result=await run(['--make-executable',source,'--output='+path.join(root,'app.exe'),'--result-file='+file],{version:'test',detect:async()=>({label:'Rust',root:source}),make:async(_source,_output,{onLog})=>{onLog('error[E0308]: mismatched types\n --> src/main.rs:4:5\n');onLog('follow-up\n'.repeat(4000));throw Error('Build process exited with code 1.');}});
 assert.equal(result.exitCode,1);const value=JSON.parse(await fs.readFile(file,'utf8'));assert.equal(value.ok,false);assert.equal(value.recovery.code,'rust');assert.match(value.recovery.agentPrompt,/src\/main.rs:4/);assert.ok(!JSON.stringify(value.recovery).includes(root));
});
test('native CLI check returns a failed local check instead of claiming packaging failed',async()=>{
 const result=await run(['--check-executable='+path.resolve('example.exe')],{dataRoot:path.resolve('temporary-profile'),check:async()=>({status:'failed',recovery:{code:'node-import'},detail:'missing module'})});assert.equal(result.exitCode,1);assert.equal(result.value.status,'failed');assert.equal(result.value.executionStarted,true);assert.equal(result.value.recovery.code,'node-import');
});
