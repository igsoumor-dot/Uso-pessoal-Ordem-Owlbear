# Arquivo Limiar · v0.9.2

### Melhorias das fichas

- Abas visíveis em janelas estreitas; rituais com DT de resistência calculada pela progressão de classe e PRE (ajuste adicional ou total manual), círculo e contagem. Especialista em Elemento e Rituais Eficientes reconhecidos para DT.
- Inventário com PP, patente sugerida, crédito, espaços pela FOR e avisos de excesso por categoria e capacidade. Patente da missão e capacidade continuam editáveis. Penalidades de sobrecarga não são aplicadas automaticamente para evitar duplicar ajustes existentes.
- Afinidade: escolha explícita no NEX real 50%+, poderes do elemento recebem identificação de afinidade ativa; bônus permanentes já reconhecidos dependem da automação de efeitos. Efeitos situacionais e suplementos continuam manuais.
- Os 15 caminhos básicos sincronizam nomes de habilidades dos marcos atingidos; escolha pela aba Geral ou Evolução. Trilhas de suplementos/homebrew ainda não têm sincronização completa. Resumos adicionais de poderes e rituais em redação própria; referências incompletas continuam marcadas.
- Reconhece nomes alternativos do livro básico, incluindo Livro de Regras.pdf. Backups anteriores mantêm os valores de recursos e DT manual.


### Biblioteca automática (desktop)

Na primeira abertura, a versão portátil procura PDFs na pasta `Livros` ao lado do executável e também em `Documentos/Arquivo Limiar/Livros`. A aba Fontes permite abrir a pasta padrão, localizar automaticamente ou escolher outra pasta. Uma configuração manual anterior permanece válida. Os arquivos originais são acessados localmente; nenhum PDF está incluído no instalador ou repositório.


## 0.7.1 — criação e fontes

- Criação assistida começa com 1 em cada atributo; quatro pontos livres, ou cinco ao zerar um atributo. Total inicial final de 9 permanece obrigatório. A evolução continua separada.
- Fontes: importação múltipla reconhece os nomes originais dos 11 PDFs. Os arquivos selecionados ficam no IndexedDB do navegador quando disponível; não são publicados nem incluídos nos backups. Cada dispositivo deve importar seus próprios PDFs uma vez.
- Botões de consulta abrem o PDF local na página de referência dentro de uma janela, com opção de abrir no leitor do navegador. Alguns navegadores móveis não exibem PDF incorporado. Referências aproximadas ou incompletas ainda exigem localizar a regra nas páginas próximas.


Site: https://igsoumor-dot.github.io/Uso-pessoal-Ordem-Owlbear/

## Atualização de acervo — 0.7.0

- Foram consultados o Livro de Regras v1.1, Sobrevivendo ao Horror e Arquivos Secretos 01, 02, 03, 04, 05, 06, 07, 09 e 11. Nenhum PDF ou arte dos livros foi copiado ao repositório.
- Compêndio-base ampliado para 429 registros: 108 rituais, 141 poderes e demais categorias. Foram indexadas 169 variantes de conjuração com custos e requisitos encontrados nas fontes. Há resumos próprios para parte dos efeitos e poderes; não é uma edição integral dos livros.
- Área do Mestre: 162 modelos parciais de ameaça, incluindo 152 novos modelos com estatísticas-base. Perícias, ações, habilidades especiais e exceções ainda exigem consulta em boa parte das fichas. Não usar como se fossem fichas completas.
- Fontes: associe os PDFs próprios no navegador, durante a sessão, e use o botão de consulta na ficha ou no seletor. O sistema abre a página impressa indicada (ou o início do documento se só existir uma referência geral); não envia arquivos para servidores.
- NEX separado: recursos-base e progressão usam nível; efeitos de Sangue de Ferro e Potencial Aprimorado escalam com NEX real. Afinidade automática conforme regra da mesa. Precognição, Sensitivo e Visão do Oculto acrescentados ao motor de efeitos reconhecidos.
- A versão não inclui revisão integral de itens, trilhas, poderes de suplementos, ameaças e ações especiais. Registros parciais permanecem sinalizados. O workflow do Pages executa testes e build antes de publicar.

