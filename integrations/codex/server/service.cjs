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

async function make({ path: source, output, target, format = 'desktop', compression, zip=false, previousApp, improvementCheckpoint }) {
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
    await new Promise((resolve, reject) => {
      const invocation = platform.builderCommand(executable, ['--make-executable', root, '--downloadable', '--output=' + output,
        ...(zip?['--zip']:[]), '--result-file=' + resultFile, '--compression=' + compressionProfile, ...(previousApp ? ['--previous-app='+previousApp] : []), ...(target ? ['--target=' + target] : [])]);
      const child = spawn(invocation.command, invocation.args, {
        env: { ...process.env, ...(process.platform === 'linux' ? { APPIMAGE_EXTRACT_AND_RUN: '1' } : {}) },
        shell: false, windowsHide: true, stdio: 'ignore'
      });
      const timer = setTimeout(() => { child.kill(); reject(new Error('Standalone packaging exceeded ten minutes.')); }, 600000);
      child.once('error', error => { clearTimeout(timer); reject(error); });
      child.once('exit', code => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error('Executable creation failed. Check that the project and output path are available.')); });
    });
    const value=JSON.parse(await fs.readFile(resultFile, 'utf8'));
    if(improvement){try{await improvementTracker.assertReady(improvementCheckpoint,root);}catch(error){throw Object.assign(new Error(error.message+' The created file is preserved at '+(value.executable||output)+'.'),{code:'IMPROVEMENT_SOURCE_CHANGED',createdFile:value.executable||output});}value.improvement=improvement;}
    if(previous&&(value.previousIdentityApplied!==true||value.appId!==previous.id))throw Object.assign(new Error('The connected builder did not confirm the selected previous app identity. The created file is preserved at '+(value.executable||output)+'. Use the matching Unsloppable.io bundle before distributing this as an update.'),{code:'IDENTITY_NOT_APPLIED',createdFile:value.executable||output});
    if(zip&&value.zipCreated!==true)throw Object.assign(new Error(value.archiveWarning||'The connected builder did not create the requested ZIP. The app is preserved at '+(value.executable||output)+'. Update the complete Unsloppable.io bundle and retry.'),{code:'ZIP_NOT_CREATED',createdFile:value.executable||output});
    value.compressionRequested=compressionProfile;
    value.compressionApplied=value.compressionProfile===compressionProfile;
    if(!value.compressionApplied)value.warnings=[...(Array.isArray(value.warnings)?value.warnings:[]),'The connected builder did not report applying '+compressionProfile+' compression. The created file is preserved; update the complete Unsloppable.io bundle to use this option.'];
    return value;
  } finally { await fs.rm(temporary, { recursive: true, force: true }); }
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
module.exports = { inspect, make, open, projects, defaultOutput, builder,
  improvementContext: improvements.context,
  beginImprovement: args => improvementTracker.begin(args),
  checkImprovement: args => improvementTracker.check(args)
};
