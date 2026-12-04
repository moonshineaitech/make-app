const path = require('node:path');
const { trustedDocument } = require('./ipc-origin.cjs');
const { dialog } = require('electron');
function create({ app, BrowserWindow, ipcMain, record, store, effective, windowOptions, lockSession }) {
  let active;
  const document = path.join(__dirname, 'ui/recipient-settings.html');
  ipcMain.handle('recipient-settings', async (event, method, payload) => {
    const current = active;
    if (!current || !await trustedDocument(event, current.win.webContents, document)) throw Error('Unauthorized app settings request.');
    if (method === 'info') {
      try { return { name: record.name, requiredToOpen: current.required, ...await store.state(record, await effective()) }; }
      catch { return { name: record.name, unreadable: true }; }
    }
    if (method === 'cancel') { current.win.close(); return { cancelled: true }; }
    if (!['save', 'reset'].includes(method)) throw Error('Unknown app settings operation.');
    if (current.busy || current.finishing) throw Error('Settings are already being saved.');
    current.busy = true;
    try {
      if (method === 'reset') {
        const choice = await dialog.showMessageBox(current.win, { type: 'warning', title: 'Reset saved settings',
          message: 'Reset this app’s saved settings?', detail: 'The previous settings file is kept in this app’s private profile. Enter your values again. Your app data and saved work are not changed.',
          buttons: ['Cancel', 'Reset settings'], defaultId: 0, cancelId: 0 });
        return choice.response === 1 ? await store.reset() : { cancelled: true };
      }
      const result = await store.save(record, payload);
      const state = await store.state(record, await effective()), missing = state.fields.filter(field => field.required && !field.configured).map(field => field.name);
      if (missing.length) return { ...result, complete: false, missing };
      current.finishing = true;
      setImmediate(() => {
        if (active !== current) return;
        active = undefined; current.resolve(true); current.win.destroy();
      });
      return { ...result, complete: true };
    } finally { current.busy = false; }
  });
  function open({ required = false } = {}) {
    if (active) { active.win.show(); active.win.focus(); return active.promise; }
    const win = new BrowserWindow({ ...windowOptions({ width: 620, height: 670, minWidth: 360, minHeight: 320 }),
      title: record.name + ' — App settings', autoHideMenuBar: true, show: false,
      webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, preload: path.join(__dirname, 'recipient-preload.cjs') } });
    let resolve;
    const promise = new Promise(done => { resolve = done; });
    const current = active = { win, promise, resolve, required, busy: false };
    win.on('close', event => { if (current.busy || current.finishing) event.preventDefault(); });
    lockSession(win.webContents.session);
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    win.webContents.on('will-navigate', event => event.preventDefault());
    win.on('closed', () => { if (active === current) active = undefined; resolve(false); });
    win.loadFile(document).then(() => { if (!win.isDestroyed()) win.show(); }).catch(() => { win.destroy(); resolve(false); });
    return promise;
  }
  app.on('before-quit', () => { if (active) active.win.destroy(); });
  return { open, get window() { return active?.win; } };
}
module.exports = { create };
