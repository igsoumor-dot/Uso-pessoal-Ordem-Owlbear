import {getDocument,GlobalWorkerOptions,PDFDataRangeTransport} from 'pdfjs-dist';
import workerURL from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
GlobalWorkerOptions.workerSrc=workerURL;
// Read only requested byte ranges from locally selected books, never from a server.
export function mountPdfPage(host,bridge,id,size,initialPage){
 let disposed=false,task=null,doc=null,renderTask=null,page=initialPage,zoom=1,seq=0;
 host.innerHTML='<div class="pdf-controls"><button type="button" data-pdf="prev">‹ Página</button><span data-pdf-status role="status">Abrindo PDF local…</span><button type="button" data-pdf="next">Página ›</button><button type="button" data-pdf="out">−</button><button type="button" data-pdf="in">+</button></div><div class="pdf-page-scroll"><canvas aria-label="Página da fonte original"></canvas></div>';
 const status=host.querySelector('[data-pdf-status]'),canvas=host.querySelector('canvas');
 const msg=s=>{if(!disposed)status.textContent=s;};
 async function draw(){
   if(disposed||!doc)return;
   const own=++seq;renderTask?.cancel();try{
     const p=await doc.getPage(page);if(disposed||own!==seq)return;
     const base=p.getViewport({scale:1}),width=Math.min(1100,Math.max(250,host.clientWidth-32));
     const scale=Math.min(4,Math.max(.25,width/base.width*zoom)),vp=p.getViewport({scale});
     const ratio=Math.min(1.5,devicePixelRatio||1,Math.sqrt(10_000_000/(vp.width*vp.height)));
     const next=document.createElement('canvas');next.width=Math.ceil(vp.width*ratio);next.height=Math.ceil(vp.height*ratio);next.style.width=Math.ceil(vp.width)+'px';next.style.height=Math.ceil(vp.height)+'px';next.setAttribute('aria-label','Página da fonte original');
     const rt=p.render({canvas:next,canvasContext:next.getContext('2d'),viewport:vp,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});renderTask=rt;await rt.promise;
     if(disposed||own!==seq)return;
     const old=host.querySelector('canvas');old?.replaceWith(next);
     msg('Página '+page+' / '+doc.numPages+' · '+Math.round(zoom*100)+'%');
     host.querySelector('[data-pdf="prev"]').disabled=page<=1;host.querySelector('[data-pdf="next"]').disabled=page>=doc.numPages;
   }catch(e){if(!disposed&&own===seq&&e?.name!=='RenderingCancelledException')msg('Não foi possível renderizar: '+(e?.message||e));}
 }
 host.addEventListener('click',ev=>{const b=ev.target.closest('[data-pdf]');if(!b||!doc||disposed)return;const a=b.dataset.pdf;if(a==='prev')page=Math.max(1,page-1);if(a==='next')page=Math.min(doc.numPages,page+1);if(a==='out')zoom=Math.max(.5,zoom-.25);if(a==='in')zoom=Math.min(3,zoom+.25);draw();});
 (async()=>{try{
   if(!Number.isSafeInteger(size)||size<1)throw Error('PDF vazio ou inválido.');
   const initial=new Uint8Array(await bridge.readRange(id,0,Math.min(65536,size)));if(disposed)return;
   class LocalRanges extends PDFDataRangeTransport{
     requestDataRange(begin,end){(async()=>{try{const chunks=new Uint8Array(end-begin);for(let pos=begin;pos<end;){const length=Math.min(4*1024*1024,end-pos);const chunk=new Uint8Array(await bridge.readRange(id,pos,length));if(disposed)return;if(chunk.length!==length)throw Error('Leitura incompleta.');chunks.set(chunk,pos-begin);pos+=length;}if(!disposed)this.onDataRange(begin,chunks);}catch(e){msg('Erro de leitura do PDF: '+(e?.message||e));task?.destroy().catch(()=>{});}})();}
     abort(){}
   }
   const range=new LocalRanges(size,initial,false);
   const assets=new URL('./pdfjs/',document.baseURI);
   task=getDocument({range,rangeChunkSize:65536,disableAutoFetch:true,disableStream:true,isEvalSupported:false,cMapUrl:new URL('cmaps/',assets).href,cMapPacked:true,standardFontDataUrl:new URL('standard_fonts/',assets).href,wasmUrl:new URL('wasm/',assets).href});
   doc=await task.promise;if(disposed){await task.destroy();return;}
   page=Math.max(1,Math.min(doc.numPages,page));await draw();
 }catch(e){if(!disposed)msg('Não foi possível abrir o PDF: '+(e?.message||e));}})();
 return ()=>{disposed=true;seq++;renderTask?.cancel();task?.destroy().catch(()=>{});};
}
