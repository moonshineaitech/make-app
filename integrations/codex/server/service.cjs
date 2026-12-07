const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const { detect } = require('./runtime/core.cjs');
const { projectPath } = require('./runtime/integration.cjs');
const platform = require('./runtime/platform.cjs');
const improvements = require('./runtime/project-improvement.cjs');
const improvementTracker = improvements.createTracker();

async function inspect({ path: source, target }) {
  const root = await projectPath(source), record = await detect(root, { target }), plan = record.plan;
  return {
    path: root, desktop: platform.host(), webExportAvailable: !!await require('./runtime/web-export.cjs').webRoot(root),
    preflight: await require('./runtime/build-preflight.cjs').review(record, { temporaryDirectory: os.tmpdir() }),
    name: record.name, type: record.label, kind: record.kind, automatic: !!record.automatic,
    mode: plan?.mode || record.kind, configured: plan?.configured !== false,
    needsInstall: !!record.needsInstall, nodeMajor: record.nodeMajor || null,
    services: (plan?.services || []).map(s => ({ id: s.id })), setupTasks: plan?.setup?.length || 0,
    buildTasks: plan?.build?.length || 0, requiredEnvironment: plan?.requiredEnv || [],
    candidates: record.candidates?.map(c => ({ name: c.name, path: c.path, type: c.label })),
    language: record.language || record.framework, targets: record.targets || [],
    selectedTarget: record.selectedTarget || null, explanation: record.executionSummary, executionStarted: false
  };
}

async function builder() {
  const executable = process.env.APPDOCK_BUILDER || process.env.APPDOCK_EXECUTABLE ||
    path.join(__dirname, '../bin', platform.host().builderName);
  if (!path.isAbsolute(executable) || !await fs.stat(executable).catch(() => null)) {
    throw new Error('The Unsloppable.io builder is missing. Use the complete bundle for your OS.');
  }
  return executable;
}

async function defaultOutput(root, format) {
  const directory = path.join(path.dirname(root), 'Make App Outputs');
  const name = path.basename(root).replace(/[<>:"/\\|?*\x00-\x1f]/g, '-').replace(/[. ]+$/, '') || 'Project';
  const suffix = format === 'web' ? '-web' : platform.host().extension;
  for (let i = 0; i < 1000; i++) {
    const output = path.join(directory, name + (i ? '-' + (i + 1) : '') + suffix);
    try { await fs.lstat(output); } catch (error) { if (error.code === 'ENOENT') return output; throw error; }
  }
  throw new Error('Choose an output path; too many apps with this name already exist.');
}

async function makeInternal({ path: source, output, target, format = 'desktop', compression, zip=false, previousApp, improvementCheckpoint }) {
  if(typeof zip!=='boolean')throw Error('The ZIP option must be on or off.');if(zip&&format==='web')throw Error('The ZIP option currently applies to desktop apps.');
  const compressionProfile=require('./runtime/compression.cjs').select(compression).profile;
  if (!['desktop', 'web'].includes(format)) throw new Error('Choose desktop or web output.');
  const root = await projectPath(source);
  const improvement = improvementCheckpoint ? await improvementTracker.assertReady(improvementCheckpoint, root) : null;
  let previous;
  if(previousApp!==undefined){
    if(format!=='desktop')throw new Error('Previous-app saves apply to desktop exports.');
    if(typeof previousApp!=='string'||!previousApp.trim())throw new Error('Choose an earlier standalone app file.');
    previousApp=path.resolve(previousApp);
    previous=await require('./runtime/app-identity.cjs').fromExport(await detect(root,{target}),previousApp);
  }
  output ||= await defaultOutput(root, format);
  if (!path.isAbsolute(output)) throw new Error('Choose an absolute output path.');
  if (format === 'web') { const result = await require('./runtime/web-export.cjs').exportWeb(root, output, { name: path.basename(root) }); if(improvement)await improvementTracker.assertReady(improvementCheckpoint,root);return {...result,...(improvement?{improvement}:{}),executionStarted:false}; }
  const info = platform.host();
  if (path.extname(output).toLowerCase() !== info.extension) throw new Error('Choose a ' + info.extension + ' output path for ' + info.name + '.');
  const executable = await builder();
  await fs.mkdir(path.dirname(output), { recursive: true });
  const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'make-app-result-'));
  const resultFile = path.join(temporary, 'result.json');
  try {
    const value=await invokeBuilder(executable,['--make-executable',root,'--downloadable','--output='+output,...(zip?['--zip']:[]),'--result-file='+resultFile,'--compression='+compressionProfile,...(previousApp?['--previous-app='+previousApp]:[]),...(target?['--target='+target]:[])],resultFile);
    if(improvement){try{await improvementTracker.assertReady(improvementCheckpoint,root);}catch(error){throw Object.assign(new Error(error.message+' The created file is preserved at '+(value.executable||output)+'.'),{code:'IMPROVEMENT_SOURCE_CHANGED',createdFile:value.executable||output});}value.improvement=improvement;}
    if(previous&&(value.previousIdentityApplied!==true||value.appId!==previous.id))throw Object.assign(new Error('The connected builder did not confirm the selected previous app identity. The created file is preserved at '+(value.executable||output)+'. Use the matching Unsloppable.io bundle before distributing this as an update.'),{code:'IDENTITY_NOT_APPLIED',createdFile:value.executable||output});
    if(zip&&value.zipCreated!==true)throw Object.assign(new Error(value.archiveWarning||'The connected builder did not create the requested ZIP. The app is preserved at '+(value.executable||output)+'. Update the complete Unsloppable.io bundle and retry.'),{code:'ZIP_NOT_CREATED',createdFile:value.executable||output});
    value.compressionRequested=compressionProfile;
    value.compressionApplied=value.compressionProfile===compressionProfile;
    if(!value.compressionApplied)value.warnings=[...(Array.isArray(value.warnings)?value.warnings:[]),'The connected builder did not report applying '+compressionProfile+' compression. The created file is preserved; update the complete Unsloppable.io bundle to use this option.'];
    return{...value,verificationStatus:'not-run',readyToShare:false,recommendedNextStep:'Call check_executable with the returned executable, then test the actual application workflow.'};
  } finally { await fs.rm(temporary, { recursive: true, force: true }); }
}

