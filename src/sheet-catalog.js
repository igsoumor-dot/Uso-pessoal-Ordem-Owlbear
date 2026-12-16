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
"Ritual Intenso":{"detail":"Acrescenta PRE às rolagens de dano e cura dos rituais."},
"Saúde Sobrenatural":{"detail":"Uma vez por cena, movimento e 3 PE/PD concedem PV temporários iguais a PRE × 10; não acumulam consigo."},
"Acostumado a Maldição de Elemento":{"detail":"Escolha um elemento diferente de Medo; evita perda de SAN por falha relacionada ao preço da maldição desse elemento. Outros efeitos permanecem."},
"Reter Ritual de Combate":{"detail":"Na regra opcional de retenção, permite converter efeitos retidos em duração de cena nas condições indicadas na fonte."},
"Habilidade Aprimorada":{"detail":"+2 DT de uma habilidade ou ritual escolhido; duas escolhas para o mesmo efeito dão +5 no total."},
"Instintos Urbanos":{"detail":"Treina Crime ou +2; teste de Crime DT 20 ao entrar em ambiente fechado pode conceder vantagens de fuga ou Defesa."},
"Curiosidade Oculta":{"detail":"Treina Ocultismo ou +2; 2 PE/PD permitem substituir teste de Vontade por Ocultismo."},
"Especialista Esotérico":{"detail":"Permite combinar até três catalisadores ritualísticos diferentes."},
"Placas Sanguinolentas":{"detail":"Ao conjurar ritual de Sangue, recebe Defesa adicional igual ao círculo até o próximo turno.","affinityDetail":"O bônus passa a ser círculo +2."},
"Sangue Corrosivo":{"detail":"Movimento e 1 PE/PD ativam efeito reativo de Sangue até o fim da cena; causa 1d10 quando sofre dano de ser adjacente.","affinityDetail":"Efeito passa a 2d10."},
"Sangue Prazeroso":{"detail":"Enquanto machucado, recebe RD 5.","affinityDetail":"Também recebe 20 PV temporários uma vez por cena."},
"Guardião da Tropa":{"detail":"Reação e 2 PE/PD permitem proteger um aliado adjacente de efeito de alvo único. Defesa ou resistência bem-sucedida pode recuperar 1 SAN; nova aquisição amplia alcance."},
"Flagelo Bem Aproveitado":{"detail":"Altera a taxa de Poder do Flagelo para 1 PV por PE."},
"Recuperação Flagelante":{"detail":"Permite recuperar PV gastos com Poder do Flagelo por outros métodos entre interlúdios, uma vez por aquisição, até três usos."},
"Ambidestria":{"detail":"Permite dois ataques na ação Agredir com armas elegíveis; combinação com Combater com Duas Armas remove a penalidade e amplia opções de equipamento."},
"Combatente Esforçado":{"detail":"Aumenta o recurso de esforço por avanço conforme a regra do Arquivo Secreto; requer FOR 3 ou VIG 3. Confira a adaptação a PD."},
"Treinamento Militarizado":{"detail":"Uma vez por interlúdio, Exercitar-se não gasta ação; bônus passa a 1d8 e pode ser empregado em dano."},
"Análise Conturbada":{"detail":"Ação padrão durante investigação: participantes voluntários rolam 1d6, somando o resultado a testes de INT/PRE na cena e perdendo a mesma quantidade de SAN."},

