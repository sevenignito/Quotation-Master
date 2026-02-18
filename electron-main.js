
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1366,
    height: 900,
    minWidth: 1200,
    minHeight: 800,
    show: false, // Prevents white flash while loading
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    title: "InnoVista Fabriconix Pro - Enterprise Estimator",
    backgroundColor: '#f8fafc'
  });

  win.loadFile('index.html');

  // Smooth appearance
  win.once('ready-to-show', () => {
    win.show();
  });

  // Remove menu for a clean application feel
  Menu.setApplicationMenu(null);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
