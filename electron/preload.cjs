const { contextBridge, ipcRenderer } = require('electron');

const api = Object.freeze({
  getRuntimeInfo: () => ipcRenderer.invoke('deviant:get-runtime-info'),
});

contextBridge.exposeInMainWorld('deviant', api);
