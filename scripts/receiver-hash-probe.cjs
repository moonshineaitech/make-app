const {app}=require('electron'),fs=require('original-fs').promises,path=require('node:path');
const directory=process.argv.find(value=>value.startsWith('--root='))?.slice(7);
if(!directory||!path.isAbsolute(directory))throw Error('Provide an absolute receiver hash fixture path.');
app.disableHardwareAcceleration();app.setPath('userData',path.join(directory,'profile'));
setTimeout(()=>app.exit(1),30000).unref();
app.whenReady().then(async()=>{
 const expected=JSON.parse(await fs.readFile(path.join(directory,'expected.json'),'utf8')),actual=await require('../src/receiver-template.cjs').digest(path.join(directory,'Receiver.app'));
 const passed=actual.sha256===expected.sha256&&actual.bytes===expected.bytes&&actual.entries===expected.entries;
 await fs.writeFile(path.join(directory,'result.json'),JSON.stringify({passed,actual},null,2)+'\n');app.exit(passed?0:1);
}).catch(error=>{console.error(error.message);app.exit(1)});
