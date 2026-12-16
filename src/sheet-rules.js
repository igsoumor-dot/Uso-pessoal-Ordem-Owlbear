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
 const strength=c.attributes.FOR+(c.abilities.some(a=>a.name==='Inventário Otimizado'&&a.active!==false)?c.attributes.INT:0);const base=strength===0?2:5*strength;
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
 if(c.className==='Especialista'){steps.forEach((level,i)=>add(level,'Perito: +1d'+[6,8,10,12][i]+'; custo '+[2,3,4,5][i]+' '+resource+'.'));add(1,'Eclético: possibilidade de realizar testes como treinado.');add(8,'Engenhosidade: Eclético com +2 PE/PD permite testar como veterano.');add(15,'Engenhosidade: Eclético com +4 PE/PD permite testar como expert.');}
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
const pathPages={'Aniquilador':26,'Comandante de Campo':27,'Guerreiro':27,'Operações Especiais':27,'Tropa de Choque':27,'Atirador de Elite':30,'Infiltrador':30,'Médico de Campo':31,'Negociador':31,'Técnico':31,'Conduíte':34,'Flagelador':34,'Graduado':35,'Intuitivo':35,'Lâmina Paranormal':35};
// Original, concise gameplay descriptions; not a reproduction of the books.
const occultPathDetails={
"Aniquilador":[["Escolha uma arma favorita: sua categoria diminui em I.",0],["Redução da categoria da favorita passa a II. Cada opção de Técnica Secreta custa 2 PE/PD: alvo adicional adjacente ou +1 multiplicador de crítico.",2],["Adiciona opções à Técnica Secreta: +2 margem de ameaça (+5 se escolhida duas vezes) ou ignora 5 RD.",2],["Redução da favorita passa a III; +2 margem de ameaça e um dado extra de dano.",0]],
"Comandante de Campo":[["Reação e 2 PE/PD permitem a um aliado próximo repetir um teste recém feito.",2],["Ação padrão; 1 PE/PD por aliado em alcance curto, até INT aliados. Cada um ganha movimento extra no próximo turno.",0],["Uma vez por rodada, reação e 2 PE/PD permitem um ataque extra após dano causado por aliado próximo. As duas habilidades anteriores passam a alcance médio.",2],["Ação padrão e 5 PE/PD: aliados visíveis em alcance médio recebem ação padrão extra no turno seguinte.",5]],
"Guerreiro":[["+2 na margem de ameaça dos ataques corpo a corpo.",0],["Após bloquear, reação e 2 PE/PD permitem contra-ataque corpo a corpo.",2],["Após acertar, 1 PE/PD permite manobra como ação livre; bônus de empurrar conforme dano ou ataque extra após derrubar, pagando mais 1.",1],["Duplica os bônus numéricos de Ataque Especial em ataques corpo a corpo.",0]],
"Operações Especiais":[["+5 Iniciativa e movimento extra na primeira rodada.",0],["Uma vez por rodada, 2 PE/PD permitem ataque adicional.",2],["Uma vez por rodada, 5 PE/PD concedem ação padrão ou movimento extra.",5],["Ação padrão adicional no começo de cada cena de combate.",0]],
"Tropa de Choque":[["+1 PV por avanço de classe; soma VIG à RD do bloqueio.",0],["Reação e 1 PE/PD: oponente próximo faz Vontade (DT VIG) para não redirecionar ataque ao personagem. Requer estar ao alcance; sucesso protege o oponente pelo resto da cena.",1],["Reação e 2 PE/PD reduzem dano não paranormal à metade. A partir do nível 17, também funciona contra dano paranormal.",2],["Machucado: +5 Defesa e RD 5. Permite agir sob a condição morrendo, sem remover suas regras.",0]],
"Atirador de Elite":[["Proficiência específica da trilha e INT somado ao dano das armas elegíveis.",0],["Ao usar Mirar, 1 PE/PD concede +2 margem de ameaça ao próximo ataque até o fim do turno seguinte.",1],["Com equipamento elegível, 2 PE/PD permitem manobras à distância; confira as opções na fonte.",2],["Acerto crítico com arma de fogo usa o valor máximo dos dados de dano.",0]],
"Infiltrador":[["Uma vez por rodada, 1 PE/PD adiciona dano furtivo contra alvo elegível: 1d6, 2d6 no nível 8, 3d6 no 13 e 4d6 no 20.",1],["+5 Atletismo e Crime; permite esconder-se com deslocamento normal sem penalidade.",0],["Ação de movimento e 3 PE/PD para preparar Ataque Furtivo aprimorado; dobra os dados extras e pode impor condição mediante resistência (DT AGI).",3],["Gaste 3 PE/PD para evitar a penalidade de −15 em Furtividade após ação chamativa.",3]],
"Médico de Campo":[["Ação padrão e kit de medicina: 2 PE/PD curam 2d10 PV de aliado adjacente. A cada marco seguinte, pode pagar +1 por +1d10.",2],["Ação padrão, kit e 2 PE/PD removem uma condição negativa elegível de aliado adjacente.",2],["Uma vez por rodada, aproxima-se de aliado ferido próximo como ação livre; após prestar assistência, ambos ganham +5 Defesa temporariamente. Carregar personagem custa metade dos espaços.",0],["Uma vez por cena, ação completa e 10 PE/PD permitem reanimação de personagem conforme condições da fonte.",10]],
"Negociador":[["Ação completa e 1 PE/PD por alvo: teste social oposto à Vontade pode fascinar alvos enquanto mantiver concentração; resistência e imunidade conforme fonte.",0],["Ação padrão e 4 PE/PD: você e aliados próximos recebem +1d20 em perícias pela cena. Nível 13 permite gastar 8 para +2d20.",4],["Uma vez por missão, solicita um favor à rede de contatos, sujeito à aprovação do mestre.",0],["Gaste 5 PE/PD para reproduzir habilidade vista em aliado na cena; pague também seus custos e use seus próprios parâmetros.",5]],
"Técnico":[["Capacidade de carga usa FOR + INT.",0],["Ação completa e 1 PE/PD: equipamento adjacente deixa de estar quebrado até fim da cena. Equipamentos gerais têm categoria reduzida em I.",1],["Ação completa e 2 PE/PD mais 2 por categoria permitem improvisar equipamento geral até o fim da cena.",0],["Ação de movimento e 3 PE/PD por categoria permitem recuperar um item não bélico do inventário, respeitando seus limites.",0]],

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
