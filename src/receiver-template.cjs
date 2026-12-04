// A Mac receiver includes app.asar. Hash raw bundle bytes in Electron exactly as
// Node did at build time, rather than entering Electron's virtual ASAR filesystem.
const sync=process.versions.electron?require('original-fs'):require('node:fs'),fs=sync.promises,path=require('node:path'),crypto=require('node:crypto');
const VERSION=require('../package.json').version;
function readyRoot(root,platform=process.platform,arch=process.arch){return path.join(root,'release','receiver-'+VERSION+'-'+platform+'-'+arch);}
async function digest(file,{signal}={}){
 const stat=await fs.lstat(file);if(stat.isSymbolicLink())throw Error('Receiver runtime root is redirected.');
 const hash=crypto.createHash('sha256');let entries=0,visited=0,bytes=0;const root=await fs.realpath(file);
 async function walk(from,relative=''){
  signal?.throwIfAborted();if(++visited>30000)throw Error('Receiver runtime has too many entries.');const st=await fs.lstat(from);
  if(st.isSymbolicLink()){
   entries++;
   const target=await fs.realpath(from),rel=path.relative(root,target);if(rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel))throw Error('Receiver link escapes its bundle.');
   hash.update(JSON.stringify(['link',relative,await fs.readlink(from)])+'\n');return;
  }
  // Builder copies omit empty directories. File and link paths retain meaningful
  // tree structure; empty folders are not runtime identity or executable content.
  if(st.isDirectory()){for(const name of(await fs.readdir(from)).sort())await walk(path.join(from,name),relative?relative+'/'+name:name);return;}
  if(!st.isFile())throw Error('Invalid receiver runtime entry.');
  entries++;
  bytes+=st.size;if(bytes>1024**3)throw Error('Receiver runtime is too large.');
  hash.update(JSON.stringify(['file',relative,st.size,process.platform==='win32'?0:st.mode&0o111])+'\n');
  for await(const chunk of sync.createReadStream(from)){signal?.throwIfAborted();hash.update(chunk);}
 }
 if(stat.isFile()){for await(const chunk of sync.createReadStream(file)){signal?.throwIfAborted();hash.update(chunk);bytes+=chunk.length;if(bytes>512*1024**2)throw Error('Receiver runtime is too large.');}}
 else await walk(file);
 return{sha256:hash.digest('hex'),bytes,entries};
}
async function resolve({root=path.resolve(__dirname,'..'),resourcesPath=process.resourcesPath,platform=process.platform,arch=process.arch,required=require('../package.json').appdockReceiverRequired===true,signal}={}){
 signal?.throwIfAborted();
 const packaged=resourcesPath&&path.join(resourcesPath,'receiver'),local=readyRoot(root,platform,arch);let folder;
 for(const candidate of[packaged,local].filter(Boolean))if(sync.existsSync(path.join(candidate,'manifest.json'))){folder=candidate;break;}
 if(!folder){if(required)throw Error('Receiver runtime is unavailable. Re-download the complete Unsloppable.io app.');return null;}
 try{
  const folderStat=await fs.lstat(folder);if(!folderStat.isDirectory()||folderStat.isSymbolicLink())throw Error('Receiver folder is redirected.');
  const metaFile=path.join(folder,'manifest.json'),stat=await fs.lstat(metaFile);if(!stat.isFile()||stat.isSymbolicLink()||stat.size>8192)throw Error('Invalid receiver manifest.');
  const meta=JSON.parse(await fs.readFile(metaFile,'utf8'));
  if(meta.schemaVersion!==1||meta.kind!=='electron-receiver'||meta.version!==VERSION||meta.platform!==platform||meta.arch!==arch||typeof meta.artifact!=='string'||!meta.artifact||/[\\/:]/.test(meta.artifact)||meta.artifact==='.'||meta.artifact==='..'||!/^[a-f0-9]{64}$/.test(meta.sha256))throw Error('Receiver metadata does not match this app.');
  const artifact=path.join(folder,meta.artifact),actual=await digest(artifact,{signal});if(actual.sha256!==meta.sha256||actual.bytes!==meta.bytes)throw Error('Receiver checksum mismatch.');
  return{template:artifact,variant:'receiver',bytes:actual.bytes};
 }catch(error){if(signal?.aborted)throw error;throw Error('Receiver runtime is damaged or incompatible. Re-download the complete Unsloppable.io app.');}
}
module.exports={readyRoot,digest,resolve};
