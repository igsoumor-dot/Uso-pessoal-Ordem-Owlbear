// Fontes associadas pelo próprio usuário, somente na sessão local.
// Os PDFs nunca são enviados, armazenados no repositório ou incluídos nos backups.
export const SOURCE_BOOKS=[['base','Livro básico v1.1',330,8],['sah','Sobrevivendo ao Horror',226,1],['as01','Arquivos Secretos 01 v1.2',75,0],['as02','Arquivos Secretos 02 v1.1',111,0],['as03','Arquivos Secretos 03 v1.1',145,0],['as04','Arquivos Secretos 04 v1.1',82,0],['as05','Arquivos Secretos 05 v1.1',72,0],['as06','Arquivos Secretos 06 v1.1',84,0],['as07','Arquivos Secretos 07',97,0],['as09','Arquivos Secretos 09 v1.1',60,0],['as11','Arquivos Secretos 11 v1.0',105,0]];
export function sourceLocation(reference){
 const s=String(reference||'');let book=SOURCE_BOOKS.find(b=>s.startsWith(b[1]));if(!book){const n=s.match(/Arquivos Secretos\s+(\d+)/i);if(n)book=SOURCE_BOOKS.find(b=>b[0]==='as'+n[1].padStart(2,'0'));}
 if(!book)return null;
 const m=s.match(/\bpp?\.\s*(\d+)/i),page=m?Number(m[1])+book[3]:1;return {id:book[0],name:book[1],page:Math.max(1,Math.min(book[2],page))};
}
export function localSourceLibrary(){
 const files=new Map();
 const api={
   attached:id=>files.has(id),
   attach(id,file){if(!SOURCE_BOOKS.some(b=>b[0]===id)||!file||!(/\.pdf$/i.test(file.name)||file.type==='application/pdf'))throw Error('Selecione um PDF da edição indicada.');api.detach(id);files.set(id,URL.createObjectURL(file));},
   detach(id){if(files.has(id)){URL.revokeObjectURL(files.get(id));files.delete(id);}},
   open(reference){const loc=sourceLocation(reference);if(!loc||!files.has(loc.id))throw Error('Associe o PDF correspondente na aba Fontes.');return files.get(loc.id)+'#page='+loc.page;}
 };return api;
}
