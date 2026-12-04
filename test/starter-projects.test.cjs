const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const starters=require('../src/starter-projects.cjs'),core=require('../src/core.cjs');
async function fixture(t){const root=await fs.mkdtemp(path.join(os.tmpdir(),'make-app-starters-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));return root;}
test('included starters create actual detectable projects without changing the bundled originals',async t=>{
 const destinationRoot=await fixture(t);for(const item of starters.list()){const result=await starters.create(item.id,{destinationRoot}),record=await core.detect(result.source);assert.equal(result.editable,true);assert.equal(result.reused,false);assert.notEqual(record.plan?.configured,false);assert.notEqual(record.kind,'selection');assert.ok(await fs.readFile(path.join(result.source,'LICENSE.txt'),'utf8'));}
});
test('reopening a starter preserves edits and reuses its project identity root',async t=>{
 const destinationRoot=await fixture(t),first=await starters.create('glass-notes',{destinationRoot});await fs.appendFile(path.join(first.source,'index.html'),'\n<!-- My own changes -->');const again=await starters.create('glass-notes',{destinationRoot});assert.equal(again.source,first.source);assert.equal(again.reused,true);assert.match(await fs.readFile(path.join(first.source,'index.html'),'utf8'),/My own changes/);assert.equal((await fs.readdir(destinationRoot)).length,1);
});
test('occupied user folders are preserved; starter IDs and cancellation are checked before writes',async t=>{
 const destinationRoot=await fixture(t);await fs.mkdir(path.join(destinationRoot,'Glass Notes'));await fs.writeFile(path.join(destinationRoot,'Glass Notes','mine.txt'),'keep');const result=await starters.create('glass-notes',{destinationRoot});assert.equal(path.basename(result.source),'Glass Notes 2');assert.equal(await fs.readFile(path.join(destinationRoot,'Glass Notes','mine.txt'),'utf8'),'keep');await assert.rejects(starters.create('../private',{destinationRoot}),/included starter/);await assert.rejects(starters.create('glass-notes',{destinationRoot,signal:AbortSignal.abort(Error('cancelled'))}),/cancelled/);
});
test('redirected template files are refused before a starter is created',async t=>{
 const root=await fixture(t),sourceRoot=path.join(root,'templates'),destinationRoot=path.join(root,'projects');await fs.mkdir(path.join(sourceRoot,'glass-notes'),{recursive:true});await fs.mkdir(path.join(sourceRoot,'glass-notes/index.html'));await assert.rejects(starters.create('glass-notes',{sourceRoot,destinationRoot}),/missing or redirected/);assert.deepEqual(await fs.readdir(destinationRoot),[]);
});
