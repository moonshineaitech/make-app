// A sharing archive of a completed app. The native app remains the launch target.
const sync=process.versions.electron?require('original-fs'):require('node:fs');
const {pipeline}=require('node:stream/promises'),{Transform}=require('node:stream');
async function archiveFile(source,destination,{signal,onProgress=()=>{},stat}={}){
 signal?.throwIfAborted();stat||=await sync.promises.lstat(source);
 const zip=new(require('yazl').ZipFile)();let input,bytes=0,last=0;
 const abort=()=>{input?.destroy(signal.reason);zip.outputStream.destroy(signal.reason);};
 const fail=error=>{input?.destroy(error);zip.outputStream.destroy(error);};zip.on('error',fail);
 signal?.addEventListener('abort',abort,{once:true});
 try{
  const done=pipeline(zip.outputStream,sync.createWriteStream(destination,{flags:'wx',mode:0o600}),{signal});
  // Attach a handler immediately, including while the lazy source is opening.
  done.catch(()=>{});
  zip.addReadStreamLazy(require('node:path').basename(source),{size:stat.size,mtime:stat.mtime,mode:0o100000|(process.platform==='win32'?0o755:stat.mode&0o777),compress:false},cb=>{
   if(signal?.aborted){cb(signal.reason);return;}
   input=sync.createReadStream(source);
   const meter=new Transform({transform(chunk,_encoding,next){try{bytes+=chunk.length;if(Date.now()-last>=150){onProgress({phase:'archive',completedBytes:bytes,totalBytes:stat.size});last=Date.now();}next(null,chunk);}catch(error){next(error);}}});
   input.on('error',error=>meter.destroy(error));meter.on('error',fail);meter.on('close',()=>input.destroy());input.pipe(meter);cb(null,meter);
  });
  // App payloads are already compressed. Store them to avoid a second slow pass.
  // yazl automatically uses ZIP64 when entry or archive sizes require it.
  zip.end();await done;
 }finally{signal?.removeEventListener('abort',abort);input?.destroy();}
}
async function attach(result,{zip=false,...options}={}){
 if(typeof zip!=='boolean')throw Error('The ZIP option must be on or off.');
 if(!zip)return{...result,zipRequested:false};
 try{
  const archive=await require('./download-export.cjs').save(result.executable,require('node:path').dirname(result.executable),{...options,zip:true});
  return{...result,zipRequested:true,zipCreated:true,archive,downloadFile:archive.file};
 }catch(error){
  // A failed or cancelled sharing step must never discard the finished app.
  return{...result,zipRequested:true,zipCreated:false,archiveWarning:'Your app was created at '+result.executable+'. The ZIP was not created: '+error.message+' Retry Download or turn off Create a ZIP for sharing.'};
 }
}
module.exports={archiveFile,attach};
