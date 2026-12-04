const fs=require('node:fs/promises'),path=require('node:path');
async function readIgnoreList(root){
 const file=path.join(root,'.gitignore');let handle;
 try{
  const stat=await fs.stat(file);if(!stat.isFile())throw Error('The project ignore list must be a regular file.');
  const limit=1024*1024;if(stat.size>limit)throw Error('The project ignore list exceeds the 1 MB inspection limit. Choose a smaller project or reduce its ignore list.');
  handle=await fs.open(file,'r');const bytes=Buffer.alloc(limit+1);let length=0;
  while(length<bytes.length){const result=await handle.read(bytes,length,bytes.length-length,length);if(!result.bytesRead)break;length+=result.bytesRead;}
  if(length>limit)throw Error('The project ignore list exceeds the 1 MB inspection limit.');
  return bytes.subarray(0,length).toString('utf8');
 }catch(error){if(error.code==='ENOENT')return'';throw error;}finally{await handle?.close();}
}
const skipped=new Set(['.git','.hg','.svn','.cache','.turbo','.vercel','.wrangler','.pnpm-store','.data','.appdock','.tools','.agents','.codex','.claude','.cursor','.canvas','.godot','__pycache__','.venv','venv','coverage','test-results','playwright-report']);
async function filter(file,relative,mapping){if(mapping.prefix!=='project'&&mapping.role!=='dependency')return path.basename(file)!=='installed.json';const parts=relative.split(path.sep),name=path.basename(file);if(parts.some(p=>skipped.has(p)))return false;if(/^\.env(?:\.|$)/i.test(name))return false;if(/^(?:\.npmrc|\.netrc|\.pypirc|credentials(?:\.json)?|id_rsa|id_ed25519)$/i.test(name)||/\.(?:pem|key|pfx|p12)$/i.test(name))return !(await fs.lstat(file)).isFile();return true;}
async function ignoredOutputs(record){const lines=(await readIgnoreList(record.root)).split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('#')),runtime=JSON.stringify([record.plan?.run,record.plan?.services]),workspaces=record.workspaceFolders||[],excluded=new Set();for(const name of ['release','public-release','work','outputs']){const ignored=lines.some(line=>new RegExp('^/?'+name+'(?:/|/\\*\\*|/\\*)?$').test(line));const kept=lines.some(line=>line.startsWith('!'+name)||line.startsWith('!/'+name));const referenced=new RegExp('(?:^|[\\\\/}:"\\s])'+name+'[\\\\/]').test(runtime)||workspaces.some(w=>w.split(/[\\/]/)[0]===name);if(ignored&&!kept&&!referenced&&(await fs.stat(path.join(record.root,name)).catch(()=>null))?.isDirectory())excluded.add(name);}return excluded;}
module.exports={filter,ignoredOutputs};
