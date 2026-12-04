const {build}=require('./package.json');
const platform=process.platform;
const receiverResource={from:require('./src/receiver-template.cjs').readyRoot(__dirname),to:'receiver'};
module.exports={...build,extraMetadata:{appdockRole:'creator',appdockReceiverRequired:true},afterPack:async context=>{if(process.platform!=='win32')await require('./scripts/prepare-terminal.cjs').prepare(require('node:path').join(context.appOutDir,process.platform==='darwin'?context.packager.appInfo.productFilename+'.app/Contents/Resources':'resources','app.asar.unpacked/node_modules/node-pty'));},win:{...build.win,target:['portable']},npmRebuild:platform!=='win32',
 extraResources:[...(platform==='darwin'?[]:platform==='linux'?[{from:`native/bin/appdock-launcher-linux-${process.arch}`,to:'bin/appdock-launcher'},{from:'native/bin/RUST-STANDARD-LIBRARY-NOTICES.html',to:'bin/RUST-STANDARD-LIBRARY-NOTICES.html'},{from:'native/bin/licenses',to:'bin/licenses'}]:build.extraResources),receiverResource],
 mac:{...build.mac,icon:'src/brand/unsloppable.icns',target:['zip'],artifactName:'Unsloppable-${version}-macOS-${arch}.${ext}',identity:null},
 linux:{...build.linux,icon:'src/pwa-icons/icon-512.png',target:['AppImage'],artifactName:'Unsloppable-${version}-Linux-'+process.arch+'.${ext}'}};
