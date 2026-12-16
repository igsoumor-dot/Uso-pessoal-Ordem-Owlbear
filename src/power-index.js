// Resumos mecânicos próprios dos poderes paranormais do Livro de Regras (pp. 114–116).
const paranormalRows=[
 ['Aprender Ritual','Variável',114,0,'Aprende ritual de 1º círculo; pode substituir outro conhecido. NEX 45%: até 2º círculo; 75%: até 3º. Respeita limite de rituais. Conta como o elemento aprendido.','',true],
 ['Resistir a Elemento','Variável',114,0,'RD 10 contra o elemento escolhido.','RD aumenta a 20.'],
 ['Expansão de Conhecimento','Conhecimento',114,1,'Escolha um poder de outra classe cujos requisitos cumpra.','Escolha um segundo poder de outra classe.'],
 ['Percepção Paranormal','Conhecimento',114,0,'Ao procurar pistas, repita um dado com resultado abaixo de 10; aceite o novo resultado.','Pode repetir até dois dados.'],
 ['Precognição','Conhecimento',114,1,'+2 Defesa e testes de resistência.','Imunidade a desprevenido.'],
 ['Sensitivo','Conhecimento',114,0,'+5 Diplomacia, Intimidação e Intuição.','Em teste oposto com essas perícias, adversário sofre −1d20.'],
 ['Visão do Oculto','Conhecimento',115,0,'+5 Percepção e visão no escuro.','Ignora camuflagem.'],
 ['Afortunado','Energia',115,0,'Uma repetição por rolagem de resultado 1 em dado que não seja d20.','Também uma repetição de resultado 1 em d20 por teste.'],
 ['Campo Protetor','Energia',115,1,'Ao esquivar, gaste 1 PE/PD para +5 Defesa.','Também +5 Reflexos; sucesso em Reflexos que reduziria dano à metade evita todo o dano até o início do próximo turno.'],
 ['Causalidade Fortuita','Energia',115,0,'DT de busca de pistas diminui em 5 até encontrar uma pista na investigação.','Redução de 5 permanece durante a investigação.'],
 ['Golpe de Sorte','Energia',115,1,'+1 margem de ameaça.','+1 multiplicador de crítico.'],
 ['Manipular Entropia','Energia',115,1,'2 PE/PD: outro ser em alcance curto repete um dado de um teste de perícia.','Escolha quantos dados o alvo repetirá.'],
 ['Encarar a Morte','Morte',115,0,'Durante ação, limite de gasto +1, sem mudar DT.','Aumento total passa a +3 durante ação.'],
 ['Escapar da Morte','Morte',115,1,'Uma vez por cena, se dano reduzir a 0 PV, fica com 1 PV; não se aplica a dano massivo.','Evita o dano; em dano massivo, fica com 1 PV.'],
 ['Potencial Aprimorado','Morte',115,0,'+1 PE/PD por faixa de 5% de NEX.','+2 PE/PD por faixa de 5% de NEX.'],
 ['Potencial Reaproveitado','Morte',115,0,'Uma vez por rodada, sucesso em resistência concede 2 PE/PD temporários cumulativos até fim da cena.','3 pontos temporários.'],
 ['Surto Temporal','Morte',115,2,'3 PE/PD para ação padrão extra no próprio turno, uma vez por cena.','Uma vez por turno.'],
 ['Anatomia Insana','Sangue',116,2,'50% de chance de ignorar dano extra de crítico ou ataque furtivo.','Imune a efeitos de crítico e ataque furtivo.'],
 ['Arma de Sangue','Sangue',116,0,'Ação de movimento e 2 PE/PD: arma paranormal de 1d6 de Sangue até fim da cena; ataque adicional uma vez por turno custa 1 PE/PD.','Arma permanente, 1d10 de Sangue.'],
 ['Sangue de Ferro','Sangue',116,0,'+2 PV por faixa de 5% de NEX.','+5 Fortitude e imunidade a doenças e venenos.'],
 ['Sangue Fervente','Sangue',116,2,'Machucado: +1 AGI ou FOR; escolha ao ativar.','Bônus +2.'],
 ['Sangue Vivo','Sangue',116,1,'Ao ficar machucado pela primeira vez na cena, cura acelerada 2, limitada à metade dos PV máximos; termina na cena ou ao perder a condição.','Cura acelerada 5.']
];
export const PARANORMAL_INDEX=paranormalRows.map(([name,element,page,count,detail,affinityDetail,repeatable],i)=>({id:'paranormal-index-'+i,name,kind:'Poder',element,source:'Livro básico v1.1 · p. '+page,detail,affinityDetail,repeatable:!!repeatable,requirements:count?{elementCount:[element,count]}:{},review:['Variável'].includes(element),verified:true,automation:['Precognição','Sensitivo','Visão do Oculto','Potencial Aprimorado','Sangue de Ferro'].includes(name)}));
