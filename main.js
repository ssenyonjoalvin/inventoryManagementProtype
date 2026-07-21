const { app, BrowserWindow, Menu, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Keep a global reference of the window object
let mainWindow;

function createWindow() {
    // Create the browser window
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false,
            preload: path.join(__dirname, 'preload.js')
        },
        icon: path.join(__dirname, 'assets', 'icon.svg'),
        titleBarStyle: 'default',
        show: false // Don't show until ready
    });

    // Load the index.html file
    mainWindow.loadFile('index.html');

    // Show window when ready to prevent visual flash
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    // Open DevTools in development
    if (process.argv.includes('--dev')) {
        mainWindow.webContents.openDevTools();
    }

    // Handle window closed
    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    // Handle window close event
    mainWindow.on('close', (event) => {
        // You can add confirmation dialog here if needed
        // event.preventDefault();
        // dialog.showMessageBox(mainWindow, {
        //   type: 'question',
        //   buttons: ['Yes', 'No'],
        //   title: 'Confirm',
        //   message: 'Are you sure you want to quit?'
        // }).then((result) => {
        //   if (result.response === 0) {
        //     app.quit();
        //   }
        // });
    });
}

// Create menu template
const template = [
    {
        label: 'File',
        submenu: [
            {
                label: 'Export PDF',
                accelerator: 'CmdOrCtrl+E',
                click: () => {
                    mainWindow.webContents.send('export-pdf');
                }
            },
            {
                label: 'Clear All Data',
                accelerator: 'CmdOrCtrl+Shift+Delete',
                click: () => {
                    mainWindow.webContents.send('clear-all-data');
                }
            },
            { type: 'separator' },
            {
                label: 'Quit',
                accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
                click: () => {
                    app.quit();
                }
            }
        ]
    },
    {
        label: 'Edit',
        submenu: [
            { role: 'undo' },
            { role: 'redo' },
            { type: 'separator' },
            { role: 'cut' },
            { role: 'copy' },
            { role: 'paste' }
        ]
    },
    {
        label: 'View',
        submenu: [
            { role: 'reload' },
            { role: 'forceReload' },
            { role: 'toggleDevTools' },
            { type: 'separator' },
            { role: 'resetZoom' },
            { role: 'zoomIn' },
            { role: 'zoomOut' },
            { type: 'separator' },
            { role: 'togglefullscreen' }
        ]
    },
    {
        label: 'Window',
        submenu: [
            { role: 'minimize' },
            { role: 'close' }
        ]
    }
];

// Add help menu for macOS
if (process.platform === 'darwin') {
    template.push({
        label: 'Help',
        submenu: [
            {
                label: 'About DaWhite Inventory System',
                click: () => {
                    dialog.showMessageBox(mainWindow, {
                        type: 'info',
                        title: 'About',
                        message: 'DaWhite Inventory System',
                        detail: 'Version 1.0.0\nA desktop inventory management application.'
                    });
                }
            }
        ]
    });
}

// This method will be called when Electron has finished initialization
app.whenReady().then(() => {
    createWindow();

    // Build menu
    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);

    app.on('activate', () => {
        // On macOS it's common to re-create a window in the app when the
        // dock icon is clicked and there are no other windows open.
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// Security: Prevent new window creation (Electron 14+)
app.on('web-contents-created', (event, contents) => {
    contents.setWindowOpenHandler(() => ({ action: 'deny' }));
});

// Handle PDF export from renderer
ipcMain.handle('export-pdf', async () => {
    // This will be handled by the renderer process
    return true;
});

// Handle clear all data from renderer
ipcMain.handle('clear-all-data', async () => {
    // This will be handled by the renderer process
    return true;
});
