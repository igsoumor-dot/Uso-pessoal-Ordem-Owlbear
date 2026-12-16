'use strict';
const {app,BrowserWindow,ipcMain,dialog,protocol,net,session}=require('electron');
const fs=require('node:fs/promises');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {scanDirectory,publicLibrary,safeReadRange}=require('./library.cjs');
protocol.registerSchemesAsPrivileged([{scheme:'limiar',privileges:{standard:true,secure:true,supportFetchAPI:true,codeCache:true,allowServiceWorkers:false,corsEnabled:true}}]);
const appRoot=path.join(__dirname,'dist'), appURL='limiar://app/index.html';
let win=null, scan=null, folder='';
const configPath=()=>path.join(app.getPath('userData'),'library.json');
async function saveFolder(){const file=configPath();await fs.writeFile(file+'.tmp',JSON.stringify({folder}),'utf8');await fs.rename(file+'.tmp',file);}
async function refresh(){scan=null;if(folder){try{scan=await scanDirectory(folder);}catch{}}return {...publicLibrary(scan),folder};}
function trusted(event){if(!win||event.sender!==win.webContents||event.senderFrame?.url!==appURL)throw Error('Origem não autorizada.');}
function registerIPC(){
 ipcMain.handle('limiar:library',event=>{trusted(event);return {...publicLibrary(scan),folder};});
 ipcMain.handle('limiar:choose-folder',async event=>{trusted(event);const result=await dialog.showOpenDialog(win,{title:'Selecione a pasta dos seus livros de RPG',properties:['openDirectory']});if(result.canceled)return {...publicLibrary(scan),folder};const next=await scanDirectory(result.filePaths[0]);folder=next.root;scan=next;await saveFolder();return publicLibrary(scan);});
 ipcMain.handle('limiar:refresh-library',async event=>{trusted(event);return refresh();});
 ipcMain.handle('limiar:clear-library',async event=>{trusted(event);folder='';scan=null;await saveFolder();return publicLibrary(scan);});
 ipcMain.handle('limiar:read-range',(event,id,offset,length)=>{trusted(event);return safeReadRange(scan,id,offset,length);});
}
function makeWindow(){
 win=new BrowserWindow({width:1360,height:900,minWidth:850,minHeight:620,title:'Arquivo Limiar Desktop',backgroundColor:'#101114',autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true,webSecurity:true,allowRunningInsecureContent:false,webviewTag:false}});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 win.webContents.on('will-navigate',(e,url)=>{if(url!==appURL)e.preventDefault();});
 win.webContents.on('will-attach-webview',e=>e.preventDefault());
 win.on('closed',()=>{win=null;});
 win.loadURL(appURL).catch(e=>dialog.showErrorBox('Falha ao iniciar Arquivo Limiar',String(e)));
}
app.whenReady().then(async()=>{
 protocol.handle('limiar',async req=>{
  const u=new URL(req.url);
  if(u.hostname!=='app'||!['GET','HEAD'].includes(req.method))return new Response('Não permitido',{status:403});
  let relative;try{relative=decodeURIComponent(u.pathname).replace(/^\/+/, '')||'index.html';}catch{return new Response('URL inválida',{status:400});}
  const target=path.resolve(appRoot,relative);
  if(!target.startsWith(appRoot+path.sep)||/\.pdf$/i.test(target))return new Response('Não permitido',{status:403});
  try{const res=await net.fetch(pathToFileURL(target).href,{method:req.method});
   const headers=new Headers(res.headers);
   headers.set('Content-Security-Policy',"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: blob:; worker-src 'self' blob:; connect-src 'self' blob:; object-src 'none'; frame-src 'self' blob:; base-uri 'self'; form-action 'none'");
   headers.set('X-Content-Type-Options','nosniff');
   return new Response(res.body,{status:res.status,headers});
  }catch{return new Response('Não encontrado',{status:404});}
 });
 session.defaultSession.setPermissionRequestHandler((_wc,_permission,callback)=>callback(false));
 session.defaultSession.setPermissionCheckHandler(()=>false);
 try{const c=JSON.parse(await fs.readFile(configPath(),'utf8'));if(typeof c.folder==='string')folder=c.folder;}catch{}
 await refresh();registerIPC();makeWindow();
 app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)makeWindow();});
}).catch(e=>{dialog.showErrorBox('Erro de inicialização',String(e));app.quit();});
app.on('window-all-closed',()=>app.quit());
