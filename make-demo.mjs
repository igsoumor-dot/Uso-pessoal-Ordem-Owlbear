import {readFileSync,writeFileSync} from 'node:fs';
const code=['core','content','catalog','sync','evolution','ritual-index','power-index','sheet-catalog','threat-index','threats','source-library','evolution-ui','advanced','app'].map(n=>readFileSync(`src/${n}.js`,'utf8').replace(/^import .*?;\n/gm,'').replace(/^export /gm,'')).join('\n');
const css=readFileSync('src/style.css','utf8');
writeFileSync('demo.html',`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Arquivo Limiar — demonstração local</title><style>${css}</style></head><body><div id="app"></div><script>${code}\nstart();</script></body></html>`);
