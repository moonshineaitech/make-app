// Explicit, local fixture acceptance only. No real account values are used.
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
let active=false,promptSeen=false;
const values={initial:'fixture-recipient-first-029',remembered:'fixture-recipient-second-029',session:'fixture-recipient-session-029',fresh:'fixture-recipient-fresh-029'};
function guard(record){if(record.name!=='Recipient Settings Fixture'||!path.isAbsolute(process.env.APPDOCK_RECIPIENT_TEST||''))throw Error('Recipient acceptance needs its explicitly named fixture and absolute report path.');}
async function until(fn){for(let i=0;i<200;i++){if(await fn())return;await new Promise(r=>setTimeout(r,50));}throw Error('Recipient workflow did not settle.');}
async function fill(controller,value,remember){
 await until(()=>controller.window&&!controller.window.isDestroyed()&&controller.window.webContents.executeJavaScript('!document.getElementById("save").disabled').catch(()=>false));
 const win=controller.window;await win.webContents.executeJavaScript('document.querySelector(\'[data-name="SERVICE_TOKEN"]\').value='+JSON.stringify(value)+';document.getElementById("remember").checked='+JSON.stringify(remember)+';document.getElementById("settings-form").requestSubmit();true',true);
}
exports.fillRequired=async({record,controller})=>{
 guard(record);if(active)throw Error('A settings restart unexpectedly asked for setup again.');promptSeen=true;const mode=process.env.APPDOCK_RECIPIENT_TEST_MODE||'initial';if(mode==='warm')throw Error('Remembered settings unexpectedly asked for setup again.');
 await fill(controller,mode==='session-ended'?values.fresh:values.initial,mode!=='session-ended');
};
exports.run=async({app,record,controller,store,getState,editSettings,closeApp,closing})=>{
 if(active)return;active=true;guard(record);
 const mode=process.env.APPDOCK_RECIPIENT_TEST_MODE||'initial';assert.equal(promptSeen,mode!=='warm');
 async function check(value,label){
  const state=getState();assert.ok(state?.engine);
  assert.equal(state.engine.env.SERVICE_TOKEN,value);
  await until(()=>state.win.webContents.executeJavaScript('document.body?.innerText.includes('+JSON.stringify('Recipient connected: '+label)+')'));
  assert.ok(!state.logs.includes(value),'Recipient values must not enter app-controller logs');assert.match(state.logs,/\[redacted\]/);
  return state;
 }
 const initial=mode==='warm'?values.remembered:mode==='session-ended'?values.fresh:values.initial;
 await check(initial,mode==='warm'?'remembered':mode==='session-ended'?'fresh':'initial');
 const sentinel=path.join(app.getPath('userData'),'app-data','settings-acceptance.txt');await fs.mkdir(path.dirname(sentinel),{recursive:true});
 if(mode==='initial')await fs.writeFile(sentinel,'kept across restarts');else assert.equal(await fs.readFile(sentinel,'utf8'),'kept across restarts');
 let menuRestart=false;
 if(mode!=='session-ended'){
  const item=getState().menu.items[0].submenu.items.find(item=>item.label==='App settings…');assert.ok(item,'The app menu must expose recipient settings');const before=getState();item.click();await fill(controller,mode==='warm'?values.session:values.remembered,mode!=='warm');await until(()=>getState()&&getState()!==before&&getState().engine?.env.SERVICE_TOKEN===(mode==='warm'?values.session:values.remembered));
  await check(mode==='warm'?values.session:values.remembered,mode==='warm'?'session':'remembered');menuRestart=true;
 }
 assert.equal(await fs.readFile(sentinel,'utf8'),'kept across restarts');
 const persisted=await fs.readFile(path.join(app.getPath('userData'),'recipient-environment.json'),'utf8').catch(e=>{if(e.code==='ENOENT')return'';throw e;});
 assert.ok(Object.values(values).every(value=>!persisted.includes(value)));
 const report={passed:true,mode,firstRunRequiredSettings:promptSeen,warmSettingsReused:mode==='warm',menuRestart,savedDataRetained:true,appReceivedSettings:true,logsRedacted:true,plaintextValuesAbsent:true,persistedFile:!!persisted,sessionOnlyNotPersisted:mode!=='initial'&&!persisted,appId:record.id,version:app.getVersion(),scope:'Controlled Node web-app fixture with real encrypted storage and native IPC; no external account or API validation.'};
 closeApp(record.id);await Promise.allSettled([...closing]);await fs.writeFile(process.env.APPDOCK_RECIPIENT_TEST,JSON.stringify(report,null,2)+'\n');app.exit(0);
};
