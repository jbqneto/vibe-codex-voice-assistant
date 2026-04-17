import { contextBridge, ipcRenderer } from 'electron';

import { APP_CHANNELS } from '../main/ipc/channels';

const appApi = {
  getAppVersion: (): Promise<string> => ipcRenderer.invoke(APP_CHANNELS.getAppVersion),
};

contextBridge.exposeInMainWorld('appApi', appApi);
