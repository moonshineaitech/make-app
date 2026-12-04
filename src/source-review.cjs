// A bounded, read-only file-metadata comparison. Never authorizes trust or execution.
const fs=require('node:fs/promises'),path=require('node:path');
const {filter,ignoredOutputs}=require('./project-filter.cjs');
const statuses=new Set(['unchanged','changed','unknown']);
async function capture(record,{signal,maxEntries=20000,maxMilliseconds=1500}={}){
 const files=new Map(),reasons=new Set(),started=performance.now(),checkedAt=Date.now();let scanned=0;
 try{
  const root=await fs.realpath(record.root),excluded=await ignoredOutputs(record),queue=[''];
  while(queue.length){signal?.throwIfAborted();if(scanned>=maxEntries||performance.now()-started>=maxMilliseconds){reasons.add(scanned>=maxEntries?'entry-limit':'time-limit');break;}
   const relative=queue.shift(),directory=path.join(root,relative);let entries;try{entries=await fs.readdir(directory,{withFileTypes:true});}catch{reasons.add('unreadable');continue;}
   entries.sort((a,b)=>Number(a.isDirectory())-Number(b.isDirectory())||a.name.localeCompare(b.name));const children=[];
   for(const entry of entries){signal?.throwIfAborted();if(scanned>=maxEntries||performance.now()-started>=maxMilliseconds){reasons.add(scanned>=maxEntries?'entry-limit':'time-limit');break;}
    const rel=path.join(relative,entry.name),file=path.join(root,rel);scanned++;
    if(excluded.has(rel.split(path.sep)[0]))continue;
    try{
     if(!await filter(file,rel,{prefix:'project'}))continue;const stat=await fs.lstat(file,{bigint:true});
     if(stat.isSymbolicLink()){files.set(rel,'link:'+stat.ino+':'+stat.mtimeNs+':'+stat.ctimeNs);reasons.add('linked-files');}
     else if(stat.isDirectory()){files.set(rel,'directory');children.push(rel);}
     else if(stat.isFile())files.set(rel,[stat.dev,stat.ino,stat.size,stat.mtimeNs,stat.ctimeNs,stat.mode].join(':'));
     else reasons.add('unsupported-entry');
    }catch{reasons.add('unreadable');}
   }
   // Inspect ordinary source folders before large installed/build dependency trees.
   queue.push(...children);queue.sort((a,b)=>Number(/(^|[\\/])(node_modules|vendor|target|bin|obj|dist)([\\/]|$)/.test(a))-Number(/(^|[\\/])(node_modules|vendor|target|bin|obj|dist)([\\/]|$)/.test(b)));
  }
 }catch(error){signal?.throwIfAborted();reasons.add('unreadable');}
 return{files,complete:reasons.size===0,reasons:[...reasons],checkedAt,finishedAt:Date.now()};
}
function compare(before,after){
 let changes=0;for(const [name,key]of before.files){if(after.files.has(name)){if(after.files.get(name)!==key)changes++;}else if(after.complete)changes++;}
 if(before.complete)for(const name of after.files.keys())if(!before.files.has(name))changes++;
 return{schemaVersion:1,status:changes?'changed':before.complete&&after.complete?'unchanged':'unknown',method:'file-metadata',complete:before.complete&&after.complete,checkedFiles:Math.min(before.files.size,after.files.size),changedFiles:changes,capturedAt:before.finishedAt,checkedAt:after.finishedAt,reason:[...new Set([...before.reasons,...after.reasons])].join(',')||undefined};
}
function assertStable(before,after){const review=compare(before,after);if(review.status==='changed'){const error=Error('Source files changed while preparing the app snapshot. Let your coding tool finish saving, then create the app again.');error.code='SOURCE_CHANGED_DURING_COPY';throw error;}return review;}
function sanitize(value){
 if(!value||value.schemaVersion!==1||!statuses.has(value.status)||value.method!=='file-metadata'||typeof value.complete!=='boolean')return;
 for(const key of ['checkedFiles','changedFiles','capturedAt','checkedAt'])if(!Number.isSafeInteger(value[key])||value[key]<0)return;
 if(value.status==='unchanged'&&!value.complete||value.status==='changed'&&!value.changedFiles)return;
 const reasons=new Set(['entry-limit','time-limit','linked-files','unreadable','unsupported-entry']);const reason=typeof value.reason==='string'?value.reason.split(',').filter(x=>reasons.has(x)).join(','):undefined;
 return{schemaVersion:1,status:value.status,method:'file-metadata',complete:value.complete,checkedFiles:value.checkedFiles,changedFiles:value.changedFiles,capturedAt:value.capturedAt,checkedAt:value.checkedAt,...(reason?{reason}:{})};
}
module.exports={capture,compare,assertStable,sanitize};
