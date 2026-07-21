const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
    // PDF export
    exportPdf: () => ipcRenderer.invoke('export-pdf'),

    // Clear all data
    clearAllData: () => ipcRenderer.invoke('clear-all-data'),

    // Listen for menu actions
    onExportPdf: (callback) => ipcRenderer.on('export-pdf', callback),
    onClearAllData: (callback) => ipcRenderer.on('clear-all-data', callback),

    // Remove listeners
    removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel)
});