---

## Histórico de versões

**Site de fichas de Ordem Paranormal RPG, não oficial.** A aplicação funciona no navegador sem Owlbear, com armazenamento local e backups JSON. A integração Owlbear é opcional.

- Site: https://igsoumor-dot.github.io/Uso-pessoal-Ordem-Owlbear/
- Extensão opcional: https://igsoumor-dot.github.io/Uso-pessoal-Ordem-Owlbear/manifest.json

### Versão 0.6.0 — site de fichas

- Meus personagens: agentes, familiares e invocações. Área do Mestre: ameaças de referência, ameaças próprias e NPCs. Os modelos oficiais são copiados para edição e nunca alterados na biblioteca.
- Seletor pesquisável de poderes, itens e rituais diretamente nas fichas. Descrições, requisitos e variantes consultáveis. As novas fichas aplicam efeitos reconhecidos por padrão; fichas antigas continuam com sua configuração existente, alterável em Evolução.
- Acervo inicial de dez modelos parciais de ameaça do suplemento Sobrevivendo ao Horror (inclui o exemplo de Espectro Inesquecido). Estatísticas conferidas, algumas ações e resumos próprios; não representa a íntegra das fichas. Ainda faltam ameaças e efeitos de outras fontes.
- Catálogo-base de 387 registros, acrescido de quatro rituais revisados com variantes: Aurora da Verdade, Relembrar Fragmento, Mutar e Tremeluzir. Não presume variantes, custos ou regras ausentes. Outros registros continuam como referências parciais.
- Campos livres para conteúdo personalizado e condições; sem campanhas, contas obrigatórias ou backend novo. Rolagens, recursos, notas, importação e exportação preservados.
- O armazenamento depende da origem e do navegador. Para migrar do Owlbear para o site, exporte o backup na extensão e importe no site. Não há sincronização automática entre os dois contextos. A opção Sync anterior permanece disponível para quem possui servidor próprio.
- Deploy: workflow Pages executa testes e build antes da publicação. A interface deve ser homologada em navegador e celular. As descrições são resumos próprios e dados mecânicos, não transcrições dos livros.

---

## Histórico de versões

Extensão não oficial de fichas de Ordem Paranormal RPG para Owlbear Rodeo. Autoria do projeto original: Juby. Esta versão substitui o protótipo de rolagem por um diretório e editor.

## Experimente sem instalar dependências

Abra `demo.html` em um navegador que permita HTML local. É a mesma interface e motor de regras, sem integração com a mesa. Para servir via HTTP local, use `python -m http.server 8000` na pasta do projeto e abra `http://localhost:8000/demo.html`. O armazenamento local depende das permissões do navegador e da origem do site. Use a aba Backup para transportar fichas.

## Desenvolvimento e integração

Requisitos: Node.js 20 ou superior e npm.

```bash
npm install
npm test
npm run dev
```

No gerenciador de extensões do Owlbear, adicione `http://localhost:5173/manifest.json` para desenvolvimento, caso o navegador permita a conexão local, e habilite na sala. Para uso normal publique por HTTPS.

```bash
npm run build
```

O build escreve `dist/manifest.json` com os caminhos de produção fornecidos pelo protótipo (`/Juby/owlbear-teste/dist/`). Publique **todo** o conteúdo de dist nesse caminho. Não publique apenas o manifest. A URL de instalação deve apontar para o manifest real hospedado, por exemplo `https://SEU-USUARIO.github.io/Juby/owlbear-teste/dist/manifest.json` se esse for de fato o caminho da publicação. O caminho correto depende da configuração do GitHub Pages; não foi fornecida a URL real do projeto. Caso a pasta pública seja a raiz de um site, use `LIMIAR_BASE=/ npm run build`. Para GitHub Pages de um repositório `owlbear-teste` com dist como raiz do site, use `LIMIAR_BASE=/owlbear-teste/ npm run build`. No PowerShell: `$env:LIMIAR_BASE='/owlbear-teste/'; npm run build`. Depois instale `https://SEU-USUARIO.github.io/owlbear-teste/manifest.json` (exemplo, substitua a conta). O workflow incluído publica `dist` usando GitHub Actions e deduz o prefixo pelo nome do repositório. Ative Settings > Pages > Build and deployment > GitHub Actions antes de rodá-lo.

