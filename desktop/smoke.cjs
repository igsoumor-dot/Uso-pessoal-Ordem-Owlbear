'use strict';
// Fixture criada para o teste, sem conteúdo dos livros.
const {app}=require('electron');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'limiar-desktop-smoke-'));
const library=path.join(dir,'livros'),profile=path.join(dir,'perfil');
fs.mkdirSync(library);fs.mkdirSync(profile);
app.setPath('userData',profile);
const stream='BT /F1 24 Tf 36 120 Td (Arquivo Limiar - PDF de teste) Tj ET';
const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count 1 /Kids [3 0 R] >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 200] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'\nendstream'];
let pdf='%PDF-1.4\n';const offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(Buffer.byteLength(pdf));pdf+=(i+1)+' 0 obj\n'+objects[i]+'\nendobj\n';}const start=Buffer.byteLength(pdf);pdf+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n';
fs.writeFileSync(path.join(library,'sobrevivendo-ao-horror-teste.pdf'),pdf);fs.writeFileSync(path.join(profile,'library.json'),JSON.stringify({folder:library}));
let done=false;
const timeout=setTimeout(()=>{console.error('Timeout de inicialização/leitura desktop');app.exit(1);},60000);
function finish(ok,info){if(done)return;done=true;clearTimeout(timeout);console[ok?'log':'error'](info);app.exit(ok?0:1);}
app.on('browser-window-created',(_ev,win)=>{
 win.webContents.on('render-process-gone',(_e,info)=>finish(false,'Renderer falhou: '+JSON.stringify(info)));
 win.webContents.on('did-finish-load',async()=>{try{
 const result=await win.webContents.executeJavaScript(`(async()=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   const until=async f=>{for(let i=0;i<150;i++){if(f())return true;await wait(100);}throw Error('Elemento não apareceu: '+String(f));};
   if(!window.limiarDesktop)throw Error('Bridge ausente');
   const data=await window.limiarDesktop.library();
   if(data.files.length!==1||data.files[0].id!=='sah')throw Error('Biblioteca não encontrada');
   await until(()=>document.querySelector('[data-action="sources"]'));
   document.querySelector('[data-action="sources"]').click();
   await until(()=>document.querySelector('[data-action="source-open"]'));
   document.querySelector('[data-action="source-open"]').click();
   await until(()=>document.querySelector('#pdf-page-host [data-pdf-status]')?.textContent.includes('Página 1 / 1'));
   const canvas=document.querySelector('#pdf-page-host canvas');
   if(!canvas||canvas.width<100)throw Error('Página não renderizada');
   return 'Interface, bridge, pasta local e página sintética renderizada.';
 })()`);
 finish(true,result);
 }catch(e){finish(false,String(e));}});
});
require('./main.cjs');
