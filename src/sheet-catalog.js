import {PARANORMAL_INDEX} from './power-index.js';
import {RITUAL_INDEX} from './ritual-index.js';
import {uid,normalizeModifiers} from './core.js';
import {requirementsFor} from './catalog.js';
import {refreshDerived,learnRitual} from './evolution.js';
const sah='Sobrevivendo ao Horror';
const ritual=(id,name,circle,element,page,detail,ritualMeta,variants)=>({id:'sah-ritual-'+id,name,kind:'Ritual',circle,element,source:sah+' · p. '+page,detail,ritualMeta,variants,cost:[0,1,3,6,10][circle],requirements:{},review:false,verified:true});
const v=(name,cost,detail,minCircle=0,affinity=false)=>({name,cost,detail,minCircle,affinity});
export const REVIEWED_RITUALS=[
 ritual('aurora','Aurora da Verdade',2,'Conhecimento',53,'Seres na área não conseguem mentir, inclusive quem conjura, salvo se resistirem. A luz revela criaturas escondidas, camufladas ou invisíveis.',{execution:'Padrão',range:'Curto',target:'Esfera de 3 m de raio',duration:'Sustentada',resistance:'Vontade parcial'},[v('Discente',6,'Alcance médio; raio de 9 m; conjurador isento do efeito.'),v('Verdadeiro',10,'Como discente, mas alcance longo, duração cena e o conjurador ouve as falas da área de qualquer distância.',4,true)]),
 ritual('relembrar','Relembrar Fragmento',3,'Conhecimento',54,'Restaura uma fonte escrita danificada até o estado de sua última anotação, enquanto o conjurador a tocar. Basta um fragmento do tamanho aproximado de um dedo mínimo; não funciona em objetos destruídos pelo paranormal.',{execution:'Padrão',range:'Toque',target:'1 objeto escrito',duration:'Instantânea (veja efeito)'},[v('Discente',10,'A restauração persiste até o encerramento da missão.'),v('Verdadeiro',15,'Alternativamente, modifica o conteúdo de modo imperceptível até o fim da missão.',0,true)]),
 ritual('mutar','Mutar',3,'Energia',56,'Isola o conjurador do som emitido e recebido. +10 em Furtividade; em cenas de furtividade, reduz em 1 o ganho de visibilidade conforme o mestre. A comunicação do jogador segue as restrições da mesa e pode exigir gestos ou mensagens.',{execution:'Padrão',range:'Pessoal',target:'Você',duration:'Cena'},[v('Discente',10,'Alcance toque; afeta um ser.'),v('Verdadeiro',15,'Alcance curto; afeta até cinco seres.',0,true)]),
 ritual('tremeluzir','Tremeluzir',2,'Energia',55,'Permite atravessar matéria sólida mediante uma ação de movimento por objeto, com chance de falha de 25%. Não concede incorporeidade. Em perseguição, permite cortar caminho sem penalidade em Atletismo. Causa 1d4 de Energia por rodada, ignorando resistência; terminar dentro de um objeto causa mais 1d4.',{execution:'Padrão',range:'Pessoal',target:'Você',duration:'Sustentada'},[v('Discente',6,'Alcance toque; um ser voluntário.'),v('Verdadeiro',10,'Alcance curto; até cinco seres voluntários.',4)])
];
const notes={
 'Incansável':{detail:'Uma ação adicional de investigação por cena pagando 2 pontos; use FOR ou AGI no teste.'},
 'Presteza Atlética':{detail:'Ao facilitar investigação, 1 ponto permite usar FOR ou AGI; sucesso também concede dado extra ao aliado beneficiado.'},
 'Reflexos Defensivos':{detail:'+2 em Defesa e testes de resistência; requer AGI 2.'},
 'Conhecimento Aplicado':{detail:'Gaste 2 pontos para usar INT como atributo-base em teste de perícia elegível.'},
 'Mochila de Utilidades':{detail:'Escolha um item elegível: diminui sua categoria e seu espaço ocupado em uma unidade.'},
 'Movimento Tático':{detail:'Gaste 1 ponto para ignorar limitações de movimento por escalada ou terreno difícil até o fim do turno.'},
 'Na Trilha Certa':{detail:'Após sucesso na busca de pista, pode pagar recurso para somar dados no próximo teste; bônus e custo crescem com a sequência.'},
 'Nerd':{detail:'Uma vez por cena, pague 2 pontos e teste Atualidades DT 20 para obter uma informação útil do mestre.'},

 'Ataque Especial':{detail:'Gaste PE/PD para obter o bônus de classe em ataque ou dano; consulte o marco atual na Evolução.'},
 'Eclético':{detail:'Permite testar uma perícia não treinada como treinado mediante custo de recurso.'},
 'Perito':{detail:'Escolha duas perícias elegíveis; adicione o dado de bônus correspondente ao marco atual pagando o custo.'},
 'Escolhido pelo Outro Lado':{detail:'Três rituais iniciais e um por avanço de classe; acesso a novos círculos nos níveis 5, 11 e 17.'},
 'Camuflar Ocultismo':{detail:'Oculta sigilos. Custo adicional de 2 PE/PD para conjurar sem componentes ou gestos, com possibilidade de identificação por Ocultismo.'},
 'Criar Selo':{detail:'Produz selos de rituais conhecidos durante interlúdio, pagando o custo de conjuração; máximo simultâneo igual à PRE.'},
 'Envolto em Mistério':{detail:'+5 em Enganação e Intimidação contra quem não é treinado em Ocultismo, conforme a situação.'},
 'Especialista em Elemento':{detail:'Escolha o elemento no registro deste poder. A DT de rituais desse elemento recebe +2.'},
 'Ferramentas Paranormais':{detail:'Diminui em uma categoria um item paranormal e permite ativar esses itens sem seu custo de recurso.'},
 'Fluxo de Poder':{detail:'Sustenta dois rituais usando uma única ação livre; paga os custos de manutenção separadamente.'},
 'Guiado pelo Paranormal':{detail:'Uma ação extra de investigação por cena mediante 2 PE/PD.'},
 'Identificação Paranormal':{detail:'+10 em Ocultismo para identificar criaturas, rituais ou objetos paranormais.'},
 'Improvisar Componentes':{detail:'Uma tentativa por cena, ação completa e Investigação DT 15, para obter componentes de um elemento se a cena permitir.'},
 'Intuição Paranormal':{detail:'Adiciona INT ou PRE ao teste para facilitar investigação.'},
 'Mestre em Elemento':{detail:'Diminui em 1 o custo dos rituais do elemento especializado; requer a especialização correspondente.'},
 'Ritual Potente':{detail:'Acrescenta INT aos resultados de cura ou dano causados pelos rituais.'},
 'Ritual Predileto':{detail:'Escolha um ritual conhecido; reduz seu custo em 1, cumulativamente.'},
 'Tatuagem Ritualística':{detail:'Diminui em 1 o custo de rituais pessoais que tenham você como alvo.'},
 'Treinamento em Perícia':{detail:'Escolha duas perícias para treinar ou elevar o grau permitido pelo avanço de classe.'},
 'Transcender':{detail:'Registre a escolha autorizada pela mesa; poderes paranormais usam NEX real e escolhas de classe/trilha usam as regras da mesa.'},

 'Tenacidade':{detail:'Concede treinamento em Fortitude ou +2 se já treinado. Quando estiver morrendo e ainda consciente com PV positivo, pode tentar encerrar a condição como ação livre com Fortitude DT 20, aumentando a DT em 10 por tentativa anterior na cena.',verified:true,review:true},
 'Sentidos Aguçados':{detail:'Concede treinamento em Percepção ou +2 se já treinado. Não fica desprevenido por não ver um inimigo e pode repetir a chance de falha por camuflagem.',verified:true,review:true},
 'Sobrevivencialista':{detail:'Concede treinamento em Sobrevivência ou +2 se já treinado. +2 contra efeitos climáticos; terreno difícil natural não reduz movimento nem impede investidas.',verified:true,review:true},
 'Sorrateiro':{detail:'Concede treinamento em Furtividade ou +2 se já treinado. Elimina a penalidade por se mover normalmente em furtividade e por seguir alguém sem esconderijos ou movimento.',verified:true,review:true},

 'Vitalidade Reforçada':{detail:'A cada nível (ou 5% de NEX no modo padrão), +1 PV máximo; +2 em Fortitude.',verified:true},
 'Vontade Inabalável':{detail:'+1 PE a cada dois níveis (ou 10% de NEX no modo padrão), além de +2 em Vontade. No modo PD, o motor converte o bônus de recurso.',verified:true},
 'Sangue de Ferro':{detail:'O motor aplica +2 PV por nível; com afinidade de Sangue a partir de 50% de NEX, também +5 em Fortitude.',affinityDetail:'+5 em Fortitude com afinidade de Sangue nesta mesa.',automation:true},
 'Potencial Aprimorado':{detail:'O motor acrescenta +1 ao recurso de esforço por nível; com afinidade de Morte, esse bônus passa a +2 por nível.',affinityDetail:'Dobra o bônus de recurso de esforço.',automation:true}
};
export function enrichCatalog(catalog){
 const out=catalog.map(x=>({...x,...(notes[x.name]||{}),...((x.name==='Vitalidade Reforçada'||x.name==='Vontade Inabalável')?{automation:true}:{})}));
 for(const p of PARANORMAL_INDEX){const i=out.findIndex(x=>x.kind==='Poder'&&x.name===p.name);if(i<0)out.push(p);else out[i]={...out[i],...p,id:out[i].id};}
 for(const r of [...RITUAL_INDEX.flatMap(x=>x.name==='Amaldiçoar Arma'?['Conhecimento','Energia','Morte','Sangue'].map(el=>({...x,name:x.name+' ('+el+')',element:el,id:x.id+'-'+el})): [x]),...REVIEWED_RITUALS]){const i=out.findIndex(x=>x.kind==='Ritual'&&x.name===r.name);if(i<0)out.push(r);else out[i]={...out[i],...r,id:out[i].id};}
 return out;
}
// Upgrade only empty/generic descriptions on existing catalog-linked records, preserving edits.
export function hydrateDescriptions(c,catalog){
 for(const a of [...c.abilities,...c.items,...c.actions]){
  const x=catalog.find(x=>a.catalogId?x.id===a.catalogId:x.name===a.name&&['Classe','Origem'].includes(a.kind));
  const n=notes[a.name]||x;if(a.kind==='Trilha')continue;if(a.kind==='Poder'&&!a.powerGroup)a.powerGroup=powerGroupOf(a,catalog);
  if(n?.detail&&(!a.detail||/^(Consulte|Ritual de [1-4]º círculo; consulte|Dados de conjuração indexados|Efeito conforme|Poder de .*consulte)/i.test(a.detail)))a.detail=n.detail;
  if(x?.affinityDetail&&!a.affinityDetail)a.affinityDetail=x.affinityDetail;
 }
}
export const powerGroups=['class','general','paranormal'];
export function powerGroupOf(x,catalog=[]){
 if(!x||x.kind==='Ritual'||x.kind==='Item'||x.kind==='Ação')return '';
 if(['Trilha','Classe','Origem'].includes(x.kind))return 'class';
 if(x.powerGroup&&powerGroups.includes(x.powerGroup))return x.powerGroup;
 const ref=catalog.find(v=>v.id===x.catalogId)||catalog.find(v=>v.name===x.name&&v.kind==='Poder');
 const p=ref||x;
 if(p.kind!=='Poder'&&x.kind!=='Poder')return 'class';
 if(p.element||p.requirements?.elementCount||['Sangue','Morte','Energia','Conhecimento','Medo','Variável'].includes(x.element)&&x.name!=='Especialista em Elemento'&&x.name!=='Mestre em Elemento')return 'paranormal';
 if(p.requirements?.className||['Treinamento em Perícia','Transcender'].includes(x.name))return 'class';
 return 'general';
}
export const alphaByName=(a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR',{sensitivity:'base'});
export function catalogMatches(x,group){if(powerGroups.includes(group))return ['Poder','Trilha'].includes(x.kind)&&powerGroupOf(x)===group;return group==='rituals'?x.kind==='Ritual':group==='items'?x.kind==='Item':group==='actions'?x.kind==='Ação':x.kind==='Poder'||x.kind==='Trilha';}
export function recordFromCatalog(x){return {id:uid(),catalogId:x.id,powerGroup:powerGroupOf(x),name:x.name,kind:x.kind==='Item'?(x.category||'Item'):x.kind,source:x.source||'',detail:x.detail||'',cost:x.cost||0,formula:x.formula||'',element:x.element||'',dtElement:x.dtElement||'',dtBonus:x.dtBonus||0,circle:x.circle||0,effects:normalizeModifiers(x.effects),ritualMeta:x.ritualMeta||{},variants:x.variants||[],affinityDetail:x.affinityDetail||'',verified:x.verified===true,indexedCost:x.indexedCost===true,active:true,equipped:false};}
export function insertCatalogRecord(c,x){
 const issues=requirementsFor(c,x);if(issues.length)throw Error(issues.join('; '));
 if(x.kind==='Trilha'&&x.requirements?.className===c.className){if(c.path&&c.path!==x.name)throw Error('Altere a trilha na aba Evolução antes de escolher outra.');c.path=x.name;refreshDerived(c);return c.abilities.find(a=>a.slot==='t2')||x;}
 const key=x.kind==='Item'?'items':x.kind==='Ação'?'actions':'abilities';
 if(c[key].length>=200)throw Error('Limite de registros.');
 if(key!=='items'&&!x.repeatable&&c[key].some(a=>a.catalogId===x.id||(a.name===x.name&&a.kind===x.kind)))throw Error('Registro já está na ficha.');
 const entry=recordFromCatalog(x);
 if(x.kind==='Ritual'){learnRitual(c,x);Object.assign(c.abilities.at(-1),entry);}
 else c[key].push(entry);
 refreshDerived(c);return entry;
}
export function availableCircle(c){if(c.ritualCircle>0)return c.ritualCircle;if(c.className!=='Ocultista')return 0;const l=c.progression==='separate'?c.level:(c.nex>=99?20:Math.floor(c.nex/5));return l>=17?4:l>=11?3:l>=5?2:1;}
export function ritualOptions(c,x){return [{name:'Normal',cost:x.cost,detail:x.detail,minCircle:x.circle||0,affinity:false},...(x.variants||[])].map(v=>({...v,issues:[...(Math.max(x.circle||0,v.minCircle||0)>availableCircle(c)?['Acesso ao '+Math.max(x.circle||0,v.minCircle||0)+'º círculo não registrado']:[]),...(v.affinity&&(c.nex<50||c.affinity!==x.element)?['Afinidade com '+x.element+' exigida']:[])]}));}
export function spendRitual(c,x,variant){if(x.kind!=='Ritual'||(!x.verified&&!x.indexedCost))throw Error('Custo não conferido; use o campo manual.');const v=ritualOptions(c,x).find(v=>v.name===variant);if(!v||v.issues.length)throw Error(v?.issues.join('; ')||'Versão indisponível.');const k=c.mode==='PD'?'PD':'PE',r=c.resources[k];if(c.limit>0&&v.cost>c.limit)throw Error('Custo acima do limite de gasto por turno.');if(!Number.isInteger(v.cost)||v.cost<0||r.current<v.cost)throw Error('Recurso insuficiente ou custo inválido.');r.current-=v.cost;return v.cost;}
