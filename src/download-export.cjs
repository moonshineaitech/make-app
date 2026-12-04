// Deliver a user's generated app locally. This module has no publishing service.
// Read app.asar as an opaque file, matching the native archiver on macOS.
const sync=process.versions.electron?require('original-fs'):require('node:fs'),fs=sync.promises,path=require('node:path'),crypto=require('node:crypto'),{pipeline}=require('node:stream/promises'),{Transform}=require('node:stream');
async function bundleFiles(root,{signal}={}){
 const {within,digest:fileDigest}=require('./bundle-archive.cjs'),base=await fs.realpath(root),digest=crypto.createHash('sha256');let count=0;
 async function walk(file){
  signal?.throwIfAborted();const stat=await fs.lstat(file);if(++count>100000)throw Error('This app bundle has too many files.');
  const type=stat.isSymbolicLink()?'link':stat.isDirectory()?'directory':stat.isFile()?'file':'unsupported';
  // Inodes, ctime and directory timestamps may change during native reads.
  // Compare actual file bytes, relative paths, link targets and permissions.
  digest.update(JSON.stringify([path.relative(root,file),type,stat.mode&0o777]));
  if(type==='link'){const target=await fs.readlink(file);if(path.isAbsolute(target)||!within(base,await fs.realpath(file)))throw Error('This app bundle contains a redirected file.');digest.update(JSON.stringify(target));}
  else if(type==='directory'){for(const name of(await fs.readdir(file)).sort())await walk(path.join(file,name));}
  else if(type==='file')digest.update(await fileDigest(file,{signal}));
  else throw Error('Unsupported app bundle entry.');
 }
 await walk(root);return digest.digest('hex');
}
async function save(source,directory,{signal,onProgress=()=>{},platform=process.platform,archiveApp,previous}={}){
 if(!path.isAbsolute(source)||!path.isAbsolute(directory))throw Error('Choose an absolute app file and Downloads folder.');signal?.throwIfAborted();const descriptor=await require('./standalone-descriptor.cjs').read(source),stat=await fs.lstat(source),mac=path.extname(source).toLowerCase()==='.app';
 if(stat.isSymbolicLink()||(mac?!stat.isDirectory():!stat.isFile()))throw Error('Choose a completed standalone app.');if(mac&&platform!=='darwin'&&!archiveApp)throw Error('Save a Mac app ZIP on a Mac.');
 await fs.mkdir(directory,{recursive:true});directory=await fs.realpath(directory);const sourceBundleFingerprint=mac?await bundleFiles(source,{signal}):null;if(previous?.exportIdentity===descriptor.identity&&previous.sourceBytes===stat.size&&previous.sourceMtimeMs===stat.mtimeMs&&previous.sourceBundleFingerprint===sourceBundleFingerprint&&typeof previous.file==='string'&&path.isAbsolute(previous.file)&&require('./bundle-archive.cjs').within(directory,previous.file)){const saved=await fs.lstat(previous.file).catch(()=>null);if(saved?.isFile()&&!saved.isSymbolicLink()&&saved.size===previous.bytes&&await require('./bundle-archive.cjs').digest(previous.file,{signal})===previous.sha256)return{...previous,reused:true,downloaded:true,standalone:true,private:true,published:false,requiresAppDockInstallation:false,requiresExistingProjectFolder:false};}const suffix=mac?'.zip':path.extname(source),name=path.basename(source,path.extname(source)),holder=await fs.mkdtemp(path.join(directory,'.make-app-download-')),temporary=path.join(holder,'app'+suffix);let sha256,bytes=0,last=0;
 try{
  if(mac){onProgress({phase:'archive',name:path.basename(source)});const archive=archiveApp||((from,to)=>require('./toolchains.cjs').run('/usr/bin/ditto',['-c','-k','--sequesterRsrc','--keepParent',from,to],{signal,timeout:300000}));await archive(source,temporary,{signal});signal?.throwIfAborted();if(await bundleFiles(source,{signal})!==sourceBundleFingerprint)throw Error('The app changed while archiving. Try again.');bytes=(await fs.stat(temporary)).size;sha256=(await require('./executable.cjs').hash(temporary)).toString('hex');}
  else{const space=await fs.statfs(directory).catch(()=>null);if(space&&space.bavail*space.bsize<stat.size+16*1048576)throw Error('Not enough space in Downloads for this app.');const digest=crypto.createHash('sha256'),meter=new Transform({transform(chunk,_encoding,done){digest.update(chunk);bytes+=chunk.length;if(Date.now()-last>=150){onProgress({phase:'copy',completedBytes:bytes,totalBytes:stat.size});last=Date.now();}done(null,chunk);}});await pipeline(sync.createReadStream(source),meter,sync.createWriteStream(temporary,{flags:'wx',mode:platform==='win32'?0o600:0o700}),{signal});const after=await fs.stat(source);if(bytes!==stat.size||after.size!==stat.size||after.mtimeMs!==stat.mtimeMs)throw Error('The app changed while downloading. Try again.');sha256=digest.digest('hex');}
  signal?.throwIfAborted();let destination,published=false;
  for(let attempt=0;attempt<1000;attempt++){signal?.throwIfAborted();destination=await require('./output-path.cjs').freshOutput(directory,name,suffix);try{await fs.link(temporary,destination);published=true;break;}catch(error){if(error.code==='EEXIST')continue;if(!['EPERM','ENOTSUP','EOPNOTSUPP','EXDEV'].includes(error.code))throw error;try{await fs.copyFile(temporary,destination,sync.constants.COPYFILE_EXCL);}catch(copyError){if(copyError.code==='EEXIST')continue;throw copyError;}published=true;break;}}
  if(!published)throw Error('Choose another download filename.');if(platform!=='win32'&&!mac)await fs.chmod(destination,0o700);onProgress({phase:'complete',completedBytes:bytes,totalBytes:bytes});return{downloaded:true,file:destination,name:path.basename(destination),bytes,sha256,exportIdentity:descriptor.identity,sourceBytes:stat.size,sourceMtimeMs:stat.mtimeMs,sourceBundleFingerprint,appId:descriptor.spec.record.id,standalone:true,private:true,published:false,requiresAppDockInstallation:false,requiresExistingProjectFolder:false};
 }finally{await fs.rm(holder,{recursive:true,force:true,maxRetries:5,retryDelay:100});}
}
module.exports={save,bundleFiles};
