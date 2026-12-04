const $ = id => document.getElementById(id);
let fields = [], busy = false;
function status(message, error = false) { $('settings-status').textContent = message; $('settings-status').dataset.error = String(error); }
async function ready() {
  const info = await appSettings.info();
  $('name').textContent = info.name;
  document.title = info.name + ' — App settings';
  $('settings-locked').hidden = !info.unreadable;
  $('settings-form').hidden = !!info.unreadable;
  if (info.unreadable) { $('intro').textContent = 'Your saved work is still separate from these connection settings.'; return; }
  fields = info.fields;
  $('intro').textContent = info.requiredToOpen ? 'Add the required settings to open this app. Use your own account or service values.' :
    'Update this app’s connection settings. Saving restarts this app; save your work in the app first.';
  $('save').textContent = info.requiredToOpen ? 'Save and open app' : 'Save and restart app';
  const host = $('settings-fields');
  host.replaceChildren();
  for (const [index, field] of fields.entries()) {
    const label = document.createElement('label'); label.className = 'setting'; label.htmlFor = 'setting-' + index;
    const name = document.createElement('span'); name.className = 'setting-name'; name.textContent = field.name + (field.required ? ' · Required' : ' · Optional');
    const row = document.createElement('div'); row.className = 'setting-row';
    const input = document.createElement('input'); input.id = label.htmlFor; input.type = 'password'; input.autocomplete = 'off';
    input.spellcheck = false; input.maxLength = 16384; input.dataset.name = field.name;
    input.placeholder = field.configured ? 'Already provided — leave blank to keep' : 'Enter a value';
    input.required = field.required && !field.configured;
    const reveal = document.createElement('button'); reveal.type = 'button'; reveal.textContent = 'Show'; reveal.setAttribute('aria-label', 'Show ' + field.name); reveal.setAttribute('aria-pressed', 'false');
    reveal.onclick = () => { const show = input.type === 'password'; input.type = show ? 'text' : 'password'; reveal.textContent = show ? 'Hide' : 'Show'; reveal.setAttribute('aria-pressed', String(show)); reveal.setAttribute('aria-label', (show ? 'Hide ' : 'Show ') + field.name); };
    row.append(input, reveal); label.append(name, row);
    const hint = document.createElement('span'); hint.id = 'setting-hint-' + index; hint.className = 'setting-hint';
    hint.textContent = field.configured ? 'A value is already available on this computer.' : field.required ? 'Needed before this app can start.' : 'Named by the project’s example settings; your app may not need it.';
    input.setAttribute('aria-describedby', hint.id); label.append(hint); host.append(label);
    if (field.configured) {
      const remove = document.createElement('label'); remove.className = 'remove';
      const check = document.createElement('input'); check.type = 'checkbox'; check.dataset.remove = field.name;
      const text = document.createElement('span'); text.textContent = 'Remove saved or session value for ' + field.name;
      check.onchange = () => { input.disabled = check.checked; if (check.checked) input.value = ''; };
      remove.append(check, text); host.append(remove);
    }
  }
  $('empty').hidden = fields.length !== 0;
  $('remember').disabled = !info.rememberAvailable;
  $('remember').checked = info.rememberAvailable;
  $('storage-note').textContent = info.rememberAvailable ? 'Uncheck Remember to use entered values only until this app closes.' :
    'Secure credential storage is unavailable. Entered values will be used only for this session and will not be written as plaintext.';
  $('save').disabled = !fields.length;
  document.querySelector('input[required]')?.focus();
}
$('settings-form').onsubmit = async event => {
  event.preventDefault(); if (busy) return;
  const values = {}, remove = [];
  for (const input of document.querySelectorAll('input[data-name]')) if (!input.disabled && input.value !== '') values[input.dataset.name] = input.value;
  for (const input of document.querySelectorAll('input[data-remove]:checked')) remove.push(input.dataset.remove);
  busy = true; $('save').disabled = true; $('cancel').disabled = true; status('Saving settings…');
  try {
    const result = await appSettings.save({ values, remove, remember: $('remember').checked });
    for (const input of document.querySelectorAll('input[data-name]')) input.value = '';
    if (!result.complete) {
      const info = await appSettings.info();
      for (const field of info.fields) {
        const input = [...document.querySelectorAll('input[data-name]')].find(element => element.dataset.name === field.name);
        input.required = field.required && !field.configured;
        input.placeholder = field.configured ? 'Already provided — leave blank to keep' : 'Enter a value';
      }
      status('Still needed: ' + result.missing.join(', '), true);
    }
    else status('Settings saved. Opening your app…');
  } catch { status('Settings could not be saved. Check secure storage or choose session-only values, then try again.', true); }
  finally { busy = false; $('save').disabled = false; $('cancel').disabled = false; }
};
$('cancel').onclick = () => appSettings.cancel();
$('locked-cancel').onclick = () => appSettings.cancel();
$('reset').onclick = async () => {
  $('reset').disabled = true;
  try { const result = await appSettings.reset(); if (result.reset) { status('Previous settings retained. Enter your new values.'); await ready(); } }
  catch { $('locked-status').textContent = 'Settings could not be reset. The previous file was left untouched.'; }
  finally { $('reset').disabled = false; }
};
ready().catch(() => { status('Saved settings could not be read. Close this window and restore this app’s profile backup or enable its secure credential storage.', true); });
