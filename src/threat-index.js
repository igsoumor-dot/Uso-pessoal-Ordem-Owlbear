export const THREAT_INDEX=(()=>{
// Dados numéricos e referências. Entradas parciais não simulam habilidades ausentes.
// nome|página|VD|PV|DEF|deslocamento|AGI FOR INT PRE VIG|elementos|tamanho
const BASE=`Aberração de Carne|182|40|70|19|9|13013|S|G
Aniquilação|186|380|1200|58|15|45345|S|C
Carente|188|300|700|40|12|44234|SM|G
Dama de Sangue|190|60|105|20|12|23122|SM|E
ENPAP-X|193|180|360|36|12|24123|SC|G
Kerberos|194|340|1150|46|18|45035|S|E
Minotauro|197|280|750|44|12|45135|S|G
Mulher Afogada|199|140|240|28|9|43223|SE|G
Titã de Sangue|201|220|550|35|12|25114|S|C
Zumbi de Sangue|202|20|45|17|9|22012|S|M
Zumbi de Sangue Bestial|203|100|200|23|12|23023|S|G
Diabo|206|400|1666|66|18|66666|SC|M
Aracnasita|209|80|140|23|12|32112|M|G
Carniçal Preto da Morte|211|200|400|38|12|44333|MC|M
Ceifador Espiral|213|380|999|58|15|55555|M|G
Enraizado|214|120|140|28|9|33113|M|M
Escutado|216|160|290|29|12|43123|ME|M
Esqueleto de Lodo|217|20|40|14|6|22011|M|M
Marionete|219|280|700|40|6|35152|M|M
Múmia Xipófaga|221|240|400|35|9|54234|M|M
Nidere|224|320|800|50|24|55345|MS|G
Sempiternal|226|360|990|53|12|55454|M|M
Succ|227|40|65|20|12|42011|ME|M
Deus da Morte|230|400|2000|60|15|66557|MC|G
Anjo|234|380|1111|57|24|45555|C|E
Bicho-Papão|237|300|750|41|15|54354|C|G
Espreitador|238|220|500|34|12|42332|C|M
Existido|240|20|36|13|9|11422|C|M
Lembrado|241|100|180|22|9|22422|C|M
Estrangeiro|243|340|750|50|15|35553|CE|G
Ocioso|244|260|390|37|0|15153|C|G
Parasita de Culpa|246|60|90|15|6|20441|CSM|M
Rastejador Sombrio|248|180|330|41|12|43333|CS|M
Silhueta|250|360|500|55|12|44554|C|M
Vulto|251|40|60|19|12|42221|C|M
Máscara do Desespero|254|400|1200|55|12|44665|C|I
Anárquico|257|20|30|21|9|32001|E|M
Anárquico Descontrolado|259|120|120|28|12|43223|E|M
Anomiático|263|240|600|41|18|53143|E|M
Ciborgue|265|80|160|25|9|33223|ES|G
Infecticídio|267|280|600|25|9|35115|ES|E
Perturbado de Energia|268|40|60|19|9|41000|E|M
Sukkalgir|269|160|220|34|18|32332|EC|M
Telopsia|271|340|560|48|12|42352|EM|M
Tempestuoso|273|360|950|56|24|54254|E|M
Viajante|274|200|360|34|9|42342|EC|M
Anfitrião|278|400|1413|59|12|75665|EC|M
Degolificada|282|320|850|45|6|35344|ECSM|M
Bandido|284|10|8|14|9|22111|R|M
Capanga|284|20|17|13|9|12112|R|M
Soldado de Aluguel|284|40|25|18|9|22112|R|M
Assassino|285|80|90|26|9|42332|R|M
Comandante Mercenário|285|120|145|29|6|33223|R|M
Iniciado|286|20|15|16|9|11221|R|M
Investido|286|40|35|17|9|21221|R|M
Líder de Culto|286|140|150|27|9|21332|R|M
Policial|287|20|15|19|9|22112|R|M
Policial de Elite|287|60|40|27|6|33113|R|M
Chefe de Polícia|287|100|105|25|9|23233|R|M
Cão de Guarda|288|10|12|14|12|22012|R|
Enxame de Abelhas|288|10|10|15|3|10010|R|
Enxame de Ratos|288|10|15|13|9|10010|R|
Javaporco|289|20|35|14|12|12013|R|
Onça-Pintada|289|40|55|16|12|33012|R|
Sucuri|289|40|68|16|6|23013|R|`;
const SAH=`Sepultado|127|20|50|16|9|13013|M|G
O Uivar|135|100|100|20|12|30331|E|
Melancolia|140|140|200|29|9|40431|CSM|I
Memento Mori|149|260|650|44|9|11333|MC|
O Terminal|218|260|700|28|15|05245|M|C
Bêbado Local|158|10|6|12|6|11001|R|M
Burocrata|158|10|6|11|9|11221|R|M
Fazendeiro Isolado|159|20|16|16|9|12122|R|M
Religioso|160|40|32|15|9|11231|R|M
Predador Sofisticado|161|60|60|21|9|22231|R|M
Caçador de Gente|162|80|80|23|9|23113|R|M
Artista da Morte|162|140|150|27|9|31331|R|M
Ariranha|163|20|32|16|12|21012|R|
Cavalo|163|10|12|13|15|13012|R|
Enxame de Tocandiras|164|20|22|16|6|10010|R|
Gorila|164|40|70|19|9|23013|R|
Leão|164|60|80|18|15|33012|R|
Lobo|165|20|18|15|12|33012|R|
Touro|165|20|38|15|12|13012|R|
Urso Pardo|165|60|90|19|12|13013|R|`;
const AS01=`Assecla|28|40|30|18|9|12212|R|M
Investido|29|80|90|23|9|13222|R|M
Apóstolo do Sangue|30|200|300|30|9|24233|R|M
Giovanni Opspor|33|80|70|23|9|21431|R|M
Mosto|35|60|100|20|9|14113|R|M
Tarrafa|37|60|80|21|9|32112|R|M
Carrara|38|60|70|18|9|21221|R|M
Nando Salles|39|20|35|16|9|21222|R|M
Anulado|53|100|190|25|9|23113|SC|M
Cleo Brisa|69|60|80|20|9|22222|R|M
Cristino|71|180|240|36|9|33223|R|M`;
const AS02=`Arara-devorada|27|80|120|21|9|32022|S|M
Arara-infernal|28|120|220|26|12|42023|S|G
Jaguatirica|30|10|16|13|12|21011|R|P
Felino-devorado|31|80|140|23|12|32022|S|M
Felino-infernal|32|120|230|28|12|42023|S|G
Jasper|70|80|80|23|9|33112|R|M
Lena Viegas|74|80|60|22|9|21331|R|M
Maria|78|80|60|21|9|31321|R|M
Remi|82|80|80|21|9|21322|R|M
Tuco|86|80|90|24|9|13123|R|M`;
const AS03=`Alê|11|80|45|28|9|31331|R|M
Eloy Furtado|23|80|70|16|9|23113|R|M
Franco|29|80|55|16|9|22112|R|M
Cindy Lopes|37|80|50|17|9|31231|R|M
Caíto|41|20|20|17|9|21211|R|M
Ana|47|100|90|27|9|23113|R|M
Escarlata|69|120|100|28|9|32342|R|M
Coruja|81|40|50|19|9|31321|R|M`;
const AS04=`Assistente de Produção|55|40|20|14|9|11321|R|M
Diretor|57|200|280|28|9|33343|R|M`;
const AS05=`Hospedeiro Parasitado|36|20|10|15|9|11111|R|M
Hospedeiro Aflorado|38|60|100|25|9|22123|T|M
Interflorado|39|40|70|19|9|22111|T|P
Fummu|41|100|200|25|9|32222|T|M
Doppelganger Civil|42|20|14|14|9|11321|T|M
Doppelganger Combatente|43|60|70|19|9|22321|T|M
Doppelganger Cultista|44|160|240|28|9|32342|T|M
Bilu|47|42|42|12|9|32342|T|M
Rastropoda|49|140|200|31|12|22134|T|M`;
const AS06=`Alice Cruzes|28|40|30|18|9|21421|R|M
Ketan Arjuna|33|100|90|20|9|43221|R|M
Laila Verdante|37|80|70|19|9|21341|R|M
Dr. Neruda|41|20|15|14|9|20321|R|M
Cientista da Panacea|56|40|20|16|9|21411|R|M
Manda-Chuva da Panacea|57|120|120|23|9|21333|R|M
Segurança da Panacea|58|80|80|21|9|33122|R|M
Hikikomori|60|20|35|16|9|21111|ES|M
Marca-Passo|61|80|140|23|9|33122|ES|M
Estímulo|62|320|800|50|12|50554|ES|G
Experimento Ssabáka|63|180|360|36|12|33024|MS|M`;
const AS07=`Raziel|40|120|240|28|9|43323|R|M
O Verdadeiro Raziel|41|200|400|38|12|43323|R|M
Alvira|42|120|210|26|9|31242|R|M
Sabara|43|100|200|25|9|33222|R|M
Velisar|44|100|180|25|9|21432|R|M
Zéfero|45|80|140|23|12|23023|R|M
Incinerado|65|60|100|21|9|33002|ES|M
Strzyga|67|120|240|28|9|32342|SM|M`;
const AS09=`Jason Bloom|21|140|200|30|9|23123|R|M
Karen Brown|23|160|240|33|9|42232|R|M
Troy Walker|25|140|180|29|9|23123|R|M
Roy Stevens|27|160|250|32|9|23343|R|M
Stella Green|29|140|190|29|9|32322|R|M
Arnold Strolley|31|140|200|30|9|22423|R|M
Chloe Grey|33|140|170|29|9|32332|R|M
Ryder Staten|34|200|320|34|9|43223|R|M`;
const elements={S:'Sangue',M:'Morte',C:'Conhecimento',E:'Energia',R:'Realidade',T:'Transmissão'},sizes={I:'Minúscula',P:'Pequena',M:'Média',G:'Grande',E:'Enorme',C:'Colossal'};
const groups=[['Livro básico v1.1','base',BASE],['Sobrevivendo ao Horror','sah',SAH],['Arquivos Secretos 01 v1.2','as01',AS01],['Arquivos Secretos 02 v1.1','as02',AS02],['Arquivos Secretos 03 v1.1','as03',AS03],['Arquivos Secretos 04 v1.1','as04',AS04],['Arquivos Secretos 05 v1.1','as05',AS05],['Arquivos Secretos 06 v1.1','as06',AS06],['Arquivos Secretos 07','as07',AS07],['Arquivos Secretos 09 v1.1','as09',AS09]];
return groups.flatMap(([source,prefix,rows])=>rows.split('\n').map((row,i)=>{
 const [name,page,vd,pv,def,movement,attrs,el,size]=row.split('|');return {id:'threat-index-'+prefix+'-'+i,name,source:source+' · p. '+page,vd:Number(vd),pv:Number(pv),def:Number(def),movement:Number(movement),attributes:Object.fromEntries(['AGI','FOR','INT','PRE','VIG'].map((k,i)=>[k,Number(attrs[i])])),element:[...el].map(k=>elements[k]).join(' / '),size:sizes[size]||'',checks:{},partial:true,statsOnly:true};
}));

})();
