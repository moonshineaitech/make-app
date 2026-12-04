const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process');
test('a normal native export stays open until its application exits, without startup-check flags',{skip:process.platform!=='win32'||process.arch!=='x64'},async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'unsloppable-native-life-'));let child;
 try{
  const source=path.join(root,'source');await fs.mkdir(source);await fs.copyFile(require('../src/process-broker.cjs').location(),path.join(source,'hold.exe'));
  // The bundled supervisor is a small ordinary executable; ping supplies a bounded
  // Windows-only lifetime probe without downloading or compiling another fixture.
  await fs.writeFile(path.join(source,'appdock.json'),JSON.stringify({schemaVersion:2,mode:'native',run:['{root}/hold.exe','ping.exe','-n','7','127.0.0.1']}));
  const template=path.join(root,'unused-runtime.exe');await fs.writeFile(template,'unused desktop runtime');const executable=path.join(root,'App.exe'),made=await require('../src/executable.cjs').make(source,executable,{template,identityDirectory:path.join(root,'identities')});assert.equal(made.runnerKind,'native');
  await fs.rename(source,path.join(root,'source-unavailable'));const env={...process.env,APPDOCK_DATA:path.join(root,'recipient'),PATH:path.join(process.env.SystemRoot,'System32')};for(const key of ['APPDOCK_DIRECT_TEST','MAKE_APP_CHECK_ROOT','MAKE_APP_CHECK_TOKEN','ELECTRON_RUN_AS_NODE'])delete env[key];
  child=spawn(executable,[],{env,windowsHide:true,stdio:'ignore'});const finished=new Promise((resolve,reject)=>{child.once('error',reject);child.once('exit',resolve);});await new Promise(r=>setTimeout(r,2500));assert.equal(child.exitCode,null,'Native supervisor pipe must stay open while the application is alive');assert.equal(await finished,0,'Normal native application should exit cleanly on its own');
 }finally{if(child&&child.exitCode===null)child.kill();await fs.rm(root,{recursive:true,force:true,maxRetries:5,retryDelay:100});}
});
