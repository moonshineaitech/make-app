// Cross-runtime contract: a Mac-style bundle's raw ASAR bytes must have exactly
// the same receiver digest in Node (build) and Electron (export).
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
async function verify({root,invoke}){
 const directory=await fs.mkdtemp(path.join(root,'receiver-hash-')),source=path.join(directory,'source'),bundle=path.join(directory,'Receiver.app'),resources=path.join(bundle,'Contents/Resources');
 try{
  await fs.mkdir(source);await fs.mkdir(resources,{recursive:true});
  const file=path.join(source,'main.cjs'),contents='module.exports = "receiver integrity fixture";\n';await fs.writeFile(file,contents);
  const asar=require('@electron/asar'),archive=path.join(resources,'app.asar');await asar.createPackageFromFiles(source,archive,[file]);assert.equal(asar.extractFile(archive,'main.cjs').toString(),contents);
  const expected=await require('../src/receiver-template.cjs').digest(bundle);assert.ok(expected.bytes>Buffer.byteLength(contents));await fs.writeFile(path.join(directory,'expected.json'),JSON.stringify(expected));
  const env={ELECTRON_RUN_AS_NODE:undefined};
  const testFlags=process.platform==='linux'&&process.env.CI?['--no-sandbox']:[];
  await invoke(require('electron'),[...testFlags,path.join(__dirname,'receiver-hash-probe.cjs'),'--root='+directory],env);
  const report=JSON.parse(await fs.readFile(path.join(directory,'result.json'),'utf8'));assert.ok(report.passed);assert.deepEqual(report.actual,expected);
  console.log('Node/Electron receiver integrity passed with a real ASAR bundle.');return{passed:true,rawArchiveBytes:expected.bytes,platform:process.platform,arch:process.arch};
 }finally{await fs.rm(directory,{recursive:true,force:true,maxRetries:5,retryDelay:100});}
}
module.exports={verify};
