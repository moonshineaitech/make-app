const fs=require('node:fs/promises'),path=require('node:path'),{randomUUID}=require('node:crypto'),{spawn,execFile}=require('node:child_process');
const root=path.resolve(__dirname,'..'),pkg=require('../package.json'),receiver=require('../src/receiver-template.cjs');
function plan(args=[],platform=process.platform,arch=process.arch){
 const hostArch=arch;if(args.includes('--universal'))throw Error('Build each supported CPU separately.');
 if(new Set(args.filter(a=>['--x64','--arm64'].includes(a))).size>1||new Set(args.filter(a=>['--win','--mac','--linux'].includes(a))).size>1)throw Error('Choose one matching OS and CPU per build.');
 const index=args.findIndex(a=>['--x64','--arm64'].includes(a));if(index>=0)arch=args[index].slice(2);
 const chosen=args.includes('--mac')?'darwin':args.includes('--win')?'win32':args.includes('--linux')?'linux':platform;
 if(chosen!==platform||!['win32','darwin','linux'].includes(platform)||!['x64','arm64'].includes(arch)||platform==='win32'&&arch!=='x64')throw Error('Build on the matching supported OS and CPU.');
 if(arch!==hostArch)throw Error('Native dependencies require a matching build CPU.');
 const receiverArgs=platform==='win32'?['--win','portable']:platform==='darwin'?['--mac','--dir']:['--linux','AppImage'];
 // Publishing is a separate verified workflow. Duplicate yargs values become an
 // array, so even two "never" options can accidentally initialize a publisher.
 const buildArgs=[];for(let i=0;i<args.length;i++){const value=args[i];if(['--publish','-p'].includes(value)){if(args[i+1]&&!args[i+1].startsWith('-'))i++;continue;}if(value.startsWith('--publish=')||value.startsWith('-p='))continue;buildArgs.push(value);}
 const config=args.some(a=>a==='--config'||a.startsWith('--config='))?[]:['--config','electron-builder.config.cjs'];
 const production=args.includes('electron-builder.production.cjs')||args.includes('--config=electron-builder.production.cjs');
 const signing=production?['--config.forceCodeSigning=true','--config.win.signExecutable=true']:[];
 return{platform,arch,receiverArgs:[...receiverArgs,'--'+arch,'--config','electron-builder.receiver.cjs',...signing,'--publish','never'],creatorArgs:[...buildArgs,...config,'--publish','never']};
}
async function publishReceiver(source,{buildRoot=root,platform=process.platform,arch=process.arch}={}){
 const output=receiver.readyRoot(buildRoot,platform,arch),release=path.resolve(buildRoot,'release');
 if(path.dirname(output)!==release)throw Error('Invalid receiver build output.');
 await fs.mkdir(release,{recursive:true});
 const current=await fs.lstat(output).catch(error=>{if(error.code!=='ENOENT')throw error;return null;});
 if(current){
  if(!current.isDirectory()||current.isSymbolicLink())throw Error('Preserving redirected receiver output.');
  const meta=JSON.parse(await fs.readFile(path.join(output,'manifest.json'),'utf8'));
  if(meta.kind!=='electron-receiver'||meta.schemaVersion!==1||meta.version!==pkg.version||meta.platform!==platform||meta.arch!==arch)throw Error('Preserving unrecognized receiver output.');
 }
 const suffix=randomUUID(),pending=output+'.pending-'+suffix,previous=output+'.previous-'+suffix;
 let moved=false,installed=false;
 try{
  await fs.mkdir(pending);
  const artifact=platform==='win32'?'Unsloppable-Receiver.exe':platform==='darwin'?'Unsloppable.io.app':'Unsloppable-Receiver.AppImage',target=path.join(pending,artifact);
  if(platform==='darwin')await fs.cp(source,target,{recursive:true,dereference:false,verbatimSymlinks:true});else await fs.copyFile(source,target);
  const digest=await receiver.digest(target);
  await fs.writeFile(path.join(pending,'manifest.json'),JSON.stringify({schemaVersion:1,kind:'electron-receiver',version:pkg.version,platform,arch,artifact,...digest},null,2)+'\n');
  if(current){await fs.rename(output,previous);moved=true;}
  await fs.rename(pending,output);installed=true;
  if(moved)await fs.rm(previous,{recursive:true});
  return{output,...digest};
 }catch(error){if(moved&&!installed)await fs.rename(previous,output);throw error;}
 finally{if(!installed)await fs.rm(pending,{recursive:true,force:true});}
}
async function run(args){await new Promise((resolve,reject)=>{const child=spawn(process.execPath,[path.join(root,'node_modules/electron-builder/out/cli/cli.js'),...args],{cwd:root,env:process.env,stdio:'inherit',windowsHide:true});child.on('error',reject);child.on('exit',code=>code===0?resolve():reject(Error('Desktop packaging failed: '+code)));});}
async function findMacBundle(directory){const apps=(await fs.readdir(directory,{withFileTypes:true})).filter(entry=>entry.isDirectory()&&entry.name.endsWith('.app'));if(apps.length!==1)throw Error('Expected one complete Mac app in the build output.');return path.join(directory,apps[0].name);}
async function verifyReceiverCopy(resourcesPath,{buildRoot=root,platform=process.platform,arch=process.arch}={}){
 const folder=path.join(resourcesPath,'receiver');await fs.access(path.join(folder,'manifest.json'));
 try{return await receiver.resolve({root:buildRoot,resourcesPath,platform,arch,required:true});}
 catch(error){try{const meta=JSON.parse(await fs.readFile(path.join(folder,'manifest.json'),'utf8'));if(path.basename(meta.artifact)===meta.artifact){const actual=await receiver.digest(path.join(folder,meta.artifact));console.error('Receiver copy integrity: '+JSON.stringify({expectedSha256:meta.sha256,actualSha256:actual.sha256,expectedBytes:meta.bytes,actualBytes:actual.bytes,expectedEntries:meta.entries,actualEntries:actual.entries}));}}catch{}throw error;}
}
async function finalizeMac({buildRoot=root,arch=process.arch,zip=true,archive=async(app,file)=>require('node:util').promisify(execFile)('/usr/bin/ditto',['-c','-k','--sequesterRsrc','--keepParent',app,file],{timeout:180000})}={}){
 const directory=path.join(buildRoot,'release',arch==='arm64'?'mac-arm64':'mac'),source=await findMacBundle(directory),app=path.join(directory,'Unsloppable.io.app');
 if(source!==app)await fs.rename(source,app);
 if(zip){const target=path.join(buildRoot,'release','Unsloppable-'+pkg.version+'-macOS-'+arch+'.zip'),pending=target+'.'+randomUUID()+'.tmp';try{await archive(app,pending);await fs.rename(pending,target);}finally{await fs.unlink(pending).catch(error=>{if(error.code!=='ENOENT')throw error;});}}
 return app;
}
async function build(args=process.argv.slice(2)){
 const selected=plan(args);await require('./receiver-files.cjs').prepare(root);await run(selected.receiverArgs);
 const source=selected.platform==='darwin'?await findMacBundle(path.join(root,'release/receiver-build',selected.arch==='arm64'?'mac-arm64':'mac')):path.join(root,'release/receiver-build',selected.platform==='win32'?'Unsloppable-Receiver-'+pkg.version+'-Windows.exe':'Unsloppable-Receiver-'+pkg.version+'-Linux-'+selected.arch+'.AppImage');
 await publishReceiver(source,{platform:selected.platform,arch:selected.arch});
 await run(selected.creatorArgs);
 if(selected.platform==='darwin'){const app=await findMacBundle(path.join(root,'release',selected.arch==='arm64'?'mac-arm64':'mac'));await verifyReceiverCopy(path.join(app,'Contents/Resources'),selected);await finalizeMac({arch:selected.arch,zip:!selected.creatorArgs.includes('--dir')});}
}
if(require.main===module)build().catch(error=>{console.error(error.message);process.exitCode=1});
module.exports={plan,build,publishReceiver,findMacBundle,finalizeMac,verifyReceiverCopy};
