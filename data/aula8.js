/* AULA 8 — CICLO DO ÁCIDO CÍTRICO (slides 1–28) — PROVA 2 */
BQI.aulas.push({
id:'a8', n:8, prova:2, titulo:'Ciclo do ácido cítrico', icone:'🔄', cor:'#8b5cf6',
videos:[
/* ------------------------------------------------------------------ 8.1 */
{id:'a8v1', titulo:'Os três estágios da respiração celular', slides:'2–5',
resumo:'Para a maioria das células eucarióticas e muitas bactérias que realizam respiração aeróbica, a glicólise é apenas a primeira etapa da oxidação completa da glicose a CO₂ e H₂O. Estágios da respiração celular a partir do piruvato: (1) produção de acetil-CoA: o combustível orgânico (açúcar, ácido graxo ou alguns aminoácidos) é oxidado para produzir um composto de 2C, o grupo acetil da acetil-coenzima A; (2) oxidação do acetil-CoA: o composto de 2C entra no ciclo do ácido cítrico para ser oxidado a CO₂, e a energia liberada é conservada nos transportadores de elétrons NADH + H⁺ e FADH₂; (3) cadeia transportadora de elétrons: as coenzimas reduzidas são oxidadas, doando prótons (H⁺) e elétrons; os elétrons são transferidos ao O₂, o aceptor final, por meio de uma cadeia de moléculas transportadoras de elétrons (CTE), gerando ATP pela fosforilação oxidativa. Na respiração celular: glicólise (2 ATP), ciclo de Krebs (2 ATP) e fosforilação oxidativa; no total, 30–32 ATP por glicose, considerando os 2 ATP da via glicolítica.',
mapa:{c:'Respiração celular', r:[
 ['Estágio 1',['Produção de acetil-CoA','Açúcares, ácidos graxos, alguns aminoácidos','Grupo acetil (2C)']],
 ['Estágio 2',['Ciclo do ácido cítrico','Acetil (2C) → CO₂','Energia em NADH + H⁺ e FADH₂']],
 ['Estágio 3',['Cadeia transportadora de elétrons','O₂ = aceptor final','Fosforilação oxidativa']],
 ['Saldo',['Glicólise: 2 ATP','Ciclo: 2 ATP (GTP)','Total: 30–32 ATP por glicose']]]},
cenas:[
 {s:2, pts:['Glicólise = apenas a 1ª etapa da oxidação completa','Estágio 1: produção de acetil-CoA (2C)'], f:[
  ['Bem-vindo à aula do ciclo do ácido cítrico!'],
  ['Nas células eucarióticas e em muitas bactérias que fazem respiração aeróbica, a glicólise é só a primeira etapa da oxidação completa da glicose a CO₂ e água.',[30,6,69,27],0],
  ['A respiração celular, a partir do piruvato, tem três estágios. Veja o esquema à esquerda.',[0,0,30,98]],
  ['Estágio 1: a produção de acetil-CoA. Açúcares, ácidos graxos ou alguns aminoácidos são oxidados até um composto de dois carbonos: o grupo acetil da acetil-coenzima A.',[30,62,69,34],1],
  ['No esquema, é a parte de cima: glicólise, piruvato, complexo da piruvato-desidrogenase e acetil-CoA.',[0,0,30,38],1]]},
 {s:3, pts:['Estágio 2: oxidação do acetil-CoA no ciclo','Energia conservada em NADH + H⁺ e FADH₂'], f:[
  ['Estágio 2: a oxidação do acetil-CoA. O composto de dois carbonos entra no ciclo do ácido cítrico e é oxidado a CO₂.',[30,4,68,22],0],
  ['No esquema, é o círculo do meio.',[0,37,31,34],0],
  ['A energia liberada nesse processo fica conservada nos transportadores de elétrons: NADH + H⁺ e FADH₂.',[30,71,69,23],1]]},
 {s:4, pts:['Estágio 3: cadeia transportadora de elétrons (CTE)','O₂ = aceptor final de elétrons'], f:[
  ['Estágio 3: a cadeia transportadora de elétrons. As coenzimas reduzidas são oxidadas e doam prótons e elétrons.',[30,7,69,22],0],
  ['Os elétrons passam por uma cadeia de moléculas transportadoras até o O₂, o aceptor final de elétrons.',[30,38,69,22],1],
  ['No esquema, é a parte de baixo: a cadeia respiratória forma água e ATP, pela fosforilação oxidativa.',[0,67,31,32],1]]},
 {s:5, pts:['Glicólise: 2 ATP · Ciclo: 2 ATP','Total: 30–32 ATP por glicose'], f:[
  ['Resumindo a respiração celular:',[17,6,63,92]],
  ['no citoplasma, a glicólise transforma glicose em piruvato e rende 2 ATP.',[22,14,19,29],0],
  ['Na mitocôndria, o piruvato vira acetil-CoA, que entra no ciclo de Krebs: mais 2 ATP.',[44,20,27,22],0],
  ['E a fosforilação oxidativa produz a maior parte. No total, são 30 a 32 ATP por glicose, considerando os 2 ATP da via glicolítica.',[49,37,50,19],1]]}
]},
/* ------------------------------------------------------------------ 8.2 */
{id:'a8v2', titulo:'O complexo da piruvato desidrogenase e suas coenzimas', slides:'6–13',
resumo:'O piruvato (3C) é o produto final da via glicolítica e também é produzido na oxidação de alguns aminoácidos (alanina, cisteína, glicina, serina, treonina e triptofano). O complexo da piruvato desidrogenase (PDH), composto por múltiplas cópias de três enzimas, localizado na mitocôndria dos eucariotos ou no citosol das bactérias, converte piruvato em acetil-CoA e CO₂ (piruvato + CoA-SH + NAD⁺ → acetil-CoA + CO₂ + NADH; ΔG′° = −33,4 kJ/mol). São necessárias cinco coenzimas, quatro derivadas de vitaminas: TPP, lipoato, CoA, FAD e NAD⁺. Enzimas: E1 (piruvato desidrogenase): o TPP descarboxila o piruvato e se liga ao grupo hidroxietil formado; E2 (di-hidrolipoil transacetilase): o grupo é transferido na forma de acetil para o lipoato, que é reduzido, e depois o acetil é transferido para a CoA; E3 (di-hidrolipoil desidrogenase): o lipoato reduzido transfere seus elétrons para o FAD e este, para o NAD⁺. Coenzima A: derivada do pantotenato (vitamina B5); carreador de grupos acetil e acil em ligação tioéster com o grupo β-mercaptoetilamina; a ligação tioéster é "rica em energia" e sua hidrólise é altamente exergônica. TPP: derivada da tiamina (vitamina B1); atua em descarboxilações (piruvato → acetil-CoA; α-cetoglutarato → succinil-CoA + CO₂; piruvato → acetaldeído + CO₂ na fermentação alcoólica). Ácido lipoico (lipoato): coenzima organossulfurada ligada covalentemente à sua enzima (a um resíduo de Lys de E2); recebe o grupo acetil do TPP, sendo reduzido a dois grupos tiol, e transfere o acetil para a CoA. FAD: flavina adenina dinucleotídeo, adenosina ligada à riboflavina por ponte de pirofosfato; geralmente ligado covalentemente à enzima; família das flavinas (vitamina B2, riboflavina); recebe dois elétrons (forma semiquinona com 1 elétron; forma totalmente reduzida com 2). NAD⁺/NADH: a nicotinamida recebe o íon hidreto; no NADP⁺, a hidroxila 2′ da ribose é esterificada com fosfato.',
mapa:{c:'Complexo da PDH', r:[
 ['Reação',['Piruvato + CoA + NAD⁺ → acetil-CoA + CO₂ + NADH','ΔG′° = −33,4 kJ/mol','Mitocôndria (eucariotos)']],
 ['Enzimas',['E1: piruvato desidrogenase (TPP)','E2: di-hidrolipoil transacetilase (lipoato)','E3: di-hidrolipoil desidrogenase (FAD → NAD⁺)']],
 ['Coenzimas',['TPP (B1)','Lipoato','CoA (B5)','FAD (B2)','NAD⁺']],
 ['Detalhes',['Tioéster rico em energia','TPP: descarboxilações','Lipoato ligado à Lys de E2','FAD recebe 2 elétrons']]]},
cenas:[
 {s:6, pts:['Piruvato: fim da glicólise e de alguns aminoácidos','PDH: piruvato → acetil-CoA + CO₂','5 coenzimas, 4 de vitaminas'], f:[
  ['O piruvato, com três carbonos, é o produto final da via glicolítica.',[0,7,99,7],0],
  ['Também é produzido na oxidação de alguns aminoácidos: alanina, cisteína, glicina, serina, treonina e triptofano.',[0,18,99,10],0],
  ['O complexo da piruvato desidrogenase, a PDH, tem múltiplas cópias de três enzimas. Fica na mitocôndria dos eucariotos, ou no citosol das bactérias.',[0,31,99,17],1],
  ['Ele converte piruvato em acetil-CoA e CO₂. Repare: entram CoA-SH e NAD⁺, sai NADH.',[19,55,52,36],1],
  ['O delta G zero linha é de menos 33,4 quilojoules por mol: reação bem favorável.',[52,89,21,9],1],
  ['São necessárias cinco coenzimas, quatro derivadas de vitaminas.',[0,49,70,7],2]]},
 {s:7, pts:['E1: piruvato desidrogenase (TPP)','E2: di-hidrolipoil transacetilase (lipoato → CoA)','E3: di-hidrolipoil desidrogenase (FAD → NAD⁺)'], f:[
  ['São três enzimas, E1, E2 e E3, presentes em múltiplas cópias.',[0,14,62,70]],
  ['E1, a piruvato desidrogenase: o TPP descarboxila o piruvato, sai CO₂, e o TPP fica ligado ao grupo hidroxietil formado.',[2,23,23,48],0],
  ['E2, a di-hidrolipoil transacetilase: o grupo é transferido na forma de acetil para o lipoato, que é reduzido.',[21,19,27,48],1],
  ['Depois, o grupo acetil é transferido para a coenzima A, formando acetil-CoA.',[38,18,15,14],1],
  ['E3, a di-hidrolipoil desidrogenase: o lipoato reduzido transfere seus elétrons para o FAD, e o FAD para o NAD⁺, formando NADH.',[36,46,23,24],2]]},
 {s:8, pts:['CoA: derivada do pantotenato (vitamina B5)','Tioéster: "rico em energia"'], f:[
  ['A coenzima A é derivada do pantotenato, a vitamina B5.',[0,6,70,7],0],
  ['Ela carrega grupos acetil e outros grupos acil numa ligação tioéster com o grupo beta-mercaptoetilamina.',[10,40,20,30],0],
  ['Veja o ácido pantotênico no meio da molécula,',[27,52,29,20],0],
  ['e o tiol reativo na ponta: é aí que o acetil se liga, formando acetil-CoA.',[9,78,14,19],1],
  ['A ligação tioéster é rica em energia: sua hidrólise é altamente exergônica.',[0,26,75,8],1]]},
 {s:9, pts:['TPP: derivada da tiamina (vitamina B1)','Descarboxilações: piruvato, α-cetoglutarato, fermentação alcoólica'], f:[
  ['A tiamina pirofosfato, o TPP, é derivada da tiamina, a vitamina B1.',[22,5,58,47],0],
  ['A parte reativa é o anel de tiazol.',[37,5,14,26],0],
  ['O TPP participa de reações de descarboxilação.',[1,52,98,14],0],
  ['Além da descarboxilação do piruvato, ele atua na conversão de alfa-cetoglutarato em succinil-CoA e CO₂, dentro do ciclo,',[1,81,98,7],1],
  ['e na conversão de piruvato em acetaldeído e CO₂, na fermentação alcoólica.',[1,87,98,8],1]]},
 {s:10, pts:['Lipoato: coenzima organossulfurada ligada à enzima','Recebe o acetil do TPP (reduzido a 2 tióis) e o passa à CoA'], f:[
  ['O ácido lipoico, ou lipoato, é uma coenzima organossulfurada, ligada covalentemente à sua enzima no complexo PDH.',[56,13,43,33],0],
  ['Ele fica preso a um resíduo de lisina de E2. Na forma oxidada, tem uma ponte entre dois enxofres.',[0,12,22,86],0],
  ['Primeiro, o lipoato recebe o grupo acetil do TPP e, no processo, é reduzido: ficam dois grupos tiol.',[33,12,22,24],1],
  ['Depois, transfere o grupo acetil para a coenzima A. Sobra a forma reduzida, com dois grupos SH.',[21,13,14,22],1]]},
 {s:11, pts:['Recapitulando E1, E2 e E3'], f:[
  ['Voltando ao complexo, agora que você conhece as coenzimas:',[0,14,62,70]],
  ['TPP em E1, lipoato e CoA em E2, FAD e NAD⁺ em E3. Cinco coenzimas trabalhando em sequência.',[0,14,62,70],0]]},
 {s:12, pts:['FAD: riboflavina (vitamina B2) + adenosina','Recebe 2 elétrons (semiquinona = 1)'], f:[
  ['O FAD, flavina adenina dinucleotídeo, tem uma adenosina ligada à riboflavina por uma ponte de pirofosfato.',[66,17,33,34],0],
  ['Geralmente fica ligado covalentemente à sua enzima. É da família das flavinas, derivadas da vitamina B2, a riboflavina.',[66,52,33,18],0],
  ['O FAD recebe dois elétrons. Com um elétron, forma a semiquinona;',[28,8,22,32],1],
  ['com dois, chega à forma totalmente reduzida.',[49,8,16,32],1]]},
 {s:13, pts:['NAD⁺ (oxidado) → NADH (reduzido)'], f:[
  ['E a quinta coenzima: o NAD⁺. A parte que reage é o anel de nicotinamida.',[8,9,42,25],0],
  ['Ele recebe dois elétrons e um próton, ou seja, um íon hidreto, e vira NADH.',[50,9,42,37],0],
  ['No NADP⁺, essa hidroxila da ribose é esterificada com fosfato.',[16,84,27,13],0]]}
]},
/* ------------------------------------------------------------------ 8.3 */
{id:'a8v3', titulo:'O ciclo do ácido cítrico: visão geral e etapas 1 e 2', slides:'14–17',
resumo:'O ciclo do ácido cítrico ocorre dentro das mitocôndrias, onde o acetil-CoA (2C) é completamente oxidado a 2 CO₂. Para iniciar uma volta, o acetil-CoA doa seu grupo acetil para um composto de 4C, o oxaloacetato, formando o citrato (6C), que dá nome ao ciclo. Os 2C são liberados como CO₂ (o slide fala nas 4ª e 5ª reações): isocitrato → α-cetoglutarato e α-cetoglutarato → succinil-CoA. Etapas: 1. acetil-CoA + oxaloacetato → citrato; 2. citrato → isocitrato; 3. isocitrato → α-cetoglutarato; 4. α-cetoglutarato → succinil-CoA; 5. succinil-CoA → succinato (única reação a gerar GTP/ATP, por fosforilação ao nível do substrato); 6. succinato → fumarato (formação de FADH₂); 7. fumarato → malato; 8. malato → oxaloacetato (formação de NADH + H⁺). A cada volta: 2 CO₂, 3 NADH + H⁺, 1 FADH₂ e 1 GTP. Reação 1 (citrato sintase): condensação de acetil-CoA e oxaloacetato; ΔG′° = −32,2 kJ/mol. Reação 2 (aconitase, ou aconitato-hidratase): transformação reversível do citrato em isocitrato, via cis-aconitato (intermediário que normalmente não se dissocia do sítio ativo); ΔG′° = +13,3 kJ/mol; no equilíbrio, [isocitrato] < 10%, mas a reação é deslocada para a direita nas células.',
mapa:{c:'Ciclo: visão geral', r:[
 ['Onde',['Mitocôndria','Acetil-CoA (2C) → 2 CO₂']],
 ['Início',['Acetil (2C) + oxaloacetato (4C) → citrato (6C)']],
 ['8 etapas',['1 citrato','2 isocitrato','3 α-cetoglutarato (CO₂)','4 succinil-CoA (CO₂)','5 succinato (GTP)','6 fumarato (FADH₂)','7 malato','8 oxaloacetato (NADH)']],
 ['Por volta',['2 CO₂','3 NADH','1 FADH₂','1 GTP']],
 ['Etapas 1–2',['Citrato sintase: −32,2','Aconitase: +13,3 (via cis-aconitato)']]]},
cenas:[
 {s:14, pts:['Mitocôndria: acetil-CoA (2C) → 2 CO₂','Acetil + oxaloacetato (4C) → citrato (6C)','CO₂: isocitrato → α-KG e α-KG → succinil-CoA'], f:[
  ['O ciclo do ácido cítrico ocorre dentro das mitocôndrias. Nele, o acetil-CoA, com dois carbonos, é completamente oxidado a dois CO₂.',[51,5,48,17],0],
  ['Para começar uma volta, o acetil-CoA doa seu grupo acetil',[16,0,12,10],1],
  ['para um composto de quatro carbonos, o oxaloacetato, e forma o citrato, com seis carbonos, que dá nome ao ciclo.',[51,26,48,29],1],
  ['Os dois carbonos saem como CO₂, circulados em vermelho: na conversão do isocitrato em alfa-cetoglutarato e na do alfa-cetoglutarato em succinil-CoA. O slide chama essas de quarta e quinta reações, contando a passagem pelo cis-aconitato.',[33,48,10,27],2],
  ['Essas reações também produzem NADH + H⁺.',[51,58,48,18],2],
  ['A sequência: citrato vira isocitrato, isocitrato vira alfa-cetoglutarato, e alfa-cetoglutarato vira succinil-CoA.',[51,79,49,20],2]]},
 {s:15, pts:['5: succinil-CoA → succinato (GTP)','6: FADH₂ · 8: NADH','Por volta: 2 CO₂, 3 NADH, 1 FADH₂, 1 GTP'], f:[
  ['Etapa 5: o succinil-CoA vira succinato, na única reação do ciclo que gera GTP, ou ATP, por fosforilação ao nível do substrato.',[2,7,97,12],0],
  ['Etapa 6: succinato vira fumarato, formando FADH₂.',[2,28,58,9],1],
  ['Etapa 7: fumarato vira malato.',[2,41,30,8],1],
  ['Etapa 8: malato vira oxaloacetato, formando NADH + H⁺. E o oxaloacetato está pronto para a próxima volta.',[2,57,64,9],1],
  ['A cada volta: 2 CO₂, 3 NADH + H⁺, 1 FADH₂ e 1 GTP. Grave essa caixa!',[70,48,29,50],2]]},
 {s:16, pts:['Etapa 1: citrato sintase','ΔG′° = −32,2 kJ/mol'], f:[
  ['Etapa 1, a formação do citrato: é a condensação de acetil-CoA e oxaloacetato, catalisada pela citrato sintase.',[1,10,50,66],0],
  ['A água entra e a CoA-SH sai livre.',[16,43,16,12],0],
  ['O delta G zero linha é de menos 32,2 quilojoules por mol: muito favorável.',[33,69,17,8],1],
  ['À direita, a estrutura da citrato sintase em duas conformações, com o oxaloacetato e um análogo do acetil-CoA ligados.',[74,26,26,72],0]]},
 {s:17, pts:['Etapa 2: aconitase (via cis-aconitato)','ΔG′° = +13,3 · deslocada para a direita'], f:[
  ['Etapa 2, a formação do isocitrato via cis-aconitato.',[51,11,46,74],0],
  ['A enzima aconitase, mais formalmente aconitato-hidratase, transforma o citrato em isocitrato, de forma reversível.',[51,11,46,14],0],
  ['Primeiro sai uma água, formando o cis-aconitato, e depois entra uma água em outra posição. O cis-aconitato normalmente não se dissocia do sítio ativo.',[52,25,45,35],0],
  ['O delta G zero linha é positivo: mais 13,3 quilojoules por mol.',[80,82,15,5],1],
  ['No equilíbrio, em condições padrão, o isocitrato fica abaixo de 10%. Mas, na célula, a reação é deslocada para a direita, porque o isocitrato é consumido logo em seguida.',[39,86,60,12],1]]}
]},
/* ------------------------------------------------------------------ 8.4 */
{id:'a8v4', titulo:'Etapas 3 a 8: descarboxilações, GTP, FADH₂ e NADH', slides:'18–21',
resumo:'Reação 3: a isocitrato desidrogenase catalisa a descarboxilação oxidativa do isocitrato, formando α-cetoglutarato e CO₂; o isocitrato é oxidado pela transferência do hidreto ao NAD⁺ ou NADP⁺ (dependendo da isoenzima), formando o intermediário oxalossuccinato; a descarboxilação é facilitada pela remoção de elétrons pelo carbonil adjacente e pelo Mn²⁺ coordenado; o rearranjo do intermediário enol gera α-cetoglutarato. Reação 4: outra descarboxilação oxidativa: o α-cetoglutarato é convertido em succinil-CoA e CO₂ pelo complexo da α-cetoglutarato desidrogenase; NAD⁺ é o aceptor de elétrons e a CoA é o transportador do grupo succinil; a energia da oxidação é conservada na ligação tioéster do succinil-CoA (ΔG′° = −33,5 kJ/mol). Reação 5: a succinil-CoA sintetase converte succinil-CoA em succinato, formando GTP a partir de GDP + Pi (ΔG′° = −2,9 kJ/mol). Reação 6: o succinato é oxidado a fumarato pela flavoproteína succinato desidrogenase, com FAD → FADH₂ (ΔG′° = 0 kJ/mol). Reação 7: a fumarase hidrata o fumarato a L-malato, passando por um carbânion do estado de transição (ΔG′° = −3,8 kJ/mol). Reação 8: a L-malato desidrogenase oxida o malato a oxaloacetato, com NAD⁺ → NADH + H⁺ (ΔG′° = +29,7 kJ/mol); a reação catalisada pela citrato sintase é altamente exergônica, o que puxa o ciclo.',
mapa:{c:'Etapas 3 a 8', r:[
 ['3 Isocitrato DH',['→ α-cetoglutarato + CO₂','NAD⁺ ou NADP⁺','Oxalossuccinato; Mn²⁺']],
 ['4 α-KG DH',['→ succinil-CoA + CO₂','NADH; tioéster','−33,5 kJ/mol']],
 ['5 Succinil-CoA sintetase',['→ succinato + GTP','−2,9 kJ/mol']],
 ['6 Succinato DH',['→ fumarato; FADH₂','0 kJ/mol']],
 ['7 Fumarase',['→ L-malato (+ H₂O)','−3,8 kJ/mol']],
 ['8 Malato DH',['→ oxaloacetato; NADH','+29,7 kJ/mol','Puxada pela citrato sintase']]]},
cenas:[
 {s:18, pts:['Etapa 3: isocitrato desidrogenase','NAD(P)⁺ → NAD(P)H · sai CO₂'], f:[
  ['Etapa 3: a oxidação do isocitrato a alfa-cetoglutarato e CO₂, pela isocitrato desidrogenase. É uma descarboxilação oxidativa.',[19,9,66,17],0],
  ['Passo 1: o isocitrato é oxidado pela transferência do hidreto ao NAD⁺ ou NADP⁺, dependendo da isoenzima. Forma-se o oxalossuccinato.',[0,30,48,46],1],
  ['Passo 2: sai o CO₂. A descarboxilação é facilitada pelo carbonil adjacente e pelo manganês coordenado.',[46,30,34,46],1],
  ['Passo 3: o intermediário enol se rearranja e forma o alfa-cetoglutarato.',[80,30,19,46],0]]},
 {s:19, pts:['Etapa 4: complexo da α-cetoglutarato desidrogenase (−33,5)','Etapa 5: succinil-CoA sintetase → GTP (−2,9)'], f:[
  ['Etapa 4: outra descarboxilação oxidativa. O alfa-cetoglutarato vira succinil-CoA e CO₂, pelo complexo da alfa-cetoglutarato desidrogenase.',[0,14,45,75],0],
  ['O NAD⁺ é o aceptor de elétrons, e a CoA transporta o grupo succinil. A energia da oxidação fica guardada na ligação tioéster do succinil-CoA.',[0,44,45,30],0],
  ['Delta G zero linha: menos 33,5 quilojoules por mol.',[28,80,17,7],0],
  ['Etapa 5: a succinil-CoA sintetase converte succinil-CoA em succinato. A energia do tioéster forma GTP a partir de GDP e fosfato.',[46,14,53,45],1],
  ['Esse é o GTP do ciclo, formado por fosforilação ao nível do substrato. Delta G zero linha: menos 2,9.',[72,18,10,10],1]]},
 {s:20, pts:['Etapa 6: succinato desidrogenase (FAD → FADH₂)','Etapa 7: fumarase (+ H₂O → L-malato)'], f:[
  ['Etapa 6: o succinato é oxidado a fumarato pela flavoproteína succinato desidrogenase.',[0,14,50,48],0],
  ['Quem recebe os elétrons é o FAD, que vira FADH₂. Delta G zero linha: zero.',[12,26,26,13],0],
  ['Etapa 7: a fumarase hidrata o fumarato, adicionando uma água.',[53,14,46,35],1],
  ['Ela passa por um carbânion no estado de transição e forma o L-malato. Delta G zero linha: menos 3,8.',[53,48,46,50],1]]},
 {s:21, pts:['Etapa 8: malato desidrogenase (NADH)','ΔG′° = +29,7 · puxada pela citrato sintase'], f:[
  ['Etapa 8: a oxidação do malato a oxaloacetato, pela L-malato desidrogenase. O NAD⁺ vira NADH + H⁺.',[0,13,64,55],0],
  ['Repare: o delta G zero linha é positivo, mais 29,7 quilojoules por mol.',[43,61,19,8],1],
  ['Então, como o ciclo anda? A reação seguinte, catalisada pela citrato sintase, é altamente exergônica: ela consome o oxaloacetato e puxa a etapa 8.',[63,36,36,61],1]]}
]},
/* ------------------------------------------------------------------ 8.5 */
{id:'a8v5', titulo:'Rendimento, via anfibólica e reações anapleróticas', slides:'22–25',
resumo:'Rendimento: para cada acetil-CoA, o ciclo produz 2 CO₂, 3 NADH, 1 FADH₂ e 1 GTP (ATP). Na célula, a glicose é convertida em piruvato no citosol (glicólise); o piruvato entra na mitocôndria e vira acetil-CoA, que é oxidado no ciclo de Krebs; NADH e FADH₂ levam elétrons à cadeia respiratória. O ciclo do ácido cítrico é uma via anfibólica: em organismos aeróbicos, participa de processos catabólicos e anabólicos. Além do papel no catabolismo de carboidratos, ácidos graxos e aminoácidos, o ciclo fornece precursores para muitas vias de biossíntese (glicose, ácidos graxos e esteróis, aminoácidos, purinas, pirimidinas, porfirinas e heme). À medida que os intermediários do ciclo são consumidos para fins biossintéticos, reações anapleróticas os repõem: piruvato carboxilase (piruvato + HCO₃⁻ + ATP → oxaloacetato + ADP + Pi; fígado e rins); PEP carboxicinase (fosfoenolpiruvato + CO₂ + GDP ⇌ oxaloacetato + GTP; coração e músculo esquelético); PEP carboxilase (fosfoenolpiruvato + HCO₃⁻ → oxaloacetato + Pi; vegetais superiores, leveduras e bactérias); enzima málica (piruvato + HCO₃⁻ + NAD(P)H ⇌ malato + NAD(P)⁺; amplamente distribuída em eucariotos e bactérias). Aminoácidos também alimentam o ciclo: glicogênicos entram como piruvato, oxaloacetato, α-cetoglutarato, succinil-CoA ou fumarato; cetogênicos entram como acetil-CoA ou acetoacetil-CoA (corpos cetônicos).',
mapa:{c:'Rendimento e anfibolismo', r:[
 ['Por acetil-CoA',['2 CO₂','3 NADH','1 FADH₂','1 GTP (ATP)']],
 ['Anfibólica',['Catabolismo e anabolismo','Precursores: glicose, ácidos graxos, aminoácidos, purinas, heme']],
 ['Anapleróticas',['Piruvato carboxilase (fígado, rins)','PEP carboxicinase (coração, músculo)','PEP carboxilase (vegetais, leveduras, bactérias)','Enzima málica (ampla)']],
 ['Aminoácidos',['Glicogênicos: piruvato, intermediários','Cetogênicos: acetil-CoA, acetoacetil-CoA']]]},
cenas:[
 {s:22, pts:['Por acetil-CoA: 2 CO₂, 3 NADH, 1 FADH₂, 1 GTP'], f:[
  ['Rendimento do ciclo. Siga a volta: o acetil-CoA entra e forma citrato.',[1,7,44,66]],
  ['Isocitrato e alfa-cetoglutarato liberam CO₂ e NADH,',[27,28,17,25],0],
  ['o succinil-CoA gera GTP, o succinato gera FADH₂, e o malato gera mais um NADH.',[7,47,36,26],0],
  ['Para cada acetil-CoA: 2 CO₂, 3 NADH, 1 FADH₂ e 1 GTP, ou ATP.',[1,74,30,23],0],
  ['Na célula inteira: glicólise no citosol, piruvato entra na mitocôndria, vira acetil-CoA e roda o ciclo. NADH e FADH₂ vão para a cadeia respiratória.',[48,8,49,88],0]]},
 {s:23, pts:['Via anfibólica: catabolismo + anabolismo','Fornece precursores para biossíntese','Reações anapleróticas repõem intermediários'], f:[
  ['Em organismos aeróbicos, o ciclo do ácido cítrico é uma via anfibólica: participa de processos catabólicos e anabólicos.',[61,9,38,21],0],
  ['Além de degradar carboidratos, ácidos graxos e aminoácidos, o ciclo fornece precursores para muitas vias de biossíntese.',[61,36,38,25],1],
  ['Veja no esquema: do oxaloacetato sai glicose; do citrato, ácidos graxos e esteróis; do alfa-cetoglutarato, glutamato e purinas; do succinil-CoA, porfirinas e heme.',[0,13,59,84],1],
  ['À medida que os intermediários são consumidos para fins biossintéticos, reações anapleróticas os repõem. São as setas vermelhas.',[61,65,38,31],2],
  ['Por exemplo, a piruvato carboxilase forma oxaloacetato a partir do piruvato, e a enzima málica forma malato.',[18,15,22,40],2]]},
 {s:24, pts:['Piruvato carboxilase: fígado, rins','PEP carboxicinase: coração, músculo','PEP carboxilase: vegetais, leveduras, bactérias','Enzima málica: ampla'], f:[
  ['As reações anapleróticas.',[0,16,100,40]],
  ['Piruvato + bicarbonato + ATP formam oxaloacetato, pela piruvato carboxilase. Ocorre no fígado e nos rins.',[0,25,100,8],0],
  ['Fosfoenolpiruvato + CO₂ + GDP formam oxaloacetato e GTP, pela PEP carboxicinase: coração e músculo esquelético.',[0,32,100,7],1],
  ['Fosfoenolpiruvato + bicarbonato formam oxaloacetato, pela PEP carboxilase: vegetais superiores, leveduras e bactérias.',[0,39,100,7],2],
  ['E piruvato + bicarbonato + NADH ou NADPH formam malato, pela enzima málica, amplamente distribuída em eucariotos e bactérias.',[0,46,100,8],3]]},
 {s:25, pts:['Aminoácidos glicogênicos (laranja)','Aminoácidos cetogênicos (azul)'], f:[
  ['Os aminoácidos também alimentam o ciclo. Na legenda: laranja são glicogênicos, azul são cetogênicos.',[63,80,16,16]],
  ['Os glicogênicos entram como intermediários: arginina, glutamina, histidina e prolina viram glutamato e alfa-cetoglutarato;',[50,0,29,26],0],
  ['isoleucina, metionina, treonina e valina viram succinil-CoA; fenilalanina e tirosina viram fumarato;',[54,28,25,30],0],
  ['asparagina e aspartato viram oxaloacetato; e alanina, cisteína, glicina, serina, treonina e triptofano viram piruvato.',[31,64,22,32],0],
  ['Os cetogênicos, como leucina e lisina, viram acetoacetil-CoA e acetil-CoA, que também podem formar corpos cetônicos.',[20,1,20,46],1]]}
]},
/* ------------------------------------------------------------------ 8.6 */
{id:'a8v6', titulo:'Regulação do complexo PDH e do ciclo', slides:'26–28',
resumo:'O complexo da PDH é alostericamente inibido quando as razões [ATP]/[ADP], [NADH]/[NAD⁺] e [acetil-CoA]/[CoA] estão elevadas, ou seja, em estado metabólico com energia suficiente (inibidores: ATP, acetil-CoA, NADH, ácidos graxos; ativadores: AMP, CoA, NAD⁺, Ca²⁺). E1 (piruvato desidrogenase) também é inibida por fosforilação: a PDH-cinase fosforila e inativa a PDH (PDH-P inativa), e a PDH-fosfatase remove o fosfato e a reativa; ATP, NADH e acetil-CoA ativam a cinase, enquanto ADP, NAD⁺ e piruvato a inibem. Acúmulo de produto inibe as três etapas limitantes do ciclo: citrato sintase (inibida por NADH, succinil-CoA, citrato e ATP; ativada por ADP); isocitrato desidrogenase (inibida por ATP; ativada por Ca²⁺ e ADP); complexo da α-cetoglutarato desidrogenase (inibido por succinil-CoA e NADH; ativado por Ca²⁺). O Ca²⁺ é um modulador nos músculos dos vertebrados.',
mapa:{c:'Regulação', r:[
 ['PDH alostérica',['Inibem: ATP, acetil-CoA, NADH, ácidos graxos','Ativam: AMP, CoA, NAD⁺, Ca²⁺','Energia suficiente → inibe']],
 ['PDH covalente',['PDH-cinase: fosforila → inativa','PDH-fosfatase: reativa','ATP, NADH, acetil-CoA ativam a cinase']],
 ['Ciclo: 3 pontos',['Citrato sintase: NADH, succinil-CoA, citrato, ATP','Isocitrato DH: ATP','α-KG DH: succinil-CoA, NADH']],
 ['Ca²⁺',['Ativa: modulador no músculo']]]},
cenas:[
 {s:26, pts:['PDH inibida quando ATP/ADP, NADH/NAD⁺ e acetil-CoA/CoA altos','E1 inibida por fosforilação','Ca²⁺: modulador no músculo'], f:[
  ['A regulação. O complexo PDH é alostericamente inibido quando as razões ATP sobre ADP, NADH sobre NAD⁺ e acetil-CoA sobre CoA estão altas: a célula já tem energia suficiente.',[42,11,57,28],0],
  ['No esquema: ATP, acetil-CoA, NADH e ácidos graxos inibem; AMP, CoA, NAD⁺ e cálcio ativam.',[12,8,30,14],0],
  ['A E1, a piruvato desidrogenase, também é inibida por fosforilação, por uma cinase.',[42,43,57,13],1],
  ['E o cálcio é um modulador nos músculos dos vertebrados: ele ativa o complexo e o ciclo.',[42,63,57,13],2]]},
 {s:27, pts:['PDH-cinase: fosforila → PDH inativa','PDH-fosfatase: remove o fosfato → PDH ativa'], f:[
  ['Veja a regulação covalente: a PDH ativa, sem fosfato,',[14,45,14,20]],
  ['é fosforilada pela PDH-cinase, usando ATP, e fica inativa.',[25,31,20,33],0],
  ['A cinase é ativada por ATP, NADH e acetil-CoA, e inibida por ADP, NAD⁺ e piruvato. Faz sentido: muita energia, desliga a PDH.',[20,13,20,17],0],
  ['A PDH-fosfatase remove o fosfato e reativa a enzima.',[24,62,12,12],1]]},
 {s:28, pts:['Citrato sintase: NADH, succinil-CoA, citrato, ATP','Isocitrato DH: ATP','α-KG DH: succinil-CoA, NADH'], f:[
  ['No ciclo, o acúmulo de produto inibe as três etapas limitantes.',[42,9,57,13]],
  ['A citrato sintase é inibida por NADH, succinil-CoA, citrato e ATP.',[42,25,57,14],0],
  ['A isocitrato desidrogenase é inibida por ATP.',[42,42,57,8],1],
  ['O complexo da alfa-cetoglutarato desidrogenase é inibido por succinil-CoA e NADH.',[42,52,57,14],2],
  ['No esquema, os símbolos verdes mostram os ativadores: ADP e cálcio.',[13,25,26,47],2],
  ['E, de novo, o cálcio modula o ciclo nos músculos dos vertebrados.',[42,72,57,14],2]]}
]},
/* ------------------------------------------------------------------ RESUMÃO */
{id:'a8vR', titulo:'Resumão: Ciclo do ácido cítrico', slides:'2–28', resumao:true,
resumo:'Revisão da Aula 8: três estágios da respiração (acetil-CoA, ciclo, cadeia transportadora; 30–32 ATP por glicose); complexo PDH (E1 piruvato desidrogenase/TPP; E2 di-hidrolipoil transacetilase/lipoato e CoA; E3 di-hidrolipoil desidrogenase/FAD e NAD⁺; −33,4 kJ/mol; vitaminas B1, B5, B2); ciclo na mitocôndria: acetil (2C) + oxaloacetato (4C) → citrato (6C); 8 etapas com citrato sintase (−32,2), aconitase (+13,3), isocitrato desidrogenase (CO₂, NADH), α-cetoglutarato desidrogenase (CO₂, NADH, −33,5), succinil-CoA sintetase (GTP), succinato desidrogenase (FADH₂), fumarase, malato desidrogenase (NADH, +29,7); por volta: 2 CO₂, 3 NADH, 1 FADH₂, 1 GTP; via anfibólica; reações anapleróticas; regulação da PDH (alostérica e por fosforilação) e das três etapas limitantes; Ca²⁺ no músculo.',
mapa:{c:'Resumão: Ciclo de Krebs', r:[
 ['Respiração',['Acetil-CoA → ciclo → cadeia','30–32 ATP/glicose']],
 ['PDH',['E1 TPP · E2 lipoato/CoA · E3 FAD/NAD⁺','−33,4 kJ/mol']],
 ['Ciclo',['Acetil + oxaloacetato → citrato','2 CO₂ (isocitrato DH e α-KG DH)','3 NADH, 1 FADH₂, 1 GTP']],
 ['Anfibólica',['Precursores de biossíntese','Anapleróticas repõem']],
 ['Regulação',['PDH: ATP, NADH, acetil-CoA; fosforilação','Citrato sintase, isocitrato DH, α-KG DH','Ca²⁺ ativa']]]},
cenas:[
 {s:5, pts:['Glicólise → ciclo → fosforilação oxidativa'], f:[
  ['Bem-vindo ao resumão da aula 8!'],
  ['A glicólise rende 2 ATP, o ciclo mais 2, e a fosforilação oxidativa completa o total de 30 a 32 ATP por glicose.',[17,6,63,92],0]]},
 {s:7, pts:['PDH: E1, E2, E3 + 5 coenzimas'], f:[
  ['O complexo PDH transforma piruvato em acetil-CoA, CO₂ e NADH.',[0,14,62,70],0],
  ['E1 usa TPP, E2 usa lipoato e CoA, E3 usa FAD e NAD⁺. Vitaminas B1, B5 e B2.',[62,14,37,84],0]]},
 {s:14, pts:['Acetil (2C) + oxaloacetato (4C) → citrato (6C)'], f:[
  ['No ciclo, o acetil-CoA se junta ao oxaloacetato e forma citrato. Os dois carbonos saem como CO₂ nas descarboxilações do isocitrato e do alfa-cetoglutarato.',[0,0,49,98],0]]},
 {s:15, pts:['2 CO₂ · 3 NADH · 1 FADH₂ · 1 GTP'], f:[
  ['A etapa 5 gera GTP, a 6 gera FADH₂ e a 8 gera NADH.',[2,7,64,60],0],
  ['Por volta: 2 CO₂, 3 NADH, 1 FADH₂ e 1 GTP.',[70,48,29,50],0]]},
 {s:21, pts:['Malato DH: +29,7 · puxada pela citrato sintase'], f:[
  ['A malato desidrogenase tem delta G positivo, mas é puxada pela citrato sintase, altamente exergônica.',[0,13,99,84],0]]},
 {s:23, pts:['Anfibólica + anapleróticas'], f:[
  ['O ciclo é anfibólico: degrada combustíveis e fornece precursores. Reações anapleróticas, como a da piruvato carboxilase, repõem os intermediários.',[0,9,99,88],0]]},
 {s:28, pts:['Regulação: PDH e 3 etapas limitantes'], f:[
  ['Na regulação: muita energia, ou seja, ATP, NADH e acetil-CoA altos, inibe a PDH, que também é desligada por fosforilação.',[0,9,42,89],0],
  ['No ciclo, produtos inibem a citrato sintase, a isocitrato desidrogenase e a alfa-cetoglutarato desidrogenase. O cálcio ativa. Bons estudos!',[42,9,57,78],0]]}
]}
],
/* =================================================================== QUESTÕES */
questoes:[
/* a8v1 */
{id:'a8q1',t:'mc',v:'a8v1',s:2,fix:1,q:'Para células com respiração aeróbica, a glicólise é:',a:['Apenas a primeira etapa da oxidação completa da glicose a CO₂ e H₂O','A via que produz a maior parte do ATP','Uma via exclusiva da mitocôndria','A última etapa da respiração'],r:0,e:'Slide 2.'},
{id:'a8q2',t:'mc',v:'a8v1',s:2,fix:1,q:'Qual é o primeiro estágio da respiração celular a partir do piruvato?',a:['Produção de acetil-CoA','Ciclo do ácido cítrico','Cadeia transportadora de elétrons','Fermentação'],r:0,e:'Combustíveis são oxidados até o grupo acetil (2C) da acetil-CoA.'},
{id:'a8q3',t:'mc',v:'a8v1',s:3,fix:1,q:'No estágio 2, a energia liberada na oxidação do acetil-CoA é conservada em:',a:['NADH + H⁺ e FADH₂','Somente ATP','Glicose','NADPH'],r:0,e:'Slide 3.'},
{id:'a8q4',t:'mc',v:'a8v1',s:4,fix:1,q:'Qual é o aceptor final de elétrons da cadeia transportadora?',a:['O₂','NAD⁺','FAD','CO₂'],r:0,e:'Os elétrons são transferidos ao O₂, formando água.'},
{id:'a8q5',t:'vf',v:'a8v1',s:2,q:'Açúcares, ácidos graxos e alguns aminoácidos podem ser oxidados até acetil-CoA.',r:true,e:'Estágio 1.'},
{id:'a8q6',t:'vf',v:'a8v1',s:4,q:'Na cadeia transportadora, as coenzimas reduzidas são oxidadas, doando prótons e elétrons.',r:true,e:'Slide 4.'},
{id:'a8q7',t:'mc',v:'a8v1',s:5,fix:1,q:'Segundo o slide da respiração celular, quantos ATP são obtidos no total por glicose?',a:['30–32 ATP, considerando os 2 ATP da glicólise','2 ATP','4 ATP','100 ATP'],r:0,e:'Glicólise 2 ATP + ciclo 2 ATP + fosforilação oxidativa.'},
{id:'a8q8',t:'vf',v:'a8v1',s:5,q:'A fosforilação oxidativa produz menos ATP que a glicólise.',r:false,e:'Ela produz a maior parte dos 30–32 ATP.'},
/* a8v2 */
{id:'a8q9',t:'mc',v:'a8v2',s:6,fix:1,q:'O complexo da piruvato desidrogenase converte piruvato em:',a:['Acetil-CoA e CO₂','Lactato','Oxaloacetato','Acetaldeído e CO₂'],r:0,e:'Com redução de NAD⁺ a NADH.'},
{id:'a8q10',t:'mc',v:'a8v2',s:6,fix:1,q:'Onde fica o complexo PDH nos eucariotos?',a:['Na mitocôndria','No citosol','No núcleo','No retículo endoplasmático'],r:0,e:'Nas bactérias, fica no citosol.'},
{id:'a8q11',t:'mc',v:'a8v2',s:6,q:'Quantas coenzimas o complexo PDH exige, e quantas derivam de vitaminas?',a:['5 coenzimas, 4 derivadas de vitaminas','3 coenzimas, todas de vitaminas','5 coenzimas, nenhuma de vitamina','2 coenzimas'],r:0,e:'TPP, lipoato, CoA, FAD e NAD⁺.'},
{id:'a8q12',t:'mc',v:'a8v2',s:6,q:'Qual o ΔG′° da reação da PDH?',a:['−33,4 kJ/mol','+33,4 kJ/mol','−2,9 kJ/mol','0 kJ/mol'],r:0,e:'Reação bem exergônica.'},
{id:'a8q13',t:'mc',v:'a8v2',s:6,q:'Além da glicólise, o piruvato é produzido na oxidação de alguns aminoácidos. Qual grupo está correto?',a:['Alanina, cisteína, glicina, serina, treonina, triptofano','Leucina, lisina, valina','Glutamato, aspartato','Fenilalanina e tirosina apenas'],r:0,e:'Slide 6.'},
{id:'a8q14',t:'mc',v:'a8v2',s:7,fix:1,q:'Na E1 (piruvato desidrogenase), o que ocorre?',a:['O TPP descarboxila o piruvato e se liga ao grupo hidroxietil','O lipoato transfere elétrons ao FAD','O acetil é transferido para a CoA','O NAD⁺ é reduzido diretamente pelo piruvato'],r:0,e:'Sai CO₂ nessa etapa.'},
{id:'a8q15',t:'mc',v:'a8v2',s:7,fix:1,q:'Qual enzima do complexo PDH transfere o grupo acetil para o lipoato e depois para a CoA?',a:['E2: di-hidrolipoil transacetilase','E1: piruvato desidrogenase','E3: di-hidrolipoil desidrogenase','Citrato sintase'],r:0,e:'Slide 7.'},
{id:'a8q16',t:'mc',v:'a8v2',s:7,fix:1,q:'Na E3, os elétrons do lipoato reduzido seguem para:',a:['FAD e depois NAD⁺','NAD⁺ e depois FAD','O₂ diretamente','TPP'],r:0,e:'Forma-se NADH + H⁺.'},
{id:'a8q17',t:'mc',v:'a8v2',s:8,fix:1,q:'A coenzima A é derivada de qual vitamina?',a:['Pantotenato (vitamina B5)','Tiamina (B1)','Riboflavina (B2)','Niacina'],r:0,e:'Slide 8.'},
{id:'a8q18',t:'vf',v:'a8v2',s:8,q:'A ligação tioéster da acetil-CoA é "rica em energia" e sua hidrólise é altamente exergônica.',r:true,e:'Slide 8.'},
{id:'a8q19',t:'mc',v:'a8v2',s:8,q:'O grupo acetil se liga à CoA por meio de:',a:['Ligação tioéster com o grupo β-mercaptoetilamina','Ligação fosfoanidrido','Ligação glicosídica','Ponte dissulfeto'],r:0,e:'No tiol reativo.'},
{id:'a8q20',t:'mc',v:'a8v2',s:9,fix:1,q:'A TPP é derivada de qual vitamina?',a:['Tiamina (vitamina B1)','Riboflavina (B2)','Pantotenato (B5)','Ácido lipoico'],r:0,e:'Slide 9.'},
{id:'a8q21',t:'mc',v:'a8v2',s:9,q:'Em qual destas reações a TPP NÃO está envolvida, segundo a aula?',a:['Succinato → fumarato','Piruvato → acetil-CoA','α-cetoglutarato → succinil-CoA + CO₂','Piruvato → acetaldeído + CO₂'],r:0,e:'A TPP atua em descarboxilações; succinato → fumarato usa FAD.'},
{id:'a8q22',t:'vf',v:'a8v2',s:9,q:'A TPP está envolvida em reações de carboxilação.',r:false,e:'Falso: a TPP participa de descarboxilações (slide 9); carboxilações são o papel da biotina.'},
{id:'a8q23',t:'mc',v:'a8v2',s:10,fix:1,q:'Sobre o lipoato, é correto:',a:['É organossulfurado, ligado covalentemente à enzima, e é reduzido a dois tióis ao receber o acetil','É uma vitamina hidrossolúvel livre no citosol','Doa elétrons diretamente ao O₂','É derivado da riboflavina'],r:0,e:'Fica ligado a uma lisina de E2.'},
{id:'a8q24',t:'vf',v:'a8v2',s:10,q:'O lipoato recebe o grupo acetil do TPP e o transfere para a coenzima A.',r:true,e:'Slide 10.'},
{id:'a8q25',t:'mc',v:'a8v2',s:12,fix:1,q:'O FAD pertence à família das flavinas, derivadas de qual vitamina?',a:['Vitamina B2 (riboflavina)','Vitamina B1','Vitamina B5','Vitamina C'],r:0,e:'Slide 12.'},
{id:'a8q26',t:'mc',v:'a8v2',s:12,q:'Quantos elétrons o FAD é capaz de receber, e como se chama a forma com 1 elétron?',a:['2 elétrons; semiquinona','1 elétron; FADH₂','4 elétrons; quinona','2 elétrons; FMN'],r:0,e:'Com 2, forma totalmente reduzida.'},
{id:'a8q27',t:'vf',v:'a8v2',s:12,q:'O FAD geralmente está ligado covalentemente à sua enzima.',r:true,e:'Slide 12.'},
{id:'a8q28',t:'vf',v:'a8v2',s:13,q:'No NADP⁺, a hidroxila da ribose é esterificada com fosfato.',r:true,e:'Slide 13.'},
{id:'a8q29',t:'ab',v:'a8v2',s:7,q:'Descreva as três enzimas do complexo PDH e as coenzimas de cada uma.',g:'<b>E1 – piruvato desidrogenase</b>: <b>TPP</b> descarboxila o piruvato (sai CO₂) e fica com o hidroxietil. <b>E2 – di-hidrolipoil transacetilase</b>: o grupo passa como acetil para o <b>lipoato</b> (que é reduzido) e depois para a <b>CoA</b> (acetil-CoA). <b>E3 – di-hidrolipoil desidrogenase</b>: o lipoato reduzido passa elétrons ao <b>FAD</b> e este ao <b>NAD⁺</b> (NADH).'},
{id:'a8q30',t:'ab',v:'a8v2',s:6,q:'Quais coenzimas do complexo PDH derivam de vitaminas, e de quais?',g:'<b>TPP</b>: tiamina (B1); <b>CoA</b>: pantotenato (B5); <b>FAD</b>: riboflavina (B2); <b>NAD⁺</b>: (niacina). O <b>lipoato</b> é a quinta coenzima, organossulfurada, ligada à E2. A aula diz: cinco coenzimas, quatro derivadas de vitaminas.'},
/* a8v3 */
{id:'a8q31',t:'mc',v:'a8v3',s:14,fix:1,q:'Onde ocorre o ciclo do ácido cítrico nos eucariotos?',a:['Dentro das mitocôndrias','No citosol','No núcleo','Na membrana plasmática da célula'],r:0,e:'Slide 14.'},
{id:'a8q32',t:'mc',v:'a8v3',s:14,fix:1,q:'Para iniciar uma volta do ciclo, o acetil-CoA doa seu acetil para:',a:['O oxaloacetato (4C), formando citrato (6C)','O citrato, formando isocitrato','O malato, formando oxaloacetato','O succinato'],r:0,e:'O citrato dá nome ao ciclo.'},
{id:'a8q33',t:'mc',v:'a8v3',s:15,fix:1,q:'Qual a única reação do ciclo que gera GTP (ATP) por fosforilação ao nível do substrato?',a:['Succinil-CoA → succinato','Succinato → fumarato','Malato → oxaloacetato','Citrato → isocitrato'],r:0,e:'Slide 15.'},
{id:'a8q34',t:'mc',v:'a8v3',s:15,fix:1,q:'Qual etapa forma FADH₂?',a:['Succinato → fumarato','Fumarato → malato','Isocitrato → α-cetoglutarato','Malato → oxaloacetato'],r:0,e:'Succinato desidrogenase.'},
{id:'a8q35',t:'mc',v:'a8v3',s:15,fix:1,q:'O que é produzido a cada volta do ciclo?',a:['2 CO₂, 3 NADH + H⁺, 1 FADH₂, 1 GTP','1 CO₂, 2 NADH, 2 FADH₂, 1 GTP','2 CO₂, 2 NADH, 2 FADH₂, 2 GTP','3 CO₂, 3 NADH, 1 FADH₂, 1 ATP'],r:0,e:'Grave a caixa do slide 15.'},
{id:'a8q36',t:'vf',v:'a8v3',s:14,q:'No ciclo, o acetil-CoA (2C) é completamente oxidado a 1 CO₂.',r:false,e:'Falso: o acetil-CoA (2C) é oxidado a 2 CO₂ (slide 14).'},
{id:'a8q37',t:'mc',v:'a8v3',s:14,q:'Em quais conversões os 2 carbonos saem como CO₂?',a:['Isocitrato → α-cetoglutarato e α-cetoglutarato → succinil-CoA','Citrato → isocitrato e malato → oxaloacetato','Succinato → fumarato e fumarato → malato','Oxaloacetato → citrato e succinil-CoA → succinato'],r:0,e:'Duas descarboxilações oxidativas (o slide as chama de 4ª e 5ª reações).'},
{id:'a8q38',t:'mc',v:'a8v3',s:16,fix:1,q:'Qual enzima catalisa a formação do citrato?',a:['Citrato sintase','Aconitase','Isocitrato desidrogenase','Malato desidrogenase'],r:0,e:'Condensação de acetil-CoA e oxaloacetato.'},
{id:'a8q39',t:'mc',v:'a8v3',s:16,q:'Qual o ΔG′° da reação da citrato sintase?',a:['−32,2 kJ/mol','+13,3 kJ/mol','+29,7 kJ/mol','0 kJ/mol'],r:0,e:'Altamente exergônica.'},
{id:'a8q40',t:'mc',v:'a8v3',s:17,fix:1,q:'A aconitase converte citrato em isocitrato passando por qual intermediário?',a:['cis-Aconitato','Oxalossuccinato','Fumarato','Succinil-CoA'],r:0,e:'Normalmente não se dissocia do sítio ativo.'},
{id:'a8q41',t:'mc',v:'a8v3',s:17,q:'A reação da aconitase tem ΔG′° = +13,3 kJ/mol. Por que ela avança no ciclo?',a:['O isocitrato é consumido logo, deslocando a reação para a direita','Porque a enzima muda o ΔG′°','Porque gasta ATP','Porque é irreversível'],r:0,e:'No equilíbrio, [isocitrato] < 10%, mas na célula a reação é deslocada para a direita.'},
{id:'a8q42',t:'vf',v:'a8v3',s:17,q:'Em condições padrão, no equilíbrio, o isocitrato representa mais de 90% da mistura.',r:false,e:'Falso: no equilíbrio o isocitrato é menos de 10% da mistura (slide 17); o resto é citrato.'},
{id:'a8q43',t:'vf',v:'a8v3',s:17,q:'Aconitase também é chamada aconitato-hidratase.',r:true,e:'Slide 17.'},
{id:'a8q44',t:'calc',v:'a8v3',s:15,q:'Uma glicose gera 2 acetil-CoA. Quantos NADH são produzidos somente no ciclo do ácido cítrico (2 voltas)?',num:6,unid:'NADH',passos:['Cada volta: <b>3 NADH</b>.','2 acetil-CoA = 2 voltas.','2 × 3 = <b>6 NADH</b>.']},
{id:'a8q45',t:'calc',v:'a8v3',s:15,q:'Considerando a PDH e o ciclo, quantos CO₂ são liberados a partir de 1 glicose (2 piruvatos)?',num:6,unid:'CO₂',passos:['PDH: 1 CO₂ por piruvato → <b>2 CO₂</b>.','Ciclo: 2 CO₂ por volta × 2 voltas → <b>4 CO₂</b>.','Total: <b>6 CO₂</b> (os 6 carbonos da glicose).']},
{id:'a8q46',t:'ab',v:'a8v3',s:15,q:'Liste as 8 etapas do ciclo, indicando onde se formam CO₂, NADH, FADH₂ e GTP.',g:'1 acetil-CoA + oxaloacetato → <b>citrato</b> (citrato sintase); 2 → <b>isocitrato</b> (aconitase); 3 → <b>α-cetoglutarato</b> + <b>CO₂</b> + <b>NADH</b> (isocitrato desidrogenase); 4 → <b>succinil-CoA</b> + <b>CO₂</b> + <b>NADH</b> (α-cetoglutarato desidrogenase); 5 → <b>succinato</b> + <b>GTP</b> (succinil-CoA sintetase); 6 → <b>fumarato</b> + <b>FADH₂</b> (succinato desidrogenase); 7 → <b>malato</b> (fumarase); 8 → <b>oxaloacetato</b> + <b>NADH</b> (malato desidrogenase).'},
/* a8v4 */
{id:'a8q47',t:'mc',v:'a8v4',s:18,fix:1,q:'Qual enzima converte isocitrato em α-cetoglutarato e CO₂?',a:['Isocitrato desidrogenase','Aconitase','Fumarase','Succinil-CoA sintetase'],r:0,e:'Descarboxilação oxidativa.'},
{id:'a8q48',t:'mc',v:'a8v4',s:18,q:'Na reação da isocitrato desidrogenase, o hidreto é transferido para:',a:['NAD⁺ ou NADP⁺, dependendo da isoenzima','FAD','O₂','CoA'],r:0,e:'Slide 18.'},
{id:'a8q49',t:'mc',v:'a8v4',s:18,q:'Qual o intermediário formado entre isocitrato e α-cetoglutarato?',a:['Oxalossuccinato','cis-Aconitato','Succinil-CoA','Malato'],r:0,e:'Depois sai o CO₂.'},
{id:'a8q50',t:'vf',v:'a8v4',s:18,q:'A descarboxilação do oxalossuccinato é facilitada pelo carbonil adjacente e pelo Mn²⁺ coordenado.',r:true,e:'Slide 18.'},
{id:'a8q51',t:'mc',v:'a8v4',s:19,fix:1,q:'Qual complexo converte α-cetoglutarato em succinil-CoA e CO₂?',a:['Complexo da α-cetoglutarato desidrogenase','Complexo da piruvato desidrogenase','Succinato desidrogenase','Citrato sintase'],r:0,e:'NAD⁺ aceita os elétrons; CoA carrega o succinil.'},
{id:'a8q52',t:'mc',v:'a8v4',s:19,q:'Na etapa 4, a energia da oxidação é conservada:',a:['Na ligação tioéster do succinil-CoA','Em ATP diretamente','Em FADH₂','No GTP'],r:0,e:'Slide 19.'},
{id:'a8q53',t:'mc',v:'a8v4',s:19,fix:1,q:'Qual enzima forma GTP no ciclo?',a:['Succinil-CoA sintetase','Succinato desidrogenase','Malato desidrogenase','Isocitrato desidrogenase'],r:0,e:'GDP + Pi → GTP; ΔG′° = −2,9 kJ/mol.'},
{id:'a8q54',t:'mc',v:'a8v4',s:20,fix:1,q:'A succinato desidrogenase transfere os elétrons do succinato para:',a:['FAD, formando FADH₂','NAD⁺, formando NADH','NADP⁺','O₂ diretamente'],r:0,e:'É uma flavoproteína.'},
{id:'a8q55',t:'mc',v:'a8v4',s:20,q:'O que a fumarase faz?',a:['Hidrata o fumarato a L-malato','Oxida o malato','Descarboxila o succinato','Forma GTP'],r:0,e:'Passa por um carbânion no estado de transição.'},
{id:'a8q56',t:'mc',v:'a8v4',s:21,fix:1,q:'Qual enzima oxida o L-malato a oxaloacetato?',a:['L-malato desidrogenase','Fumarase','Citrato sintase','Piruvato carboxilase'],r:0,e:'NAD⁺ → NADH + H⁺.'},
{id:'a8q57',t:'mc',v:'a8v4',s:21,q:'A reação da malato desidrogenase tem ΔG′° = +29,7 kJ/mol. Por que o ciclo continua?',a:['A citrato sintase, altamente exergônica, consome o oxaloacetato e puxa a reação','Porque ela usa ATP','Porque a enzima é alostérica','Porque o malato é muito instável'],r:0,e:'Slide 21.'},
{id:'a8q58',t:'vf',v:'a8v4',s:20,q:'A reação da succinato desidrogenase tem ΔG′° = +30 kJ/mol.',r:false,e:'Falso: o ΔG′° da succinato desidrogenase é 0 kJ/mol (slide 20).'},
{id:'a8q59',t:'vf',v:'a8v4',s:19,q:'A reação da succinil-CoA sintetase é a mais exergônica do ciclo.',r:false,e:'ΔG′° = −2,9 kJ/mol; as mais exergônicas são as da α-cetoglutarato desidrogenase (−33,5) e da citrato sintase (−32,2).'},
{id:'a8q60',t:'calc',v:'a8v4',s:21,q:'Some o ΔG′° das reações 8 (malato desidrogenase, +29,7 kJ/mol) e 1 (citrato sintase, −32,2 kJ/mol).',num:-2.5,unid:'kJ/mol',tol:0.1,passos:['Reações sequenciais: os ΔG′° se somam.','29,7 + (−32,2) = <b>−2,5 kJ/mol</b>.','O conjunto é favorável: a citrato sintase "puxa" a malato desidrogenase.']},
{id:'a8q61',t:'calc',v:'a8v4',s:19,q:'Some o ΔG′° das reações 4 (−33,5 kJ/mol) e 5 (−2,9 kJ/mol).',num:-36.4,unid:'kJ/mol',tol:0.1,passos:['ΔG′° total = −33,5 + (−2,9).','= <b>−36,4 kJ/mol</b>.']},
{id:'a8q62',t:'ab',v:'a8v4',s:19,q:'Compare o complexo da PDH com o complexo da α-cetoglutarato desidrogenase.',g:'Ambos fazem <b>descarboxilação oxidativa</b> de um α-cetoácido: liberam <b>CO₂</b>, reduzem <b>NAD⁺ a NADH</b> e ligam o produto à <b>CoA</b> por <b>tioéster</b> (acetil-CoA ou succinil-CoA). A <b>TPP</b> participa das duas reações (slide 9). Diferença: a PDH liga a glicólise ao ciclo (piruvato → acetil-CoA); a α-cetoglutarato desidrogenase é uma etapa do próprio ciclo.'},
/* a8v5 */
{id:'a8q63',t:'mc',v:'a8v5',s:23,fix:1,q:'Por que o ciclo do ácido cítrico é chamado de via anfibólica?',a:['Participa de processos catabólicos e anabólicos','Funciona com e sem oxigênio','Ocorre em dois compartimentos','Usa NAD⁺ e FAD'],r:0,e:'Slide 23.'},
{id:'a8q64',t:'mc',v:'a8v5',s:23,fix:1,q:'O que são reações anapleróticas?',a:['Reações que repõem intermediários do ciclo consumidos na biossíntese','Reações que degradam o oxaloacetato','Reações da cadeia respiratória','Reações de fermentação'],r:0,e:'Slide 23.'},
{id:'a8q65',t:'mc',v:'a8v5',s:24,fix:1,q:'Qual enzima anaplerótica de fígado e rins forma oxaloacetato a partir de piruvato + HCO₃⁻ + ATP?',a:['Piruvato carboxilase','PEP carboxicinase','Enzima málica','PEP carboxilase'],r:0,e:'Slide 24.'},
{id:'a8q66',t:'mc',v:'a8v5',s:24,q:'A PEP carboxilase (PEP + HCO₃⁻ → oxaloacetato + Pi) ocorre em:',a:['Vegetais superiores, leveduras e bactérias','Coração e músculo esquelético','Fígado e rins','Somente em eritrócitos'],r:0,e:'Slide 24.'},
{id:'a8q67',t:'mc',v:'a8v5',s:24,q:'Qual reação anaplerótica forma malato?',a:['Enzima málica: piruvato + HCO₃⁻ + NAD(P)H','Piruvato carboxilase','PEP carboxicinase','Citrato sintase'],r:0,e:'Amplamente distribuída em eucariotos e bactérias.'},
{id:'a8q68',t:'vf',v:'a8v5',s:24,q:'A PEP carboxicinase usa GDP e forma GTP ao formar oxaloacetato (coração e músculo esquelético).',r:true,e:'PEP + CO₂ + GDP ⇌ oxaloacetato + GTP.'},
{id:'a8q69',t:'mc',v:'a8v5',s:23,q:'Qual intermediário do ciclo é precursor de porfirinas e heme?',a:['Succinil-CoA','Citrato','Malato','Fumarato'],r:0,e:'Esquema do slide 23.'},
{id:'a8q70',t:'mc',v:'a8v5',s:23,q:'Qual intermediário do ciclo sai para formar ácidos graxos e esteróis?',a:['Citrato','Succinil-CoA','Fumarato','α-Cetoglutarato'],r:0,e:'Esquema do slide 23.'},
{id:'a8q71',t:'mc',v:'a8v5',s:25,q:'No slide 25, aminoácidos cetogênicos (azul) entram no metabolismo como:',a:['Acetil-CoA ou acetoacetil-CoA','Oxaloacetato','Fumarato','Succinil-CoA'],r:0,e:'Podem originar corpos cetônicos.'},
{id:'a8q72',t:'mc',v:'a8v5',s:25,q:'Asparagina e aspartato entram no ciclo como:',a:['Oxaloacetato','α-Cetoglutarato','Succinil-CoA','Acetil-CoA'],r:0,e:'Slide 25.'},
{id:'a8q73',t:'vf',v:'a8v5',s:22,q:'Para cada acetil-CoA, o ciclo produz 3 FADH₂.',r:false,e:'Falso: por acetil-CoA o ciclo produz 1 FADH₂ (e 3 NADH) (slide 22).'},
{id:'a8q74',t:'ab',v:'a8v5',s:23,q:'Explique por que o ciclo do ácido cítrico é anfibólico e qual é o papel das reações anapleróticas.',g:'É <b>anfibólico</b> porque, além de <b>oxidar</b> acetil-CoA de carboidratos, ácidos graxos e aminoácidos (catabolismo), fornece <b>precursores</b> para biossínteses (anabolismo): oxaloacetato → glicose; citrato → ácidos graxos e esteróis; α-cetoglutarato → glutamato e purinas; succinil-CoA → porfirinas e heme. Quando intermediários saem, as <b>reações anapleróticas</b> os repõem (ex.: <b>piruvato carboxilase</b> forma oxaloacetato; <b>enzima málica</b> forma malato), mantendo o ciclo funcionando.'},
/* a8v6 */
{id:'a8q75',t:'mc',v:'a8v6',s:26,fix:1,q:'Em qual situação o complexo PDH é alostericamente inibido?',a:['Razões ATP/ADP, NADH/NAD⁺ e acetil-CoA/CoA elevadas','Razão AMP/ATP elevada','NAD⁺ elevado','Ca²⁺ elevado no músculo'],r:0,e:'Estado com energia suficiente.'},
{id:'a8q76',t:'mc',v:'a8v6',s:27,fix:1,q:'O que a PDH-cinase faz?',a:['Fosforila a E1 e inativa o complexo','Remove o fosfato e ativa o complexo','Fosforila o piruvato','Forma acetil-CoA'],r:0,e:'A PDH-fosfatase reativa.'},
{id:'a8q77',t:'mc',v:'a8v6',s:27,q:'Quais moléculas inibem a PDH-cinase (favorecendo a PDH ativa)?',a:['ADP, NAD⁺ e piruvato','ATP, NADH e acetil-CoA','Citrato e succinil-CoA','Glicose e insulina'],r:0,e:'ATP, NADH e acetil-CoA ativam a cinase.'},
{id:'a8q78',t:'mc',v:'a8v6',s:28,fix:1,q:'Quais são as três etapas limitantes do ciclo?',a:['Citrato sintase, isocitrato desidrogenase e α-cetoglutarato desidrogenase','Aconitase, fumarase e malato desidrogenase','Succinato desidrogenase, fumarase e aconitase','PDH, piruvato carboxilase e enzima málica'],r:0,e:'Slide 28.'},
{id:'a8q79',t:'mc',v:'a8v6',s:28,q:'A isocitrato desidrogenase é inibida por:',a:['ATP','Ca²⁺','ADP','AMP'],r:0,e:'Ca²⁺ e ADP a ativam.'},
{id:'a8q80',t:'mc',v:'a8v6',s:28,q:'O complexo da α-cetoglutarato desidrogenase é inibido por:',a:['Succinil-CoA e NADH','ATP e citrato','Ca²⁺','ADP e AMP'],r:0,e:'Slide 28.'},
{id:'a8q81',t:'vf',v:'a8v6',s:28,q:'A citrato sintase é inibida por NADH, succinil-CoA, citrato e ATP.',r:true,e:'Slide 28.'},
{id:'a8q82',t:'vf',v:'a8v6',s:26,q:'O Ca²⁺ inibe o ciclo nos músculos dos vertebrados.',r:false,e:'Ele é um modulador ativador (sinal de contração).'},
{id:'a8q83',t:'vf',v:'a8v6',s:26,q:'AMP, CoA e NAD⁺ ativam o complexo PDH.',r:true,e:'Esquema do slide 26.'},
{id:'a8q84',t:'ab',v:'a8v6',s:26,q:'Explique a regulação do complexo PDH (alostérica e covalente).',g:'<b>Alostérica</b>: inibido quando ATP/ADP, NADH/NAD⁺ e acetil-CoA/CoA estão <b>altos</b> (energia suficiente); inibidores: ATP, acetil-CoA, NADH, ácidos graxos; ativadores: AMP, CoA, NAD⁺, Ca²⁺. <b>Covalente</b>: a <b>PDH-cinase</b> fosforila a E1 e <b>inativa</b> o complexo; a <b>PDH-fosfatase</b> retira o fosfato e o <b>reativa</b>. ATP, NADH e acetil-CoA ativam a cinase; ADP, NAD⁺ e piruvato a inibem.'}
],
/* =================================================================== IDENTIFICAÇÃO */
ids:[
{id:'a8i1',s:5,q:'Quantos ATP são produzidos no total por glicose (valor escondido)?',view:[17,6,82,92],masks:[[62,42,17,11]],box:[62,42,17,11],r:'30–32 ATP',alts:['2 ATP','4 ATP','10 ATP'],ac:['30-32','30 a 32','30','32'],e:'Considerando os 2 ATP da via glicolítica.'},
{id:'a8i2',s:6,q:'Qual complexo catalisa esta reação (nome escondido)?',view:[18,57,54,42],masks:[[33,75,23,8]],box:[33,75,23,8],r:'Complexo da piruvato desidrogenase (PDH)',alts:['Citrato sintase','Piruvato carboxilase','Piruvato descarboxilase'],ac:['piruvato desidrogenase','pdh'],e:'Piruvato → acetil-CoA + CO₂; ΔG′° = −33,4 kJ/mol.'},
{id:'a8i3',t:'match',s:7,view:[0,12,62,74],masks:[[7,70,15,12],[25,70,14,12],[42,70,14,12]],pts:[{x:17,y:47,r:'E1: piruvato desidrogenase'},{x:32,y:52,r:'E2: di-hidrolipoil transacetilase'},{x:44,y:58,r:'E3: di-hidrolipoil desidrogenase'}],e:'Amarelo, verde e vermelho: as três enzimas do complexo.'},
{id:'a8i4',t:'match',s:8,view:[8,35,84,64],masks:[[10,37,10,8],[10,62,17,7],[33,67,14,7],[83,53,9,5]],pts:[{x:12,y:61,r:'Tiol reativo (−SH)'},{x:22,y:61,r:'β-Mercaptoetilamina'},{x:40,y:61,r:'Ácido pantotênico (vitamina B5)'},{x:80,y:53,r:'Adenina'}],e:'Estrutura da coenzima A.'},
{id:'a8i5',s:9,q:'Identifique a coenzima (derivada de vitamina) desta estrutura:',view:[20,5,62,48],masks:[[38,47,23,5]],box:[22,7,57,45],r:'Tiamina pirofosfato (TPP)',alts:['Coenzima A','Ácido lipoico','FAD'],ac:['tpp','tiamina pirofosfato','tiamina'],e:'Derivada da vitamina B1; atua em descarboxilações.'},
{id:'a8i6',t:'match',s:10,view:[0,11,56,88],masks:[[10,13,9,9],[22,13,9,9],[47,13,9,9],[3,36,8,9]],pts:[{x:11,y:28,r:'Lipoato: forma oxidada (S–S)'},{x:24,y:26,r:'Forma reduzida (2 SH)'},{x:38,y:24,r:'Forma acetilada'}],e:'O lipoato recebe o acetil do TPP e é reduzido.'},
{id:'a8i7',s:12,q:'Que forma do FAD é esta (recebeu 1 elétron)?',view:[0,5,66,92],masks:[[27,29,15,10]],box:[28,8,22,30],r:'Forma semiquinona',alts:['Forma totalmente reduzida','Forma oxidada','Forma acetilada'],ac:['semiquinona'],e:'Com 2 elétrons, forma totalmente reduzida.'},
{id:'a8i8',t:'match',s:13,view:[7,8,86,90],masks:[[8,78,13,9],[62,37,12,10],[43,57,9,5]],pts:[{x:35,y:24,r:'NAD⁺ (oxidado): nicotinamida'},{x:56,y:22,r:'NADH (reduzido)'},{x:38,y:55,r:'Adenina'}],e:'A nicotinamida recebe o íon hidreto.'},
{id:'a8i9',s:14,q:'O acetil-CoA doa seu grupo acetil a qual composto de 4C (escondido)?',view:[0,0,100,100],masks:[[65,38,17,5],[16,34,8,4]],box:[65,38,17,5],r:'Oxaloacetato',alts:['Citrato','Malato','Succinato'],ac:['oxaloacetato','oxalacetato'],e:'Forma o citrato (6C).'},
{id:'a8i10',s:15,q:'O que é produzido a cada volta do ciclo (lista escondida)?',view:[0,4,100,96],masks:[[72,56,26,40]],box:[71,49,27,48],r:'2 CO₂, 3 NADH, 1 FADH₂, 1 GTP',alts:['1 CO₂, 2 NADH, 2 FADH₂, 1 ATP','2 CO₂, 2 NADH, 1 FADH₂, 2 GTP','3 CO₂, 3 NADH, 1 FADH₂, 1 GTP'],ac:['2 co2 3 nadh 1 fadh2 1 gtp'],e:'A caixa mais importante da aula.'},
{id:'a8i11',s:16,q:'Qual enzima catalisa a formação do citrato?',view:[0,9,52,70],masks:[[18,50,11,6],[17,19,22,5]],box:[18,46,12,10],r:'Citrato sintase',alts:['Aconitase','Isocitrato desidrogenase','Malato desidrogenase'],ac:['citrato sintase','citrato-sintase'],e:'ΔG′° = −32,2 kJ/mol.'},
{id:'a8i12',s:17,q:'Qual enzima converte citrato em isocitrato (via cis-aconitato)?',view:[51,25,48,62],masks:[[64,40,8,5],[85,40,8,5]],box:[64,38,8,8],r:'Aconitase (aconitato-hidratase)',alts:['Citrato sintase','Isocitrato desidrogenase','Fumarase'],ac:['aconitase','aconitato hidratase'],e:'ΔG′° = +13,3 kJ/mol.'},
{id:'a8i13',s:18,q:'Qual enzima catalisa esta etapa (isocitrato → α-cetoglutarato + CO₂)?',view:[0,29,100,48],masks:[[20,45,9,7],[13,57,22,16]],box:[20,45,9,7],r:'Isocitrato desidrogenase',alts:['Aconitase','α-Cetoglutarato desidrogenase','Succinato desidrogenase'],ac:['isocitrato desidrogenase'],e:'Hidreto para NAD⁺ ou NADP⁺; Mn²⁺.'},
{id:'a8i14',t:'match',s:19,view:[0,14,99,76],masks:[[0,25,45,9],[10,62,19,6],[65,33,16,5]],pts:[{x:19,y:64,r:'Complexo da α-cetoglutarato desidrogenase'},{x:73,y:35.5,r:'Succinil-CoA sintetase'}],e:'Etapas 4 (−33,5) e 5 (GTP, −2,9).'},
{id:'a8i15',t:'match',s:20,view:[0,14,100,86],masks:[[13,41,15,5],[12,22,19,5],[69,29,9,5],[77,52,9,5]],pts:[{x:20,y:43.5,r:'Succinato desidrogenase (FAD)'},{x:73,y:31.5,r:'Fumarase'}],e:'Etapas 6 e 7.'},
{id:'a8i16',s:21,q:'Qual enzima catalisa a etapa 8?',view:[0,12,64,58],masks:[[20,43,18,5]],box:[20,43,18,5],r:'L-Malato desidrogenase',alts:['Fumarase','Citrato sintase','Succinato desidrogenase'],ac:['malato desidrogenase'],e:'ΔG′° = +29,7 kJ/mol.'},
{id:'a8i17',t:'match',s:22,view:[0,8,47,70],masks:[[27,19,7,6],[31,29,8,6],[31,44,13,6],[27,58,9,6],[16,62,10,7],[8,52,10,7],[8,43,7,6],[6,27,12,7]],pts:[{x:30.5,y:21.5,r:'Citrato'},{x:35,y:31.5,r:'Isocitrato'},{x:37.5,y:46.5,r:'α-Cetoglutarato'},{x:31.5,y:60.5,r:'Succinil-CoA'},{x:21,y:64.5,r:'Succinato'},{x:13,y:54.5,r:'Fumarato'},{x:11,y:45.5,r:'Malato'},{x:12,y:29.5,r:'Oxaloacetato'}],e:'Os 8 intermediários na ordem do ciclo.'},
{id:'a8i18',s:23,q:'Como se classifica uma via envolvida em processos catabólicos e anabólicos (termo escondido)?',view:[0,0,100,100],masks:[[63,0,14,6],[74,14,24,6]],box:[74,14,24,6],r:'Via anfibólica',alts:['Via anaplerótica','Via exclusivamente catabólica','Via fermentativa'],ac:['anfibolica'],e:'O ciclo fornece precursores para biossíntese.'},
{id:'a8i19',t:'match',s:23,view:[0,10,60,88],masks:[[6,23,6,5],[43,22,10,8],[30,83,8,8],[50,62,7,5]],pts:[{x:9,y:25.5,r:'Glicose'},{x:48,y:26,r:'Ácidos graxos, esteróis'},{x:34,y:87,r:'Porfirinas, heme'},{x:53.5,y:64.5,r:'Purinas'}],e:'Biossínteses que partem de intermediários do ciclo.'},
{id:'a8i20',s:24,q:'Qual enzima anaplerótica (fígado, rins) forma oxaloacetato a partir de piruvato?',view:[0,14,100,44],masks:[[20.5,24.8,12.5,4.2]],box:[20.5,24.8,12.5,4.2],r:'Piruvato carboxilase',alts:['PEP carboxicinase','Enzima málica','PEP carboxilase'],ac:['piruvato carboxilase'],e:'Piruvato + HCO₃⁻ + ATP → oxaloacetato + ADP + Pi.'},
{id:'a8i21',s:24,q:'Qual enzima forma malato a partir de piruvato + HCO₃⁻ + NAD(P)H?',view:[0,14,100,44],masks:[[26,45.8,9.5,4]],box:[26,45.8,9.5,4],r:'Enzima málica',alts:['Malato desidrogenase','Piruvato carboxilase','Fumarase'],ac:['enzima malica'],e:'Amplamente distribuída em eucariotos e bactérias.'},
{id:'a8i22',t:'match',s:25,view:[19,0,61,98],masks:[[38,50,10,5],[51,19.5,12,5],[54,33,11,5],[52,51,9,5],[21,42,9,5]],pts:[{x:43,y:52.5,r:'Oxaloacetato'},{x:57,y:22,r:'α-Cetoglutarato'},{x:59.5,y:35.5,r:'Succinil-CoA'},{x:56.5,y:53.5,r:'Fumarato'},{x:25.5,y:44.5,r:'Acetil-CoA'}],e:'Portas de entrada dos aminoácidos no ciclo.'},
{id:'a8i23',s:26,q:'Quais moléculas inibem o complexo PDH (escondidas, marcadas com ⊗)?',view:[0,5,42,95],masks:[[17,11,10,6]],box:[17,11,10,6],r:'ATP, acetil-CoA, NADH, ácidos graxos',alts:['AMP, CoA, NAD⁺, Ca²⁺','Somente ADP','Piruvato e glicose'],ac:['atp','nadh','acetil-coa'],e:'Sinais de energia suficiente.'},
{id:'a8i24',t:'match',s:27,view:[0,12,47,66],masks:[[15,51,9,8],[35,51,9,8],[27,36,7,7],[27,64,7,7]],pts:[{x:19.5,y:55,r:'PDH ativa'},{x:39.5,y:55,r:'PDH-P (inativa)'},{x:30.5,y:39.5,r:'PDH-cinase'},{x:30.5,y:67.5,r:'PDH-fosfatase'}],e:'Regulação por fosforilação.'},
{id:'a8i25',s:28,q:'Qual molécula inibe a isocitrato desidrogenase (palavra escondida)?',view:[40,8,60,82],masks:[[85,43,8,6]],box:[85,43,8,6],r:'ATP',alts:['ADP','Ca²⁺','Citrato'],ac:['atp'],e:'Ca²⁺ e ADP a ativam.'}
],
/* =================================================================== FLASHCARDS */
flash:[
{id:'a8f1',v:'a8v1',f:'3 estágios da respiração',b:'1) Produção de acetil-CoA; 2) ciclo do ácido cítrico; 3) cadeia transportadora de elétrons e fosforilação oxidativa.'},
{id:'a8f2',v:'a8v1',f:'Aceptor final de elétrons',b:'O₂ (forma H₂O).'},
{id:'a8f3',v:'a8v1',f:'ATP por glicose (respiração)',b:'30–32 ATP, considerando os 2 ATP da glicólise.'},
{id:'a8f4',v:'a8v2',f:'Complexo PDH: reação',b:'Piruvato + CoA-SH + NAD⁺ → acetil-CoA + CO₂ + NADH; ΔG′° = −33,4 kJ/mol; mitocôndria.'},
{id:'a8f5',v:'a8v2',f:'E1, E2, E3',b:'E1 piruvato desidrogenase (TPP); E2 di-hidrolipoil transacetilase (lipoato, CoA); E3 di-hidrolipoil desidrogenase (FAD, NAD⁺).'},
{id:'a8f6',v:'a8v2',f:'5 coenzimas da PDH',b:'TPP (B1), lipoato, CoA (B5), FAD (B2), NAD⁺.'},
{id:'a8f7',v:'a8v2',f:'Coenzima A',b:'Do pantotenato (B5); carrega acetil/acil em tioéster com a β-mercaptoetilamina; hidrólise altamente exergônica.'},
{id:'a8f8',v:'a8v2',f:'TPP',b:'Da tiamina (B1); descarboxilações: piruvato, α-cetoglutarato, fermentação alcoólica.'},
{id:'a8f9',v:'a8v2',f:'Lipoato',b:'Organossulfurado, ligado à Lys de E2; recebe o acetil (vira 2 SH) e o passa à CoA.'},
{id:'a8f10',v:'a8v2',f:'FAD',b:'Riboflavina (B2) + adenosina; ligado à enzima; recebe 2 elétrons (semiquinona = 1).'},
{id:'a8f11',v:'a8v2',f:'Piruvato de aminoácidos',b:'Alanina, cisteína, glicina, serina, treonina, triptofano.'},
{id:'a8f12',v:'a8v3',f:'Início do ciclo',b:'Acetil-CoA (2C) + oxaloacetato (4C) → citrato (6C); mitocôndria.'},
{id:'a8f13',v:'a8v3',f:'8 intermediários',b:'Citrato → isocitrato → α-cetoglutarato → succinil-CoA → succinato → fumarato → malato → oxaloacetato.'},
{id:'a8f14',v:'a8v3',f:'Por volta do ciclo',b:'2 CO₂, 3 NADH + H⁺, 1 FADH₂, 1 GTP.'},
{id:'a8f15',v:'a8v3',f:'Saída de CO₂',b:'Isocitrato → α-cetoglutarato e α-cetoglutarato → succinil-CoA (o slide: 4ª e 5ª reações).'},
{id:'a8f16',v:'a8v3',f:'Etapa 1: citrato sintase',b:'Acetil-CoA + oxaloacetato → citrato; ΔG′° = −32,2 kJ/mol.'},
{id:'a8f17',v:'a8v3',f:'Etapa 2: aconitase',b:'Citrato → cis-aconitato → isocitrato; +13,3 kJ/mol; isocitrato < 10% no equilíbrio, mas deslocada à direita.'},
{id:'a8f18',v:'a8v4',f:'Etapa 3: isocitrato desidrogenase',b:'→ α-cetoglutarato + CO₂; NAD⁺ ou NADP⁺; oxalossuccinato; Mn²⁺.'},
{id:'a8f19',v:'a8v4',f:'Etapa 4: α-cetoglutarato desidrogenase',b:'→ succinil-CoA + CO₂ + NADH; tioéster; −33,5 kJ/mol.'},
{id:'a8f20',v:'a8v4',f:'Etapa 5: succinil-CoA sintetase',b:'→ succinato + GTP (GDP + Pi); −2,9 kJ/mol; fosforilação ao nível do substrato.'},
{id:'a8f21',v:'a8v4',f:'Etapa 6: succinato desidrogenase',b:'Flavoproteína; → fumarato + FADH₂; ΔG′° = 0.'},
{id:'a8f22',v:'a8v4',f:'Etapa 7: fumarase',b:'Fumarato + H₂O → L-malato (carbânion); −3,8 kJ/mol.'},
{id:'a8f23',v:'a8v4',f:'Etapa 8: malato desidrogenase',b:'→ oxaloacetato + NADH; +29,7 kJ/mol; puxada pela citrato sintase.'},
{id:'a8f24',v:'a8v5',f:'Via anfibólica',b:'Catabólica e anabólica: oxida combustíveis e fornece precursores de biossíntese.'},
{id:'a8f25',v:'a8v5',f:'Precursores do ciclo',b:'Oxaloacetato → glicose; citrato → ácidos graxos, esteróis; α-KG → glutamato, purinas; succinil-CoA → porfirinas, heme.'},
{id:'a8f26',v:'a8v5',f:'Reações anapleróticas',b:'Repõem intermediários: piruvato carboxilase, PEP carboxicinase, PEP carboxilase, enzima málica.'},
{id:'a8f27',v:'a8v5',f:'Piruvato carboxilase',b:'Piruvato + HCO₃⁻ + ATP → oxaloacetato + ADP + Pi; fígado, rins.'},
{id:'a8f28',v:'a8v5',f:'Aminoácidos glicogênicos × cetogênicos',b:'Glicogênicos: piruvato ou intermediários. Cetogênicos: acetil-CoA, acetoacetil-CoA (corpos cetônicos).'},
{id:'a8f29',v:'a8v6',f:'PDH: regulação alostérica',b:'Inibem: ATP, acetil-CoA, NADH, ácidos graxos. Ativam: AMP, CoA, NAD⁺, Ca²⁺.'},
{id:'a8f30',v:'a8v6',f:'PDH: regulação covalente',b:'PDH-cinase fosforila E1 → inativa; PDH-fosfatase → ativa. ATP, NADH, acetil-CoA ativam a cinase.'},
{id:'a8f31',v:'a8v6',f:'Citrato sintase: inibidores',b:'NADH, succinil-CoA, citrato, ATP (ADP ativa).'},
{id:'a8f32',v:'a8v6',f:'Isocitrato desidrogenase',b:'Inibida por ATP; ativada por Ca²⁺ e ADP.'},
{id:'a8f33',v:'a8v6',f:'α-Cetoglutarato desidrogenase',b:'Inibida por succinil-CoA e NADH; ativada por Ca²⁺.'}
],
/* =================================================================== PEGA-RATÃO */
pega:[
{t:'PDH não faz parte do ciclo',d:'Ela liga a glicólise ao ciclo (piruvato → acetil-CoA). O ciclo começa na citrato sintase.'},
{t:'GTP vem do succinil-CoA',d:'Única fosforilação ao nível do substrato do ciclo: succinil-CoA sintetase. Não é a succinato desidrogenase.'},
{t:'FADH₂ só na etapa 6',d:'Succinato → fumarato. As outras oxidações usam NAD⁺.'},
{t:'3 NADH, não 4',d:'Por volta: isocitrato DH, α-cetoglutarato DH e malato DH. O NADH da PDH é contado à parte.'},
{t:'CO₂: isocitrato e α-cetoglutarato',d:'O slide fala em 4ª e 5ª reações, contando o cis-aconitato. As enzimas são as mesmas.'},
{t:'Malato DH tem ΔG′° POSITIVO',d:'+29,7 kJ/mol; anda porque a citrato sintase (−32,2) consome o oxaloacetato.'},
{t:'Fosforilação DESLIGA a PDH',d:'PDH-cinase inativa; PDH-fosfatase reativa.'},
{t:'Ca²⁺ ATIVA',d:'No músculo, Ca²⁺ ativa a PDH, a isocitrato DH e a α-cetoglutarato DH.'},
{t:'Anfibólica ≠ anaplerótica',d:'Anfibólica: via catabólica e anabólica. Anaplerótica: reação que repõe intermediários.'},
{t:'Vitaminas certas',d:'TPP = B1; FAD = B2 (riboflavina); CoA = B5 (pantotenato).'}
],
chave:['Respiração: acetil-CoA → ciclo → cadeia transportadora (O₂ aceptor final); 30–32 ATP por glicose.','PDH (mitocôndria): piruvato → acetil-CoA + CO₂ + NADH; −33,4 kJ/mol.','E1 (TPP, B1) · E2 (lipoato, CoA/B5) · E3 (FAD/B2, NAD⁺).','Ciclo: acetil (2C) + oxaloacetato (4C) → citrato (6C); 8 etapas.','CO₂ nas descarboxilações do isocitrato e do α-cetoglutarato.','Por volta: 2 CO₂, 3 NADH, 1 FADH₂, 1 GTP.','GTP: succinil-CoA sintetase; FADH₂: succinato desidrogenase.','Malato DH (+29,7) puxada pela citrato sintase (−32,2).','Via anfibólica; reações anapleróticas (piruvato carboxilase, enzima málica, PEP carboxicinase e carboxilase).','PDH inibida por ATP, NADH, acetil-CoA e por fosforilação (PDH-cinase).','Etapas limitantes: citrato sintase, isocitrato DH, α-cetoglutarato DH; Ca²⁺ ativa.'],
resumo:'<h3>1. Respiração celular</h3><ul><li>A glicólise é só a 1ª etapa da oxidação completa da glicose. Estágios: <b>(1) produção de acetil-CoA</b>, <b>(2) ciclo do ácido cítrico</b> (energia em NADH e FADH₂), <b>(3) cadeia transportadora de elétrons</b> (O₂ = aceptor final).</li><li>Glicólise 2 ATP + ciclo 2 ATP + fosforilação oxidativa: <b>30–32 ATP por glicose</b>.</li></ul><h3>2. Complexo da piruvato desidrogenase</h3><ul><li>Piruvato + CoA + NAD⁺ → <b>acetil-CoA + CO₂ + NADH</b>; ΔG′° = −33,4 kJ/mol; mitocôndria (eucariotos).</li><li><b>E1</b> piruvato desidrogenase (TPP descarboxila; hidroxietil-TPP); <b>E2</b> di-hidrolipoil transacetilase (acetil → lipoato → CoA); <b>E3</b> di-hidrolipoil desidrogenase (lipoato → FAD → NAD⁺).</li><li>Coenzimas: <b>TPP</b> (B1; descarboxilações), <b>lipoato</b> (organossulfurado, ligado à Lys de E2), <b>CoA</b> (B5; tioéster rico em energia), <b>FAD</b> (B2; 2 elétrons, semiquinona com 1), <b>NAD⁺</b>.</li></ul><h3>3. Etapas do ciclo (mitocôndria)</h3><ul><li><b>1 Citrato sintase</b>: acetil-CoA + oxaloacetato → citrato (−32,2).</li><li><b>2 Aconitase</b>: citrato → cis-aconitato → isocitrato (+13,3; isocitrato < 10% no equilíbrio, mas deslocada à direita).</li><li><b>3 Isocitrato desidrogenase</b>: → α-cetoglutarato + <b>CO₂</b> + NAD(P)H (oxalossuccinato; Mn²⁺).</li><li><b>4 α-Cetoglutarato desidrogenase</b>: → succinil-CoA + <b>CO₂</b> + NADH (−33,5; tioéster).</li><li><b>5 Succinil-CoA sintetase</b>: → succinato + <b>GTP</b> (−2,9).</li><li><b>6 Succinato desidrogenase</b>: → fumarato + <b>FADH₂</b> (0).</li><li><b>7 Fumarase</b>: → L-malato (−3,8).</li><li><b>8 Malato desidrogenase</b>: → oxaloacetato + NADH (+29,7; puxada pela citrato sintase).</li><li>Por volta: <b>2 CO₂, 3 NADH, 1 FADH₂, 1 GTP</b>.</li></ul><h3>4. Via anfibólica e anapleróticas</h3><ul><li>Catabolismo de carboidratos, ácidos graxos e aminoácidos + precursores de biossíntese (glicose, ácidos graxos, esteróis, aminoácidos, purinas, pirimidinas, porfirinas e heme).</li><li>Anapleróticas: <b>piruvato carboxilase</b> (fígado, rins), <b>PEP carboxicinase</b> (coração, músculo), <b>PEP carboxilase</b> (vegetais, leveduras, bactérias), <b>enzima málica</b> (ampla).</li><li>Aminoácidos: glicogênicos entram como piruvato ou intermediários; cetogênicos como acetil-CoA ou acetoacetil-CoA.</li></ul><h3>5. Regulação</h3><ul><li><b>PDH</b>: inibida quando ATP/ADP, NADH/NAD⁺ e acetil-CoA/CoA altos (ATP, acetil-CoA, NADH, ácidos graxos); ativada por AMP, CoA, NAD⁺, Ca²⁺. <b>PDH-cinase</b> fosforila E1 → inativa; <b>PDH-fosfatase</b> reativa.</li><li><b>Citrato sintase</b>: NADH, succinil-CoA, citrato, ATP. <b>Isocitrato DH</b>: ATP. <b>α-Cetoglutarato DH</b>: succinil-CoA, NADH. <b>Ca²⁺</b> ativa no músculo.</li></ul>'
});
