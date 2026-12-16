import {rmSync,cpSync,existsSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..'),from=resolve(root,'dist'),to=resolve(root,'desktop/dist');
if(!existsSync(resolve(from,'index.html')))throw Error('Execute npm run build primeiro.');
rmSync(to,{recursive:true,force:true});cpSync(from,to,{recursive:true});
for(const name of ['cmaps','standard_fonts','wasm','iccs']){
 const src=resolve(root,'node_modules/pdfjs-dist',name);
 if(existsSync(src)){mkdirSync(resolve(to,'pdfjs'),{recursive:true});cpSync(src,resolve(to,'pdfjs',name),{recursive:true});}
}
console.log('Distribuição desktop preparada, sem PDFs de usuário.');
