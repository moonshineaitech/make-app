const {build}=require('./package.json'),base=require('./electron-builder.config.cjs');
module.exports={...base,extraMetadata:{appdockRole:'receiver',appdockReceiverRequired:false,main:'src/receiver-main.cjs'},
 directories:{output:'release/receiver-build'},files:['src/**/*.cjs','src/icon.png','src/icon.ico','package.json','LICENSE','THIRD_PARTY_NOTICES.md',
 {from:'work/receiver-ui',to:'src/ui'},{from:'src/ui/assets/fonts',to:'src/ui/assets/fonts'},{from:'src/ui/assets/licenses',to:'src/ui/assets/licenses'},'!**/*.pdb'],
 extraResources:process.platform==='win32'?build.extraResources.filter(item=>['bin/appdock-process.exe','bin/RUST-STANDARD-LIBRARY-NOTICES.html','bin/licenses'].includes(item.to)):[],
 portable:{...build.portable,artifactName:'Unsloppable-Receiver-'+require('./package.json').version+'-Windows.exe'},
 linux:{...base.linux,artifactName:'Unsloppable-Receiver-'+require('./package.json').version+'-Linux-'+process.arch+'.${ext}'}};
