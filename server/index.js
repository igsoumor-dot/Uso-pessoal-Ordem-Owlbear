import {createServer} from 'node:http';
import {timingSafeEqual,createHash} from 'node:crypto';
import {readFile,mkdir,writeFile,rename} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseBackup} from '../src/core.js';
const digest=s=>createHash('sha256').update(s).digest();
export function createArchiveServer({token,origins=[],file='data/archive.json'}={}){
 if(typeof token!=='string'||token.length<32)throw Error('LIMIAR_TOKEN deve ter pelo menos 32 caracteres.');
 const filePath=resolve(file), tokenHash=digest('Bearer '+token);let queue=Promise.resolve();
 const read=async()=>{try{const d=JSON.parse(await readFile(filePath,'utf8'));if(!Number.isSafeInteger(d.revision)||d.revision<0||!Array.isArray(d.characters))throw Error('Arquivo corrompido.');return d;}catch(e){if(e.code==='ENOENT')return {revision:0,characters:[]};throw e;}};
 const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
 return createServer(async(req,res)=>{try{
 const origin=req.headers.origin;if(origin){if(!origins.includes(origin))return json(res,403,{error:'Origem não permitida'});res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');}
 if(req.url!=='/v1/archive')return json(res,404,{error:'Não encontrado'});
 if(req.method==='OPTIONS'){res.writeHead(204,{'Access-Control-Allow-Methods':'GET, PUT, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Max-Age':'600'});return res.end();}
 if(!timingSafeEqual(tokenHash,digest(req.headers.authorization||'')))return json(res,401,{error:'Não autorizado'});
 if(req.method==='GET')return json(res,200,await read());
 if(req.method!=='PUT')return json(res,405,{error:'Método inválido'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return json(res,415,{error:'JSON obrigatório'});
 const chunks=[];let bytes=0;for await(const part of req){bytes+=part.length;if(bytes>5*1024*1024){json(res,413,{error:'Limite de 5 MB'});return;}chunks.push(part);}
 let incoming;try{incoming=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!Number.isSafeInteger(incoming.revision)||incoming.revision<0||!Array.isArray(incoming.characters)||incoming.characters.some(c=>typeof c?.id!=='string'||!/^[\w-]{1,80}$/.test(c.id)))throw Error();incoming.characters=parseBackup(JSON.stringify(incoming));if(new Set(incoming.characters.map(c=>c.id)).size!==incoming.characters.length)throw Error();}catch{return json(res,400,{error:'Arquivo inválido'});}
 const job=queue.then(async()=>{const old=await read();if(old.revision!==incoming.revision)return json(res,409,{error:'Revisão desatualizada',revision:old.revision});const next={revision:old.revision+1,characters:incoming.characters};await mkdir(dirname(filePath),{recursive:true,mode:0o700});const tmp=filePath+'.tmp';await writeFile(tmp,JSON.stringify(next),{mode:0o600});await rename(tmp,filePath);return json(res,200,next);});queue=job.catch(()=>{});await job;
 }catch(e){if(!res.headersSent)json(res,500,{error:'Falha no armazenamento'});else res.end();}});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const server=createArchiveServer({token:process.env.LIMIAR_TOKEN,origins:(process.env.LIMIAR_ORIGINS||'http://localhost:5173').split(',').map(s=>s.trim()).filter(Boolean),file:process.env.LIMIAR_DATA||'data/archive.json'});server.listen(Number(process.env.PORT||8787),process.env.HOST||'127.0.0.1',()=>console.log('Cofre Limiar ativo. Use proxy HTTPS para acesso externo.'));}
