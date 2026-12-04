// Native format encoding only; the transparent image-generated master is unchanged.
const {app,nativeImage}=require('electron'),fs=require('node:fs'),path=require('node:path');
const repo=path.resolve(__dirname,'..'),kit=path.resolve(process.argv[2]||path.join(repo,'work/brand-icons'));
app.disableHardwareAcceleration();
app.whenReady().then(()=>{
 const master=path.join(repo,'src/brand/unsloppable-master.png'),im=nativeImage.createFromPath(master);if(im.isEmpty())throw Error('Missing logo master');
 const png=size=>im.resize({width:size,height:size,quality:'best'}).toPNG();
 for(const folder of ['Windows','macOS','Linux','Web'])fs.mkdirSync(path.join(kit,folder),{recursive:true});
 for(const size of [16,24,32,48,64,128,256,512,1024])fs.writeFileSync(path.join(kit,'Linux',`unsloppable-${size}.png`),png(size));
 const sizes=[16,24,32,48,64,128,256],parts=sizes.map(png),head=Buffer.alloc(6+16*sizes.length);head.writeUInt16LE(1,2);head.writeUInt16LE(sizes.length,4);let offset=head.length;
 sizes.forEach((s,i)=>{const p=6+i*16;head[p]=s===256?0:s;head[p+1]=head[p];head.writeUInt16LE(1,p+4);head.writeUInt16LE(32,p+6);head.writeUInt32LE(parts[i].length,p+8);head.writeUInt32LE(offset,p+12);offset+=parts[i].length;});
 const ico=Buffer.concat([head,...parts]);fs.writeFileSync(path.join(repo,'src/icon.ico'),ico);fs.writeFileSync(path.join(kit,'Windows/Unsloppable.ico'),ico);
 const chunks=[['icp4',16],['icp5',32],['icp6',64],['ic07',128],['ic08',256],['ic09',512],['ic10',1024]].map(([tag,size])=>{const bytes=png(size),h=Buffer.alloc(8);h.write(tag);h.writeUInt32BE(bytes.length+8,4);return Buffer.concat([h,bytes]);});const ih=Buffer.alloc(8);ih.write('icns');ih.writeUInt32BE(8+chunks.reduce((n,c)=>n+c.length,0),4);const icns=Buffer.concat([ih,...chunks]);fs.writeFileSync(path.join(repo,'src/brand/unsloppable.icns'),icns);fs.writeFileSync(path.join(kit,'macOS/Unsloppable.icns'),icns);
 for(const target of ['src/icon.png','src/ui/assets/brand.png','integrations/codex/assets/icon.png'])fs.writeFileSync(path.join(repo,target),png(512));
 for(const size of [180,192,512]){fs.writeFileSync(path.join(repo,`src/pwa-icons/icon-${size}.png`),png(size));fs.writeFileSync(path.join(kit,'Web',`icon-${size}.png`),png(size));}
 fs.copyFileSync(master,path.join(kit,'Unsloppable-master.png'));
 console.log(JSON.stringify({master:im.getSize(),icoSizes:sizes,icnsSizes:[16,32,64,128,256,512,1024],alphaPreserved:true}));app.exit(0);
}).catch(e=>{console.error(e);app.exit(1)});
