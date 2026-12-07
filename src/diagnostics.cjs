const os=require('node:os');
function secrets(environment={}){return Object.entries(environment).filter(([name,value])=>typeof value==='string'&&value.length>=4&&/(?:TOKEN|SECRET|PASSWORD|PASSWD|API_?KEY|CREDENTIAL|DATABASE_URL|CONNECTION_STRING)/i.test(name)).map(([,value])=>value);}
function redact(text,values=[]){text=String(text);for(const value of [...new Set(values)].filter(Boolean).sort((a,b)=>b.length-a.length))text=text.split(value).join('[redacted]');return text.replace(/(Bearer\s+)[\w.+\/-]{8,}/gi,'$1[redacted]').replace(/([a-z][a-z0-9+.-]*:\/\/)[^\s/@:]+:[^\s/@]+@/gi,'$1[redacted]@').replace(/((?:api[_-]?key|access[_-]?token|password|secret)\s*[=:]\s*["']?)[^\s,"';&]+/gi,'$1[redacted]');}
function command(values){let hide=false;return values.map(value=>{if(hide){hide=false;return'[redacted]';}if(/^--?(?:password|passwd|token|secret|api[-_]?key|credential)$/i.test(value)){hide=true;return value;}return redact(value);}).join(' ');}
function redactLocations(text,locations=[]){text=String(text);for(const location of [...new Set(locations)].filter(value=>typeof value==='string'&&value.length>1).sort((a,b)=>b.length-a.length)){const pattern=location.split(/[\\/]/).map(part=>part.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('[\\\\/]');text=text.replace(new RegExp(pattern,/^[A-Za-z]:[\\/]/.test(location)?'gi':'g'),'[local path]');}return text;}
function support(record,{log='',statuses={},environment={},version='0.6.0'}={}){const values=[...secrets(environment),...require('./recipient-environment.cjs').names(record).map(name=>environment[name]).filter(value=>typeof value==='string')];let output=redact(log,values);for(const location of [record.originRoot,record.root,record.source,os.homedir()].filter(Boolean).sort((a,b)=>b.length-a.length))output=output.split(location).join('[local path]');return{schemaVersion:1,appdockVersion:version,platform:process.platform,architecture:process.arch,projectType:record.label,language:record.language||record.framework,mode:record.plan?.mode||record.kind,selectedTarget:record.selectedTarget||null,requirements:record.plan?.requirements||[],toolchains:record.resolvedToolchains||[],failure:record.lastFailure?Object.fromEntries(Object.entries(record.lastFailure).map(([key,value])=>[key,typeof value==='string'?[record.originRoot,record.root,record.source,os.homedir()].filter(Boolean).sort((a,b)=>b.length-a.length).reduce((text,location)=>text.split(location).join('[local path]'),redact(value,values)):value])):null,workspace:{mode:record.workspaceMode||'legacy',sourceCopied:!!record.staged,generation:record.workspaceGeneration||null,verified:!!record.workspaceVerified,previousAvailable:!!record.previousWorkspace},services:Object.fromEntries(Object.entries(statuses).map(([name,state])=>[name,{status:state.status,code:state.code}])),recentOutput:output.slice(-12000),sourceFilesIncluded:false,environmentMapIncluded:false,redactionApplied:true,reviewBeforeSharing:true};}

function redactDetails(value,values=[],depth=0){
 if(typeof value==='string')return redact(value,values);
 if(!value||typeof value!=='object')return value;
 if(depth>=8)return'[details omitted]';
 if(Array.isArray(value))return value.slice(0,250).map(item=>redactDetails(item,values,depth+1));
 return Object.fromEntries(Object.entries(value).slice(0,250).map(([key,item])=>[key,redactDetails(item,values,depth+1)]));
}
function safeFailure(error,values=[]){
 const safe=new Error(redact(error?.message||String(error),values));
 if(typeof error?.name==='string')safe.name=redact(error.name,values);
 if(typeof error?.code==='string'||typeof error?.code==='number')safe.code=redactDetails(error.code,values);
 if(typeof error?.diagnosticOutput==='string')safe.diagnosticOutput=redact(error.diagnosticOutput.slice(-24000),values);
 if(error?.appdockFailure)safe.appdockFailure=redactDetails(error.appdockFailure,values);
 return safe;
}

module.exports={secrets,redact,redactLocations,command,support,redactDetails,safeFailure};
