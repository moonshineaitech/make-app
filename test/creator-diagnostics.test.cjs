const {test}=require('node:test'),assert=require('node:assert/strict'),os=require('node:os');
const {explain}=require('../src/creator-diagnostics.cjs'),{redactLocations}=require('../src/diagnostics.cjs');
test('creator diagnostics identify causes in build output and offer relevant recovery',()=>{
 for(const [log,code,action]of [['Source files changed while preparing the app snapshot','source-updating','recreate'],['npm ERR! ERESOLVE conflicting peer dependency','dependency-conflict','recreate'],['Godot export templates not found','godot-tools','tools'],['ENOSPC: no space left on device','disk-full','export'],['This project requires Docker and cannot be exported as a standalone executable.','unsupported-export','choose'],['Output exceeds the 2 GiB single-file limit','output-too-large','choose']]){const result=explain({message:'Creation failed',log},{});assert.equal(result.code,code);assert.equal(result.action,action);assert.ok(result.nextAction);}
});
test('copied reports remove known environment secrets, credentials and local path variants',()=>{
 const source='C:\\Private Projects\\Example\\Game',token='test-value-not-for-sharing',message='Build failed in C:/PRIVATE Projects/Example/Game';const result=explain({source,message,log:source+'\n'+os.homedir()+'\nAuthorization: Bearer abcdefghijkl\nAPI_KEY='+token+'\nhttps://alice:password123@example.com'}, {API_KEY:token});const serialized=JSON.stringify(result);for(const secret of [token,'password123','abcdefghijkl','Example','Private Projects',os.homedir()])assert.ok(!serialized.includes(secret),secret);assert.equal(result.report.projectFilesAttached,false);assert.equal(result.report.environmentMapIncluded,false);assert.equal(result.report.reviewBeforeSharing,true);
 assert.equal(redactLocations('C:/X/a C:\\X\\b',['C:\\X']),'[local path]/a [local path]\\b');assert.equal(redactLocations('/tmp/a[1]/file',['/tmp/a[1]']),'[local path]/file');
});
test('diagnostic requests are bounded and do not execute or read project files',()=>{
 assert.throws(()=>explain({message:'x'.repeat(16001)}),/Invalid/);assert.throws(()=>explain({message:'error',operation:'delete'}),/Invalid/);const result=explain({message:'Unknown compiler failure',source:'/missing/project',log:'line\n'.repeat(3000)},{});assert.equal(result.code,'build-failed');assert.ok(result.report.recentOutput.length<=12000);
});