async function invokeBuilder(executable,args,resultFile,{checking=false,timeoutMs}={}){
 let output='',code,spawnError;
 await new Promise(resolve=>{
  const invocation=platform.builderCommand(executable,args),child=require('node:child_process').spawn(invocation.command,invocation.args,{env:{...process.env,...(process.platform==='linux'?{APPIMAGE_EXTRACT_AND_RUN:'1'}:{})},shell:false,windowsHide:true,stdio:['ignore','pipe','pipe']});
  let finished=false;const done=()=>{if(finished)return;finished=true;clearTimeout(timer);resolve();};
  const timer=setTimeout(()=>{spawnError=Error('Standalone '+(checking?'startup check':'packaging')+' exceeded its deadline.');child.kill();done();},timeoutMs||(checking?360000:600000));
  for(const stream of [child.stdout,child.stderr])stream?.on('data',b=>{output=(output+b).slice(-24000);});
  child.once('error',error=>{spawnError=error;done();});child.once('exit',value=>{code=value;done();});
 });
 let value;const stat=await fs.lstat(resultFile).catch(()=>null);if(stat&&!stat.isSymbolicLink()&&stat.isFile()&&stat.size<=262144)try{value=JSON.parse(await fs.readFile(resultFile,'utf8'));}catch{}
 if(checking&&value&&['passed','failed','timed-out','unsupported','cancelled'].includes(value.status))return value;
 if(value?.recovery&&(!value.ok||code!==0)){
  if(checking&&['failed','timed-out','unsupported','cancelled'].includes(value.status))return value;
  throw Object.assign(Error(value.error?.message||value.recovery.title||'The operation failed.'),{code:value.recovery.code,recovery:value.recovery});
 }
 if(spawnError||code!==0||!value)throw Object.assign(spawnError||Error(checking?'The builder did not return a startup result. Update the complete Unsloppable.io bundle.':'Executable creation failed. The builder did not return a diagnostic report.'),{output});
 return value;
}
async function diagnose({path:source,message,log='',operation='build',target}){
 const root=await projectPath(source);let record;try{record=await detect(root,{target});}catch(error){message||=error.message;}
 return require('./runtime/repair-guidance.cjs').create({source:root,record,message:message||'The local failure has not been described yet.',log,operation,version:require('../package.json').version});
}
async function make(input){
 try{return await makeInternal(input);}catch(error){if(!error.recovery)try{error.recovery=await diagnose({path:input.path,message:String(error.message).slice(0,16000),log:String(error.output||'').slice(-24000),operation:'create',target:input.target});}catch{}throw error;}
}
const checkCapabilities=new Map();
async function checkExport({path:file}){
 if(typeof file!=='string'||!path.isAbsolute(file)||file.length>8192)throw Error('Choose an absolute standalone app path.');
 await fs.access(file);const executable=await builder(),temporary=await fs.mkdtemp(path.join(os.tmpdir(),'make-app-check-result-'));
 try{const stat=await fs.stat(platform.builderCommand(executable).command),key=executable+':'+stat.size+':'+stat.mtimeMs;if(!checkCapabilities.has(key)){let capability;try{capability=await invokeBuilder(executable,['--make-executable','--capabilities','--result-file='+path.join(temporary,'capabilities.json')],path.join(temporary,'capabilities.json'),{checking:true,timeoutMs:30000});}catch{}if(!capability?.capabilities?.checkExecutable)throw Error('This builder does not support local checks. Use the complete Unsloppable.io 0.35 or newer bundle.');if(checkCapabilities.size>=8)checkCapabilities.clear();checkCapabilities.set(key,true);}const value=await invokeBuilder(executable,['--check-executable='+file,'--result-file='+path.join(temporary,'result.json')],path.join(temporary,'result.json'),{checking:true});if(!['passed','failed','timed-out','unsupported','cancelled'].includes(value.status))throw Error('Update the complete builder to check local exports.');return value;}catch(error){error.recovery||=require('./runtime/repair-guidance.cjs').create({message:String(error.message).slice(0,16000),log:String(error.output||'').slice(-24000),operation:'check',source:file,version:require('../package.json').version});throw error;}finally{await fs.rm(temporary,{recursive:true,force:true});}
}

async function open({ path: source }) {
  const root = await projectPath(source), executable = await builder();
  await new Promise((resolve, reject) => {
    const invocation = platform.builderCommand(executable, ['--open-project=' + root]);
    const child = spawn(invocation.command, invocation.args, {
      env: { ...process.env, ...(process.platform === 'linux' ? { APPIMAGE_EXTRACT_AND_RUN: '1' } : {}) },
      shell: false, windowsHide: true, detached: true, stdio: 'ignore'
    });
    child.once('error', reject); child.once('spawn', () => { child.unref(); resolve(); });
  });
  return { path: root, handoffRequested: true, executionStarted: false, message: 'Opened the converter with this project selected.' };
}

async function projects() { return { projects: await require('./runtime/managed.cjs').codexProjects(), executionStarted: false }; }
module.exports = { inspect, make, open, projects, defaultOutput, builder, diagnose, checkExport,
  improvementContext: improvements.context,
  beginImprovement: args => improvementTracker.begin(args),
  checkImprovement: args => improvementTracker.check(args)
};