"Apego Angustiado":{"detail":"Mantém o personagem consciente sob a condição morrendo, mas impõe custo de SAN ao terminar rodadas nessa condição."},
"Deixe os Sussurros Guiarem":{"detail":"Uma vez por cena, 2 PE/PD e uma rodada concedem +2 em testes de investigação; falhas têm custo de SAN."},
"Domínio Esotérico":{"detail":"Permite combinar dois catalisadores ritualísticos diferentes na mesma conjuração."},
"Estalos Macabros":{"detail":"Gaste 1 PE/PD para usar Ocultismo em ações de distração; +5 contra pessoas e animais."},
"Minha Dor me Impulsiona":{"detail":"Com a condição de PV indicada no livro, 1 PE/PD adiciona 1d6 a Acrobacia, Atletismo ou Furtividade."},
"Nos Olhos do Monstro":{"detail":"Uma rodada e 3 PE/PD: +5 em testes contra uma criatura paranormal visível, exceto ataques, até o fim da cena."},
"Olhar Sinistro":{"detail":"Permite usar PRE como atributo de Ocultismo e Ocultismo na ação Coagir."},
"Sentido Premonitório":{"detail":"3 PE/PD para antecipar acontecimentos de investigação, perseguição e furtividade no RPG; manutenção de 1 por rodada."},
"Sincronia Paranormal":{"detail":"Ação padrão e 2 PE/PD: estabelece conexão com aliados elegíveis; distribui PRE dados extras de INT/PRE por rodada. Manutenção de 1 por rodada."},
"Traçado Conjuratório":{"detail":"Ação completa e 1 PE/PD: cria símbolo de 1,5 m que concede +2 Ocultismo, resistências e DT de rituais enquanto estiver dentro dele."},
"Espreitar da Besta":{"detail":"+5 Furtividade; opções especiais em perseguição e furtividade.","affinityDetail":"Furtividade passa a +10."},
"Instintos Sanguinários":{"detail":"Concede faro e visão no escuro.","affinityDetail":"Imunidade a flanqueamento e desprevenido; +5 em resistências contra armadilhas."},
"Antecipar Vitalidade":{"detail":"+1d20 em teste em troca de carga de antecipação; limite VIG. Cargas substituem recuperação de PV ao dormir.","affinityDetail":"Limite aumenta em 2; perde duas cargas ao dormir."},
"Aura de Pavor":{"detail":"Movimento e 2 PE/PD: impõe condição de medo a alvo elegível em alcance médio, conforme Vontade e duração.","affinityDetail":"+5 na DT e alvos escolhidos no alcance."},
"Absorver Conhecimento":{"detail":"Ação completa e 1 PE/PD: obtém resposta presente em fonte escrita. Melhora o dado concedido pela ação Ler.","affinityDetail":"Reduz em 1 o custo de ritual de Conhecimento elegível ao tocar o alvo."},
"Apatia Herege":{"detail":"Gaste 2 PE/PD para repetir teste contra condição de medo; deve aceitar o novo resultado.","affinityDetail":"Pode repetir após conhecer o resultado e ficar com a melhor rolagem."},
"Conexão Empática":{"detail":"Ação completa e 2 PE/PD: comunicação paranormal com aparelho ligado enquanto mantém contato; informação depende do aparelho e do mestre.","affinityDetail":"+5 nos testes de INT/PRE relacionados ao aparelho."},
"Valer-se do Caos":{"detail":"Pode ganhar +1d20 em teste, com risco de perda de SAN em falha ou resultado extra até 5.","affinityDetail":"O limiar do dado extra passa a 1 ou 2; falha ainda tem custo."},

 "Artista Marcial":{detail:"Ataque desarmado usa 1d6 de dano, pode ser letal e conta como ágil; passa a 1d8 no nível 7 e 1d10 no 14."},
 "Combater com Duas Armas":{detail:"Permite dois ataques na ação Agredir com duas armas elegíveis; sofre −1d20 nos ataques até o próximo turno."},
 "Saque Rápido":{detail:"Sacar e guardar itens passa a ação livre; efeito de recarga depende da regra opcional da mesa."},
 "Tiro Certeiro":{detail:"Soma AGI ao dano de armas de disparo e elimina penalidade de ataque contra alvo em combate corpo a corpo."},
 "Armamento Pesado":{detail:"Concede a proficiência correspondente de equipamento pesado."},
 "Ataque de Oportunidade":{detail:"Reação e 1 PE/PD permitem ataque adicional quando um adversário deixa voluntariamente espaço adjacente."},
 "Combate Defensivo":{detail:"Ao usar Agredir, pode trocar −1d20 em ataques por +5 Defesa até seu próximo turno."},
 "Golpe Demolidor":{detail:"Gaste 1 PE/PD para acrescentar dois dados de dano contra objeto ou em manobra Quebrar."},
 "Golpe Pesado":{detail:"Armas corpo a corpo causam um dado adicional de dano."},
 "Proteção Pesada":{detail:"Libera proficiência em proteções pesadas."},
 "Segurar o Gatilho":{detail:"Permite ataques extras sucessivos contra o mesmo alvo após acertos, com custo crescente e limite de recurso; consulte a fonte."},
 "Sentido Tático":{detail:"Movimento e 2 PE/PD: adiciona INT à Defesa e resistências durante a cena."},
 "Tanque de Guerra":{detail:"+2 na Defesa e RD fornecidas pela proteção pesada."},
 "Tiro de Cobertura":{detail:"Ação padrão e 1 PE/PD: teste oposto de Pontaria e Vontade pode impedir deslocamento e impor −5 em ataques até seu próximo turno."},
 "Balística Avançada":{detail:"Proficiência adicional e +2 de dano com armas elegíveis da classe."},
 "Hacker":{detail:"+5 em testes de Tecnologia para invasão de sistemas no jogo; ação completa para a tarefa."},
 "Mãos Rápidas":{detail:"Gaste 1 PE/PD para fazer teste de Crime como ação livre."},
 "Ninja Urbano":{detail:"Proficiência nas armas táticas elegíveis e +2 de dano com elas."},
 "Pensamento Ágil":{detail:"Uma vez por rodada de investigação, 2 PE/PD permitem busca adicional de pistas."},
 "Perito em Explosivos":{detail:"No RPG, soma INT à DT de seus efeitos explosivos e permite excluir INT alvos da área."},
 "Primeira Impressão":{detail:"+2d20 no primeiro teste social elegível da cena."},
 "Caminho para Forca":{detail:"Gaste 1 PE/PD para melhorar a ajuda aos aliados em cenas de perseguição ou furtividade, conforme a ação escolhida."},
 "Ciente das Cicatrizes":{detail:"Pode substituir a perícia original por Luta ou Pontaria ao investigar pistas ligadas a armas ou ferimentos."},
 "Correria Desesperada":{detail:"+3 m de deslocamento e +1d20 nos testes para fugir em perseguição."},
 "Engolir o Choro":{detail:"Ignora penalidades de condições em testes de fuga e Furtividade."},
 "Instinto de Fuga":{detail:"+2 nos testes de perícia durante uma cena de perseguição."},
 "Mochileiro":{detail:"+5 espaços de carga e uma vestimenta adicional."},
 "Paranoia Defensiva":{detail:"Uma vez por cena, gaste uma rodada e 3 PE/PD; cada aliado escolhe +5 na próxima Defesa ou em um teste na cena."},
 "Sacrificar os Joelhos":{detail:"Uma vez por perseguição, 2 PE/PD permitem sucesso automático na ação Esforço Extra."},
 "Sem Tempo, Irmão":{detail:"Uma vez por investigação, sucesso automático ao facilitar investigação em troca de evento adicional."},
 "Valentão":{detail:"Pode usar FOR como atributo de Intimidação; uma vez por cena, 1 PE/PD para assustar como ação livre."},
 "Esconderijo Desesperado":{detail:"Movimento normal não penaliza Furtividade; sucesso ao se esconder reduz visibilidade em 2 na cena específica."},
 "Especialista Diletante":{detail:"Escolha um poder elegível de outra classe que não seja de trilha ou paranormal."},
 "Flashback":{detail:"Concede poder de uma origem diferente da sua."},
 "Leitura Fria":{detail:"Uma vez por interlúdio, consulta até três informações pessoais de um NPC; perguntas não respondidas concedem recurso temporário. Sujeito às condições da fonte."},
 "Mãos Firmes":{detail:"Gaste 2 PE/PD para ganhar +1d20 em teste de Furtividade envolvendo esconder-se ou ação discreta com objeto."},
 "Acolher o Terror":{detail:"Concede uma utilização adicional da regra Entregar-se ao Medo por sessão."},
 "Contatos Oportunos":{detail:"Ação de interlúdio para recrutar um aliado elegível até o fim da missão; máximo um por vez e sujeito ao mestre."},
 "Disfarce Sutil":{detail:"Gaste 1 PE/PD para criar disfarce próprio em ação completa sem kit; com kit, +5 no teste."},
 "Plano de Fuga":{detail:"Usa INT na ação Criar Obstáculos de perseguição; uma vez por cena, 2 PE/PD garantem sucesso."},
 "Remoer Memórias":{detail:"Uma vez por cena, 2 PE/PD permitem substituir teste de perícia de INT/PRE por teste de INT DT 15."},
 "Resistir à Pressão":{detail:"Uma vez por investigação, 5 PE/PD acrescentam uma rodada e +2 às perícias de todos nessa rodada."},
 "Acrobático":{detail:"Treina Acrobacia ou +2 se já treinado; ignora restrições de terreno difícil sobre movimento."},
 "Ás do Volante":{detail:"Treina Pilotagem ou +2; uma vez por rodada, teste de Pilotagem pode evitar dano ao veículo no jogo."},
 "Atlético":{detail:"Treina Atletismo ou +2 se já treinado; +3 m de deslocamento."},
 "Atraente":{detail:"+5 em testes sociais elegíveis quando o contexto previsto pelo poder se aplica."},
 "Dedos Ágeis":{detail:"Treina Crime ou +2; reduz custos de ações específicas dessa perícia no RPG."},
 "Detector de Mentiras":{detail:"Treina Intuição ou +2; outros sofrem −10 para mentir a você."},
 "Especialista em Emergências":{detail:"Treina Medicina ou +2; melhora a economia de ações para utilizar medicamentos dentro do RPG."},
 "Estigmado":{detail:"Permite converter dano mental de medo em perda de PV, conforme regras da mesa."},
 "Foco em Perícia":{detail:"+1d20 em uma perícia treinada escolhida, exceto Luta e Pontaria; repetível para outras perícias."},
 "Inventário Organizado":{detail:"+INT espaços; itens de 0,5 espaço passam a 0,25."},
 "Informado":{detail:"Treina Atualidades ou +2; pode usar essa perícia em testes de informação autorizados pelo mestre."},
 "Interrogador":{detail:"Treina Intimidação ou +2; agiliza a ação Coagir no jogo uma vez por cena por alvo."},
 "Mentiroso Nato":{detail:"Treina Enganação ou +2; penalidade para mentira implausível fica em −1d20."},
 "Observador":{detail:"Treina Investigação ou +2; soma INT aos testes de Intuição."},
 "Pai de Pet":{detail:"Treina Adestramento ou +2; companheiro animal fornece +2 em duas perícias elegíveis."},
 "Palavras de Devoção":{detail:"Treina Religião ou +2; uma vez por cena, ação completa e 3 PE/PD dão RD mental 5 a até duas vezes PRE participantes."},
 "Parceiro":{detail:"Concede aliado de tipo escolhido; substituição e disponibilidade dependem das regras de folga e do mestre."},
 "Pensamento Tático":{detail:"Treina Tática ou +2; análise de terreno bem-sucedida concede movimento adicional à equipe na primeira rodada do próximo combate elegível."},
 "Personalidade Esotérica":{detail:"+3 PE/PD e treinamento em Ocultismo, ou +2 se já treinado."},
 "Persuasivo":{detail:"Treina Diplomacia ou +2; reduz em 5 a penalidade por pedidos custosos ou perigosos."},
 "Pesquisador Científico":{detail:"Treina Ciências ou +2; pode usar Ciências para identificar criaturas e animais."},
 "Proativo":{detail:"Treina Iniciativa ou +2; resultado 19 ou 20 em dado de Iniciativa concede ação padrão extra no primeiro turno."},
 "Provisões de Emergência":{detail:"Uma vez por missão, ação de interlúdio permite recuperar suprimentos equivalentes à patente inicial."},
 "Racionalidade Inflexível":{detail:"Permite usar INT para Vontade e cálculo de PE no lugar de PRE; ajuste de PD depende da mesa."},
 "Rato de Computador":{detail:"Treina Tecnologia ou +2; agiliza ações dessa perícia no RPG e permite uma busca de pistas adicional por investigação com computador."},
 "Resposta Rápida":{detail:"Treina Reflexos ou +2; após falhar em Percepção para evitar desprevenido, 2 PE/PD permitem novo teste com Reflexos."},
 "Talentoso":{detail:"Treina Artes ou +2; ao impressionar, melhora o bônus em perícias a cada 5 pontos acima da DT."},
 "Teimosia Obstinada":{detail:"Treina Vontade ou +2; 2 PE/PD concedem +5 contra condição mental ou alteração de atitude."},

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
  const n=x||notes[a.name];if(a.kind==='Trilha')continue;if(a.kind==='Poder'&&!a.powerGroup)a.powerGroup=powerGroupOf(a,catalog);
  if(n?.detail&&(!a.detail||/^(Consulte|Conferir condições adicionais|Selecione a trilha|Ritual de [1-4]º círculo; consulte|Dados de conjuração indexados|Efeito conforme|Poder de .*consulte)/i.test(a.detail)))a.detail=n.detail;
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
 if((p.element&&!['Especialista em Elemento','Mestre em Elemento'].includes(x.name))||p.requirements?.elementCount||['Sangue','Morte','Energia','Conhecimento','Medo','Variável'].includes(x.element)&&x.name!=='Especialista em Elemento'&&x.name!=='Mestre em Elemento')return 'paranormal';
 if(p.requirements?.className||['Treinamento em Perícia','Transcender','Especialista em Elemento','Mestre em Elemento'].includes(x.name))return 'class';
 return 'general';
}
export function uniquePowerChoices(list,group){
 if(!powerGroups.includes(group))return list;
 const seen=new Set();return list.filter(x=>{const key=x.name+'|'+(x.element||'')+'|'+group;if(seen.has(key))return false;seen.add(key);return true;});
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
