const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      nodeIntegration: true
    }
  });
  win.loadURL('http://localhost:8000'); // Laravel frontend
}

app.whenReady().then(createWindow);
