// macOS uses one application menu; Windows and Linux use the window menu.
function project({ Menu, win, name, settings, reload, revoke, quit, platform = process.platform }) {
  const submenu = [
    ...(settings ? [{ label: 'App settings…', accelerator: 'CmdOrCtrl+,', click: settings }, { type: 'separator' }] : []),
    { label: 'Reload', click: reload },
    { label: 'Revoke native permissions', click: revoke },
    { type: 'separator' },
    { label: 'Quit app', click: quit }
  ];
  const menu = Menu.buildFromTemplate([{ label: name, submenu },
    ...(platform === 'darwin' ? [{ role: 'editMenu' }, { role: 'windowMenu' }] : [])]);
  if (platform === 'darwin') {
    Menu.setApplicationMenu(menu);
    win.on('focus', () => Menu.setApplicationMenu(menu));
  } else win.setMenu(menu);
  return menu;
}
module.exports = { project };
