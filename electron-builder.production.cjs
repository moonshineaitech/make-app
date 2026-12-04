// Deliberately fail closed when a publisher certificate is unavailable.
const build=require('./electron-builder.config.cjs');
module.exports={...build,forceCodeSigning:true,win:{...build.win,signExecutable:true}};