## Recursos

- Cadastro, busca, filtro, duplicação, exclusão, importação e exportação JSON; agentes, NPCs, criaturas e familiares.
- Atributos, 28 perícias, bônus, penalidades, defesa, NEX, nível, VD, origem, classe, trilha, afinidade, patente e espaços de inventário.
- PV, PE/SAN ou PD; valores editáveis; ações e poderes cadastráveis com fórmulas e custos. Nenhuma progressão automática imposta.
- Rolagens por atributo e perícia, DT opcional, 20 natural, dados extras, fórmulas genéricas. Atributo zero sem modificadores usa o menor de dois d20. Para dados adicionais, considera o valor efetivo; caso penalidade reduza a menos de um, inverte o sinal da penalidade e seleciona o menor. Casos especiais de regras da mesa podem exigir ajustes manuais.
- Diretório de sala: publicação explícita de uma cópia pública, importação como cópia local e vínculo a token selecionado. Para abrir uma ficha de outro jogador, o dono precisa publicá-la. Notas e conceito são omitidos, mas os demais campos são visíveis a todos na sala. Não use os campos públicos para segredos do mestre.
- Histórico de rolagens em memória na sessão; compartilhamento opcional via Broadcast (não é um log antifraude).

## Arquitetura e limites

`src/core.js`: esquema, normalização, mecânica de testes e importação. `src/app.js`: interface e integração. `src/main.js`: adaptador SDK. `src/style.css`: tema responsivo. `tests/core.test.js`: testes sem dependências. `make-demo.mjs`: gera o HTML local a partir dos mesmos módulos. `public/manifest.json`: manifesto de desenvolvimento; Vite o reescreve para produção.

Dados locais ficam em localStorage, isolados por origem e ID de jogador quando conectado. Podem desaparecer com limpeza do navegador; não há conta própria, banco remoto, backup automático externo nem edição colaborativa em tempo real. O armazenamento de metadados de sala é limitado a 16 kB no total (inclusive outras extensões); a aplicação usa teto conservador de 14.500 bytes e omite perícias sem modificadores na publicação. Muitos registros grandes exigiriam um serviço de armazenamento dedicado. As permissões da sala são as do Owlbear; o campo de proprietário não constitui autenticação ou segurança no servidor. A exclusão local não retira automaticamente uma ficha publicada. Retire-a pela aba da sala. Tokens guardam apenas um identificador; se a ficha não estiver local ou publicada, o vínculo não poderá ser aberto. As ações de integração foram programadas conforme o SDK oficial, mas ainda precisam ser testadas em uma mesa real.

## Referências

Ordem Paranormal RPG, livro básico v1.1, capítulos 1–2 e 4; Sobrevivendo ao Horror, regras opcionais de NEX/experiência e PD (p. 98 e 104), e estrutura de ficha; Arquivos Secretos 02, estrutura de NPC/VD. Não há reprodução do conteúdo integral nem compêndio de habilidades, rituais, itens ou personagens oficiais. Os demais Arquivos Secretos não foram consultados integralmente. Consulte as obras licenciadas para descrições e progressão.

SDK: https://docs.owlbear.rodeo/extensions/ ; metadados de sala: https://docs.owlbear.rodeo/extensions/apis/room/ ; broadcast: https://docs.owlbear.rodeo/extensions/apis/broadcast/ ; itens: https://docs.owlbear.rodeo/extensions/apis/scene/items/ .

## Validação desta entrega

12 testes unitários aprovados (`npm test`); sintaxe JavaScript verificada com `node --check`. O ambiente não conseguiu acessar o registro npm e bloqueou a navegação automatizada local, então o build real e o teste de interface ponta a ponta não foram concluídos. Valide `npm install`, `npm run build`, criação/edição, backup, publicação e token em uma mesa real antes de distribuir.

