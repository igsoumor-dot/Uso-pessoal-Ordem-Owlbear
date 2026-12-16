'use strict';
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('limiarDesktop',Object.freeze({
 version:'0.9.2',
 library:()=>ipcRenderer.invoke('limiar:library'),
 chooseFolder:()=>ipcRenderer.invoke('limiar:choose-folder'),
 autoLibrary:()=>ipcRenderer.invoke('limiar:auto-library'),
 openLibraryFolder:()=>ipcRenderer.invoke('limiar:open-library-folder'),
 refresh:()=>ipcRenderer.invoke('limiar:refresh-library'),
 clear:()=>ipcRenderer.invoke('limiar:clear-library'),
 readRange:(id,offset,length)=>ipcRenderer.invoke('limiar:read-range',id,offset,length)
}));
