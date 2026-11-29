const fs=require('node:fs/promises'),path=require('node:path');
async function environment(record,userData){if(!record.portable)return{};const directory=path.join(userData,'app-data');await fs.mkdir(directory,{recursive:true,mode:0o700});const stat=await fs.lstat(directory);if(!stat.isDirectory()||stat.isSymbolicLink())throw Error('The app data folder is redirected.');return{MAKE_APP_DATA_DIR:directory,APPDOCK_APP_DATA:directory};}
module.exports={environment};