## Novidades 0.2.0

- **Nova ficha** abre o criador inicial de NEX 5% para Combatente, Especialista e Ocultista. O modo livre continua disponível. O criador verifica os nove pontos de atributo, limite de 3, no máximo um atributo zerado, perícias de origem/classe, sobreposições e escolhas restantes. Calcula PV e PE/SAN ou PD. Origem e habilidades iniciais são adicionadas por nome; descrições, Perito, rituais iniciais, escolhas narrativas e exceções devem ser preenchidos pelo jogador. Não há validação integral de progressão de níveis, trilhas, poderes ou limites de rituais. Nível/NEX continuam independentes no editor.
- **Compêndio**: índice pesquisável de origens, classes, perícias, regras e alguns poderes, com fonte. Não é a íntegra dos livros. Importa pacotes JSON sem instalar código; requisitos de classe, NEX, nível, atributos, treino e habilidades são conferidos ao adicionar um registro a uma ficha. Efeitos e custos especiais continuam manuais. Pacotes ficam no armazenamento local do navegador; exporte os JSON originais para migrá-los. Exemplo em `examples/modulo-homebrew.json`. Fontes: livro básico v1.1, pp. 14, 19, 23–41; Sobrevivendo ao Horror, pp. 98 e 104; Arquivos Secretos 02 (referência ao formato de fichas de ameaça). Não foram incluídos os textos completos nem as ilustrações dos materiais.
- **Sync**: servidor opcional, sem dependências npm próprias. Sincronização explícita de um diretório privado entre dispositivos, não edição colaborativa em tempo real. Mantém IDs estáveis e controla revisão para evitar sobrescrita de atualizações remotas. O mesmo token concede acesso integral ao mesmo arquivo; não há contas, permissões por ficha, criptografia em repouso ou isolamento entre grupos. Use apenas com pessoas e host de confiança. Módulos do compêndio e histórico de rolagens não são sincronizados.

### Rodar cofre remoto (Node 22+)

Linux/macOS, na pasta do projeto:

```sh
export LIMIAR_TOKEN="$(node -e 'console.log(require("node:crypto").randomBytes(32).toString("hex"))')"
export LIMIAR_ORIGINS='http://localhost:5173,https://seu-usuario.github.io'
npm run sync
```

Guarde o token de forma segura, fora do repositório. Por padrão, o serviço escuta apenas `127.0.0.1:8787`; variáveis `HOST`, `PORT`, `LIMIAR_DATA` alteram endereço, porta e arquivo. Para acesso externo, configure um proxy reverso HTTPS (exemplo: Caddy ou Nginx) apontando para o serviço local, autenticação/rate limiting conforme necessário, armazenamento persistente e backup do arquivo `data/archive.json`. O servidor é de processo único; não use múltiplas réplicas sobre o mesmo arquivo. O diretório de dados não deve ser publicado. GitHub Pages hospeda apenas o frontend, nunca o servidor Node. `LIMIAR_ORIGINS` deve conter a origem efetiva do iframe da extensão (domínio do site onde o frontend está hospedado, sem caminho), não necessariamente o domínio do Owlbear. Não use wildcard. O servidor rejeita origens não autorizadas e exige token Bearer. O token fica na memória da extensão até recarregar a página.

Abra Sync no aplicativo hospedado, digite URL (sem `/v1/archive`) e token; consulte a revisão, depois envie o diretório ou restaure a versão remota. Antes de restaurar, exporte um backup. Em caso de HTTP 409, consulte a revisão novamente e compare os arquivos antes de confirmar uma substituição; não existe mesclagem automática. O demo aberto via `file://` serve para testar fichas; para experimentar sync, use uma origem HTTP local permitida ou HTTPS hospedado.

### Verificação

`npm test` inclui 20 testes de regras, importação, pré-requisitos e API HTTP local (autenticação, CORS, escrita persistente, reinício e conflito de revisão). O build integrado ao SDK, GitHub Pages e a execução dentro de sala real do Owlbear precisam ser validados no ambiente de implantação. A demo é gerada por `node make-demo.mjs` sem npm install.

