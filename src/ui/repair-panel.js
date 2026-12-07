// Shared by every creator design and the standalone app's failure window.
(() => {
 function render(container,repair,copy){
  container.replaceChildren();container.hidden=!repair?.agentPrompt;if(container.hidden)return;
  const heading=document.createElement('h3');heading.textContent='Get this working locally';
  const cause=document.createElement('p');cause.textContent=(repair.confidence==='unknown'?'Cause not established. ':'Likely cause from the reported output. ')+(repair.likelyCause||'');
  const steps=document.createElement('ol');for(const step of repair.steps||[]){const li=document.createElement('li');li.textContent=step;steps.append(li);}
  const evidence=document.createElement('details'),summary=document.createElement('summary'),output=document.createElement('pre');summary.textContent='Evidence used';output.textContent=(repair.evidence||[]).join('\n');evidence.append(summary,output);
  const help=document.createElement('p');help.textContent='Open your original project in Codex, Claude Code, Cursor or your coding tool. Paste the repair prompt there. Review the redacted output before sharing it. Without editable source, send the reviewed report to the app’s author.';
  const button=document.createElement('button');button.type='button';button.className='button primary';button.textContent='Copy repair prompt';
  const notice=document.createElement('p');notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
  const details=document.createElement('details'),label=document.createElement('summary'),prompt=document.createElement('textarea');label.textContent='Review repair prompt';prompt.readOnly=true;prompt.rows=8;prompt.setAttribute('aria-label','Repair prompt for your coding tool');prompt.value=repair.agentPrompt;details.append(label,prompt);
  button.onclick=async()=>{try{await copy(repair.agentPrompt);notice.textContent='Copied. Paste into the coding tool with the original project open.';}catch{details.open=true;prompt.focus();prompt.select();notice.textContent='Copy the selected prompt below.';}};
  container.append(heading,cause,steps,evidence,help,button,notice,details);
 }
 window.makeAppRepair=Object.freeze({render});
})();
