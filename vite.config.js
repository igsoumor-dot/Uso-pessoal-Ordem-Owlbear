import { defineConfig } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const raw = process.env.LIMIAR_BASE || '/';
const prefix = raw === '/' ? '/' : '/' + raw.replace(/^\/+|\/+$/g, '') + '/';
export default defineConfig({base:'./',build:{target:'es2022'},server:{port:5173,strictPort:true,cors:{origin:['https://www.owlbear.rodeo','https://owlbear.rodeo']}},plugins:[{name:'manifest-pages',apply:'build',closeBundle(){const m=JSON.parse(readFileSync('public/manifest.json','utf8'));const host=process.env.LIMIAR_ORIGIN?.replace(/\/+$/, '')||'';m.icon=host+prefix+'icon.svg';m.action.icon=m.icon;m.action.popover=host+prefix+'?owlbear=1';writeFileSync(resolve('dist/manifest.json'),JSON.stringify(m,null,2)+'\n');}}]});
