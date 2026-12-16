import './style.css';
import {start} from './app.js';
// The website does not initialize or load the Owlbear SDK unless embedded.
const embedded=window.self!==window.top;
if(!window.limiarDesktop&&(embedded||new URLSearchParams(window.location.search).get('owlbear')==='1')){
 import('@owlbear-rodeo/sdk').then(({default:OBR})=>start(OBR)).catch(()=>start());
}else start();
