// A native picker grants one project-scoped previous-app selection; no execution.
const path=require('node:path'),crypto=require('node:crypto'),identity=require('./app-identity.cjs');
class Selection{
 async choose(record,file){
  const previous=await identity.fromExport(record,file),key=await identity.projectKey(record);
  this.current={token:crypto.randomUUID(),key,file:path.resolve(file),previous};
  return{token:this.current.token,name:previous.name,fileName:path.basename(file)};
 }
 clear(){this.current=null;return{cleared:true};}
 async options(record,token){
  const selected=this.current;
  if(typeof token!=='string'||!selected||token!==selected.token)throw Error('Choose the previous app again before creating this update.');
  if(await identity.projectKey(record)!==selected.key)throw Error('The selected project or entry point changed. Choose the previous app again.');
  await identity.fromExport(record,selected.file,{expectedDescriptorIdentity:selected.previous.descriptorIdentity});
  return{previousExport:selected.file,previousExportIdentity:selected.previous.descriptorIdentity,requirePreviousIdentity:true};
 }
}
module.exports={Selection};
