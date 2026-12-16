export const RITUAL_INDEX=(()=>{
// Índice de dados factuais dos rituais; nenhuma transcrição integral.
// Nome | página impressa | elemento (C/E/M/S/F/V) e círculo | formas (acréscimo, círculo mínimo, afinidade)
const BASE=`Alterar Destino|124|E4|V5
Alterar Memória|124|C3|V4/4
Amaldiçoar Arma|124|V1|D2/2,V5/3A
Amaldiçoar Tecnologia|124|E1|D2/2,V5/3A
Âncora Temporal|124|M3|V4/4
Aprimorar Físico|125|S2|D3/3,V7/4A
Aprimorar Mente|125|C2|D3/3,V7/4A
Arma Atroz|125|S1|D2/2,V5/3A
Armadura de Sangue|125|S1|D5/3,V9/4A
Canalizar o Medo|125|F4|
Capturar o Coração|125|S4|
Chamas do Caos|126|E2|D3
Cicatrização|126|M1|D2/2,V9/4A
Cinerária|126|F1|D2,V5
Coincidência Forçada|126|E1|D2/2,V5/3A
Compreensão Paranormal|126|C1|D2/2,V5/3
Conhecendo o Medo|127|F4|
Consumir Manancial|127|M1|D2/2,V5/3A
Contato Paranormal|127|C3|D4/4,V9/4A
Contenção Fantasmagórica|127|E2|D3/3,V5/3A
Controle Mental|128|C4|D5,V10A
Convocação Instantânea|128|E3|D4,V9
Convocar o Algoz|128|M4|
Corpo Adaptado|128|S1|D2,V5
Decadência|129|M1|D2,V5/3
Definhar|129|M1|D2/2,V5/3A
Deflagração de Energia|129|E4|V5
Desacelerar Impacto|129|M2|D3
Descarnar|129|S2|D3/3,V7/3A
Detecção de Ameaças|130|C2|D3/3,V5/4
Dissipar Ritual|130|F3|
Dissonância Acústica|130|E2|D1,V3/3
Distorção Temporal|130|M4|
Distorcer Aparência|130|S1|D2,V5/3
Eco Espiral|131|M2|D3,V7/4A
Eletrocussão|131|E1|D2/2,V5/3
Embaralhar|131|E1|D2/2,V5/3
Enfeitiçar|131|C1|D2/2,V5/3
Esconder dos Olhos|132|C2|D3/3,V7/4A
Espirais da Perdição|132|M1|D2/2,V8/3
Ferver Sangue|132|S3|V4/4A
Fim Inevitável|132|M4|D5A,V10A
Flagelo de Sangue|133|S2|D3/3,V7/4A
Forma Monstruosa|133|S3|D3/3,V9/4A
Fortalecimento Sensorial|133|S1|D2/2,V5/4A
Hemofagia|133|S2|D3,V7/4
Inexistir|134|C4|D5,V10A
Invadir Mente|134|C2|D3/3
Invólucro de Carne|134|S4|
Lâmina do Medo|135|F4|
Localização|135|C2|D3,V7/4
Luz|135|E1|D2/2,V5/3
Medo Tangível|135|F4|
Mergulho Mental|136|C3|V4/4
Miasma Entrópico|136|M2|D3,V7/3
Nuvem de Cinzas|136|M1|D2/2,V5/3
Ódio Incontrolável|136|S1|D2,V5/3A
Ouvir os Sussurros|137|C1|D2/2,V5/3
Paradoxo|137|M2|D3,V7/4
Perturbação|137|C1|D2,V5/3A
Poeira da Podridão|138|M3|V4
Polarização Caótica|138|E1|D2,V5
Possessão|138|C4|
Presença do Medo|139|F4|
Proteção contra Rituais|139|F2|D3/3,V6/4
Purgatório|139|S3|
Rejeitar Névoa|139|F2|D2
Salto Fantasma|139|E3|D2,V4
Sopro do Caos|140|E2|D3,V9
Tecer Ilusão|140|C1|D2/2
Tela de Ruído|141|E2|D3,V7/4
Teletransporte|141|E4|V5
Tentáculos de Lodo|141|M3|V5
Terceiro Olho|141|C1|D2,V5
Transfigurar Água|142|E3|V5
Transfigurar Terra|142|E3|D3,V7/4
Transfusão Vital|142|S2|D3/3,V7/4
Velocidade Mortal|142|M2|D3,V7/4A
Vidência|143|C3|
Vínculo de Sangue|143|S4|
Vomitar Pestes|143|S3|D2,V5
Zerar Entropia|143|M3|D4/4,V11/4A`;
const SAH=`Esfolar|48|S1|D2/2,V5/3
Sede de Adrenalina|49|S2|D3,V7/4A
Odor da Caçada|49|S3|D4,V9A
Martírio de Sangue|50|S4|D5A
Apagar as Luzes|50|M1|D2/2,V5/3
Língua Morta|51|M2|D3,V7/4A
Fedor Pútrido|52|M3|D4,V9A
Singularidade Temporal|52|M4|D5,V10
Desfazer Sinapses|53|C1|D2/2,V5/3
Aurora da Verdade|53|C2|D3,V7/4A
Relembrar Fragmento|54|C3|D4,V9A
Pronunciar Sigilo|54|C4|D5,V10A
Overclock|55|E1|D2/2,V5/3
Tremeluzir|55|E2|D3,V7/4
Mutar|56|E3|D4,V9A
Milagre Ionizante|56|E3|`;
const AS02=`Mapa Sanguíneo|65|S2|D3
Capturar Momento|66|M2|D3,V7/3
Labirinto Mental|66|C2|D3,V7/3
Rajada Caótica|67|E2|D3,V7/3`;
const ELEM={C:'Conhecimento',E:'Energia',M:'Morte',S:'Sangue',F:'Medo',V:'Variável'};
const costs=[0,1,3,6,10];
// Cabeçalhos mecânicos, sem descrições narrativas.
const metadata=`Alterar Destino|Reação|Pessoal|Você|Instantânea
Alterar Memória|Padrão|Toque|1 pessoa|Instantânea|Vontade anula
Amaldiçoar Arma|Padrão|Toque|1 arma ou pacote de munição|Cena
Amaldiçoar Tecnologia|Padrão|Toque|1 acessório ou arma de fogo|Cena
Âncora Temporal|Padrão|Curto|1 ser|Cena|Vontade parcial
Aprimorar Físico|Padrão|Toque|1 ser|Cena
Aprimorar Mente|Padrão|Toque|1 ser|Cena
Arma Atroz|Padrão|Toque|1 arma corpo a corpo|Sustentada
Armadura de Sangue|Padrão|Pessoal|Você|Cena
Canalizar o Medo|Padrão|Toque|1 pessoa|Até descarregar
Capturar o Coração|Padrão|Curto|1 pessoa|Cena|Vontade parcial
Chamas do Caos|Padrão|Curto|Variável|Cena
Cicatrização|Padrão|Toque|1 ser|Instantânea
Cinerária|Padrão|Curto|Raio 6 m|Cena
Coincidência Forçada|Padrão|Curto
Compreensão Paranormal|Padrão|Toque|1 ser ou objeto|Cena|Vontade anula
Conhecendo o Medo|Padrão|Toque|1 pessoa|Cena|Vontade parcial
Consumir Manancial|Padrão|Pessoal|Você|Instantânea
Contato Paranormal|Completa|Pessoal|Você|1 dia
Contenção Fantasmagórica|Padrão|Médio|1 ser|Cena|Reflexos anula
Controle Mental|Padrão|Médio|1 pessoa ou animal
Convocação Instantânea|Padrão|Ilimitado|1 objeto de até 2 espaços
Convocar o Algoz|Padrão|1,5 m|1 pessoa|Sustentada|Vontade parcial
Corpo Adaptado|Padrão|Toque|1 pessoa ou animal|Cena
Decadência|Padrão|Toque|1 ser|Instantânea|Fortitude reduz
Definhar|Padrão|Curto|1 ser|Cena
Deflagração de Energia|Completa|Pessoal|Raio 15 m||Fortitude parcial
Desacelerar Impacto|Reação|Curto
Descarnar|Padrão|Toque
Detecção de Ameaças|Padrão|Pessoal|Raio 18 m|Cena
Dissipar Ritual|Padrão|Médio
Dissonância Acústica|Padrão|Médio|Raio 6 m
Distorção Temporal|Padrão|Pessoal|Variável|Variável
Distorcer Aparência|Padrão|Pessoal|Você|Cena
Eco Espiral|Padrão|Curto|1 ser|2 rodadas|Fortitude reduz
Eletrocussão|Padrão|Curto|1 ser ou objeto|Instantânea|Fortitude parcial
Embaralhar|Padrão|Pessoal|Você|Cena
Enfeitiçar|Padrão|Curto|1 pessoa|Cena|Vontade anula
Esconder dos Olhos|Livre|Pessoal|Você|1 rodada
Espirais da Perdição|Padrão|Curto|1 ser|Cena
Ferver Sangue|Padrão|Curto|1 ser|Sustentada|Fortitude parcial
Fim Inevitável|Completa|Extremo|Buraco negro
Flagelo de Sangue|Padrão|Toque|1 pessoa|Cena|Fortitude parcial
Forma Monstruosa|Padrão|Pessoal|Você|Cena
Fortalecimento Sensorial|Padrão|Pessoal|Você|Cena
Hemofagia|Padrão|Toque|1 ser|Instantânea|Fortitude reduz
Inexistir|Padrão|Toque|1 ser|Instantânea|Vontade parcial
Invadir Mente|Padrão|Médio ou toque|1 ser ou 2 pessoas
Invólucro de Carne|Padrão|Curto|1 clone|Cena
Lâmina do Medo|Padrão|Toque|1 ser|Instantânea|Fortitude parcial
Localização|Padrão|Pessoal|Raio 90 m
Luz|Padrão|Curto|1 objeto|Cena
Medo Tangível|Padrão|Pessoal|Você|Cena
Mergulho Mental|Padrão|Toque|1 pessoa
Miasma Entrópico|Padrão|Médio|Raio 6 m
Nuvem de Cinzas|Padrão|Curto|Raio 6 m
Ódio Incontrolável|Padrão|Toque|1 pessoa|Cena
Ouvir os Sussurros|Completa|Pessoal|Você|Instantânea
Paradoxo|Padrão|Médio|Raio 6 m
Perturbação|Padrão|Curto|1 pessoa|1 rodada|Vontade anula
Poeira da Podridão|Padrão|Médio|Raio 6 m
Polarização Caótica|Padrão|Curto|Você|Sustentada
Possessão|Padrão|Longo|1 pessoa viva ou morta|1 dia|Vontade anula
Presença do Medo|Padrão|Pessoal|Raio 9 m
Proteção contra Rituais|Padrão|Toque|1 ser|Cena
Purgatório|Padrão|Curto|Raio 6 m|Sustentada|Fortitude parcial
Rejeitar Névoa|Padrão|Curto|Raio 6 m|Cena
Salto Fantasma|Padrão|Médio|Você|Instantânea
Sopro do Caos|Padrão|Médio|Variável
Tecer Ilusão|Padrão|Médio
Tela de Ruído|Padrão|Pessoal|Você|Cena
Teletransporte|Padrão|Toque|Até 5 voluntários
Tentáculos de Lodo|Padrão|Médio|Raio 6 m
Terceiro Olho|Padrão|Pessoal|Você|Cena
Transfigurar Água|Padrão|Longo|Raio 30 m
Transfigurar Terra|Padrão|Longo|9 cubos de 1,5 m|Instantânea|Variável
Transfusão Vital|Padrão|Toque|1 ser|Instantânea
Velocidade Mortal|Padrão|Curto|1 ser|Sustentada
Vidência|Completa|Ilimitado|1 ser|5 rodadas|Vontade anula
Vínculo de Sangue|Padrão|Curto|1 ser
Vomitar Pestes|Padrão|Médio|1 enxame Grande
Zerar Entropia|Padrão|Curto|1 pessoa|Cena|Vontade parcial
Mapa Sanguíneo|Padrão|Toque|1 superfície|Cena|Vontade evita`;
const meta=Object.fromEntries(metadata.split('\n').map(row=>{const [name,...values]=row.split('|');return [name,Object.fromEntries(['execution','range','target','duration','resistance'].map((k,i)=>[k,values[i]||'']))]}));
const notes={
 'Cicatrização':['Restaura 3d8+3 PV; acrescenta um ano à idade do alvo.','Cura 5d8+5 PV.','Cura 7d8+7 PV, alcance curto e alvos escolhidos.'],
 'Cinerária':['Névoa paranormal: +5 DT aos rituais lançados em seu interior.','Também reduz os custos em 2.','Também maximiza o dano dos rituais.'],
 'Coincidência Forçada':['+2 em testes de perícia até o fim da cena.','Beneficia os aliados escolhidos.','Aliados escolhidos recebem +5.'],
 'Compreensão Paranormal':['Permite interpretar informações em linguagem desconhecida; confira os demais modos de uso e resistência na fonte.'],
 'Consumir Manancial':['Concede 3d6 PV temporários até o fim da cena.','Concede 6d6 PV temporários.','Afeta uma área; PV temporários correspondem ao dano total provocado pelo efeito.'],
 'Corpo Adaptado':['Protege contra temperaturas extremas, afogamento e sufocamento por fumaça nas condições descritas no livro.','Dura um dia.','Alcance curto; pessoas ou animais selecionados.'],
 'Nuvem de Cinzas':['Obscurece visão em uma área; vento pode dispersar o efeito.','Permite que seres selecionados enxerguem normalmente.','Dentro da nuvem, movimento limitado a 3 m e −2 em testes de ataque.'],
 'Ouvir os Sussurros':['Consulta o mestre sobre uma decisão iminente da cena; há chance de resposta incorreta e consultas repetidas não mudam a primeira resposta.'],

 'Alterar Destino':['+15 em resistência ou Defesa contra um ataque.','','Em vez de pessoal, pode beneficiar um aliado em alcance curto.'],
 'Alterar Memória':['Modifica detalhes ou suprime memórias da última hora; retorno após 1d4 dias. Não reescreve eventos inteiros.','','Janela de 24 horas.'],
 'Aprimorar Físico':['+1 em AGI ou FOR, escolhido pelo alvo.','Bônus +2.','Bônus +3.'],
 'Aprimorar Mente':['+1 em INT ou PRE, sem conceder PE ou treinamento.','Bônus +2.','Bônus +3.'],
 'Armadura de Sangue':['+5 Defesa; acumula com outros rituais, não com equipamento.','+10 Defesa e RD 5 contra balístico, corte, impacto e perfuração.','+15 Defesa e RD 10 nesses tipos.'],
 'Amaldiçoar Arma':['Escolha um elemento ao aprender. +1d6 de dano desse elemento.','+2d6.','+4d6.'],
 'Amaldiçoar Tecnologia':['Aplica uma modificação ao item durante a cena.','Duas modificações.','Três modificações.'],
 'Arma Atroz':['+2 em ataques e +1 na margem de ameaça.','Bônus de ataque +5.','+5 em ataques, +2 margem e multiplicador de crítico.'],
 'Âncora Temporal':['Em cada turno, Vontade: falha impede movimento; dois sucessos consecutivos encerram o efeito.','','Afeta seres escolhidos.'],
 'Mapa Sanguíneo':['Mapa atualizado da posição de seres até 1 km; Vontade evita.','Também indica faixas de PV dos seres que não resistirem.',''],
 'Apagar as Luzes':['Escurece fontes luminosas e concede visão no escuro ao conjurador até o fim da cena.','Alcance longo.','Como discente e até cinco outros seres ganham visão no escuro.'],
 'Singularidade Temporal':['Acelera a deterioração de objeto comum; resultado conforme material e mestre. Portador pode proteger com Fortitude.','Objeto Grande.','Objeto Enorme.'],
 'Overclock':['Após teste de Tecnologia, permite resolver a obtenção de informação com desafio acordado na mesa; aparelho fica inutilizável.','Tolera um erro no desafio.','Tolera dois erros no desafio.'],
 'Milagre Ionizante':['Remove uma condição dentre as listadas na fonte, ou doença ou veneno. Não afeta condições permanentes nem efeitos de Energia. O alvo faz Fortitude DT 30; falha causa incubação de infectcídio.','',''],
 'Mutar':['Isola sons emitidos e recebidos; +10 Furtividade.','Toque, um ser.','Curto, até cinco seres.'],
 'Relembrar Fragmento':['Restaura temporariamente uma fonte escrita danificada enquanto for tocada.','Até fim da missão.','Permite alterar o conteúdo até o fim da missão.'],
 'Aurora da Verdade':['Impede mentira na área salvo resistência; revela ocultos.','Alcance médio, raio 9 m, conjurador isento.','Alcance longo, cena, ouve falas à distância.']
};
const groups=[['Livro básico v1.1','base',BASE],['Sobrevivendo ao Horror','sah',SAH],['Arquivos Secretos 02 v1.1','as02',AS02],['Arquivos Secretos 04 v1.1','as04','Backup|68|E2|D3/3,V7/4A'],['Arquivos Secretos 06 v1.1','as06','Hesitação Forçada|72|C1|D2/2,V5/3A'],['Arquivos Secretos 07 v1.1','as07','Vampirismo|76|S2|D7/3,V12/4A']];
return groups.flatMap(([source,prefix,rows])=>rows.split('\n').map((row,i)=>{
 const [name,page,spec,vs='']=row.split('|'),circle=Number(spec[1]),cost=costs[circle],n=notes[name];
 const variants=vs.split(',').filter(Boolean).map(s=>{const m=s.match(/^([DV])(\d+)(?:\/(\d))?(A)?$/);return {name:m[1]==='D'?'Discente':'Verdadeiro',cost:cost+Number(m[2]),minCircle:Number(m[3]||circle),affinity:!!m[4],detail:n?.[m[1]==='D'?1:2]||'Efeito específico: consulte a página indicada.'};});
 return {id:'ritual-index-'+prefix+'-'+i,name,kind:'Ritual',element:ELEM[spec[0]],circle,cost,source:source+' · p. '+page,detail:n?.[0]||'Dados de conjuração indexados; descrição do efeito disponível na fonte.',ritualMeta:meta[name]||{},variants,requirements:{},review:true,verified:false,indexedCost:true};
}));

})();
