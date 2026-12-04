const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('appSettings', Object.freeze({
  info: () => ipcRenderer.invoke('recipient-settings', 'info'),
  save: payload => ipcRenderer.invoke('recipient-settings', 'save', payload),
  reset: () => ipcRenderer.invoke('recipient-settings', 'reset'),
  cancel: () => ipcRenderer.invoke('recipient-settings', 'cancel')
}));
