// The small GUI runner cannot implement the desktop runtime's console or orchestration.
const archive=require('./bundle-archive.cjs');
function compatible(record){
 const p=record.plan;
 return !!p&&p.mode==='native'&&!p.terminal&&!p.services?.length&&!p.limits&&!p.verify?.length&&!p.stop?.length&&!p.requiredEnv?.length&&!record.requiredEnv?.length&&!record.recipientSettingNames?.length&&!Object.keys(p.run?.env||{}).length;
}
function describe(record,descriptor){
 if(!compatible(record)||descriptor?.links||record.plan.requirements?.length||record.plan.setup?.length||record.plan.build?.length||Object.keys(record.bundledEnvironment||{}).length||Object.keys(descriptor?.environment||{}).length)return null;
 const run=record.plan.run,command=run?.command;
 if(!Array.isArray(command)||!command.length||typeof command[0]!=='string'||!command[0].startsWith('{root}/')||!command[0].toLowerCase().endsWith('.exe')||command.slice(1).some(a=>typeof a!=='string'||a.includes('{')||a.includes('}')||a.includes('\0')))return null;
 const entry='project/'+command[0].slice(7),cwd='project'+(run.cwd&&run.cwd!=='.'?'/'+run.cwd:'');
 try{archive.safe(entry);archive.safe(cwd);}catch{return null;}
 return{entry,args:command.slice(1),cwd};
}
module.exports={compatible,describe};