## Novidades 0.3.0

- Criador-base das três classes principais para níveis 1–20. Modo padrão vinculado (1=5%, 19=95%, 20=99%); modo NEX & Experiência independente (NEX real 0–99%). A criação inicia com 9 pontos de atributo e exige distribuição separada dos aumentos dos níveis 4, 10, 16 e 19. Recursos-base por classe calculados usando atributos finais. O limite de gasto-base segue nível.
- PE/SAN ou PD, conforme Sobrevivendo ao Horror, pp. 98–104. Requisitos marcados `nexBasis: "experience"` usam o nível equivalente quando a regra separada estiver ativa; requisitos não marcados usam NEX real. Importações antigas sem campo `progression` conservam os valores independentes; novas fichas criadas em modo padrão ficam vinculadas. As fichas editadas manualmente não têm recursos recalculados automaticamente, para preservar modificadores existentes.
- Compêndio parcial: 272 registros (130 entradas de poderes, 81 de itens, demais referências, origens, classes e perícias). Inclui registros de Livro básico v1.1, Sobrevivendo ao Horror e Arquivos Secretos 01–07, 09; AS11 consta como referência de veículos, não como item de inventário. Nomes e metadados mecânicos, sem reproduzir os textos de poderes ou itens. Pesquise pelo nome ou pela fonte, selecione ficha, filtre por tipo e clique em adicionar. Itens transferem categoria e espaços, inclusive 0,5. Entradas com requisitos complexos pedem confirmação manual. Não representa o catálogo completo nem aplica automaticamente os efeitos dos itens/poderes.
- A criação-base mostra os marcos de poderes, trilha e graus de treinamento; a seleção dos poderes é feita no compêndio depois da criação. Não há validação histórica de cada escolha, contagem obrigatória de slots de poder, alocação de graus por nível ou aplicação automática das alterações de exposição/afinidade, Transcender, poderes de origem e efeitos de equipamentos. O modo separado não pressupõe que NEX 50% por si só concede afinidade; consulte a regra de Transcender. Ajuste recursos após efeitos específicos, inclusive opções que alteram ganhos de SAN ou PD. As regras alternativas dos Arquivos Secretos não são ativadas automaticamente.
- 25 testes unitários e HTTP executados com sucesso, incluindo progressão vinculada/independente, PD, requisitos de nível versus NEX, e carga fracionária. Build Vite/SDK e testes em navegador/sala real ainda pendentes. Demonstração local gerada com `node make-demo.mjs`.

### Fontes consultadas
- Ordem Paranormal RPG v1.1, pp. 14–15, 19, 23–35, tabela 3.8, pp. 114–115, 148.
- Sobrevivendo ao Horror, pp. 14, 26–27, 33–34, 40, 46–47, 58, 98–104.
- Arquivos Secretos 01 (pp. 44–47, 54), 02 (novos itens de recursos, p. 21), 03 (poderes e p. 114), 04 (poderes), 05 (itens), 06 (itens), 07 (itens), 09 (itens), 11 (veículos). As fontes são referências para conferência manual, não um compêndio integral.

## v0.4.0 — evolução e preparação de homologação

Esta entrega preserva o formato de ficha e o namespace de armazenamento das versões anteriores. A aba **Evolução** registra marcos 1–20, escolhas de poderes de classe/gerais, trilha, versatilidade, aumentos de atributo e melhorias de treino. A auditoria indica pendências; fichas livres e escolhas já incorporadas podem ser marcadas manualmente. Requisitos de progressão são conferidos no marco; atributos e habilidades usam o estado atual (não há simulação retrospectiva integral). Trilha é registrada por nome/marco, não por um catálogo completo de suas habilidades individuais. As escolhas do compêndio fora do planejador são registros livres e não consomem espaços automaticamente. A escolha de Transcender, rituais de Medo, círculo permitido, aquisição de afinidade e regras particulares exigem conferência do mestre.

