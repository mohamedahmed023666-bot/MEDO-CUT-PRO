const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('medocut', {
  getPathForFile: (file) => webUtils.getPathForFile(file),
  exportTimeline: (project) => ipcRenderer.invoke('medocut:export', project)
});
