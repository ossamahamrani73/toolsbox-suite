const { app, BrowserWindow, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');

function uniqueDownloadPath(filename) {
  const downloads = app.getPath('downloads');
  const safeName = path.basename(filename) || 'download';
  const ext = path.extname(safeName);
  const base = safeName.slice(0, safeName.length - ext.length);
  let candidate = path.join(downloads, safeName);
  let counter = 1;
  while (fs.existsSync(candidate)) {
    candidate = path.join(downloads, `${base} (${counter})${ext}`);
    counter += 1;
  }
  return candidate;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 900,
    minHeight: 600,
    title: 'ToolsBox Suite',
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  });

  // Keep the app on its bundled page; external links open in the system browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) {
      event.preventDefault();
      if (/^https?:\/\//i.test(url)) {
        shell.openExternal(url);
      }
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  // Tool outputs (PDF, .txt, images...) download straight to the Downloads folder.
  session.defaultSession.on('will-download', (event, item) => {
    item.setSavePath(uniqueDownloadPath(item.getFilename()));
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