- NEX & Experiência: marcos gerais 25%, 35%, 50% e alterações elementais 60%, 75%, 90% (SaH pp. 98–103). O painel lista efeitos situacionais e automatiza modificadores de testes selecionados de Sangue/Morte, a penalidade social/física e Ocultismo. Não simula cenas, condições de iluminação nem todos os efeitos de Energia/Conhecimento. Aprendizado de ritual explicitamente confirmado acrescenta seu círculo ao NEX real, até 99%. Não aplique isso novamente a um ritual já registrado.
- Jogando sem Sanidade: PD substitui PE/SAN; máximos base por classe e nível. Recalcular máximos preserva o déficit quando possível e substitui bônus manuais de recursos, por isso pede confirmação. Efeitos automáticos têm um registro de diferenças (idempotente). Exemplos: Calejado, Vitalidade Reforçada, Vontade Inabalável, Sangue de Ferro, Potencial Aprimorado, Atlético, Mochileiro, Observador e alguns itens equipados. Bônus condicionais e treino concedido por poderes continuam manuais quando não explicitamente cobertos. Não aplique os bônus automáticos a fichas que já os incorporaram manualmente sem retirar a duplicação antes.
- Compêndio: 387 registros (139 entradas de poder, 81 itens, 68 rituais, 46 origens, 17 trilhas e outros). Inclui entradas repetidas quando uma opção existe em fontes/classes diferentes. Índice parcial, não transcrição dos livros; requisitos complexos são assinalados para conferência. Os módulos JSON existentes continuam aceitos. O conteúdo dos Arquivos Secretos não é integral, e o 11 é principalmente referência.
- 34 testes automatizados passaram, incluindo HTTP de sincronização. Foi realizado um teste de DOM em Chromium (440×650, HTML injetado, localStorage simulado), com criação, aba Evolução, rolagem e filtro por fonte. O acesso ao arquivo local diretamente pelo navegador foi bloqueado pelo ambiente. O build Vite/SDK e a integração real com a sala ainda precisam de homologação.

### Checklist de homologação no Owlbear

1. Exporte um backup JSON antes de atualizar. Extraia o ZIP em um diretório novo. Use Node 22+, `npm install`, `npm test`, `npm run dev`. Instale `http://localhost:5173/manifest.json` no perfil do Owlbear, em Extensions. Ative a extensão na sala de teste. Se o ambiente não aceitar HTTP local, publique o build em HTTPS.
2. Produção: `LIMIAR_BASE=/nome-do-repositorio/ LIMIAR_ORIGIN=https://seu-usuario.github.io npm run build` (Bash; no PowerShell defina `$env:LIMIAR_BASE` e `$env:LIMIAR_ORIGIN`). O workflow Pages já configura os dois valores para o repositório. Publique o conteúdo de `dist`, não a raiz do código-fonte; valide o endereço `/manifest.json` sob o caminho efetivo do site. Para instalação no Owlbear use a URL pública desse manifesto. Consulte https://docs.owlbear.rodeo/extensions/tutorial-hello-world/install-your-extension/ .
3. Crie um Ocultista nível 20, NEX 99%, PD e experiência separada; distribua atributos e perícias, registre marcos e escolha afinidade. Confira limites e faça uma rolagem de Ocultismo. Teste alteração de NEX, reaplicação de efeito duas vezes, retirada de equipamento e exportação/importação.
4. Em uma sala descartável com duas contas, confirme status de SDK, publicação/retirada de uma ficha, vínculo de um token, abertura da ficha vinculada pelo segundo jogador, compartilhamento de rolagens, e isolamento das anotações privadas. Confira permissões de jogador e mestre, capacidade de metadata e persistência ao fechar/reabrir. A metadata da sala não é um banco de dados seguro; o mecanismo é para compartilhamento voluntário e cópias, não controle de acesso granular.
5. Teste o backend opcional com dois navegadores e revisões diferentes. Guarde o token em segredo. O servidor não foi implantado nem configurado com domínio próprio nesta entrega.

Não envie dados pessoais, segredos ou PDFs integrais para um repositório público. O projeto é não oficial. Antes de distribuir conteúdo de terceiros, verifique suas licenças e permissões.

