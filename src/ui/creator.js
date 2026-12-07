const $ = id => document.getElementById(id);
const api = window.makeApp;
let selected, busy = false, sequence = 0, timer, nameEdited = false, platform, completed, busyOperation,targetPlatform,targetArch,projectsRevision=0,codexProjects=[],inspectionError='',cancelling=false;
let identityUpdate,identityUpdateContext;const updateContext=()=>JSON.stringify([$('source').value,$('entry').value]);
let compression="balanced";try{const saved=localStorage.getItem("make-app-export-compression");if(["balanced","fast","compact"].includes(saved))compression=saved;}catch{}
let zip=false;try{zip=localStorage.getItem("make-app-export-zip")==="true";}catch{}
let remembered=[];try{const rows=JSON.parse(localStorage.getItem('make-app-project-folders')||'[]');if(Array.isArray(rows))remembered=rows.filter(p=>typeof p?.path==='string'&&p.path.length<8192&&typeof p.name==='string').slice(0,12);}catch{}
const format = () => document.querySelector('input[name="format"]:checked').value;
function destination(){if(!platform)return null;const target=platform.targets?.find(t=>t.platform===targetPlatform&&t.arch===targetArch)||platform;return{...target,buildable:target.platform===platform.platform&&target.arch===platform.arch};}
function snapshot(){return{selected,busy,platform,target:destination(),completed,projectsRevision,format:format(),compression,zip,identityUpdate,source:$('source').value,name:$('name').value,phase:document.body.dataset.phase,ready:eligible(),inspectionError};}
const phase = value => { document.body.dataset.phase = value; };
function eligible() {
  return !!selected && !selected.selection && (format() === 'web' ? selected.webAvailable : selected.configured !== false && selected.standalone?.supported!==false && platform?.supported && destination()?.buildable);
}
function render() {
  const web = format() === 'web';
  const target=destination();if(platform){$('desktop-label').textContent=(target?.name||platform.name)+' app';$('desktop-description').textContent=(target?.extension||platform.extension)+' · '+(target?.cpu||platform.arch);}
  $('make').disabled = busy;
  $('make').dataset.ready = String(eligible());
  $('make-label').textContent = busy ? (busyOperation==='identity'?'Choosing previous app…':busyOperation==='starter'?'Preparing example…':busyOperation==='open'?'Opening…':busyOperation==='check'?'Checking app…':busyOperation==='locate'?'Finding app…':busyOperation==='download'?'Downloading…':web ? 'Exporting…' : 'Creating…') : completed&&!api.preview&&!web?'Open app':web ? 'Export web app' : 'Create app';
  $('make').querySelector('.icon').className = 'icon ' + (busy ? 'i-loader' : 'i-arrow');
  $('web-hint').hidden = !web;
  $('web-hint').textContent = web && selected && !selected.webAvailable
    ? 'No static build found. Build the frontend first, then choose its folder. Backend services need their own host.'
    : 'Uses an existing static web build. Backend services need their own host.';
  $('scope').textContent = web
    ? 'Exports public static assets to a new folder. Host it over HTTPS to open or install it on your devices.'
    : 'Includes the project, dependencies and runtime. Move or share the finished app. Build steps may run while packaging.';
  $('review-heading').textContent = web ? 'Ready for a smaller screen.' : 'Ready to take with you.';
  $('fact-copy').textContent = web ? 'Static assets only' : 'Bundled snapshot';
  $('fact-setup').textContent = web ? 'HTTPS hosting' : 'Included in the app';
  $('download-created').hidden=!completed||format()==='web';$('download-created').disabled=busy||!!api.preview;$('download-created-label').textContent=api.preview?'Desktop download only':(completed?.zipRequested||platform?.platform==='darwin')?'Download app ZIP':'Download '+(platform?.extension||'app');$('download-created').title=api.preview?'The browser preview does not create downloadable files.':'Save this generated app file to Downloads. You choose where to upload it.';const name = $('name').value.trim();
  $('output-name').textContent = completed?.executable?.split(/[\\/]/).at(-1) || (name ? name + (web ? ' · web export' : target?.extension || platform?.extension || '') : 'Your next app');
  $('output-caption').textContent = web ? 'Export to a folder of your choice' : api.preview?'Desktop app · browser preview':completed?.savedToDesktop?'Saved on your Desktop':completed?'Saved app · use Show file to find it':$('ask-save').checked?'Choose a save location':'Saves to Desktop automatically';
  $('ask-save').closest('.save-choice').hidden=web||!!api.preview;
  window.dispatchEvent(new Event('make-app:render'));
  window.dispatchEvent(new CustomEvent('make-app:state',{detail:snapshot()}));
}
function setBusy(value,operation='create') {
  busy = value;busyOperation=operation;
  document.querySelectorAll('#creator-form input,#creator-form select,#browse,#entry,#ask-save').forEach(input => { input.disabled = value; });
  $('cancel').hidden = !value||operation==='open'; $('cancel').disabled = false;
  $('busy-progress').hidden = !value||operation==='open';
  document.querySelector('main').setAttribute('aria-busy', String(value));
  render();
}
function status(text, error = false) {
  $('status').textContent = text;
  $('status').setAttribute('role', error ? 'alert' : 'status');
  if (error) { phase('error'); $('status').focus(); }
}
function clearResult() {
  completed=null;status(''); $('reveal').hidden = true; $('progress').hidden = true;
  $('progress').open = false; $('log').textContent = '';
}
async function inspect() {
  if(identityUpdateContext!==undefined&&identityUpdateContext!==updateContext()){identityUpdate=undefined;identityUpdateContext=undefined;}
  const request = ++sequence;
  selected = null; inspectionError=''; clearResult(); render();
  $('facts').hidden = true; $('requirements').textContent = ''; $('credentials').textContent = '';$('subproject-area').hidden=true;
  $('source').removeAttribute('aria-invalid');
  if (!$('source').value.trim()) {
    phase('idle'); $('entry-area').hidden = true; $('detected').textContent = 'Setup is detected automatically.'; return;
  }
  phase('checking'); $('detection-icon').className = 'icon i-loader'; $('detected').textContent = 'Reading your project…';
  try {
    const result = await api.inspect({ source: $('source').value, target: $('entry').value || undefined });
    if (request !== sequence) return;
    selected = result;
    $('subproject-area').hidden=!result.selection||!result.candidates?.length;$('subproject').replaceChildren(new Option('Choose a project in this workspace',''));for(const candidate of result.candidates||[])$('subproject').append(new Option(candidate.name||candidate.label,candidate.path));
    $('detection-icon').className = 'icon ' + (result.selection || result.configured === false ? 'i-help' : 'i-circle-check');
    $('detected').textContent = result.message || result.label || 'Project detected';
    $('entry-area').hidden = !result.targets?.length || result.targets.length === 1;
    const previous = $('entry').value;
    $('entry').replaceChildren(new Option('Choose an entry point', ''));
    for (const target of result.targets || []) $('entry').append(new Option(target.label, target.id));
    $('entry').value = result.selectedTarget || previous;
    if (!nameEdited) $('name').value = result.name || '';
    $('facts').hidden = false; $('fact-kind').textContent = result.label || result.mode;
    $('requirements').textContent = result.standalone?.supported===false?result.standalone.reason:result.requirements?.length?'Uses '+result.requirements.join(' and ')+'. Prepared and bundled when you create the app.':'';
    $('credentials').textContent = result.requiredEnvironment?.length ? 'Required project settings: ' + result.requiredEnvironment.join(', ') : '';
    if(result.preflight?.summary)$('requirements').textContent+=($('requirements').textContent?' ':'')+result.preflight.summary;
    if(!api.preview&&!result.selection&&result.configured!==false)try{localStorage.setItem('make-app-last-project',$('source').value);}catch{}
    if(!api.preview&&!result.selection&&result.configured!==false){remembered=[{path:$('source').value,name:result.name||$('source').value},...remembered.filter(p=>p.path!==$('source').value)].slice(0,12);try{localStorage.setItem('make-app-project-folders',JSON.stringify(remembered));}catch{}drawProjects();}
    phase('ready'); render();
  } catch (error) {
    if (request !== sequence) return;
    selected = null; inspectionError=error.message; phase('error'); $('source').setAttribute('aria-invalid', 'true');
    $('detection-icon').className = 'icon i-help'; $('detected').textContent = error.message;
    $('facts').hidden = true; $('entry-area').hidden = true; render();
    if(!api.preview)try{if(localStorage.getItem('make-app-last-project')===$('source').value)localStorage.removeItem('make-app-last-project');}catch{}
  }
}
async function openSource(source) {
  if (!source || busy) return;
  clearTimeout(timer); sequence++; $('source').value = source; $('entry').value = ''; nameEdited = false;
  $('saved').value = [...$('saved').options].some(option => option.value === source) ? source : '';
  await inspect();
}
api.capabilities().then(value => {
  platform = value;targetPlatform=value.platform;targetArch=value.arch; $('platform').textContent = value.name + (api.preview ? ' · preview' : ' · ' + value.arch);
  $('desktop-label').textContent = value.name + ' app';
  $('desktop-description').textContent = value.extension + ' · opens on this computer'; render();
}).catch(error => status(error.message, true));
function drawProjects(){const value=$('saved').value;$('saved').replaceChildren(new Option('Select a project',''));const rows=[...codexProjects,...remembered.filter(p=>!codexProjects.some(c=>c.path===p.path))];for(const p of rows)$('saved').append(new Option(p.name,p.path));if(!rows.length)$('saved').firstElementChild.textContent='No saved projects yet — browse a folder';$('saved').value=rows.some(p=>p.path===value)?value:rows.some(p=>p.path===$('source').value)?$('source').value:'';projectsRevision++;}
async function refreshProjects(){codexProjects=await api.projects();drawProjects();render();return codexProjects.length;}
refreshProjects().catch(()=>{drawProjects();render();});
$('browse').onclick = async () => { if(busy)return;try { await openSource(await api.choose()); } catch (error) { status(error.message, true); } };
$('saved').onchange = () => openSource($('saved').value);
$('source').onchange = () => { clearTimeout(timer); $('entry').value = ''; nameEdited = false; inspect(); };
$('source').oninput = () => {
  clearTimeout(timer); ++sequence; identityUpdate=undefined;identityUpdateContext=undefined;selected = null; inspectionError=''; clearResult(); phase('idle'); render();
  $('saved').value = ''; $('facts').hidden = true; $('source').removeAttribute('aria-invalid');
  $('detection-icon').className = 'icon i-code'; $('detected').textContent = 'Setup is detected automatically.';
  timer = setTimeout(() => { $('entry').value = ''; nameEdited = false; inspect(); }, 300);
};
$('entry').onchange = inspect;
$('subproject').onchange=()=>{const path=$('subproject').value;if(selected?.candidates?.some(c=>c.path===path))openSource(path);};
$('name').oninput = () => { nameEdited = true; clearResult();phase(selected?'ready':'idle');render(); };
$('ask-save').onchange=()=>{clearResult();phase(selected?'ready':'idle');render();};
for (const input of document.querySelectorAll('input[name="format"]')) input.onchange = () => { clearResult(); phase(selected ? 'ready' : 'idle'); render(); };
$('creator-form').onsubmit = async event => {
  event.preventDefault(); if (busy) return;
  if(!eligible()){window.makeAppReadiness.open(snapshot());return;}
  if(completed&&!api.preview&&format()!=='web'){
    setBusy(true,'open');status('Opening '+completed.name+'…');
    try{await api.openCreated();status(completed.name+' is opening. You can close Unsloppable.io.');}
    catch(error){status(error.message,true);setBusy(false);window.makeAppReadiness.failure(snapshot(),error,'open');}finally{if(busy)setBusy(false);}return;
  }
  clearResult(); cancelling=false;let creationFailure;setBusy(true); phase('creating'); status(format() === 'web' ? 'Exporting your web app…' : 'Making room for your next app…');
  try {
    const result = await api.make({ source: $('source').value, name: $('name').value, target: $('entry').value || undefined, format: format(),compression,zip:format()==='desktop'&&zip,...(format()==='desktop'&&identityUpdate?{previousExportToken:identityUpdate.token}:{}),askSave:$('ask-save').checked,targetPlatform:destination()?.platform,targetArch:destination()?.arch });
    if (result.cancelled) { phase('ready'); status('Creation cancelled. Your existing files are unchanged.'); return; }
    completed=result;phase('success');
    window.dispatchEvent(new CustomEvent('make-app:created',{detail:{...result,source:$('source').value,createdAt:Date.now()}}));
    const filename = result.executable?.split(/[\\/]/).at(-1) || result.name + '.' + result.format;
    status(result.preview ? 'Preview complete. Download Unsloppable.io to create this file on your computer.'
      : result.format === 'web' ? 'Web app exported. Host the folder over HTTPS to use it on your devices.' : filename + ' is ready'+(result.savedToDesktop?' on your Desktop':'')+'. Use Check launch before sharing, or click Open app to use it.');
    $('reveal-label').textContent = result.preview ? 'Get Unsloppable.io' : 'Show saved app'; $('reveal').hidden = false;
    const sourceReview=window.makeAppSourceReview.describe(result.sourceReview);if(sourceReview?.notice)status($('status').textContent+' '+sourceReview.label+'. Open Export for details.');
    if(result.historyWarning)status($('status').textContent+' '+result.historyWarning);if(result.archiveWarning)status($('status').textContent+' '+result.archiveWarning,true);else if(result.zipCreated)status($('status').textContent+' A sharing ZIP was saved beside the app. Recipients extract it first.');
  } catch (error) { if(cancelling){phase('ready');status('Creation cancelled. Your existing files are unchanged.');}else{status(error.message,true);creationFailure=error;} }
  finally { setBusy(false);if(creationFailure)window.makeAppReadiness.failure(snapshot(),creationFailure); }
};
$('cancel').onclick = async () => {
  cancelling=true;$('cancel').disabled = true; status(busyOperation==='download'?'Cancelling download…':'Cancelling creation…');
  try { await api.cancel(); } catch (error) { cancelling=false;$('cancel').disabled = false; status(error.message, true); }
};
api.onProgress(text => { $('progress').hidden = false; $('log').textContent = ($('log').textContent + text).slice(-12000);window.dispatchEvent(new Event('make-app:progress')); });
async function downloadApp(id){if(busy)throw Error('Finish or cancel the current operation first.');cancelling=false;setBusy(true,'download');status('Saving your generated app file to Downloads…');try{const result=id?await api.downloadOutput(id):await api.downloadCreated();status(result.name+' is in Downloads. Upload this file yourself to Gumroad or your site.');window.dispatchEvent(new CustomEvent('make-app:downloaded',{detail:result}));if(result.historyWarning)status($('status').textContent+' '+result.historyWarning);if(result.archiveWarning)status($('status').textContent+' '+result.archiveWarning,true);else if(result.zipCreated)status($('status').textContent+' A sharing ZIP was saved beside the app. Recipients extract it first.');return result;}catch(error){status(cancelling?'Download cancelled. Your original app is unchanged.':error.message,!cancelling);throw error;}finally{setBusy(false);}}
 $('download-created').onclick=()=>downloadApp().catch(()=>{});
 $('reveal').onclick = () => api.reveal().catch(error => status(error.message, true));
