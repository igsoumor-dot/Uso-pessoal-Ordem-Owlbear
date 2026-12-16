// PDFs associados pelo usuário, armazenados apenas no navegador (IndexedDB).
// Os PDFs nunca são enviados, armazenados no repositório ou incluídos nos backups.
export const SOURCE_BOOKS=[['base','Livro básico v1.1',330,8],['sah','Sobrevivendo ao Horror',226,1],['as01','Arquivos Secretos 01 v1.2',75,0],['as02','Arquivos Secretos 02 v1.1',111,0],['as03','Arquivos Secretos 03 v1.1',145,0],['as04','Arquivos Secretos 04 v1.1',82,0],['as05','Arquivos Secretos 05 v1.1',72,0],['as06','Arquivos Secretos 06 v1.1',84,0],['as07','Arquivos Secretos 07',97,0],['as09','Arquivos Secretos 09 v1.1',60,0],['as11','Arquivos Secretos 11 v1.0',105,0]];
export function sourceLocation(reference){
 const s=String(reference||'');let book=SOURCE_BOOKS.find(b=>s.startsWith(b[1]));if(!book){const n=s.match(/Arquivos Secretos\s+(\d+)/i);if(n)book=SOURCE_BOOKS.find(b=>b[0]==='as'+n[1].padStart(2,'0'));}
 if(!book)return null;
 const m=s.match(/\bpp?\.\s*(\d+)/i),page=m?Number(m[1])+book[3]:1;return {id:book[0],name:book[1],page:Math.max(1,Math.min(book[2],page))};
}
export function identifySourceFile(filename){
 const n=String(filename||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(!/\.pdf$/.test(n))return null;
 if(n.includes('sobrevivendo')&&n.includes('horror'))return 'sah';
 if((n.includes('ordem')&&n.includes('paranormal')&&!n.includes('secretos'))||/\blivro[\s_-]*(?:de[\s_-]*)?(?:regras|basico)\b/.test(n))return 'base';
 const m=n.match(/arquivos[\s_-]*secretos[\s_-]*0?(\d{1,2})(?!\d)/);
 const id=m?'as'+m[1].padStart(2,'0'):null;
 return SOURCE_BOOKS.some(b=>b[0]===id)?id:null;
}
export function localSourceLibrary(){
 if(globalThis.limiarDesktop)return desktopSourceLibrary(globalThis.limiarDesktop);
 const files=new Map(); let db=null,storageError='';
 function setFile(id,file){const prev=files.get(id);if(prev)URL.revokeObjectURL(prev.url);files.set(id,{url:URL.createObjectURL(file),name:file.name,size:file.size});}
 function transaction(mode,work){return new Promise((resolve,reject)=>{try{const tx=db.transaction('pdfs',mode),req=work(tx.objectStore('pdfs'));tx.oncomplete=()=>resolve(req?.result);tx.onabort=tx.onerror=()=>reject(tx.error||Error('Falha ao armazenar PDF.'));}catch(e){reject(e);}});}
 const ready=(async()=>{try{
 if(!globalThis.indexedDB)throw Error('Armazenamento persistente indisponível.');
 db=await new Promise((resolve,reject)=>{const req=indexedDB.open('limiar-local-pdfs',1);req.onupgradeneeded=()=>req.result.createObjectStore('pdfs',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Feche outras abas do site para abrir a biblioteca.'));});
 const rows=await transaction('readonly',s=>s.getAll());for(const row of rows||[])if(SOURCE_BOOKS.some(b=>b[0]===row.id)&&row.file)setFile(row.id,row.file);
 }catch(e){storageError=e?.message||'Armazenamento persistente indisponível.';db?.close();db=null;}})();
 const api={
   ready,attached:id=>files.has(id),info:id=>files.get(id),persistent:()=>!!db,warning:()=>storageError,
   async attach(id,file){await ready;if(!SOURCE_BOOKS.some(b=>b[0]===id)||!file||!(/\.pdf$/i.test(file.name)||file.type==='application/pdf'))throw Error('Selecione um PDF da edição indicada.');
     if(db){try{await transaction('readwrite',s=>s.put({id,file}));}catch(e){throw Error('Não foi possível salvar o PDF no navegador. Verifique o espaço disponível.');}}
     setFile(id,file);
   },
   async detach(id){await ready;if(db)await transaction('readwrite',s=>s.delete(id));if(files.has(id)){URL.revokeObjectURL(files.get(id).url);files.delete(id);}},
   open(reference){const loc=sourceLocation(reference);if(!loc||!files.has(loc.id))throw Error('Associe o PDF correspondente na aba Fontes.');return files.get(loc.id).url+'#page='+loc.page+'&view=FitH';}
 };return api;
}

export function desktopSourceLibrary(bridge){
 let state={folder:'',files:[],duplicates:[]},err='';
 const update=s=>{state=s;err='';return s;};
 const ready=bridge.library().then(update).catch(e=>{err=e?.message||'Biblioteca indisponível.';});
 return {desktop:true,bridge,ready,attached:id=>state.files.some(x=>x.id===id),info:id=>state.files.find(x=>x.id===id),folder:()=>state.folder,defaultFolder:()=>state.defaultFolder||'',auto:()=>state.auto===true,duplicates:()=>state.duplicates||[],persistent:()=>true,warning:()=>err,
 async chooseFolder(){await ready;return update(await bridge.chooseFolder());},
 async autoLibrary(){await ready;return update(await bridge.autoLibrary());},
 async openLibraryFolder(){await ready;return update(await bridge.openLibraryFolder());},
 async refresh(){await ready;return update(await bridge.refresh());},
 async clear(){await ready;return update(await bridge.clear());}};
}
