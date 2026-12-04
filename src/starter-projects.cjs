const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto');
const definitions=Object.freeze([
 {id:'glass-notes',name:'Glass Notes',description:'Write a note, keep it locally and export a text file.',requirements:'Recommended first app. No project dependencies.',files:['index.html','app.js','style.css']},
 {id:'csv-summary',name:'CSV Summary',description:'Turn a small CSV into a report, then edit it for your own data.',requirements:'Unsloppable.io prepares a Python runtime; creation may need internet.',files:['main.py','sample.csv']},
 {id:'orbital-garden',name:'Orbital Garden',description:'A small game with clickable orbs and a saved best score.',requirements:'Creating from source needs Godot 4 and matching export templates.',files:['project.godot','main.tscn','main.gd']}
]);
const list=()=>definitions.map(({files,...item})=>({...item}));
async function directory(folder){await fs.mkdir(folder,{recursive:true});const stat=await fs.lstat(folder);if(!stat.isDirectory()||stat.isSymbolicLink())throw Error('Choose a normal folder for editable starter projects.');}
async function create(id,{sourceRoot=path.join(__dirname,'../examples/creator-kit'),destinationRoot,license=path.join(__dirname,'../LICENSE'),signal}={}){
 const selected=definitions.find(p=>p.id===id);if(!selected)throw Error('Choose one of the included starter projects.');
 if(typeof destinationRoot!=='string'||!path.isAbsolute(destinationRoot))throw Error('Starter destination must be an absolute folder.');destinationRoot=path.resolve(destinationRoot);
 signal?.throwIfAborted();await directory(destinationRoot);const source=await fs.realpath(path.join(sourceRoot,id)),root=await fs.realpath(sourceRoot);if(path.dirname(source)!==root)throw Error('The included starter folder is redirected.');
 // Prepare all trusted template bytes before creating a destination. Never copy caches or follow links.
 const files=[];for(const name of selected.files){const file=path.join(source,name),stat=await fs.lstat(file);if(!stat.isFile()||stat.isSymbolicLink()||stat.size>2*1024*1024)throw Error('The included starter is missing or redirected. Reinstall Unsloppable.io.');files.push([name,await fs.readFile(file)]);}
 const notice=await fs.readFile(license);const markerName='.make-app-starter.json';
 for(let attempt=0;attempt<1000;attempt++){
  signal?.throwIfAborted();const folder=path.join(destinationRoot,selected.name+(attempt?' '+(attempt+1):''));let owned=false;
  try{
   await fs.mkdir(folder);owned=true;
   for(const [name,bytes]of files){signal?.throwIfAborted();await fs.writeFile(path.join(folder,name),bytes,{flag:'wx'});}
   await fs.writeFile(path.join(folder,'LICENSE.txt'),notice,{flag:'wx'});
   await fs.writeFile(path.join(folder,'START-HERE.md'),'# '+selected.name+'\n\nThis is your editable project copy. Change these files, then select this same folder in Unsloppable.io and click Create app.\n\n'+selected.requirements+'\n\nOpen app runs your finished app. Download app saves a sharing file. Check launch is only a temporary startup test. Your saved notes/scores stay on their own computer.\n',{flag:'wx'});
   signal?.throwIfAborted();await fs.writeFile(path.join(folder,markerName),JSON.stringify({schemaVersion:1,id,instance:crypto.randomUUID()})+'\n',{flag:'wx'});
   return{id,name:selected.name,source:folder,reused:false,editable:true};
  }catch(error){
   if(owned){if(path.dirname(path.resolve(folder))!==destinationRoot)throw Error('Starter cleanup escaped its destination.');await fs.rm(folder,{recursive:true,force:true});throw error;}
   if(error.code!=='EEXIST')throw error;
   const stat=await fs.lstat(folder);if(!stat.isDirectory()||stat.isSymbolicLink())continue;
   const markerPath=path.join(folder,markerName),markerStat=await fs.lstat(markerPath).catch(()=>null);
   if(!markerStat?.isFile()||markerStat.isSymbolicLink()||markerStat.size>1024)continue;
   const marker=await fs.readFile(markerPath,'utf8').then(JSON.parse,()=>null);
   if(marker?.schemaVersion===1&&marker.id===id&&typeof marker.instance==='string'&&(await Promise.all(selected.files.map(name=>fs.lstat(path.join(folder,name)).catch(()=>null)))).every(s=>s?.isFile()&&!s.isSymbolicLink()))return{id,name:selected.name,source:folder,reused:true,editable:true};
  }
 }
 throw Error('The starter folder names are occupied. Choose or rename an existing project before trying again.');
}
module.exports={list,create};
