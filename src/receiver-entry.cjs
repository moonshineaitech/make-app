const fs=require('node:fs'),path=require('node:path');
const toolFlags=/^--(?:creator-smoke|make-executable|terminal-smoke|language-smoke|integration-smoke|project-smoke|real-projects-smoke|smoke-test|library|open-project(?:=|$)|stop-project(?:=|$))/;
function allowed({argv,env,platform,resourcesPath,exists=fs.existsSync}){
 if(argv.some(value=>toolFlags.test(value)))return false;
 if(env.APPDOCK_EMBEDDED_SPEC&&path.isAbsolute(env.APPDOCK_EMBEDDED_SPEC)&&exists(env.APPDOCK_EMBEDDED_SPEC))return true;
 return platform==='darwin'&&exists(path.join(resourcesPath,'make-app-project.json'));
}
function start(){
 const {app,dialog}=require('electron');
 if(!allowed({argv:process.argv.slice(1),env:process.env,platform:process.platform,resourcesPath:process.resourcesPath})){
  app.whenReady().then(()=>{dialog.showErrorBox('Open your exported app','This file is the app receiver. Open the finished app file created by Unsloppable.io.');app.quit();});return;
 }
 require('./main.cjs');
}
module.exports={allowed,start};
