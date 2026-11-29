const fs=require('node:fs/promises'),sync=require('node:fs'),path=require('node:path');
module.exports=async function lease(directory){
 await fs.mkdir(directory,{recursive:true,mode:0o700});const root=await fs.lstat(directory);if(!root.isDirectory()||root.isSymbolicLink())throw Error('The app data directory is redirected.');
 const file=directory+'.make-app-lock';
 for(let attempt=0;attempt<2;attempt++){
  try{const handle=await fs.open(file,'wx',0o600);try{await handle.writeFile(JSON.stringify({pid:process.pid}));}finally{await handle.close();}let released=false;return()=>{if(!released){sync.rmSync(file,{force:true});released=true;}};}
  catch(error){if(error.code!=='EEXIST')throw error;const stat=await fs.lstat(file);if(!stat.isFile()||stat.isSymbolicLink()||stat.size>256)throw Error('The app data lock is invalid.');let pid;try{pid=JSON.parse(await fs.readFile(file,'utf8')).pid;}catch{}if(!Number.isInteger(pid)||pid<1)throw Error('The app data lock is damaged.');try{process.kill(pid,0);}catch(e){if(e.code==='ESRCH'){await fs.rm(file,{force:true});continue;}throw e;}throw Error('Close this app before backing up or restoring its data.');}
 }
 throw Error('The app data directory is busy.');
};
