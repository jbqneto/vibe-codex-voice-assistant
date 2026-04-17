import { app, BrowserWindow, ipcMain } from 'electron';

import { APP_CHANNELS } from './ipc/channels';
import { createMainWindow } from './createMainWindow';

if (require('electron-squirrel-startup')) {
  app.quit();
}

app.whenReady().then(() => {
  ipcMain.handle(APP_CHANNELS.getAppVersion, () => app.getVersion());

  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
