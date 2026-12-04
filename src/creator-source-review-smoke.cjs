const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
exports.check=async({run,until,source,result})=>{
 const made=await run('makeAppCreator.state().completed');assert.equal(made.sourceReview.status,'unchanged');const row=await run('makeApp.outputs().then(rows=>rows.find(r=>r.id===makeAppCreator.state().completed.exportId))');assert.equal(row.sourceReview.status,'unchanged');
 // Exercise the changed-state presentation separately from actual filesystem evidence.
 await run("Object.assign(makeAppCreator.state().completed.sourceReview,{status:'changed',changedFiles:1});window.dispatchEvent(new CustomEvent('make-app:state',{detail:makeAppCreator.state()}));makeAppWorkflow.open();true");
 assert.equal(await run("document.querySelector('.source-review-note strong').textContent"),'Source updated during creation');assert.equal(await run("document.querySelector('.source-review-note button').hidden"),false);
 const report={sourceReviewPersisted:true,sourceReviewNoticeVisible:true,rebuildLatestCreatesFreshOutput:false};
 if(process.env.APPDOCK_CREATOR_REBUILD_FIXTURE==='1'){
  const relative=path.relative(path.dirname(result),source);assert.ok(relative&&relative!=='..'&&!relative.startsWith('..'+path.sep)&&!path.isAbsolute(relative),'Only explicitly owned qualifier fixtures may be edited');
  const before=await require('./standalone-descriptor.cjs').read(made.executable);await fs.appendFile(path.join(source,'main.cjs'),'\n// New edit used to verify Rebuild latest.\n');
  await run("window.addEventListener('make-app:created',e=>{window.__sourceRebuilt=e.detail},{once:true});document.querySelector('.source-review-note button').click();true");
  await until(async()=>{if(await run("document.body.dataset.phase==='error'"))throw Error(await run("document.getElementById('status').textContent"));return run('!!window.__sourceRebuilt&&!makeAppCreator.state().busy');});const rebuilt=await run('window.__sourceRebuilt');assert.notEqual(rebuilt.executable,made.executable);assert.equal(rebuilt.appId,made.appId);assert.equal(rebuilt.sourceReview.status,'unchanged');const after=await require('./standalone-descriptor.cjs').read(rebuilt.executable);assert.notEqual(after.spec.bundle.sha256,before.spec.bundle.sha256);assert.ok((await fs.stat(made.executable)).size>0,'The earlier app must remain available');await run('window.__creatorMade=window.__sourceRebuilt;true');report.rebuildLatestCreatesFreshOutput=true;report.rebuildIdentityRetained=true;report.rebuiltExecutable=rebuilt.executable;
 }else await run("Object.assign(makeAppCreator.state().completed.sourceReview,{status:'unchanged',changedFiles:0});window.dispatchEvent(new CustomEvent('make-app:state',{detail:makeAppCreator.state()}));makeAppWorkflow.close();true");
 return report;
};
