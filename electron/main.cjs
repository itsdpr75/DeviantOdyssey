const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('node:path');

const devServerUrl = process.env.DEVIANT_DEV_SERVER_URL;
let mainWindow = null;

function createMainWindow() {
  const window = new BrowserWindow({
    width: 1600,
    height: 900,
    minWidth: 960,
    minHeight: 540,
    show: false,
    backgroundColor: '#05090b',
    title: 'Deviant Odyssey',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: !app.isPackaged,
    },
  });

  window.once('ready-to-show', () => window.show());
  window.on('closed', () => {
    if (mainWindow === window) mainWindow = null;
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) void shell.openExternal(url);
    return { action: 'deny' };
  });

  window.webContents.on('will-navigate', (event, url) => {
    const isDevNavigation = devServerUrl && url.startsWith(devServerUrl);
    const isLocalFile = url.startsWith('file://');
    if (!isDevNavigation && !isLocalFile) event.preventDefault();
  });

  window.webContents.on('render-process-gone', (_event, details) => {
    console.error('[DeviantRender] Renderer process gone:', details.reason);
  });

  if (devServerUrl) {
    void window.loadURL(devServerUrl);
  } else {
    void window.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  return window;
}

ipcMain.handle('deviant:get-runtime-info', () => ({
  appVersion: app.getVersion(),
  packaged: app.isPackaged,
  platform: process.platform,
  versions: {
    chrome: process.versions.chrome,
    electron: process.versions.electron,
    node: process.versions.node,
  },
}));

app.whenReady().then(() => {
  mainWindow = createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      mainWindow = createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
