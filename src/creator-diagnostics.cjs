const os=require('node:os'),{classify}=require('./failures.cjs'),{secrets,redact,redactLocations}=require('./diagnostics.cjs');
function explain({message,log='',source='',operation='create',projectType='',version='preview',record,phase}={},environment=process.env){
 if(typeof message!=='string'||message.length>16000||typeof log!=='string'||log.length>24000||typeof source!=='string'||source.length>8192||typeof projectType!=='string'||projectType.length>200||!['create','open','choose','check','run','build','setup'].includes(operation))throw Error('Invalid build diagnostic request.');
 const values=secrets(environment),clean=value=>redactLocations(redact(value,values),[source,os.homedir(),os.tmpdir()]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'');
 const failure=classify(Error(message),{phase:operation==='create'?'build':operation==='open'?'run':'setup',output:log,values});
 const recovery={
  'source-updating':{action:'recreate',label:'Try creating again'},
  'godot-tools':{action:'tools',label:'Set Godot paths'},
  'missing-runtime':{action:'export',label:'Review required tools'},
  'missing-credential':{action:'details',label:'Review project details'},
  'disk-full':{action:'export',label:'Review save options'},
  permissions:{action:'export',label:'Review save options'},
  'unsupported-export':{action:'choose',label:'Choose another project'},
  'output-too-large':{action:'choose',label:'Choose a smaller project folder'},
 }[failure.code]||{action:'recreate',label:failure.retryable?'Try again':'Try creating again'};
 const result={...failure,...recovery,message:clean(failure.message).slice(0,1200),nextAction:clean(failure.nextAction),report:null};
 result.report={schemaVersion:1,makeAppVersion:version,platform:process.platform,architecture:process.arch,operation,projectType:clean(projectType),failure:{code:result.code,title:result.title,message:result.message.slice(0,4000),nextAction:result.nextAction},recentOutput:clean(log).slice(-8000),projectFilesAttached:false,environmentMapIncluded:false,redactionApplied:true,reviewBeforeSharing:true};
 const repair=require('./repair-guidance.cjs').create({message,log,source,operation,projectType,version,record,phase},environment);result.repair=repair;result.report={...repair.report,failure:result.report.failure};if(repair.confidence!=='unknown'){result.title=repair.title;result.nextAction=repair.steps[0];}
 return result;
}
module.exports={explain};
