const fs=require('node:fs/promises'),assert=require('node:assert/strict');
exports.run=async({app,win,report})=>{
 try{
  const run=code=>win.webContents.executeJavaScript(code),deadline=Date.now()+15000;let ready=false;
  while(Date.now()<deadline){ready=await run("!!document.getElementById('repair')&&!document.getElementById('repair').hidden");if(ready)break;await new Promise(r=>setTimeout(r,50));}
  assert.ok(ready,'Standalone error window must show repair recommendations');await run("document.querySelector('#repair button').click();true");
  while(Date.now()<deadline&&!await run("document.querySelector('#repair [role=status]').textContent.startsWith('Copied')"))await new Promise(r=>setTimeout(r,50));
  const copied=await require('electron').clipboard.readText();assert.match(copied,/ORIGINAL editable project/);assert.match(copied,/intentionally-missing-module/);assert.ok(!copied.includes(process.env.RECOVERY_SECRET));
  await fs.writeFile(report,JSON.stringify({passed:true,standaloneErrorWindow:true,repairPromptCopied:true,secretsRedacted:true,version:app.getVersion()}));app.exit(1);
 }catch(error){await fs.writeFile(report,JSON.stringify({passed:false,error:error.message}));app.exit(2);}
};
