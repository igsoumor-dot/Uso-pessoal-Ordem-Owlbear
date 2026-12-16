import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,normalize,uid} from '../src/core.js';
import {BASE_CATALOG} from '../src/catalog.js';
import {rankForPrestige,inventorySummary,ritualDifficulty,ritualDTBreakdown,affinityActive,syncPathPowers,classMilestones} from '../src/sheet-rules.js';
import {identifySourceFile} from '../src/source-library.js';
import {enrichCatalog,hydrateDescriptions} from '../src/sheet-catalog.js';
test('prestígio, limites por categoria e espaços',()=>{const c=fresh();c.prestige=50;c.attributes.FOR=2;c.items=[{kind:'II',cost:2},{kind:'II',cost:1},{kind:'II',cost:1},{kind:'0',cost:.5}];const a=inventorySummary(c);assert.equal(a.rank.name,'Agente Especial');assert.equal(a.capacity,10);assert.equal(a.used,4.5);assert.equal(a.categories[2].over,true);assert.equal(rankForPrestige(200).name,'Agente de Elite');c.attributes.FOR=0;assert.equal(inventorySummary(c).capacity,2);assert.equal(inventorySummary(c).overMaximum,true);c.rank='Recruta';assert.equal(inventorySummary(c).rank.name,'Recruta');});
test('DT usa nível no modo separado e afinidade usa NEX real',()=>{const c=normalize({className:'Ocultista',level:11,nex:65,progression:'separate',attributes:{PRE:3},affinity:'Sangue'});assert.equal(ritualDifficulty(c),24);assert.equal(affinityActive(c,{kind:'Poder',element:'Sangue'}),true);c.nex=45;assert.equal(affinityActive(c,{kind:'Poder',element:'Sangue'}),false);c.abilities.push({name:'Especialista em Elemento',element:'Sangue'});assert.equal(ritualDifficulty(c,'Sangue'),26);c.ritualDT=30;assert.equal(ritualDifficulty(c),30);});
test('trilha automática mantém marcos sem duplicar e migra para nova trilha',()=>{const c=normalize({className:'Ocultista',path:'Graduado',level:13,nex:65,progression:'separate',attributes:{PRE:3}});syncPathPowers(c,BASE_CATALOG,uid);syncPathPowers(c,BASE_CATALOG,uid);assert.deepEqual(c.abilities.map(x=>x.name),['Saber Ampliado','Grimório Ritualístico','Rituais Eficientes']);assert.equal(ritualDifficulty(c),31);assert.ok(classMilestones(c).some(x=>x.level===17&&!x.reached));c.path='Conduíte';syncPathPowers(c,BASE_CATALOG,uid);assert.deepEqual(c.abilities.map(x=>x.name),['Ampliar Ritual','Acelerar Ritual','Anular Ritual']);});
test('resumos atualizados e livro principal com nomes alternativos',()=>{const c=fresh();const catalog=enrichCatalog(BASE_CATALOG),x=catalog.find(x=>x.name==='Criar Selo');c.abilities=[{kind:'Poder',name:x.name,catalogId:x.id,detail:''}];hydrateDescriptions(c,catalog);assert.match(c.abilities[0].detail,/selos/i);assert.equal(identifySourceFile('Livro de Regras.pdf'),'base');assert.equal(identifySourceFile('Livro básico.pdf'),'base');assert.equal(identifySourceFile('Ordem Paranormal RPG.pdf'),'base');});

test('DT por elemento combina especialização, item equipado e ajuste manual, sem alterar base',()=>{let c=normalize({className:'Ocultista',level:11,nex:65,progression:'separate',attributes:{PRE:3},ritualDTElements:{Sangue:1},abilities:[{name:'Especialista em Elemento',element:'Sangue'}],items:[{name:'Bastão de teste',dtElement:'Sangue',dtBonus:3,equipped:true}]});assert.equal(ritualDifficulty(c),24);assert.equal(ritualDifficulty(c,'Sangue'),30);assert.equal(ritualDifficulty(c,'Morte'),24);assert.equal(ritualDTBreakdown(c,'Sangue').sources.length,3);c.items[0].equipped=false;assert.equal(ritualDifficulty(c,'Sangue'),27);c.ritualDT=30;assert.equal(ritualDifficulty(c,'Sangue'),33);});
test('Conduíte preenche nome, custo, referência e descrição editável',()=>{const c=normalize({className:'Ocultista',path:'Conduíte',level:13,nex:65,progression:'separate'});syncPathPowers(c,BASE_CATALOG,uid);assert.deepEqual(c.abilities.map(a=>a.cost),[2,4,0]);assert.match(c.abilities[0].detail,/alcance/);assert.ok(c.abilities.every(a=>a.source&&a.detail&&a.formula===''));c.abilities[0].detail='Minha alteração';syncPathPowers(c,BASE_CATALOG,uid);assert.equal(c.abilities[0].detail,'Minha alteração');});

test('três grupos separam poderes e preservam índices de evolução',async()=>{
 const {powerGroupOf,uniquePowerChoices,alphaByName}=await import('../src/sheet-catalog.js');
 const catalog=enrichCatalog(BASE_CATALOG);
 const group=n=>powerGroupOf(catalog.find(x=>x.name===n),catalog);
 assert.equal(group('Artista Marcial'),'general');
 assert.equal(group('Ritual Potente'),'class');
 assert.equal(group('Sangue de Ferro'),'paranormal');
 assert.equal(group('Conduíte'),'class');
 assert.equal(powerGroupOf({kind:'Poder',name:'Especialista em Elemento',element:'Sangue'},catalog),'class');
 assert.equal(powerGroupOf({kind:'Ritual',element:'Sangue'},catalog),'');
 const list=uniquePowerChoices(catalog.filter(x=>x.kind==='Poder'&&group(x.name)==='general'),'general');
 assert.equal(list.filter(x=>x.name==='Artista Marcial').length,1);
 assert.deepEqual([{name:'Zelar'},{name:'Ás do Volante'},{name:'Acrobático'}].sort(alphaByName).map(x=>x.name),['Acrobático','Ás do Volante','Zelar']);
});
test('os 60 poderes de trilhas básicas possuem descrição e custo editáveis',async()=>{
 const {PATH_NAMES,pathPower}=await import('../src/sheet-rules.js');
 for(const path of Object.keys(PATH_NAMES))for(const level of [2,8,13,20]){
  const p=pathPower(path,level);assert.ok(p.name&&p.source&&p.detail.length>12);assert.ok(!p.detail.startsWith('Habilidade da trilha'));assert.equal(typeof p.cost,'number');
 }
});
