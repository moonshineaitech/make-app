// Native CLI contract shared with coding-tool bundles. Failures still write a report.
const fs=require('node:fs/promises'),path=require('node:path');
async function run(argv,{version='preview',tools={},dataRoot,make=require('./executable.cjs').make,check=require('./startup-check.cjs').check,detect=require('./core.cjs').detect,onLog=()=>{}}={}){
 const option=name=>argv.find(v=>v.startsWith('--'+name+'='))?.slice(name.length+3);
 const source=argv[argv.indexOf('--make-executable')+1],file=option('check-executable'),output=option('output'),resultFile=option('result-file');let value,exitCode=0,log=require('./failure-output.cjs').create(),record;
 if(resultFile&&(!path.isAbsolute(resultFile)||resultFile.length>8192))throw Error('Result path must be absolute.');
 try{
  if(argv.includes('--capabilities')){value={ok:true,schemaVersion:1,version,capabilities:{checkExecutable:true,repairReports:true}};}else if(file){
   if(!path.isAbsolute(file))throw Error('Choose an absolute standalone app path.');
   const result=await check(file,dataRoot,{onProgress:line=>onLog(line+'\n')});value={...result,ok:result.status==='passed',executionStarted:true,private:true,published:false};exitCode=value.ok?0:1;
  }else{
   if(!argv.includes('--make-executable')||!source||!output)throw Error('Specify a project and --output=/absolute/path/App');
   value=await make(source,output,{...tools,target:option('target'),previousExport:option('previous-app'),requirePreviousIdentity:!!option('previous-app'),compression:option('compression'),overwrite:argv.includes('--overwrite'),onLog:text=>{log.write(text);onLog(text);}});
   value=await require('./zip-export.cjs').attach(value,{zip:argv.includes('--zip')});
   if(argv.includes('--downloadable')){
    if(!value.downloadFile)value.downloadFile=process.platform==='darwin'?(await require('./download-export.cjs').save(value.executable,path.dirname(value.executable))).file:value.executable;
    value.private=true;value.published=false;
   }
   value.ok=true;
  }
 }catch(error){
  exitCode=1;if(source&&!file)try{record=await detect(source,{target:option('target')});}catch{}
  const recovery=require('./repair-guidance.cjs').create({message:String(error.message||error).slice(0,16000),log:error.diagnosticOutput||log.snapshot(),source:file||source||'',record,operation:file?'check':'create',phase:error.appdockFailure?.phase,version,locations:[output].filter(Boolean)});
  value={ok:false,error:{code:recovery.code,message:recovery.report.diagnosis.evidence[0]||recovery.title},recovery,executionStarted:false,private:true,published:false};
 }
 if(resultFile){const existing=await fs.lstat(resultFile).catch(e=>{if(e.code==='ENOENT')return null;throw e;});if(existing&&(existing.isSymbolicLink()||!existing.isFile()))throw Error('The result path is redirected.');await fs.writeFile(resultFile,JSON.stringify(value)+'\n',{mode:0o600});}
 return{value,exitCode};
}
module.exports={run};
