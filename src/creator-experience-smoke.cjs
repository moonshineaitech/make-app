// Native IPC acceptance for first-use examples and corrective build guidance.
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
exports.check=async({app,win,run,until,result})=>{
 win.webContents.setBackgroundThrottling(false);
 const bounds=win.getBounds(),area=require('electron').screen.getDisplayMatching(bounds).workArea;
 assert.ok(!win.isMaximized()&&!win.isFullScreen(),'The creator should start as a normal window');
 assert.ok(bounds.x>=area.x&&bounds.y>=area.y&&bounds.x+bounds.width<=area.x+area.width&&bounds.y+bounds.height<=area.y+area.height,'The creator must fit within the usable desktop above taskbars/docks');
 const documents=app.getPath('documents'),sandbox=path.join(path.dirname(result),'starter-documents');await fs.mkdir(sandbox,{recursive:true});app.setPath('documents',sandbox);
 try{
  assert.ok(await run("makeApp.createStarter('../private').then(()=>false,()=>true)"));
  await run('makeAppStarters.open()');assert.equal(await run("document.querySelectorAll('#starter-list .starter-card').length"),3);
  await run("document.querySelector('#starter-list button').click();true");
  await until(()=>run("!document.getElementById('starter-projects').open&&!makeAppCreator.state().busy&&makeAppCreator.state().ready"));
  const source=await run('makeAppCreator.state().source');assert.equal(await fs.realpath(path.dirname(source)),await fs.realpath(path.join(sandbox,'Make App Starter Projects')));
  const preflight=await run('makeAppCreator.state().selected.preflight');assert.equal(preflight.executionStarted,false);assert.ok(preflight.source.bytes>0);assert.ok(preflight.checks.some(c=>c.id==='save-space'));
  await run("document.getElementById('export-options-button').click();true");assert.match(await run("document.getElementById('export-checks').textContent"),/Project files:.*Default save location:/s);
  const previousBounds=win.getBounds();win.setContentSize(500,560);await until(()=>run('innerWidth===500&&innerHeight===560'));assert.equal(await run("document.getElementById('export-settings').scrollWidth>document.getElementById('export-settings').clientWidth+1"),false);await run("document.getElementById('close-export-settings').click();true");win.setBounds(previousBounds);
  await fs.appendFile(path.join(source,'index.html'),'\n<!-- Retain my starter edits -->');
  const second=await run("makeAppCreator.createStarter('glass-notes')");assert.ok(second.reused);assert.equal(second.source,source);assert.match(await fs.readFile(path.join(source,'index.html'),'utf8'),/Retain my starter edits/);
  const token='creator-smoke-secret-never-share',before=process.env.MAKE_APP_TEST_API_KEY;process.env.MAKE_APP_TEST_API_KEY=token;
  try{const diagnostic=await run(`makeApp.explainFailure({message:'Creation failed',source:${JSON.stringify(source)},log:${JSON.stringify('Godot export templates not found\n'+source+'\nAPI_KEY='+token)}})`);assert.equal(diagnostic.code,'godot-tools');const serialized=JSON.stringify(diagnostic.report);assert.ok(!serialized.includes(source)&&!serialized.includes(token));}finally{if(before===undefined)delete process.env.MAKE_APP_TEST_API_KEY;else process.env.MAKE_APP_TEST_API_KEY=before;}
  await run("makeAppReadiness.failure(makeAppCreator.state(),new Error('Godot export templates not found'))");assert.equal(await run("document.getElementById('creation-help-title').textContent"),'Godot authoring tools need attention');
  await run("document.getElementById('fix-creation').click();true");assert.ok(await run("document.getElementById('export-settings').open&&document.activeElement.id==='choose-godot-editor'"));
  await run("document.getElementById('close-export-settings').click();true");
  return{nativeStarterSelection:true,editableCopy:true,existingEditsPreserved:true,stableStarterRoot:true,invalidStarterRejected:true,structuredFailure:true,redactedReport:true,godotCorrectiveAction:true,readOnlyPreflight:true,preflightInExport:true,compactExportFits:true};
 }finally{app.setPath('documents',documents);}
};
