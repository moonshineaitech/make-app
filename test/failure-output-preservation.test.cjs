const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
test('a failed receiving app retains diagnostics after its runtime window has been closed',async t=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'closed-launch-diagnostics-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));const error=Object.assign(Error('The process exited.'),{diagnosticOutput:"Error: Cannot find module './missing-module.cjs'\n"});let exitCode;
 await require('../src/startup-probe.cjs').finish({root,token:'test-token'},{kind:'static',portable:true,id:'test'},undefined,{error,app:{exit:code=>{exitCode=code;}}});const report=JSON.parse(await fs.readFile(path.join(root,'result.json'),'utf8'));assert.equal(exitCode,1);assert.equal(report.passed,false);assert.match(report.output,/Cannot find module/);assert.equal(report.stopped,true);
});
test('error transport preserves useful task output while redacting known secrets',()=>{
 const safe=require('../src/diagnostics.cjs').safeFailure(Object.assign(Error('failed'),{diagnosticOutput:'error TS2322 in src/main.ts\nprivate-value'}),['private-value']);assert.match(safe.diagnosticOutput,/TS2322/);assert.ok(!safe.diagnosticOutput.includes('private-value'));
});
