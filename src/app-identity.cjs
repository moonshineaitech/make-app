// Local identities preserve recipient storage across project rebuilds and moves.
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const queues=new Map();
const uuid=value=>typeof value==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(value);
function directory(){return process.env.APPDOCK_IDENTITY_DATA||path.join(process.env.APPDOCK_DATA||process.env.LOCALAPPDATA||process.env.XDG_DATA_HOME||path.join(os.homedir(),'.local/share'),'GoldRock','Make App','identities');}
async function projectKey(record){
 const root=await fs.realpath(record.root),entry=path.relative(record.root,record.source||record.root).split(path.sep).join('/');
 return crypto.createHash('sha256').update(JSON.stringify([process.platform==='win32'?root.toLowerCase():root,record.adapter||record.kind,record.selectedTarget||entry])).digest('hex');
}
async function fromExport(record,file,{expectedDescriptorIdentity,strict=true}={}){
 if(typeof file!=='string'||!path.isAbsolute(file))throw Error('Choose an earlier standalone app file.');
 if(expectedDescriptorIdentity!==undefined&&!/^[a-f0-9]{64}$/.test(expectedDescriptorIdentity))throw Error('Choose the previous app again. Its selection is invalid.');
 const descriptor=await require('./standalone-descriptor.cjs').read(file),spec=descriptor.spec;
 if(expectedDescriptorIdentity&&descriptor.identity!==expectedDescriptorIdentity)throw Error('The previous app changed after you selected it. Choose it again before creating the update.');
 if(!uuid(spec.record.id))throw Error('The previous app identity is invalid.');
 const origin=spec.identitySource||{target:spec.record.selectedTarget,adapter:spec.record.adapter};
 const originKind=origin.kind||spec.record.kind;
 if((origin.target||null)!==(record.selectedTarget||null)||(origin.adapter||null)!==(record.adapter||null)||originKind&&record.kind&&originKind!==record.kind){
  if(!strict)return null;
  throw Error('The previous app uses a different project type or target. Choose its matching project and entry point, or another previous app.');
 }
 return{id:spec.record.id,name:require('./core.cjs').safeName(spec.record.name||path.basename(file,path.extname(file))),descriptorIdentity:descriptor.identity};
}
const sameFile=(a,b)=>a&&b&&!b.isSymbolicLink()&&a.dev===b.dev&&a.ino===b.ino;
async function lock(file){
 const name=file+'.lock';
 for(let attempt=0;attempt<100;attempt++){
  let handle,owned;
  try{
   handle=await fs.open(name,'wx',0o600);owned=await handle.stat();await handle.writeFile(JSON.stringify({pid:process.pid}));
   return async()=>{await handle.close();const current=await fs.lstat(name).catch(()=>null);if(sameFile(owned,current))await fs.rm(name,{force:true});};
  }catch(error){
   if(handle){await handle.close().catch(()=>{});const current=await fs.lstat(name).catch(()=>null);if(sameFile(owned,current))await fs.rm(name,{force:true}).catch(()=>{});}
   if(error.code!=='EEXIST')throw error;
   const stat=await fs.lstat(name).catch(()=>null);
   if(stat?.isSymbolicLink()||stat&&(!stat.isFile()||stat.size>256))throw Error('The app identity lock is redirected or invalid.');
   if(stat&&Date.now()-stat.mtimeMs>30000){
    let alive=true;
    try{const owner=JSON.parse(await fs.readFile(name,'utf8'));if(!Number.isInteger(owner.pid)||owner.pid<1)alive=false;else try{process.kill(owner.pid,0);}catch(e){if(e.code==='ESRCH')alive=false;}}catch{alive=false;}
    const current=await fs.lstat(name).catch(()=>null);
    if(!alive&&sameFile(stat,current)&&stat.mtimeMs===current.mtimeMs){await fs.rm(name,{force:true});continue;}
   }
   await new Promise(resolve=>setTimeout(resolve,50));
  }
 }
 throw Error('Another export is updating this app identity. Try again when it finishes.');
}
async function resolve(record,{identityDirectory=directory(),previousExport,freshIdentity=false,requirePreviousIdentity=false,previousExportIdentity}={}){
 if(requirePreviousIdentity&&freshIdentity)throw Error('Choose either the previous app identity or a fresh identity.');
 const chosen=requirePreviousIdentity?await fromExport(record,previousExport,{expectedDescriptorIdentity:previousExportIdentity}):null;
 const file=path.join(identityDirectory,(await projectKey(record))+'.json');
 const operation=(queues.get(file)||Promise.resolve()).catch(()=>{}).then(async()=>{
  await fs.mkdir(identityDirectory,{recursive:true,mode:0o700});const release=await lock(file);
  try{
   let previous;
   try{const stat=await fs.lstat(file);if(!stat.isFile()||stat.isSymbolicLink()||stat.size>16384)throw Error('The app identity record is invalid.');previous=JSON.parse(await fs.readFile(file,'utf8'));if(previous.schemaVersion!==1||!uuid(previous.id))throw Error('The app identity record is damaged.');}catch(error){if(error.code!=='ENOENT')throw error;}
   if(previous&&!freshIdentity&&!chosen)return{...previous,reused:true};
   const adopted=chosen?await fromExport(record,previousExport,{expectedDescriptorIdentity:chosen.descriptorIdentity}):!freshIdentity&&previousExport?await fromExport(record,previousExport,{strict:false}):null;
   if(previous&&adopted?.id===previous.id)return{...previous,reused:true,adopted:true};
   const value={schemaVersion:1,id:adopted?.id||crypto.randomUUID(),createdAt:Date.now()};
   const holder=await fs.mkdtemp(path.join(identityDirectory,'.identity-'));
   try{const temporary=path.join(holder,'identity.json');await fs.writeFile(temporary,JSON.stringify(value),{flag:'wx',mode:0o600});await fs.rename(temporary,file);}finally{await fs.rm(holder,{recursive:true,force:true});}
   return{...value,reused:!!adopted,adopted:!!adopted,replacedPreviousIdentity:!!previous&&previous.id!==value.id};
  }finally{await release();}
 });
 queues.set(file,operation);try{return await operation;}finally{if(queues.get(file)===operation)queues.delete(file);}
}
module.exports={resolve,directory,uuid,projectKey,fromExport};