api.initial().then(source=>{if(!source&&!api.preview)try{source=localStorage.getItem('make-app-last-project');}catch{}return openSource(source);}).catch(error => status(error.message, true)); api.onSource(openSource);
phase('idle'); render();
window.addEventListener('make-app:open-project',event=>openSource(event.detail?.path));
window.makeAppCreator=Object.freeze({async choosePreviousApp(){if(busy)throw Error('Finish or cancel the current operation first.');if(!eligible()||format()!=='desktop')throw Error('Choose a runnable desktop project first.');const context=updateContext();setBusy(true,'identity');try{const result=await api.choosePreviousApp({source:$('source').value,target:$('entry').value||undefined});if(!result.cancelled&&context===updateContext()){identityUpdate=result;identityUpdateContext=context;clearResult();phase('ready');status('The next app will keep '+result.name+'’s identity and saved-data location.');}return result;}finally{setBusy(false);}},async clearPreviousApp(){if(busy)throw Error('Finish or cancel the current operation first.');await api.clearPreviousApp();identityUpdate=undefined;identityUpdateContext=undefined;clearResult();phase(selected?'ready':'idle');render();},async createStarter(id){if(busy)throw Error("Finish or cancel the current operation first.");setBusy(true,"starter");status("Preparing your editable example…");let result;try{result=await api.createStarter(id);}finally{setBusy(false);}await openSource(result.source);status(result.reused?"Your existing "+result.name+" project is selected. Your edits are unchanged. Click Create app.":result.name+" is ready to edit in Documents → Make App Starter Projects. Click Create app to make its finished file.");return result;},downloadOutput:downloadApp,async locateOutput(id){if(busy)throw Error('Finish or cancel the current operation first.');setBusy(true,'locate');try{const result=await api.locateOutput(id);if(!result.cancelled){if(completed?.executable===result.previousExecutable){completed={...completed,executable:result.row.executable,savedToDesktop:false};status(result.row.name+' was found. Click Open app to use it.');}window.dispatchEvent(new CustomEvent('make-app:output-located',{detail:result}));}return result;}finally{setBusy(false);}},async checkOutput(id){if(busy)throw Error('Finish or cancel the current operation first.');setBusy(true,'check');try{const result=await api.checkOutput(id);if(completed&&(!id||completed.exportId===id)){completed.localCheck=result.status;render();}return result;}finally{setBusy(false);}},state:snapshot,refreshProjects,setZip(value){if(busy)return;zip=value===true;try{localStorage.setItem("make-app-export-zip",String(zip));}catch{}clearResult();phase(selected?"ready":"idle");render();},setCompression(value){if(busy)return;if(!["balanced","fast","compact"].includes(value))throw Error("Choose a listed compression option.");if(compression===value)return;compression=value;try{localStorage.setItem("make-app-export-compression",value);}catch{}clearResult();phase(selected?"ready":"idle");render();},selectTarget(os,arch){if(busy)return;const choice=platform?.targets?.find(t=>t.platform===os&&t.arch===arch);if(!choice)throw Error('Unsupported desktop target.');if(targetPlatform===os&&targetArch===arch)return;targetPlatform=os;targetArch=arch;clearResult();phase(selected?"ready":"idle");render();},useFormat(value){if(busy||!['desktop','web'].includes(value)||format()===value)return;const input=document.querySelector('input[name=format][value='+value+']');input.checked=true;input.dispatchEvent(new Event('change'));},async chooseFile(){if(busy)return false;const source=await api.choose('file');if(!source)return false;await openSource(source);return true;},async recreate(){if(busy)return;clearResult();await inspect();if(eligible())$('creator-form').requestSubmit();},async another(){if(busy)return false;const source=await api.choose();if(!source)return false;await openSource(source);return true;}});
$('copy-output').onclick=async()=>{try{if(api.copyText)await api.copyText(completed.executable);else await navigator.clipboard.writeText(completed.executable);status('Saved app path copied.');}catch{status('Copy the saved path from Recent apps.');}};
$('another-app').onclick=async()=>{try{if(await window.makeAppCreator.another())window.makeAppWorkflow.close();}catch(e){status(e.message,true);}};