## Versão 0.5.0 — teste de mesa

- Criação mantém 9 pontos iniciais (5 naturais e 4 livres); aumentos nos níveis 4, 10, 16 e 19. No modo separado, requisitos comuns usam nível e poderes paranormais usam NEX real por padrão.
- Fórmula única de recursos. Novas fichas assistidas recalculam automaticamente; fichas antigas podem ativar o recálculo na aba Evolução, registrando a base atual e preservando diferenças manuais. Ganhos de recursos omitidos (por exemplo, Transcender) são informados explicitamente pelo jogador. Efeitos reconhecidos podem ser automatizados separadamente. As alterações de exposição do suplemento permanecem opcionais.
- Módulos JSON aceitam elemento, círculo, requisitos elementais, repetição e efeitos numéricos declarativos. O índice de 387 registros ainda não foi integralmente revisado; efeitos específicos não reconhecidos continuam manuais.
- Antes de testar, exporte um backup. Compare a criação e a evolução, especialmente troca de modo de recursos, bônus manuais e fichas importadas. A homologação em sala real ainda é necessária. A publicação do Pages depende da aprovação dos testes e do build no workflow.


## Arquivo Limiar Desktop (Windows 64 bits)

A versão 0.8.0 mantém a interface e os backups JSON da versão web, mas pode rodar offline no Windows. O instalador e o executável portátil são gerados pelo workflow **Compilar Arquivo Limiar Desktop**, na aba Actions. Não contêm PDFs, fichas pessoais nem conteúdo de pasta do usuário.

1. Baixe e extraia o artefato Windows da execução concluída com sucesso. Use o Setup para instalar ou o Portable para executar sem instalação. Os executáveis não são assinados digitalmente; o Windows pode apresentar aviso de editor desconhecido. Verifique a origem e o SHA-256 no log da compilação antes de instalar. Não desative proteções de segurança do Windows.
2. Abra a aba Fontes e selecione a pasta que contém seus PDFs originais (nomes dos arquivos reconhecidos automaticamente). O aplicativo lembra o caminho; não envia os arquivos nem duplica a biblioteca.
3. Em uma referência, clique em Consultar fonte: a página correspondente aparece dentro do aplicativo, com navegação e zoom. O leitor usa PDF.js e lê trechos sob demanda; não carrega os onze livros juntos. Páginas aproximadas ainda exigem navegação manual.
4. Para transferir fichas do site, exporte o backup JSON na versão web e importe na aba Backup do aplicativo. Os dados não são sincronizados automaticamente.

### Desenvolvimento desktop

Requisitos para compilar: Windows x64, Node.js 22.13 ou posterior e internet durante a instalação de dependências. Execute na raiz: `npm install`, `npm --prefix desktop install`, `npm test`, `npm run desktop:start` para executar em desenvolvimento ou `npm run desktop:dist` para gerar os EXEs em desktop/release. O runtime depois funciona offline. O Electron fica separado do pacote web; o SDK Owlbear e a sincronização remota não são usados no desktop.

O acervo e as automatizações ainda têm as limitações indicadas nas versões anteriores. O leitor não substitui a revisão das referências e o aplicativo não inclui cópias dos materiais protegidos. A biblioteca é acessada apenas no computador do usuário.


### Poderes organizados (v0.9.2)

A ficha apresenta três abas: Classe / Trilha (também inclui origem), Poderes gerais e Poderes paranormais. Registros existentes são classificados pelo catálogo; as escolhas da Evolução permanecem nos mesmos marcos, e a ficha exibe cada escolha no grupo correspondente. O seletor e as listas são ordenados em português e mostram os resumos junto aos nomes. Os quatro poderes reclassificados em Sobrevivendo ao Horror são gerais. As 15 trilhas básicas têm os 60 resumos dos marcos preenchidos. Poderes já indexados receberam resumos próprios, sem reproduzir o texto dos livros. Ainda há lacunas de catálogo em suplementos e Arquivos Secretos e efeitos situacionais que exigem conferência manual. As fontes PDF continuam locais.
