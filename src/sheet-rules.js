// Mechanics-only helpers for the sheet. Resource maxima are not changed here.
export const PATENTS=[
 {min:0,name:'Recruta',credit:'Baixo',limits:[2,0,0,0]},
 {min:20,name:'Operador',credit:'Médio',limits:[3,1,0,0]},
 {min:50,name:'Agente Especial',credit:'Médio',limits:[3,2,1,0]},
 {min:100,name:'Oficial de Operações',credit:'Alto',limits:[3,3,2,1]},
 {min:200,name:'Agente de Elite',credit:'Ilimitado',limits:[3,3,3,2]}
];
export const ITEM_CATEGORIES=['0','I','II','III','IV'];
export function rankForPrestige(pp){return [...PATENTS].reverse().find(p=>Number(pp)>=p.min)||PATENTS[0];}
const folded=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
export function itemCategory(v){const k=String(v||'').trim().toUpperCase().replace(/^CATEGORIA\s+/,'');return ITEM_CATEGORIES.includes(k)?k:({'1':'I','2':'II','3':'III','4':'IV'}[k]||'');}
export function inventorySummary(c){
 const suggested=rankForPrestige(c.prestige);
 const rank=PATENTS.find(p=>folded(p.name)===folded(c.rank))||suggested;
 const used=c.items.reduce((a,v)=>a+Math.max(0,Number(v.cost)||0),0);
 const base=c.attributes.FOR===0?2:5*c.attributes.FOR;
 const bonus=(c.evolution?.applied?.capacity||0);
 const capacity=c.capacityAuto!==false?Math.max(0,base+bonus+(Number(c.capacityAdjust)||0)):Math.max(0,Number(c.capacity)||0);
 const counts=Object.fromEntries(ITEM_CATEGORIES.map(k=>[k,0]));let uncategorized=0;
 for(const v of c.items){const k=itemCategory(v.kind);if(k)counts[k]++;else uncategorized++;}
 const categories=ITEM_CATEGORIES.map((k,i)=>({category:k,used:counts[k],limit:i===0?null:rank.limits[i-1],over:i>0&&counts[k]>rank.limits[i-1]}));
 return {rank,suggested,used,base,capacity,categories,uncategorized,overloaded:used>capacity,overMaximum:used>2*capacity};
}
export const effectiveLevel=c=>c.progression==='separate'?Math.max(1,c.level):c.nex>=99?20:Math.max(1,Math.floor(c.nex/5));
export const affinityActive=(c,a)=>c.nex>=50&&!!c.affinity&&c.affinity===a.element&&a.kind==='Poder';
export const DT_ELEMENTS=['Sangue','Morte','Conhecimento','Energia','Medo'];
export function ritualDTBreakdown(c,element=''){
 const active=n=>c.abilities.some(a=>a.name===n&&a.active!==false);
 const raw=10+effectiveLevel(c)+c.attributes.PRE;
 const universal=(Number(c.ritualDTBonus)||0)+(active('Rituais Eficientes')?5:0);
 const base=c.ritualDT>0?c.ritualDT:raw+universal;
 const sources=[];
 if(DT_ELEMENTS.includes(element)){
  if(c.abilities.some(a=>a.active!==false&&a.name==='Especialista em Elemento'&&a.element===element))sources.push({name:'Especialista em Elemento',bonus:2});
  for(const a of c.abilities.filter(a=>a.active!==false&&a.name!=='Especialista em Elemento').concat(c.items.filter(a=>a.equipped)))if(a.dtElement===element&&Number(a.dtBonus))sources.push({name:a.name||'Registro',bonus:Number(a.dtBonus)});
  const manual=Number(c.ritualDTElements?.[element])||0;
  if(manual)sources.push({name:'Ajuste manual',bonus:manual});
 }
 const bonus=sources.reduce((sum,x)=>sum+x.bonus,0);
 return {base,bonus,total:Math.max(0,base+bonus),sources};
}
export function ritualDifficulty(c,element=''){return ritualDTBreakdown(c,element).total;}
export function classMilestones(c){
 const l=effectiveLevel(c),out=[],resource=c.mode==='PD'?'PD':'PE';
 const add=(level,text)=>out.push({level,text,reached:l>=level});
 const steps=[1,5,11,17];
 if(c.className==='Combatente')steps.forEach((level,i)=>add(level,'Ataque Especial: bônus +'+[5,10,15,20][i]+'; custo '+[2,3,4,5][i]+' '+resource+'.'));
 if(c.className==='Especialista'){steps.forEach((level,i)=>add(level,'Perito: +1d'+[6,8,10,12][i]+'; custo '+[2,3,4,5][i]+' '+resource+'.'));add(1,'Eclético: possibilidade de realizar testes como treinado.');add(8,'Engenhosidade: acesso temporário ao grau veterano com Perito.');add(15,'Engenhosidade: acesso temporário ao grau expert com Perito.');}
 if(c.className==='Ocultista'){steps.forEach((level,i)=>add(level,'Escolhido pelo Outro Lado: libera '+(i+1)+'º círculo.'));add(1,'Três rituais iniciais, mais um por avanço de classe (total-base atual '+(l+2)+').');}
 return out.sort((a,b)=>a.level-b.level);
}
export const PATH_NAMES={
 'Aniquilador':['A Favorita','Técnica Secreta','Técnica Sublime','Máquina de Matar'],
 'Comandante de Campo':['Inspirar Confiança','Estrategista','Brecha na Guarda','Oficial Comandante'],
 'Guerreiro':['Técnica Letal','Revidar','Força Opressora','Potência Máxima'],
 'Operações Especiais':['Iniciativa Aprimorada','Ataque Extra','Surto de Adrenalina','Sempre Alerta'],
 'Tropa de Choque':['Casca Grossa','Cai Dentro','Duro de Matar','Inquebrável'],
 'Atirador de Elite':['Mira de Elite','Disparo Letal','Disparo Impactante','Atirar para Matar'],
 'Infiltrador':['Ataque Furtivo','Gatuno','Assassinar','Sombra Fugaz'],
 'Médico de Campo':['Paramédico','Equipe de Trauma','Resgate','Reanimação'],
 'Negociador':['Eloquência','Discurso Motivador','Eu Conheço um Cara','Truque de Mestre'],
 'Técnico':['Inventário Otimizado','Remendão','Improvisar','Preparado para Tudo'],
 'Conduíte':['Ampliar Ritual','Acelerar Ritual','Anular Ritual','Canalizar o Medo'],
 'Flagelador':['Poder do Flagelo','Abraçar a Dor','Absorver Agonia','Medo Tangível'],
 'Graduado':['Saber Ampliado','Grimório Ritualístico','Rituais Eficientes','Conhecendo o Medo'],
 'Intuitivo':['Mente Sã','Presença Poderosa','Inabalável','Presença do Medo'],
 'Lâmina Paranormal':['Lâmina Maldita','Gladiador Paranormal','Conjuração Marcial','Lâmina do Medo']
};
const pathPages={'Aniquilador':27,'Comandante de Campo':28,'Guerreiro':28,'Operações Especiais':28,'Tropa de Choque':28,'Atirador de Elite':30,'Infiltrador':30,'Médico de Campo':31,'Negociador':31,'Técnico':31,'Conduíte':34,'Flagelador':34,'Graduado':35,'Intuitivo':35,'Lâmina Paranormal':35};
// Original, concise gameplay descriptions; not a reproduction of the books.
const occultPathDetails={
 'Conduíte':[
 ['Ao conjurar, acrescente 2 PE/PD para aumentar o alcance em uma faixa ou duplicar a área de efeito.',2],
 ['Uma vez por rodada, pague 4 PE/PD adicionais para realizar a conjuração como ação livre.',4],
 ['Ao ser alvo de um ritual, pague o mesmo custo do conjurador e faça um teste oposto de Ocultismo; se vencer, cancela os efeitos.',0],
 ['Concede acesso ao ritual Canalizar o Medo; registre-o na aba Rituais.',0]],
 'Flagelador':[
 ['Permite pagar custos de conjuração com PV na proporção 2:1; a recuperação desses pontos segue a regra de descanso.',0],
 ['Reação mediante 2 PE/PD: reduz pela metade o dano não paranormal recebido.',2],
 ['Quando um ritual reduz um ou mais inimigos a 0 PV, concede PE/PD temporários equivalentes ao círculo.',0],
 ['Concede o ritual Medo Tangível; registre-o na aba Rituais.',0]],
 'Graduado':[
 ['Aprende um ritual adicional de 1º círculo e outro a cada novo círculo liberado. Não entram no limite normal.',0],
 ['Grimório: INT rituais de 1º ou 2º círculo, mais um de cada novo círculo. Consultar o grimório exige ação completa; ocupa 1 espaço.',0],
 ['Aumenta em 5 a DT de resistência de todos os seus rituais.',0],
 ['Concede o ritual Conhecendo o Medo; registre-o na aba Rituais.',0]],
 'Intuitivo':[
 ['+5 em testes de resistência contra efeitos paranormais.',0],
 ['Some PRE ao limite de gasto exclusivamente para conjurar rituais; a DT permanece igual.',0],
 ['RD 10 contra dano mental e paranormal; sucesso em Vontade que reduziria dano paranormal à metade passa a evitá-lo.',0],
 ['Concede o ritual Presença do Medo; registre-o na aba Rituais.',0]],
 'Lâmina Paranormal':[
 ['Aprende Amaldiçoar Arma, ou reduz seu custo em 1 se já conhecido. Permite usar Ocultismo nos testes de ataque com a arma sob o ritual.',0],
 ['Concede 2 PE/PD temporários ao acertar ataque corpo a corpo, até o limite de gasto por cena; expiram ao fim dela.',0],
 ['Uma vez por rodada, após ritual de ação padrão, pode pagar 2 PE/PD para realizar ataque corpo a corpo como ação livre.',2],
 ['Concede o ritual Lâmina do Medo; registre-o na aba Rituais.',0]]
};
export function pathPower(path,level){
 const i=[2,8,13,20].indexOf(level),name=PATH_NAMES[path]?.[i];if(!name)return null;
 const info=occultPathDetails[path]?.[i];
 return {name,source:'Livro básico v1.1 · p. '+(path==='Flagelador'&&i>1?35:pathPages[path]),detail:info?.[0]||'Habilidade da trilha '+path+' no nível '+level+'. Consulte os detalhes e condições na fonte.',cost:info?.[1]||0,formula:'',element:'',circle:0,dtElement:'',dtBonus:0};
}
export function syncPathPowers(c,catalog,uid){
 if(!['Agente','NPC'].includes(c.type))return;
 const entry=catalog.find(x=>x.kind==='Trilha'&&x.name===c.path&&x.requirements?.className===c.className);
 const eligible=new Map([2,8,13,20].filter(l=>entry&&l<=effectiveLevel(c)&&pathPower(c.path,l)).map(l=>['t'+l,l]));
 c.abilities=c.abilities.filter(a=>!a.autoPath||eligible.has(a.slot)&&a.catalogId===entry?.id);
 for(const [slot,l] of eligible){
  const data=pathPower(c.path,l),old=c.abilities.find(a=>a.slot===slot)||c.abilities.find(a=>!a.slot&&a.name===data.name&&a.kind==='Trilha');
  if(old){if(old.autoPath||old.name.startsWith(c.path+' · ')||old.name===data.name){if(old.name!==data.name||!old.detail||/consulte|selecione/i.test(old.detail)||['Aumenta alcance ou área ao pagar custo adicional.','Permite acelerar uma conjuração mediante custo adicional.','Ritual extra ao liberar cada círculo.','+5 à DT de resistência dos rituais.','Presença aumenta o teto de gasto para conjurações, sem alterar a DT.'].includes(old.detail))Object.assign(old,data);for(const [k,v] of Object.entries(data))if(old[k]===undefined)old[k]=v;old.autoPath=true;old.catalogId=entry.id;old.slot=slot;}continue;}
  if(c.abilities.length<200)c.abilities.push({id:uid(),...data,kind:'Trilha',slot,catalogId:entry.id,autoPath:true,active:true});
 }
}
