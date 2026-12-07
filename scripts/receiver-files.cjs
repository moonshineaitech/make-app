const fs=require('node:fs/promises'),path=require('node:path');
const uiFiles=['direct.html','direct.js','repair-panel.js','repair-panel.css','tool.html','tool.js','arguments.js','standalone.css','design.css','motion.css','motion.js','appearance.js','recipient-settings.html','recipient-settings.css','recipient-settings.js'];
async function prepare(root=path.resolve(__dirname,'..')){
 const destination=path.join(root,'work/receiver-ui');await fs.mkdir(destination,{recursive:true});
 for(const name of uiFiles){
  let text=await fs.readFile(path.join(root,'src/ui',name),'utf8');
  if(name.endsWith('.html'))text=text.replace(/<link\b[^>]*href="studio-themes\.css"[^>]*>/g,'').replace(/<script src="studio-themes\.js"><\/script>/g,'');
  if(name==='standalone.css')text=text.replace("@import 'aero.css';",'');
  await fs.writeFile(path.join(destination,name),text);
 }
 return destination;
}
module.exports={prepare,uiFiles};
