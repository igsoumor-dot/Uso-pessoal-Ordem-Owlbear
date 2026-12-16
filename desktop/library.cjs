'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const IDS=Object.freeze(['base','sah','as01','as02','as03','as04','as05','as06','as07','as09','as11']);
function identifyFile(name){
 const n=String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(!/\.pdf$/.test(n))return null;
 if(n.includes('sobrevivendo')&&n.includes('horror'))return 'sah';
 if((n.includes('ordem')&&n.includes('paranormal')&&!n.includes('secretos'))||/\blivro[\s_-]*(?:de[\s_-]*)?(?:regras|basico)\b/.test(n))return 'base';
 const m=n.match(/arquivos[\s_-]*secretos[\s_-]*0?(\d{1,2})(?!\d)/);
 const id=m?'as'+m[1].padStart(2,'0'):null;
 return IDS.includes(id)?id:null;
}
async function scanDirectory(dir){
 const root=await fs.realpath(dir), items=await fs.readdir(root,{withFileTypes:true});
 const found=new Map(),duplicates=[];
 for(const item of items.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'))){
  if(!item.isFile()||item.isSymbolicLink())continue;
  const id=identifyFile(item.name);if(!id)continue;
  if(found.has(id)){duplicates.push(item.name);continue;}
  const full=path.join(root,item.name),stat=await fs.stat(full);
  found.set(id,{id,name:item.name,size:stat.size,path:full});
 }
 return {root,found,duplicates};
}
function publicLibrary(scan){return {folder:scan?.root||'',files:[...(scan?.found?.values()||[])].map(({id,name,size})=>({id,name,size})),duplicates:scan?.duplicates||[]};}
async function safeReadRange(scan,id,offset,length){
 if(!IDS.includes(id)||!scan?.found.has(id))throw Error('Fonte não associada.');
 if(!Number.isSafeInteger(offset)||offset<0||!Number.isSafeInteger(length)||length<1||length>4*1024*1024)throw Error('Intervalo inválido.');
 const record=scan.found.get(id),actual=await fs.realpath(record.path);
 if(path.dirname(actual)!==scan.root||actual!==record.path)throw Error('A fonte foi movida. Selecione a pasta novamente.');
 const handle=await fs.open(actual,'r');try{
   const stat=await handle.stat();
   if(!stat.isFile()||stat.size!==record.size||offset+length>stat.size)throw Error('O PDF foi alterado. Atualize a biblioteca.');
   const buffer=Buffer.alloc(length);let pos=0;
   while(pos<length){const {bytesRead}=await handle.read(buffer,pos,length-pos,offset+pos);if(bytesRead===0)throw Error('PDF incompleto.');pos+=bytesRead;}
   return new Uint8Array(buffer);
 }finally{await handle.close();}
}
// Only explicit, dedicated library directories; never scan the entire computer.
async function discoverLibrary(directories){
 let best=null;
 for(const dir of [...new Set(directories.filter(Boolean))]){
   try{const candidate=await scanDirectory(dir);if(candidate.found.size&&(!best||candidate.found.size>best.found.size))best=candidate;}catch{}
 }
 return best;
}
module.exports={IDS,identifyFile,scanDirectory,publicLibrary,safeReadRange,discoverLibrary};
