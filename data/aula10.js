/* AULA 10 — OXIDAÇÃO DE AMINOÁCIDOS E CICLO DA UREIA (slides 1–38) — PROVA 3 */
BQI.aulas.push({
id:'a10', n:10, prova:3, titulo:'Oxidação de aminoácidos e ciclo da ureia', icone:'🧬', cor:'#0ea5e9',
videos:[
/* ------------------------------------------------------------------ 10.1 */
{id:'a10v1', titulo:'Por que degradamos aminoácidos e a digestão das proteínas', slides:'2–6',
resumo:'Os aminoácidos sofrem degradação oxidativa em três situações: (1) na renovação normal das proteínas celulares; (2) quando a ingestão de aminoácidos está em excesso, pois eles não são armazenados; (3) quando as proteínas celulares passam a ser usadas como combustível, por indisponibilidade de carboidratos (inanição ou diabetes não controlado). A energia obtida de aminoácidos (da dieta ou dos tecidos) varia com o organismo: carnívoros obtêm até 90% das suas necessidades energéticas da oxidação de aminoácidos; herbívoros, só uma pequena fração. Digestão das proteínas da dieta (trato gastrointestinal): as proteínas estimulam a secreção de gastrina, que estimula a secreção de ácido clorídrico e pepsinogênio; o HCl é antibacteriano, desenovela as proteínas e estimula a autoclivagem do pepsinogênio em pepsina; a pepsina cliva cadeias polipeptídicas longas em uma mistura de peptídeos. No intestino delgado, o pH baixo estimula a secreção de secretina, que faz o pâncreas secretar bicarbonato (neutraliza o HCl, ↑ pH). A chegada de peptídeos no duodeno libera colecistocinina, que estimula a secreção de proteases pancreáticas (atividade ótima em pH 7 a 8). As proteases são secretadas como zimogênios (tripsinogênio, quimotripsinogênio, procarboxipeptidases A e B, profosfolipase): sistema de proteção do pâncreas. A enteropeptidase converte tripsinogênio em tripsina (clivagem proteolítica); a tripsina ativa quimotripsinogênio, procarboxipeptidases, proelastase e profosfolipase A₂, formando quimotripsina, carboxipeptidases A e B, elastase e fosfolipase A₂. Os aminoácidos absorvidos pela mucosa intestinal seguem para o fígado.',
mapa:{c:'Degradação de proteínas', r:[
 ['Quando',['Renovação de proteínas','Excesso de aminoácidos (não armazena)','Inanição ou diabetes não controlado']],
 ['Energia',['Carnívoros: até 90%','Herbívoros: pequena fração']],
 ['Estômago',['Gastrina → HCl + pepsinogênio','HCl: antibacteriano, desenovela, ativa pepsina','Pepsina → peptídeos']],
 ['Intestino',['Secretina → bicarbonato','Colecistocinina → proteases (pH 7–8)','Enteropeptidase → tripsina → ativa as outras']],
 ['Destino',['Aminoácidos → fígado']]]},
cenas:[
 {s:2, pts:['Renovação de proteínas','Excesso: não são armazenados','Combustível: inanição ou diabetes'], f:[
  ['Bem-vindo à aula de oxidação de aminoácidos e ciclo da ureia!'],
  ['Quando a célula degrada aminoácidos? Primeiro, na renovação normal das proteínas.',[2,37,65,8],0],
  ['Segundo, quando comemos aminoácidos em excesso. Eles não são armazenados: o que sobra é degradado.',[2,52,95,8],1],
  ['Terceiro, quando as proteínas celulares viram combustível, por falta de carboidratos: na inanição ou no diabetes não controlado.',[2,70,95,24],2]]},
 {s:3, pts:['Carnívoros: até 90%','Herbívoros: pequena fração'], f:[
  ['A importância dessa energia varia com o organismo.',[53,18,45,24]],
  ['Carnívoros podem obter até 90% da energia que precisam da oxidação de aminoácidos.',[53,46,45,15],0],
  ['Já nos herbívoros, só uma pequena fração vem daí.',[53,66,45,16],1]]},
 {s:4, pts:['Gastrina → HCl e pepsinogênio','HCl: antibacteriano, desenovela, ativa','Pepsina → peptídeos'], f:[
  ['A digestão das proteínas da dieta acontece no trato gastrointestinal.',[46,13,52,6]],
  ['No estômago, as proteínas estimulam a secreção de gastrina, que estimula a secreção de ácido clorídrico e de pepsinogênio.',[46,24,54,15],0],
  ['O HCl mata bactérias, desenovela as proteínas e estimula a autoclivagem do pepsinogênio em pepsina.',[46,40,54,23],1],
  ['A pepsina corta as cadeias polipeptídicas longas e forma uma mistura de peptídeos.',[46,65,54,17],2]]},
 {s:5, pts:['Secretina → bicarbonato','Colecistocinina → proteases (pH 7–8)'], f:[
  ['O conteúdo ácido chega ao intestino delgado. O pH baixo estimula a secreção do hormônio secretina.',[46,16,52,19],0],
  ['A secretina faz o pâncreas secretar bicarbonato, que neutraliza o HCl e aumenta o pH.',[46,36,52,16],0],
  ['A chegada de peptídeos no duodeno libera colecistocinina, que estimula a secreção das proteases pancreáticas, com atividade ótima em pH 7 a 8.',[46,55,52,30],1]]},
 {s:6, pts:['Zimogênios: proteção do pâncreas','Enteropeptidase → tripsina','Tripsina ativa as demais'], f:[
  ['As proteases saem do pâncreas como zimogênios, formas inativas: tripsinogênio, quimotripsinogênio, procarboxipeptidases e profosfolipase.',[46,10,32,30],0],
  ['Isso é um sistema de proteção: o pâncreas não digere a si mesmo.',[50,41,48,6],0],
  ['No intestino, a enteropeptidase converte o tripsinogênio em tripsina, por clivagem proteolítica.',[46,50,54,10],1],
  ['E a tripsina ativa as outras: quimotripsina, carboxipeptidases A e B, elastase e fosfolipase A₂.',[46,62,54,30],2],
  ['Os aminoácidos absorvidos pela mucosa intestinal seguem para o fígado.',[33,76,13,19],2]]}
]},
/* ------------------------------------------------------------------ 10.2 */
{id:'a10v2', titulo:'Grupo amino e esqueleto carbônico: transaminação e excreção', slides:'7–11',
resumo:'Em todas as condições metabólicas, a degradação de aminoácidos começa pela perda do grupo amino, formando α-cetoácidos. Os α-cetoácidos (esqueletos carbônicos) são usados na gliconeogênese ou oxidados até CO₂ e água (ou usados em vias biossintéticas). O grupo amino pode ser usado na biossíntese de aminoácidos, nucleotídeos e aminas biológicas; o excesso é excretado (ureia, nos humanos). Formas de excreção do nitrogênio: amônia (íon amônio) nos animais amoniotélicos (maioria dos vertebrados aquáticos, como peixes ósseos e larvas de anfíbios); ureia nos ureotélicos (muitos vertebrados e também tubarões); ácido úrico nos uricotélicos (pássaros e répteis). As vias de degradação têm uma etapa em comum: a separação do grupo α-amino do esqueleto carbônico. Esqueletos carbônicos → oxidação até CO₂ e H₂O, gliconeogênese ou cetogênese. O NH₄⁺ vai ao carbamoil-fosfato e ao ciclo da ureia (ureia = produto de excreção do nitrogênio). Transaminação (passo 1, no fígado): a aminotransferase, com a coenzima piridoxal-fosfato (PLP), transfere o grupo amino de um L-aminoácido (da dieta ou de proteínas celulares) para o α-cetoglutarato, formando L-glutamato e o α-cetoácido correspondente. O glutamato formado é transportado do citosol para a mitocôndria do fígado. Aminoácidos de cadeia ramificada (valina, leucina, isoleucina): não há aminotransferases para eles no fígado; são metabolizados no músculo esquelético, rins e cérebro.',
mapa:{c:'Destino do grupo amino', r:[
 ['Etapa comum',['Separar o grupo α-amino','Forma α-cetoácidos']],
 ['Esqueleto carbônico',['CO₂ + H₂O','Gliconeogênese','Cetogênese']],
 ['Grupo amino',['Biossíntese (aa, nucleotídeos, aminas)','Excesso → ureia']],
 ['Excreção',['Amônia: peixes ósseos','Ureia: vertebrados, tubarões','Ácido úrico: aves e répteis']],
 ['Transaminação',['Aminotransferase + PLP','aa + α-cetoglutarato → glutamato + α-cetoácido','Cadeia ramificada: fora do fígado']]]},
cenas:[
 {s:7, pts:['Perda do grupo amino → α-cetoácidos','Esqueleto: gliconeogênese ou CO₂ + H₂O','Amino: biossíntese; excesso → ureia'], f:[
  ['Em todas as condições metabólicas, a degradação começa do mesmo jeito.',[6,11,60,6]],
  ['O aminoácido perde o grupo amino e forma um alfa-cetoácido.',[6,22,86,6],0],
  ['O esqueleto carbônico, o alfa-cetoácido, é usado na gliconeogênese ou oxidado até CO₂ e água.',[46,56,52,42],1],
  ['O grupo amino pode ir para a biossíntese de aminoácidos, nucleotídeos e aminas biológicas. O excesso é excretado, como ureia.',[0,58,46,41],2]]},
 {s:8, pts:['Amônia: amoniotélicos','Ureia: ureotélicos','Ácido úrico: uricotélicos'], f:[
  ['Cada animal excreta o nitrogênio de um jeito.',[20,10,60,32]],
  ['Os amoniotélicos excretam amônia: a maioria dos vertebrados aquáticos, como peixes ósseos e larvas de anfíbios.',[17,47,23,52],0],
  ['Os ureotélicos excretam ureia: muitos vertebrados, como nós, e também os tubarões.',[41,47,20,47],1],
  ['E os uricotélicos excretam ácido úrico: pássaros e répteis.',[60,45,21,54],2]]},
 {s:9, pts:['Etapa comum: separar o grupo α-amino','NH₄⁺ → ciclo da ureia','Esqueletos: CO₂, glicose ou corpos cetônicos'], f:[
  ['As vias de degradação dos aminoácidos têm uma etapa em comum: separar o grupo alfa-amino do esqueleto carbônico.',[50,20,48,25],0],
  ['O amônio vai para o carbamoil-fosfato e entra no ciclo da ureia.',[4,30,16,47],1],
  ['Os esqueletos carbônicos, os alfa-cetoácidos, podem ser oxidados até CO₂ e água no ciclo do ácido cítrico, virar glicose pela gliconeogênese, ou virar corpos cetônicos, na cetogênese.',[24,30,22,68],2],
  ['Repare no circuito do meio: ele liga o ciclo da ureia ao ciclo do ácido cítrico. Vamos voltar a ele.',[15,55,13,19],1]]},
 {s:10, pts:['Aminotransferase + PLP','aa + α-cetoglutarato → glutamato + α-cetoácido','Glutamato → mitocôndria'], f:[
  ['O passo 1 acontece no fígado: a transaminação.',[1,13,39,84]],
  ['A enzima aminotransferase, com a coenzima piridoxal-fosfato, o PLP, pega o grupo amino de um L-aminoácido...',[16,57,14,12],0],
  ['...e passa para o alfa-cetoglutarato, que vira L-glutamato. O aminoácido original vira o alfa-cetoácido correspondente.',[1,13,39,84],1],
  ['Os aminoácidos vêm da dieta ou das proteínas celulares. E o glutamato formado é transportado do citosol para a mitocôndria do fígado.',[42,82,57,13],2]]},
 {s:11, pts:['Cadeia ramificada: valina, leucina, isoleucina','Sem aminotransferases no fígado','Músculo, rins e cérebro'], f:[
  ['Uma exceção: os aminoácidos de cadeia ramificada, valina, leucina e isoleucina.',[0,24,57,70],0],
  ['O fígado não tem aminotransferases para eles.',[58,60,40,12],1],
  ['Eles são metabolizados no músculo esquelético, nos rins e no cérebro.',[58,73,40,13],2]]}
]},
/* ------------------------------------------------------------------ 10.3 */
{id:'a10v3', titulo:'Transporte de amônia: glutamina, glutamato-desidrogenase e ciclo glicose-alanina', slides:'12–15',
resumo:'Transporte de amônia de outros tecidos na forma de glutamina: a amônia livre é gerada em processos como a degradação de nucleotídeos; nos tecidos extra-hepáticos, ela é convertida em um composto não tóxico, a glutamina (glutamina-sintetase, que gasta ATP, passando por γ-glutamil-fosfato). A glutamina é transportada principalmente para o fígado, onde a glutaminase (mitocôndria hepática) a converte em glutamato + NH₄⁺ → síntese de ureia no fígado. Desaminação oxidativa (passo 2, no fígado): o glutamato é transportado do citosol para a mitocôndria, e a glutamato-desidrogenase forma α-cetoglutarato e amônia (íon amônio), reduzindo NAD(P)⁺ a NAD(P)H. O α-cetoglutarato segue para o ciclo do ácido cítrico e para a síntese de glicose. Regulação alostérica da glutamato-desidrogenase: modulador positivo ADP; modulador negativo GTP. Transporte de amônia na forma de alanina (ciclo da glicose-alanina): o músculo esquelético em contração vigorosa produz piruvato (glicólise), lactato (fermentação lática) e NH₄⁺ (degradação proteica); os grupos NH₄⁺ são coletados na forma de glutamato; o glutamato transfere seu grupo α-amino para o piruvato (alanina-aminotransferase), formando alanina, que vai pelo sangue ao fígado; lá, a alanina devolve o grupo amino ao α-cetoglutarato e volta a ser piruvato; o piruvato vira glicose (gliconeogênese), que retorna ao músculo; o NH₄⁺ segue para o ciclo da ureia.',
mapa:{c:'Transporte de amônia', r:[
 ['Glutamina',['Amônia livre (ex.: nucleotídeos)','Glutamina-sintetase (ATP)','Fígado: glutaminase → glutamato + NH₄⁺']],
 ['Desaminação oxidativa',['Glutamato-desidrogenase (mitocôndria)','→ α-cetoglutarato + NH₄⁺ + NAD(P)H','+ ADP; − GTP']],
 ['Ciclo glicose-alanina',['Músculo: piruvato + NH₄⁺ → alanina','Fígado: alanina → piruvato → glicose','Glicose volta ao músculo']]]},
cenas:[
 {s:12, pts:['Amônia livre → glutamina (não tóxica)','Glutamina → fígado','Glutaminase → glutamato + NH₄⁺ → ureia'], f:[
  ['A amônia livre é gerada em vários tecidos, por exemplo na degradação de nucleotídeos. Ela é tóxica.',[37,14,61,9]],
  ['Por isso, a amônia livre é convertida em um composto não tóxico: a glutamina. A glutamina-sintetase junta amônia ao glutamato, gastando ATP.',[1,1,32,64],0],
  ['A glutamina é transportada principalmente para o fígado.',[37,46,61,10],1],
  ['No fígado, a glutaminase, na mitocôndria, converte a glutamina em glutamato mais amônio.',[1,67,32,17],2],
  ['E esse amônio vai para a síntese de ureia no fígado.',[55,79,37,8],2]]},
 {s:13, pts:['Glutamato → mitocôndria','Glutamato-desidrogenase → α-cetoglutarato + NH₄⁺','+ ADP; − GTP'], f:[
  ['O passo 2, também no fígado, é a desaminação oxidativa.',[1,7,40,92]],
  ['O glutamato vai do citosol para a mitocôndria.',[44,32,54,9],0],
  ['Lá, a glutamato-desidrogenase forma alfa-cetoglutarato e íon amônio, e reduz NAD ou NADP.',[12,22,14,20],1],
  ['O amônio vai para o ciclo da ureia. E o alfa-cetoglutarato segue para o ciclo do ácido cítrico e para a síntese de glicose.',[23,85,18,10],1],
  ['A glutamato-desidrogenase é regulada alostericamente: o ADP é modulador positivo, e o GTP, negativo.',[44,56,54,30],2]]},
 {s:14, pts:['Músculo: piruvato, lactato e NH₄⁺','Glutamato + piruvato → alanina','Fígado: alanina → piruvato → glicose'], f:[
  ['A amônia do músculo também viaja na forma de alanina: é o ciclo da glicose-alanina.',[61,8,38,90]],
  ['O músculo esquelético em contração vigorosa produz piruvato, pela glicólise, lactato, pela fermentação lática, e amônio, pela degradação proteica.',[1,13,60,22],0],
  ['Os amônios são coletados na forma de glutamato. O glutamato passa seu grupo amino para o piruvato, formando alanina.',[61,14,38,38],1],
  ['A alanina vai pelo sangue até o fígado, devolve o grupo amino e volta a ser piruvato.',[61,58,38,30],2],
  ['No fígado, o piruvato vira glicose pela gliconeogênese, e a glicose retorna ao músculo. O amônio vai para o ciclo da ureia.',[1,62,60,10],2]]},
 {s:15, pts:['Tudo converge no fígado'], f:[
  ['Resumindo o caminho do nitrogênio: amônio, glutamina e alanina chegam ao fígado, e o nitrogênio vira ureia.',[2,10,46,88],0],
  ['E os esqueletos de carbono seguem para o ciclo do ácido cítrico, até CO₂ e ATP, ou até glicose.',[24,30,22,68],0]]}
]},
/* ------------------------------------------------------------------ 10.4 */
{id:'a10v4', titulo:'Ciclo da ureia passo a passo', slides:'16–20',
resumo:'Visão integrada (s16): (1) transaminação no citosol: aminoácidos (e alanina do músculo) doam o grupo amino ao α-cetoglutarato → glutamato; (2) na mitocôndria, a glutamato-desidrogenase libera NH₄⁺; a glutamina dos tecidos extra-hepáticos vira glutamato pela glutaminase; a aspartato-aminotransferase passa o grupo amino do glutamato para o oxaloacetato, formando aspartato. Na matriz, a carbamoil-fosfato-sintetase I junta NH₄⁺ + HCO₃⁻ gastando 2 ATP (→ 2 ADP + Pᵢ) e forma o carbamoil-fosfato. O ciclo começa com o carbamoil-fosfato doando seu grupo carbamoil para a ornitina (passo 1, na matriz mitocondrial) → citrulina (libera Pᵢ). A citrulina sai para o citosol. Passo 2a: citrulina + ATP → intermediário citrulil-AMP + PPᵢ. Passo 2b: o aspartato entra (traz o segundo nitrogênio) → argininossuccinato + AMP. Passo 3: o argininossuccinato é clivado em arginina + fumarato. Passo 4: a arginina é hidrolisada (+ H₂O) em ureia + ornitina, que volta à mitocôndria. A ornitina é um intermediário-chave do ciclo; ureia e fumarato são formados. Origem dos átomos da ureia: um nitrogênio vem do NH₄⁺ (via carbamoil-fosfato), o outro do aspartato; o carbono vem do HCO₃⁻. Compartimentos: carbamoil-fosfato e citrulina na matriz; os demais passos no citosol.',
mapa:{c:'Ciclo da ureia', r:[
 ['Entrada',['NH₄⁺ + HCO₃⁻ + 2 ATP','Carbamoil-fosfato-sintetase I (matriz)','→ carbamoil-fosfato']],
 ['Matriz',['1: carbamoil-P + ornitina → citrulina']],
 ['Citosol',['2a: citrulina + ATP → citrulil-AMP','2b: + aspartato → argininossuccinato + AMP','3: → arginina + fumarato','4: arginina + H₂O → ureia + ornitina']],
 ['Átomos da ureia',['N do NH₄⁺','N do aspartato','C do HCO₃⁻']]]},
cenas:[
 {s:16, pts:['1: transaminação → glutamato','2: glutamato → NH₄⁺','Aspartato: o 2º nitrogênio','Carbamoil-fosfato: NH₄⁺ + HCO₃⁻ + 2 ATP'], f:[
  ['Este esquema junta tudo. No passo 1, os aminoácidos e a alanina do músculo passam o grupo amino ao alfa-cetoglutarato, formando glutamato.',[36,2,40,35],0],
  ['No passo 2, na mitocôndria, a glutamato-desidrogenase libera o amônio. A glutamina dos outros tecidos também vira glutamato, pela glutaminase.',[40,44,14,28],1],
  ['O glutamato ainda pode passar o grupo amino para o oxaloacetato, formando aspartato, pela aspartato-aminotransferase. Esse aspartato vai levar o segundo nitrogênio para a ureia.',[66,38,32,38],2],
  ['Na matriz, a carbamoil-fosfato-sintetase I junta amônio e bicarbonato, gastando 2 ATP, e forma o carbamoil-fosfato.',[32,70,27,27],3]]},
 {s:17, pts:['Passo 1 (matriz): carbamoil-P + ornitina → citrulina','Citrulina sai para o citosol','Passo 2a: citrulina + ATP → citrulil-AMP'], f:[
  ['Agora o ciclo. Passo 1, na matriz: o carbamoil-fosfato doa seu grupo carbamoil para a ornitina, formando citrulina.',[25,2,52,28],0],
  ['A citrulina sai da mitocôndria para o citosol.',[58,36,16,16],1],
  ['Passo 2a: a citrulina reage com ATP e forma o intermediário citrulil-AMP, liberando pirofosfato.',[57,52,31,46],2]]},
 {s:18, pts:['2b: aspartato entra → argininossuccinato + AMP','3: → arginina + fumarato','4: arginina + H₂O → ureia + ornitina'], f:[
  ['Passo 2b: o aspartato entra e se liga, formando argininossuccinato e liberando AMP.',[46,66,52,32],0],
  ['Passo 3: o argininossuccinato é quebrado em arginina e fumarato.',[12,72,36,27],1],
  ['Passo 4: a arginina é hidrolisada, com água, em ureia e ornitina.',[6,44,24,22],2],
  ['A ornitina volta para a mitocôndria e recomeça o ciclo.',[18,24,22,14],2]]},
 {s:19, pts:['Carbamoil-fosfato doa o carbamoil','À ornitina → citrulina'], f:[
  ['Repare no início do ciclo, dentro da matriz mitocondrial.',[0,4,62,96]],
  ['O ciclo se inicia com o carbamoil-fosfato doando seu grupo carbamoil para a ornitina.',[29,64,12,10],0],
  ['E o produto é a citrulina.',[31,76,12,9],1]]},
 {s:20, pts:['Ornitina: intermediário-chave','Ureia e fumarato são formados','Ureia: 1 N do NH₄⁺, 1 N do aspartato, C do HCO₃⁻'], f:[
  ['A ornitina é um intermediário-chave: ela é consumida no início e regenerada no fim, como o oxaloacetato no ciclo de Krebs.',[80,40,18,17],0],
  ['Os produtos do ciclo são a ureia e o fumarato.',[1,42,14,10],1],
  ['Cuidado com a origem dos átomos da ureia: um nitrogênio vem do amônio, pelo carbamoil-fosfato; o outro vem do aspartato; e o carbono vem do bicarbonato.',[56,60,24,13],2]]}
]},
/* ------------------------------------------------------------------ 10.5 */
{id:'a10v5', titulo:'Bicicleta de Krebs e regulação do ciclo da ureia', slides:'21–25',
resumo:'Interconexão entre o ciclo da ureia e o ciclo do ácido cítrico ("bicicleta de Krebs"): o fumarato produzido no ciclo da ureia pode ser convertido em malato no citosol e ser transportado para a mitocôndria para participar do ciclo do ácido cítrico (circuito do aspartato-argininossuccinato do ciclo do ácido cítrico; lançadeira do malato-aspartato). Na conversão de malato a oxaloacetato (L-malato-desidrogenase; ΔG′° = 29,7 kJ/mol), forma-se NADH; 1 NADH = 2,5 ATP; isso compensa parte da energia gasta no ciclo da ureia (redução do custo para a síntese de ureia). O oxaloacetato pode ser transaminado a aspartato (com glutamato → α-cetoglutarato), que volta ao ciclo da ureia. Equação global: 2 NH₄⁺ + HCO₃⁻ + 3 ATP⁴⁻ + H₂O → ureia + 2 ADP³⁻ + 4 Pᵢ²⁻ + AMP²⁻ + 2 H⁺. Regulação do ciclo da ureia: (1) longo prazo: ↑ síntese das quatro enzimas do ciclo da ureia e da carbamoil-fosfato-sintetase I em dietas basicamente proteicas (esqueletos carbônicos usados como combustível) e no jejum prolongado (degradação de proteína muscular); (2) regulação alostérica na primeira enzima da via: a carbamoil-fosfato-sintetase I é ativada por N-acetilglutamato, sintetizado a partir de acetil-CoA + glutamato pela N-acetilglutamato-sintase (ativada por arginina).',
mapa:{c:'Ureia × ciclo de Krebs', r:[
 ['Bicicleta de Krebs',['Fumarato → malato','Malato → mitocôndria','Malato → OAA + NADH (2,5 ATP)','OAA → aspartato → ureia']],
 ['Custo',['3 ATP (4 ligações ~P)','NADH compensa parte']],
 ['Regulação longa',['↑ síntese das enzimas','Dieta proteica; jejum prolongado']],
 ['Regulação alostérica',['CPS I ativada por N-acetilglutamato','NAG = acetil-CoA + glutamato','Arginina ativa a NAG-sintase']]]},
cenas:[
 {s:21, pts:['Fumarato → malato → mitocôndria','Malato → oxaloacetato + NADH','2,5 ATP: reduz o custo da ureia'], f:[
  ['Agora a ligação entre os dois ciclos de Krebs: a bicicleta de Krebs.',[1,14,52,82]],
  ['O fumarato produzido no ciclo da ureia, no citosol, vira malato.',[11,14,10,8],0],
  ['O malato entra na mitocôndria e, no ciclo do ácido cítrico, é oxidado a oxaloacetato, formando NADH.',[55,55,44,26],1],
  ['Esse NADH rende 2,5 ATP na cadeia respiratória, o que reduz o custo da síntese de ureia.',[83,13,15,22],2],
  ['Veja a equação global: 2 amônios, um bicarbonato e 3 ATP formam uma ureia, com 2 ADP, 4 fosfatos e um AMP. Ou seja, 4 ligações de alta energia gastas.',[53,90,46,9],2]]},
 {s:22, pts:['As duas rodas da bicicleta','Oxaloacetato → aspartato → ureia'], f:[
  ['Aqui estão as duas rodas: o ciclo da ureia, à direita, e o ciclo do ácido cítrico, na mitocôndria.',[16,10,70,88],0],
  ['O fumarato sai do ciclo da ureia e vira malato; o malato alimenta o ciclo do ácido cítrico.',[37,9,9,12],0],
  ['E o oxaloacetato do ciclo pode virar aspartato, por transaminação com o glutamato. Esse aspartato volta ao ciclo da ureia e forma o argininossuccinato.',[42,40,18,16],1]]},
 {s:23, pts:['Fumarato → malato (citosol)','Malato → OAA: NADH = 2,5 ATP','Compensa parte do gasto'], f:[
  ['Resumindo a bicicleta de Krebs: o fumarato do ciclo da ureia vira malato no citosol e vai para a mitocôndria.',[8,36,88,15],0],
  ['Na conversão de malato a oxaloacetato, forma-se NADH.',[8,50,85,7],1],
  ['Cada NADH vale 2,5 ATP. Isso compensa parte da energia gasta no ciclo da ureia.',[8,57,85,16],2]]},
 {s:24, pts:['↑ síntese das enzimas','Dieta proteica e jejum prolongado','CPS I ativada por N-acetilglutamato'], f:[
  ['A regulação do ciclo da ureia tem dois níveis.',[30,5,48,8]],
  ['No longo prazo, a célula aumenta a síntese das quatro enzimas do ciclo e da carbamoil-fosfato-sintetase I.',[3,17,95,12],0],
  ['Isso acontece em dietas basicamente proteicas, quando os esqueletos carbônicos são usados como combustível, e no jejum prolongado, com degradação de proteína muscular.',[3,32,95,24],1],
  ['No curto prazo, há regulação alostérica na primeira enzima: a carbamoil-fosfato-sintetase I é ativada por N-acetilglutamato.',[3,70,95,23],2]]},
 {s:25, pts:['N-acetilglutamato = acetil-CoA + glutamato','Arginina ativa a NAG-sintase','NAG ativa a CPS I'], f:[
  ['O N-acetilglutamato é sintetizado a partir de acetil-CoA e glutamato, pela N-acetilglutamato-sintase.',[58,1,41,64],0],
  ['A arginina, intermediário do ciclo da ureia, ativa essa enzima.',[70,20,22,10],1],
  ['E o N-acetilglutamato ativa a carbamoil-fosfato-sintetase I, a porta de entrada do ciclo. Faz sentido: mais aminoácidos sendo degradados, mais glutamato e mais ativação.',[57,76,42,22],2]]}
]},
/* ------------------------------------------------------------------ 10.6 */
{id:'a10v6', titulo:'Esqueletos carbônicos: glicogênicos, cetogênicos e corpos cetônicos', slides:'26–30',
resumo:'As vias catabólicas dos aminoácidos respondem por aprox. 10–15% da produção de energia em humanos. São 20 vias catabólicas que convergem em 6 produtos: piruvato, acetil-CoA, α-cetoglutarato, succinil-CoA, fumarato e oxaloacetato. Destinos desses produtos: gliconeogênese, oxidação até CO₂ e H₂O e cetogênese. Glicogênicos (geram piruvato ou intermediários do ciclo): arginina, glutamina, histidina e prolina → glutamato → α-cetoglutarato; isoleucina, metionina, treonina e valina → succinil-CoA; fenilalanina e tirosina → fumarato; alanina, cisteína, glicina, serina, treonina e triptofano → piruvato; asparagina e aspartato → oxaloacetato. Cetogênicos (geram acetoacetil-CoA ou acetil-CoA → corpos cetônicos): leucina, lisina, fenilalanina, triptofano, tirosina → acetoacetil-CoA; isoleucina, leucina, treonina e triptofano → acetil-CoA. São 7 aminoácidos cetogênicos; leucina e lisina são exclusivamente cetogênicos. Glicogênicos e cetogênicos não são excludentes: triptofano, fenilalanina, tirosina, treonina e isoleucina são os dois. Formação de corpos cetônicos: 2 acetil-CoA → (tiolase) acetoacetil-CoA; + acetil-CoA + H₂O (HMG-CoA-sintase) → β-hidroxi-β-metilglutaril-CoA (HMG-CoA); HMG-CoA-liase → acetoacetato + acetil-CoA; acetoacetato → acetona (acetoacetato-descarboxilase, libera CO₂) ou D-β-hidroxibutirato (D-β-hidroxibutirato-desidrogenase, com NADH). Evidenciada no diabetes mellitus não controlado. Exemplos (s29–30): histidina (4 etapas) e glutamina (glutaminase) → glutamato → α-cetoglutarato (glutamato-desidrogenase); leucina (6 etapas) → acetoacetato e acetoacetil-CoA/acetil-CoA; isoleucina → acetil-CoA + propionil-CoA → (3 etapas) succinil-CoA.',
mapa:{c:'Esqueletos carbônicos', r:[
 ['6 produtos',['Piruvato, acetil-CoA, α-cetoglutarato','Succinil-CoA, fumarato, oxaloacetato']],
 ['Glicogênicos',['Viram piruvato ou intermediários do ciclo','→ glicose']],
 ['Cetogênicos (7)',['Acetil-CoA ou acetoacetil-CoA','Só cetogênicos: leucina e lisina']],
 ['Os dois',['Trp, Phe, Tyr, Thr, Ile']],
 ['Corpos cetônicos',['Acetoacetato','D-β-hidroxibutirato','Acetona','Diabetes não controlado']]]},
cenas:[
 {s:26, pts:['20 vias → 6 produtos','Gliconeogênese, CO₂ + H₂O ou cetogênese','7 cetogênicos'], f:[
  ['O catabolismo dos aminoácidos rende cerca de 10 a 15% da energia em humanos.',[62,1,37,8]],
  ['São 20 vias catabólicas que convergem em só 6 produtos: piruvato, acetil-CoA, alfa-cetoglutarato, succinil-CoA, fumarato e oxaloacetato.',[60,17,39,18],0],
  ['Esses produtos vão para a gliconeogênese, para a oxidação até CO₂ e água, ou para a cetogênese.',[60,34,38,19],1],
  ['No esquema, os glicogênicos estão em laranja: entram como piruvato ou intermediários do ciclo. Os cetogênicos, em azul, entram como acetil-CoA ou acetoacetil-CoA.',[0,7,59,90],1],
  ['São 7 aminoácidos cetogênicos. Leucina e lisina, em destaque, são exclusivamente cetogênicos.',[0,8,7,6],2]]},
 {s:27, pts:['2 acetil-CoA → acetoacetil-CoA → HMG-CoA','→ acetoacetato','→ acetona ou D-β-hidroxibutirato'], f:[
  ['O acetil-CoA e o acetoacetil-CoA dos cetogênicos podem formar corpos cetônicos.',[3,1,34,22]],
  ['A tiolase junta 2 acetil-CoA em acetoacetil-CoA. A HMG-CoA-sintase adiciona mais um acetil-CoA, formando HMG-CoA.',[3,1,35,98],0],
  ['A HMG-CoA-liase libera um acetil-CoA e forma o acetoacetato, o primeiro corpo cetônico.',[48,8,28,50],1],
  ['O acetoacetato pode perder CO₂ e virar acetona, ou ser reduzido pelo NADH a D-beta-hidroxibutirato.',[42,62,38,36],2],
  ['A formação de corpos cetônicos é evidenciada no diabetes mellitus não controlado.',[79,40,20,14],2]]},
 {s:28, pts:['Glicogênico e cetogênico não se excluem','Trp, Phe, Tyr, Thr e Ile: os dois'], f:[
  ['Atenção: ser glicogênico e ser cetogênico não são coisas excludentes.',[60,30,38,24],0],
  ['Triptofano, fenilalanina, tirosina, treonina e isoleucina são os dois ao mesmo tempo: parte dos carbonos vira glicose, parte vira corpos cetônicos.',[60,30,38,24],1],
  ['Repare no glutamato em destaque: arginina, glutamina, histidina e prolina viram glutamato, e depois alfa-cetoglutarato.',[34,6,25,9],0]]},
 {s:29, pts:['Histidina e glutamina → glutamato','Glutamato → α-cetoglutarato'], f:[
  ['Um exemplo: a histidina, em quatro etapas, vira glutamato. A glutamina também, pela glutaminase.',[5,14,57,32],0],
  ['E a glutamato-desidrogenase transforma o glutamato em alfa-cetoglutarato, liberando amônio. O alfa-cetoglutarato entra no ciclo do ácido cítrico.',[56,48,24,50],1]]},
 {s:30, pts:['Leucina → acetoacetato + acetil-CoA','Isoleucina → acetil-CoA + succinil-CoA'], f:[
  ['Outro exemplo, os de cadeia ramificada. A leucina, em seis etapas, vira acetoacetato e acetil-CoA: só produtos cetogênicos.',[38,1,60,62],0],
  ['A isoleucina vira acetil-CoA, cetogênico, e propionil-CoA, que em três etapas vira succinil-CoA, glicogênico. Por isso ela é as duas coisas.',[12,66,52,33],1]]}
]},
/* ------------------------------------------------------------------ 10.7 */
{id:'a10v7', titulo:'Fenilcetonúria e defeitos do ciclo da ureia', slides:'31–35',
resumo:'Catabolismo da fenilalanina (s31): fenilalanina → (fenilalanina-hidroxilase; O₂, tetra-hidrobiopterina) tirosina → (tirosina-aminotransferase) p-hidroxifenilpiruvato → (p-hidroxifenilpiruvato-dioxigenase) homogentisato → (homogentisato-1,2-dioxigenase) maleilacetoacetato → fumarilacetoacetato → (fumarilacetoacetase) fumarato + acetoacetato (→ acetoacetil-CoA). Defeitos: PKU (fenilalanina-hidroxilase), tirosinemia II (tirosina-aminotransferase), tirosinemia III (p-hidroxifenilpiruvato-dioxigenase), alcaptonúria (homogentisato-1,2-dioxigenase), tirosinemia I (fumarilacetoacetase). Fenilcetonúria (PKU): o catabolismo da fenilalanina é defeituoso; doença autossômica recessiva; relacionada à fenilalanina-hidroxilase. Catálise simultânea da fenilalanina-hidroxilase: hidroxilação do substrato por um átomo de oxigênio do O₂ e redução do outro átomo de oxigênio a H₂O; o cofator 5,6,7,8-tetra-hidrobiopterina vira 7,8-di-hidrobiopterina, regenerada pela di-hidrobiopterina-redutase com NAD(P)H. Rota alternativa na PKU: transaminação da fenilalanina com o piruvato (aminotransferase, PLP) → fenilpiruvato + alanina; o fenilpiruvato pode virar fenilacetato (perde CO₂) ou fenil-lactato; a fenilalanina e o fenilpiruvato acumulam-se no sangue e nos tecidos e são excretados na urina ("fenilcetonúria"); o acúmulo de fenilalanina ou de seus derivados causa deficiência intelectual. A fenilalanina é aminoácido essencial; a prevenção da deficiência intelectual depende de controle rigoroso da dieta (alimentos com baixo teor de fenilalanina). Deficiência de enzimas do ciclo da ureia – alternativa de tratamento: benzoato + CoA-SH (ATP → AMP + PPᵢ) → benzoil-CoA + glicina → hipurato (benzoilglicina), excretado na urina (a glicina precisa ser regenerada); fenilbutirato → (β-oxidação) fenilacetato → fenilacetil-CoA + glutamina → fenilacetilglutamina, excretada na urina. Assim o nitrogênio sai na forma de glicina ou glutamina, sem passar pelo ciclo da ureia.',
mapa:{c:'Doenças', r:[
 ['Via da Phe',['Phe → Tyr → ... → fumarato + acetoacetato','Defeitos: PKU, tirosinemias, alcaptonúria']],
 ['PKU',['Fenilalanina-hidroxilase','Autossômica recessiva','Phe e fenilpiruvato na urina','Deficiência intelectual','Dieta pobre em Phe']],
 ['Phe-hidroxilase',['1 O vai ao substrato','1 O vira H₂O','Tetra-hidrobiopterina']],
 ['Defeito do ciclo da ureia',['Benzoato → hipurato (glicina)','Fenilbutirato → fenilacetilglutamina','N sai na urina']]]},
cenas:[
 {s:31, pts:['Fenilalanina → tirosina → ... → fumarato + acetoacetato','PKU: fenilalanina-hidroxilase','Autossômica recessiva'], f:[
  ['O catabolismo da fenilalanina passa pela tirosina e termina em fumarato e acetoacetato: por isso ela é glicogênica e cetogênica.',[0,0,70,98],0],
  ['Cada enzima da via tem uma doença associada: tirosinemias, alcaptonúria... E a primeira, a fenilalanina-hidroxilase, está ligada à fenilcetonúria, a PKU.',[9,18,25,8],1],
  ['Na PKU, o catabolismo da fenilalanina é defeituoso. É uma doença autossômica recessiva.',[71,4,28,57],2]]},
 {s:32, pts:['1 O do O₂ → substrato (hidroxilação)','1 O → H₂O','Cofator: tetra-hidrobiopterina'], f:[
  ['A fenilalanina-hidroxilase faz uma catálise simultânea.',[34,9,64,9]],
  ['Um átomo de oxigênio do O₂ hidroxila a fenilalanina, formando tirosina.',[33,79,66,6],0],
  ['O outro átomo de oxigênio é reduzido a água.',[33,85,66,6],1],
  ['Os elétrons vêm do cofator tetra-hidrobiopterina, que vira di-hidrobiopterina e é regenerada pela di-hidrobiopterina-redutase, com NADH ou NADPH.',[50,27,22,13],2]]},
 {s:33, pts:['Transaminação: Phe + piruvato → fenilpiruvato','Phe e fenilpiruvato na urina','Deficiência intelectual'], f:[
  ['Na PKU, a fenilalanina usa uma rota secundária.',[39,25,60,10]],
  ['Ela sofre transaminação com o piruvato, formando fenilpiruvato e alanina.',[0,10,37,58],0],
  ['A fenilalanina e o fenilpiruvato se acumulam no sangue e nos tecidos e são excretados na urina. Daí o nome fenilcetonúria.',[39,61,60,16],1],
  ['O acúmulo de fenilalanina ou de seus derivados causa deficiência intelectual.',[39,81,60,11],2]]},
 {s:34, pts:['Fenilalanina é essencial','Controle rigoroso da dieta'], f:[
  ['A fenilalanina é um aminoácido essencial: vem só da dieta.',[33,42,13,5],0],
  ['Por isso, a prevenção da deficiência intelectual depende de controle rigoroso da dieta, com alimentos de baixo teor de fenilalanina.',[3,72,62,12],1]]},
 {s:35, pts:['Benzoato → hipurato (leva glicina)','Fenilbutirato → fenilacetilglutamina (leva glutamina)','Nitrogênio sai pela urina'], f:[
  ['E se faltar uma enzima do ciclo da ureia? O amônio se acumula. Uma alternativa de tratamento é dar compostos que carregam nitrogênio para a urina.',[0,0,100,8]],
  ['O benzoato vira benzoil-CoA e se liga à glicina, formando hipurato, excretado na urina. A glicina perdida precisa ser regenerada, e isso consome nitrogênio.',[0,8,38,90],0],
  ['O fenilbutirato passa por beta-oxidação, vira fenilacetato e depois fenilacetil-CoA, que se liga à glutamina. A fenilacetilglutamina sai na urina, levando dois nitrogênios.',[40,8,59,90],1]]}
]},
/* ------------------------------------------------------------------ 10.8 */
{id:'a10v8', titulo:'Transaminases como marcadores: AST/TGO e ALT/TGP', slides:'36–38',
resumo:'Avaliação de lesão tecidual pelas transaminases no sangue. Aspartato transaminase (AST), ou transaminase glutâmico-oxalacética (TGO): transfere o grupo amino do aspartato para o 2-oxoglutarato (α-cetoglutarato), formando oxaloacetato + glutamato ("aspartato ↔ oxaloacetato"; "2-oxoglutarato ↔ glutamato"). Alanina transaminase (ALT), ou transaminase glutâmico-pirúvica (TGP): transfere o grupo amino da alanina para o 2-oxoglutarato, formando piruvato + glutamato ("alanina ↔ piruvato"; "2-oxoglutarato ↔ glutamato"). O nome antigo diz o par de produtos: TGO = glutamato + oxaloacetato; TGP = glutamato + piruvato. Exemplo de laudo (soro, método cinético U.V.): TGO 25,0 U/L (referência: até 35,0 U/L no masculino; até 31,0 U/L no feminino); TGP 26,0 U/L (referência: até 45,0 U/L no masculino; até 34,0 U/L no feminino): valores dentro da referência.',
mapa:{c:'Transaminases', r:[
 ['AST / TGO',['Aspartato + α-KG','→ oxaloacetato + glutamato']],
 ['ALT / TGP',['Alanina + α-KG','→ piruvato + glutamato']],
 ['Uso',['Avaliação de lesão tecidual','Comparar com valor de referência']]]},
cenas:[
 {s:36, pts:['AST/TGO: aspartato → oxaloacetato','α-cetoglutarato → glutamato'], f:[
  ['As transaminases também são usadas na avaliação de lesão tecidual.',[3,1,95,7]],
  ['A aspartato transaminase, AST, também chamada de transaminase glutâmico-oxalacética, TGO, transfere o grupo amino do aspartato.',[3,7,95,13],0],
  ['O aspartato vira oxaloacetato, e o 2-oxoglutarato, que é o alfa-cetoglutarato, vira glutamato. Glutâmico e oxalacética: os dois produtos estão no nome!',[3,28,95,62],1]]},
 {s:37, pts:['ALT/TGP: alanina → piruvato','α-cetoglutarato → glutamato'], f:[
  ['A alanina transaminase, ALT, ou transaminase glutâmico-pirúvica, TGP, transfere o grupo amino da alanina.',[7,1,85,13],0],
  ['A alanina vira piruvato, e o alfa-cetoglutarato vira glutamato. De novo, os produtos estão no nome: glutâmico e pirúvica.',[3,27,95,66],1]]},
 {s:38, pts:['TGO 25,0 U/L (ref. até 35/31)','TGP 26,0 U/L (ref. até 45/34)'], f:[
  ['Aqui, um exemplo de laudo. A TGO deu 25 unidades por litro; a referência vai até 35 no masculino e até 31 no feminino.',[9,5,88,41],0],
  ['A TGP deu 26; a referência vai até 45 no masculino e até 34 no feminino. Os dois estão dentro da referência.',[9,52,88,47],1]]}
]},
/* ------------------------------------------------------------------ 10.9 — RELAÇÕES */
{id:'a10v9', rel:true, titulo:'🔗 Relações: aminoácidos × ciclo de Krebs, glicólise, gliconeogênese e cetogênese', slides:'9–27',
resumo:'Como o catabolismo de aminoácidos se liga às outras vias (o que mais cai em prova). (1) Com o ciclo do ácido cítrico: o α-cetoglutarato do ciclo recebe os grupos amino na transaminação (vira glutamato); a glutamato-desidrogenase devolve α-cetoglutarato ao ciclo; o oxaloacetato do ciclo vira aspartato, que leva o 2º nitrogênio ao ciclo da ureia; o fumarato do ciclo da ureia volta como malato (bicicleta de Krebs) e gera NADH; os esqueletos carbônicos entram no ciclo como α-cetoglutarato, succinil-CoA, fumarato e oxaloacetato. (2) Com a cadeia respiratória: o NADH da glutamato-desidrogenase e da malato-desidrogenase (bicicleta) rende ATP (2,5 por NADH), compensando parte do custo da ureia; esqueletos oxidados até CO₂ + H₂O + ATP. (3) Com a glicólise e a gliconeogênese: no músculo, o piruvato da glicólise recebe o grupo amino e vira alanina (ciclo da glicose-alanina); no fígado, a alanina volta a piruvato e vira glicose pela gliconeogênese; os aminoácidos glicogênicos (piruvato e intermediários do ciclo) viram glicose. (4) Com a cetogênese: os aminoácidos cetogênicos geram acetil-CoA e acetoacetil-CoA → corpos cetônicos (diabetes não controlado). (5) Com o acetil-CoA: o N-acetilglutamato (acetil-CoA + glutamato) ativa a carbamoil-fosfato-sintetase I. Contexto: aminoácidos são degradados na renovação de proteínas, no excesso da dieta e quando faltam carboidratos (inanição, jejum prolongado, diabetes não controlado), situações em que a gliconeogênese e a cetogênese estão ativas.',
mapa:{c:'Aminoácidos e as outras vias', r:[
 ['Ciclo de Krebs',['α-KG ↔ glutamato (recebe o N)','OAA → aspartato → ureia','Fumarato → malato (bicicleta)','Esqueletos: α-KG, succinil-CoA, fumarato, OAA']],
 ['Cadeia respiratória',['NADH da glutamato-DH','NADH do malato → OAA (2,5 ATP)']],
 ['Glicólise / gliconeogênese',['Piruvato + N → alanina (músculo)','Alanina → piruvato → glicose (fígado)','Glicogênicos → glicose']],
 ['Cetogênese',['Cetogênicos → acetil-CoA/acetoacetil-CoA','→ corpos cetônicos']],
 ['Quando',['Excesso de proteína','Jejum, inanição, diabetes']]]},
cenas:[
 {s:9, pts:['Nitrogênio → ureia','Carbono → ciclo de Krebs, glicose ou corpos cetônicos'], f:[
  ['O professor adora perguntar como uma via se liga às outras. Então vamos juntar o catabolismo de aminoácidos com tudo o que você já estudou.'],
  ['A regra de ouro: o aminoácido se divide em duas partes com destinos diferentes. O nitrogênio vai para a ureia.',[4,30,16,47],0],
  ['E o esqueleto de carbono entra nas vias de energia: ciclo do ácido cítrico, gliconeogênese ou cetogênese.',[24,30,22,68],1]]},
 {s:13, pts:['α-cetoglutarato: aceptor de N e intermediário do ciclo','NAD(P)H → cadeia respiratória'], f:[
  ['Primeira ligação, com o ciclo do ácido cítrico: o alfa-cetoglutarato é um intermediário do ciclo e é ele quem recebe os grupos amino na transaminação, virando glutamato.',[1,7,40,92],0],
  ['Na desaminação, a glutamato-desidrogenase devolve o alfa-cetoglutarato ao ciclo e produz NADH, que vai para a cadeia respiratória.',[12,22,14,20],1],
  ['E repare na regulação: ADP ativa e GTP inibe. É a mesma lógica do ciclo de Krebs: pouca energia acelera, muita energia freia.',[44,56,54,30],1]]},
 {s:21, pts:['Fumarato → malato → OAA + NADH','OAA → aspartato → ureia'], f:[
  ['Segunda ligação: a bicicleta de Krebs. O fumarato do ciclo da ureia vira malato e entra no ciclo do ácido cítrico.',[1,14,52,82],0],
  ['A oxidação do malato a oxaloacetato gera NADH, e a cadeia respiratória transforma em 2,5 ATP: a fosforilação oxidativa paga parte do custo da ureia.',[55,55,44,26],0],
  ['E o oxaloacetato pode virar aspartato, que leva o segundo nitrogênio para o ciclo da ureia. Os dois ciclos giram juntos.',[22,30,12,16],1]]},
 {s:14, pts:['Glicólise no músculo → piruvato → alanina','Fígado: alanina → piruvato → gliconeogênese'], f:[
  ['Terceira ligação, com a glicólise e a gliconeogênese: o ciclo da glicose-alanina.',[61,8,38,90]],
  ['No músculo, o piruvato da glicólise recebe o grupo amino e vira alanina.',[61,14,38,38],0],
  ['No fígado, a alanina volta a ser piruvato, e o piruvato vira glicose pela gliconeogênese. A glicose volta ao músculo. É parecido com o ciclo de Cori, mas carregando nitrogênio.',[61,58,38,30],1]]},
 {s:26, pts:['Glicogênicos → piruvato ou intermediários do ciclo → glicose','Cetogênicos → acetil-CoA → corpos cetônicos'], f:[
  ['Quarta ligação: os esqueletos carbônicos. Os glicogênicos entram como piruvato, alfa-cetoglutarato, succinil-CoA, fumarato ou oxaloacetato, e podem virar glicose.',[0,7,59,90],0],
  ['Os cetogênicos viram acetil-CoA ou acetoacetil-CoA. O acetil-CoA não vira glicose: ele é oxidado no ciclo ou vira corpos cetônicos.',[0,8,9,15],1]]},
 {s:27, pts:['Quando falta carboidrato: gliconeogênese + cetogênese'], f:[
  ['E o contexto metabólico: aminoácidos viram combustível quando falta carboidrato, no jejum prolongado, na inanição ou no diabetes não controlado.',[79,40,20,14],0],
  ['É justamente quando o fígado faz gliconeogênese e cetogênese. Guarde esta frase: nitrogênio para a ureia, carbono para a glicose ou para os corpos cetônicos.',[3,1,34,22],0]]}
]},
/* ------------------------------------------------------------------ RESUMÃO */
{id:'a10vR', titulo:'Resumão: Oxidação de aminoácidos e ciclo da ureia', slides:'2–38', resumao:true,
resumo:'Revisão da Aula 10: aminoácidos são degradados na renovação de proteínas, no excesso (não são armazenados) e na falta de carboidratos (inanição, diabetes); digestão: gastrina → HCl + pepsinogênio → pepsina; secretina → bicarbonato; colecistocinina → proteases (zimogênios; enteropeptidase → tripsina); etapa comum: retirar o grupo α-amino (transaminação com PLP: aa + α-cetoglutarato → glutamato + α-cetoácido); cadeia ramificada: fora do fígado; amônia viaja como glutamina (glutamina-sintetase; glutaminase no fígado) ou alanina (ciclo glicose-alanina); glutamato-desidrogenase (mitocôndria): glutamato → α-cetoglutarato + NH₄⁺ (+ ADP, − GTP); ciclo da ureia: CPS I (NH₄⁺ + HCO₃⁻ + 2 ATP → carbamoil-P), ornitina → citrulina (matriz), + aspartato → argininossuccinato → arginina + fumarato → ureia + ornitina; custo 3 ATP (4 ~P); bicicleta de Krebs: fumarato → malato → OAA + NADH (2,5 ATP); regulação: síntese das enzimas (dieta proteica, jejum) e N-acetilglutamato ativando a CPS I; 6 produtos dos esqueletos; glicogênicos × cetogênicos (só cetogênicos: Leu e Lys; os dois: Trp, Phe, Tyr, Thr, Ile); corpos cetônicos; PKU (fenilalanina-hidroxilase; dieta); tratamento de defeitos do ciclo (benzoato, fenilbutirato); AST/TGO e ALT/TGP.',
mapa:{c:'Resumão: Aminoácidos e ureia', r:[
 ['Grupo amino',['Transaminação (PLP) → glutamato','Glutamato-DH → NH₄⁺','Transporte: glutamina, alanina']],
 ['Ciclo da ureia',['CPS I (N-acetilglutamato)','Ornitina → citrulina → argininossuccinato → arginina','Ureia + fumarato']],
 ['Bicicleta de Krebs',['Fumarato → malato → OAA','NADH = 2,5 ATP']],
 ['Esqueletos',['6 produtos','Glicogênicos × cetogênicos','Corpos cetônicos']],
 ['Clínica',['PKU','Defeitos do ciclo da ureia','AST/TGO e ALT/TGP']]]},
cenas:[
 {s:9, pts:['Nitrogênio → ureia; carbono → energia'], f:[
  ['Bem-vindo ao resumão da aula 10!'],
  ['Aminoácidos são degradados na renovação de proteínas, quando sobram na dieta e quando falta carboidrato. O primeiro passo é sempre separar o grupo amino do esqueleto de carbono.',[2,9,45,89],0]]},
 {s:10, pts:['Transaminação: PLP'], f:[
  ['A transaminação, com PLP, passa o grupo amino para o alfa-cetoglutarato, formando glutamato.',[1,13,39,84],0]]},
 {s:14, pts:['Glutamina e alanina transportam amônia'], f:[
  ['A amônia dos tecidos viaja até o fígado como glutamina ou, a partir do músculo, como alanina, no ciclo da glicose-alanina.',[61,8,38,90],0]]},
 {s:16, pts:['Glutamato-DH → NH₄⁺','CPS I → carbamoil-fosfato'], f:[
  ['No fígado, a glutamato-desidrogenase libera o amônio, e a carbamoil-fosfato-sintetase I forma o carbamoil-fosfato, gastando 2 ATP.',[32,44,27,53],0],
  ['O aspartato traz o segundo nitrogênio.',[66,58,26,18],1]]},
 {s:18, pts:['Citrulina → argininossuccinato → arginina → ureia + ornitina'], f:[
  ['No ciclo: ornitina vira citrulina, citrulina mais aspartato vira argininossuccinato, que se quebra em arginina e fumarato. A arginina libera a ureia e regenera a ornitina.',[6,5,92,93],0]]},
 {s:21, pts:['Bicicleta de Krebs: NADH = 2,5 ATP'], f:[
  ['O fumarato vira malato e alimenta o ciclo do ácido cítrico: o NADH formado rende 2,5 ATP e reduz o custo da ureia.',[1,14,52,82],0]]},
 {s:24, pts:['Regulação: síntese das enzimas e N-acetilglutamato'], f:[
  ['O ciclo é regulado pela síntese das enzimas, na dieta proteica e no jejum, e pelo N-acetilglutamato, que ativa a carbamoil-fosfato-sintetase I.',[3,17,95,76],0]]},
 {s:26, pts:['6 produtos; glicogênicos × cetogênicos'], f:[
  ['Os esqueletos convergem em 6 produtos. Glicogênicos viram glicose; cetogênicos viram acetil-CoA e corpos cetônicos. Leucina e lisina são só cetogênicos.',[0,7,59,90],0]]},
 {s:33, pts:['PKU'], f:[
  ['Na fenilcetonúria, falta a fenilalanina-hidroxilase: a fenilalanina vira fenilpiruvato, que se acumula e sai na urina. O tratamento é a dieta.',[0,10,99,88],0]]},
 {s:36, pts:['AST/TGO e ALT/TGP'], f:[
  ['E as transaminases AST e ALT, no sangue, ajudam a avaliar lesão tecidual. Fim do resumão!',[3,7,95,83],0]]}
]}
],
questoes:[
/* a10v1 */
{id:'a10q1',t:'mc',v:'a10v1',s:2,fix:1,q:'Em quais situações os aminoácidos sofrem degradação oxidativa?',a:['Renovação de proteínas, excesso na dieta e falta de carboidratos (inanição, diabetes não controlado)','Somente no jejum prolongado','Somente após refeições ricas em carboidratos','Somente durante o exercício leve'],r:0,e:'Slide 2: as três situações.'},
{id:'a10q2',t:'vf',v:'a10v1',s:2,fix:1,q:'Os aminoácidos ingeridos em excesso são armazenados no fígado para uso posterior.',r:false,e:'Aminoácidos não são armazenados: o excesso é degradado.'},
{id:'a10q3',t:'mc',v:'a10v1',s:3,q:'Que fração da energia os carnívoros podem obter da oxidação de aminoácidos?',a:['Até 90%','Cerca de 10%','Nenhuma','Exatamente 50%'],r:0,e:'Herbívoros: só uma pequena fração.'},
{id:'a10q4',t:'mc',v:'a10v1',s:4,fix:1,q:'No estômago, as proteínas estimulam a secreção de gastrina, que por sua vez estimula:',a:['A secreção de HCl e pepsinogênio','A secreção de bicarbonato','A secreção de colecistocinina','A secreção de insulina'],r:0,e:'Slide 4.'},
{id:'a10q5',t:'mc',v:'a10v1',s:4,q:'Qual NÃO é uma função do HCl no estômago?',a:['Neutralizar o bicarbonato pancreático no duodeno','Agente antibacteriano','Desenovelar as proteínas','Estimular a autoclivagem do pepsinogênio'],r:0,e:'A neutralização acontece ao contrário: o bicarbonato neutraliza o HCl.'},
{id:'a10q6',t:'mc',v:'a10v1',s:5,fix:1,q:'Qual hormônio, liberado pelo pH baixo no intestino delgado, faz o pâncreas secretar bicarbonato?',a:['Secretina','Gastrina','Colecistocinina','Glucagon'],r:0,e:'A colecistocinina responde aos peptídeos no duodeno.'},
{id:'a10q7',t:'mc',v:'a10v1',s:6,fix:1,q:'Qual enzima converte o tripsinogênio em tripsina?',a:['Enteropeptidase','Pepsina','Quimotripsina','Carboxipeptidase A'],r:0,e:'Depois, a tripsina ativa os outros zimogênios.'},
{id:'a10q8',t:'vf',v:'a10v1',s:6,q:'As proteases pancreáticas são secretadas como zimogênios, o que protege o próprio pâncreas.',r:true,e:'Tripsinogênio, quimotripsinogênio, procarboxipeptidases, profosfolipase.'},
{id:'a10q9',t:'ab',v:'a10v1',s:5,q:'Explique o papel da gastrina, da secretina e da colecistocinina na digestão das proteínas.',g:'<b>Gastrina</b>: estimulada pelas proteínas no estômago; estimula a secreção de HCl e pepsinogênio. <b>Secretina</b>: liberada pelo pH baixo no intestino delgado; faz o pâncreas secretar bicarbonato, neutralizando o HCl. <b>Colecistocinina</b>: liberada pela chegada de peptídeos no duodeno; estimula a secreção das proteases pancreáticas (ótimo em pH 7 a 8).'},
/* a10v2 */
{id:'a10q10',t:'mc',v:'a10v2',s:7,fix:1,q:'Qual é a etapa comum a todas as vias de degradação dos aminoácidos?',a:['Separação do grupo α-amino do esqueleto carbônico','Descarboxilação do aminoácido','Formação de acetil-CoA','Síntese de ureia no músculo'],r:0,e:'Forma α-cetoácidos.'},
{id:'a10q11',t:'mc',v:'a10v2',s:7,q:'Os α-cetoácidos (esqueletos carbônicos) podem ser:',a:['Usados na gliconeogênese ou oxidados até CO₂ e água','Excretados como ureia','Convertidos em amônia','Armazenados como proteína'],r:0,e:'A ureia carrega o nitrogênio, não o esqueleto.'},
{id:'a10q12',t:'mc',v:'a10v2',s:8,fix:1,q:'Aves e répteis excretam o nitrogênio principalmente como:',a:['Ácido úrico (uricotélicos)','Ureia (ureotélicos)','Amônia (amoniotélicos)','Glutamina'],r:0,e:'Slide 8.'},
{id:'a10q13',t:'mc',v:'a10v2',s:8,q:'Peixes ósseos e larvas de anfíbios são:',a:['Amoniotélicos','Ureotélicos','Uricotélicos','Cetogênicos (corpos cetônicos)'],r:0,e:'Excretam amônia.'},
{id:'a10q14',t:'vf',v:'a10v2',s:8,q:'Tubarões são animais amoniotélicos.',r:false,e:'Falso: tubarões são ureotélicos (slide 8), como muitos vertebrados.'},
{id:'a10q15',t:'mc',v:'a10v2',s:10,fix:1,q:'Na transaminação, o grupo amino do L-aminoácido é transferido para:',a:['O α-cetoglutarato, formando L-glutamato','O oxaloacetato, formando ureia','O piruvato, formando lactato','A ornitina, formando citrulina'],r:0,e:'Aminotransferase + PLP.'},
{id:'a10q16',t:'mc',v:'a10v2',s:10,fix:1,q:'Qual coenzima participa das reações de aminotransferase?',a:['Piridoxal-fosfato (PLP)','Tiamina pirofosfato (TPP)','Biotina','FAD'],r:0,e:'Slide 10.'},
{id:'a10q17',t:'mc',v:'a10v2',s:11,fix:1,q:'Os aminoácidos de cadeia ramificada (Val, Leu, Ile) são metabolizados principalmente:',a:['No músculo esquelético, rins e cérebro','No fígado','No estômago','Nas hemácias'],r:0,e:'O fígado não tem aminotransferases para eles.'},
{id:'a10q18',t:'vf',v:'a10v2',s:10,q:'O glutamato formado na transaminação é transportado do citosol para a mitocôndria do fígado.',r:true,e:'Lá ocorre a desaminação oxidativa.'},
/* a10v3 */
{id:'a10q19',t:'mc',v:'a10v3',s:12,fix:1,q:'Em que forma a amônia livre dos tecidos extra-hepáticos é transportada, principalmente, até o fígado?',a:['Glutamina','Ureia','Amônia livre no plasma','Ácido úrico'],r:0,e:'A glutamina é um composto não tóxico.'},
{id:'a10q20',t:'mc',v:'a10v3',s:12,q:'No fígado, a glutamina é convertida em glutamato + NH₄⁺ pela:',a:['Glutaminase (mitocôndria hepática)','Glutamina-sintetase','Arginase','Carbamoil-fosfato-sintetase I'],r:0,e:'A glutamina-sintetase faz o contrário, nos outros tecidos.'},
{id:'a10q21',t:'mc',v:'a10v3',s:13,fix:1,q:'Na desaminação oxidativa, a glutamato-desidrogenase forma:',a:['α-cetoglutarato + NH₄⁺ (e NAD(P)H)','Aspartato + fumarato','Ureia + ornitina','Alanina + piruvato'],r:0,e:'Ocorre na mitocôndria do fígado.'},
{id:'a10q22',t:'mc',v:'a10v3',s:13,fix:1,q:'Quais são os moduladores alostéricos da glutamato-desidrogenase?',a:['Positivo: ADP; negativo: GTP','Positivo: GTP; negativo: ADP','Positivo: ATP; negativo: AMP','Positivo: NADH; negativo: NAD⁺'],r:0,e:'Pouca energia (ADP) acelera; muita energia (GTP) freia.'},
{id:'a10q23',t:'vf',v:'a10v3',s:13,q:'O α-cetoglutarato formado na desaminação oxidativa pode seguir para o ciclo do ácido cítrico e para a síntese de glicose.',r:true,e:'Slide 13.'},
{id:'a10q24',t:'mc',v:'a10v3',s:14,fix:1,q:'No ciclo da glicose-alanina, o músculo transfere o grupo amino do glutamato para:',a:['O piruvato, formando alanina','O lactato, formando glicose','O oxaloacetato, formando aspartato','O acetil-CoA, formando N-acetilglutamato'],r:0,e:'A alanina vai ao fígado pelo sangue.'},
{id:'a10q25',t:'mc',v:'a10v3',s:14,q:'No fígado, o que acontece com a alanina que chega do músculo?',a:['Volta a piruvato, que vira glicose (gliconeogênese); o NH₄⁺ vai para o ciclo da ureia','É excretada na urina','Vira lactato','É armazenada como proteína'],r:0,e:'A glicose retorna ao músculo.'},
{id:'a10q26',t:'ab',v:'a10v3',s:14,q:'Descreva o ciclo da glicose-alanina, indicando o que acontece no músculo e no fígado.',g:'<b>Músculo</b> (contração vigorosa): produz piruvato (glicólise), lactato e NH₄⁺ (degradação proteica). O NH₄⁺ é coletado como glutamato, que transfere o grupo α-amino ao piruvato → <b>alanina</b>, que vai pelo sangue ao fígado. <b>Fígado</b>: a alanina devolve o grupo amino (→ glutamato → NH₄⁺ → ciclo da ureia) e volta a <b>piruvato</b>, que vira <b>glicose</b> pela gliconeogênese; a glicose retorna ao músculo.'},
/* a10v4 */
{id:'a10q27',t:'mc',v:'a10v4',s:16,fix:1,q:'Qual enzima forma o carbamoil-fosfato a partir de NH₄⁺ + HCO₃⁻?',a:['Carbamoil-fosfato-sintetase I','Glutamato-desidrogenase','Glutaminase','Aspartato-aminotransferase'],r:0,e:'Na matriz mitocondrial, gastando 2 ATP.'},
{id:'a10q28',t:'calc',v:'a10v4',s:16,q:'Quantos ATP a carbamoil-fosfato-sintetase I consome para formar um carbamoil-fosfato?',num:2,unid:'ATP',passos:['NH₄⁺ + HCO₃⁻ + <b>2 ATP</b> → carbamoil-fosfato + 2 ADP + Pᵢ.','Resposta: <b>2 ATP</b>.']},
{id:'a10q29',t:'mc',v:'a10v4',s:17,fix:1,q:'O ciclo da ureia se inicia com o carbamoil-fosfato doando seu grupo carbamoil para:',a:['A ornitina, formando citrulina','A arginina, formando ureia','O aspartato, formando fumarato','O glutamato, formando glutamina'],r:0,e:'Passo 1, na matriz mitocondrial.'},
{id:'a10q30',t:'mc',v:'a10v4',s:17,q:'Onde ocorrem a formação do carbamoil-fosfato e a da citrulina?',a:['Na matriz mitocondrial','No citosol','No núcleo','No retículo endoplasmático'],r:0,e:'Os demais passos ocorrem no citosol.'},
{id:'a10q31',t:'mc',v:'a10v4',s:18,fix:1,q:'Qual aminoácido fornece o segundo nitrogênio da ureia?',a:['Aspartato','Glutamina','Alanina','Ornitina'],r:0,e:'Entra no passo 2b, formando argininossuccinato.'},
{id:'a10q32',t:'mc',v:'a10v4',s:18,q:'O argininossuccinato é clivado em:',a:['Arginina + fumarato','Ornitina + ureia','Citrulina + aspartato','Glutamato + oxaloacetato'],r:0,e:'Passo 3.'},
{id:'a10q33',t:'mc',v:'a10v4',s:18,fix:1,q:'A hidrólise da arginina (passo 4) produz:',a:['Ureia + ornitina','Citrulina + fumarato','Aspartato + amônia','Glutamina + CO₂'],r:0,e:'A ornitina volta à mitocôndria.'},
{id:'a10q34',t:'vf',v:'a10v4',s:20,q:'A ornitina é um intermediário-chave do ciclo da ureia: é consumida no início e excretada no fim, sem ser regenerada.',r:false,e:'Falso: a ornitina é consumida no início e regenerada no fim do ciclo da ureia (slide 20).'},
{id:'a10q35',t:'mc',v:'a10v4',s:20,fix:1,q:'De onde vêm os átomos da ureia?',a:['Um N do NH₄⁺ (via carbamoil-fosfato), um N do aspartato e o C do HCO₃⁻','Os dois N do aspartato e o C do CO₂ do ciclo de Krebs','Os dois N da glutamina e o C da ornitina','Um N da alanina e um N da arginina'],r:0,e:'Pegadinha clássica.'},
{id:'a10q36',t:'ab',v:'a10v4',s:18,q:'Descreva o ciclo da ureia indicando os compartimentos e as entradas de nitrogênio.',g:'<b>Matriz</b>: CPS I: NH₄⁺ + HCO₃⁻ + 2 ATP → <b>carbamoil-fosfato</b> (1º N). Passo 1: carbamoil-fosfato + <b>ornitina</b> → <b>citrulina</b>. <b>Citosol</b>: 2a: citrulina + ATP → citrulil-AMP + PPᵢ; 2b: + <b>aspartato</b> (2º N) → <b>argininossuccinato</b> + AMP; 3: → <b>arginina + fumarato</b>; 4: arginina + H₂O → <b>ureia + ornitina</b> (volta à mitocôndria).'},
/* a10v5 */
{id:'a10q37',t:'mc',v:'a10v5',s:21,fix:1,q:'Na "bicicleta de Krebs", o fumarato produzido no ciclo da ureia:',a:['Vira malato e entra no ciclo do ácido cítrico','É excretado na urina','Vira arginina','É convertido em ureia'],r:0,e:'Liga os dois ciclos.'},
{id:'a10q38',t:'mc',v:'a10v5',s:23,fix:1,q:'Por que a bicicleta de Krebs reduz o custo da síntese de ureia?',a:['Na conversão de malato a oxaloacetato forma-se NADH (2,5 ATP)','Porque o fumarato é convertido em ATP diretamente','Porque a arginina gera GTP','Porque elimina o gasto da CPS I'],r:0,e:'1 NADH = 2,5 ATP na cadeia respiratória.'},
{id:'a10q39',t:'calc',v:'a10v5',s:21,q:'Pela equação global (2 NH₄⁺ + HCO₃⁻ + 3 ATP + H₂O → ureia + 2 ADP + 4 Pᵢ + AMP + 2 H⁺), quantas ligações fosfato de alta energia são gastas por ureia?',num:4,unid:'ligações',passos:['2 ATP → 2 ADP + 2 Pᵢ: <b>2 ligações</b>.','1 ATP → AMP + PPᵢ (e PPᵢ → 2 Pᵢ): <b>2 ligações</b>.','Total: <b>4</b> (por isso 4 Pᵢ na equação).']},
{id:'a10q40',t:'calc',v:'a10v5',s:23,q:'Se a síntese de uma ureia custa o equivalente a 4 ATP e a bicicleta de Krebs devolve 1 NADH, qual o custo líquido (em ATP)?',num:1.5,unid:'ATP',tol:0.05,passos:['1 NADH = <b>2,5 ATP</b> (slide 23).','Custo líquido: 4 − 2,5 = <b>1,5 ATP</b>.']},
{id:'a10q41',t:'mc',v:'a10v5',s:24,fix:1,q:'Em quais condições aumenta a síntese das enzimas do ciclo da ureia?',a:['Dietas basicamente proteicas e jejum prolongado','Dietas ricas em carboidratos','Após o uso de insulina','No repouso alimentado'],r:0,e:'Mais aminoácidos sendo degradados → mais nitrogênio.'},
{id:'a10q42',t:'mc',v:'a10v5',s:24,fix:1,q:'Qual é o ativador alostérico da carbamoil-fosfato-sintetase I?',a:['N-acetilglutamato','Arginina','Fumarato','Ureia'],r:0,e:'A arginina ativa a enzima que SINTETIZA o N-acetilglutamato.'},
{id:'a10q43',t:'mc',v:'a10v5',s:25,q:'O N-acetilglutamato é sintetizado a partir de:',a:['Acetil-CoA + glutamato','Acetato + glutamina','Acetil-CoA + aspartato','Carbamoil-fosfato + glutamato'],r:0,e:'Pela N-acetilglutamato-sintase, ativada por arginina.'},
{id:'a10q44',t:'vf',v:'a10v5',s:25,q:'A arginina inibe a N-acetilglutamato-sintase.',r:false,e:'Falso: a arginina ativa a N-acetilglutamato-sintase (slide 25).'},
/* a10v6 */
{id:'a10q45',t:'mc',v:'a10v6',s:26,fix:1,q:'As 20 vias catabólicas dos aminoácidos convergem em quantos produtos?',a:['6','20','2','12'],r:0,e:'Piruvato, acetil-CoA, α-cetoglutarato, succinil-CoA, fumarato e oxaloacetato.'},
{id:'a10q46',t:'mc',v:'a10v6',s:26,q:'Qual NÃO é um dos 6 produtos do catabolismo dos aminoácidos?',a:['Lactato','Piruvato','Succinil-CoA','Fumarato'],r:0,e:'Lista do slide 26.'},
{id:'a10q47',t:'mc',v:'a10v6',s:26,q:'Aproximadamente quanto da energia em humanos vem das vias catabólicas dos aminoácidos?',a:['10–15%','50–60%','90%','Menos de 1%'],r:0,e:'Slide 26.'},
{id:'a10q48',t:'mc',v:'a10v6',s:26,fix:1,q:'Quais aminoácidos são EXCLUSIVAMENTE cetogênicos?',a:['Leucina e lisina','Alanina e glicina','Fenilalanina e tirosina','Aspartato e asparagina'],r:0,e:'Destacados em vermelho no slide 26.'},
{id:'a10q49',t:'mc',v:'a10v6',s:28,fix:1,q:'Quais aminoácidos são, ao mesmo tempo, glicogênicos e cetogênicos?',a:['Triptofano, fenilalanina, tirosina, treonina e isoleucina','Leucina e lisina','Alanina, serina e glicina','Glutamato e glutamina'],r:0,e:'Glicogênicos e cetogênicos não são excludentes.'},
{id:'a10q50',t:'mc',v:'a10v6',s:26,q:'Arginina, glutamina, histidina e prolina entram no ciclo como:',a:['α-cetoglutarato (via glutamato)','Succinil-CoA','Fumarato','Oxaloacetato'],r:0,e:'Slide 26/28.'},
{id:'a10q51',t:'mc',v:'a10v6',s:26,q:'Asparagina e aspartato entram no metabolismo como:',a:['Oxaloacetato','Piruvato','Acetil-CoA (2 carbonos)','Fumarato'],r:0,e:'Slide 26.'},
{id:'a10q52',t:'mc',v:'a10v6',s:27,fix:1,q:'Qual a sequência correta da formação de corpos cetônicos?',a:['2 acetil-CoA → acetoacetil-CoA → HMG-CoA → acetoacetato','Acetoacetato → HMG-CoA → acetil-CoA','Acetona → acetoacetato → acetil-CoA','Piruvato → acetona → β-hidroxibutirato'],r:0,e:'Tiolase, HMG-CoA-sintase, HMG-CoA-liase.'},
{id:'a10q53',t:'mc',v:'a10v6',s:27,q:'Quais são os três corpos cetônicos?',a:['Acetoacetato, D-β-hidroxibutirato e acetona','Acetil-CoA, HMG-CoA e acetona','Piruvato, lactato e acetona','Acetoacetil-CoA, malonil-CoA e acetato'],r:0,e:'Slide 27.'},
{id:'a10q54',t:'vf',v:'a10v6',s:27,q:'A formação de corpos cetônicos é evidenciada no diabetes mellitus não controlado.',r:true,e:'Slide 27.'},
{id:'a10q55',t:'mc',v:'a10v6',s:30,q:'Por que a isoleucina é glicogênica E cetogênica?',a:['Gera acetil-CoA (cetogênico) e propionil-CoA → succinil-CoA (glicogênico)','Gera só acetoacetato','Gera só piruvato','Gera glutamato e ureia'],r:0,e:'Slide 30.'},
/* a10v7 */
{id:'a10q56',t:'mc',v:'a10v7',s:31,fix:1,q:'A fenilcetonúria (PKU) está relacionada à deficiência de qual enzima?',a:['Fenilalanina-hidroxilase','Tirosina-aminotransferase','Homogentisato-1,2-dioxigenase','Fumarilacetoacetase'],r:0,e:'As outras estão ligadas a tirosinemias e alcaptonúria.'},
{id:'a10q57',t:'mc',v:'a10v7',s:31,q:'A PKU é uma doença:',a:['Autossômica recessiva','Ligada ao X dominante','Infecciosa','Causada por excesso de tirosina na dieta'],r:0,e:'Slide 31.'},
{id:'a10q58',t:'mc',v:'a10v7',s:32,fix:1,q:'Na catálise simultânea da fenilalanina-hidroxilase, os dois átomos de oxigênio do O₂:',a:['Um hidroxila o substrato; o outro é reduzido a H₂O','Os dois vão para a tirosina','Os dois formam H₂O₂','Um vai para o CO₂ e o outro para o NADH'],r:0,e:'Cofator: tetra-hidrobiopterina.'},
{id:'a10q59',t:'mc',v:'a10v7',s:33,fix:1,q:'Na PKU, a rota secundária transforma a fenilalanina em fenilpiruvato por:',a:['Transaminação com o piruvato','Hidroxilação com O₂','Descarboxilação','Oxidação pelo NAD⁺'],r:0,e:'O piruvato vira alanina.'},
{id:'a10q60',t:'vf',v:'a10v7',s:33,q:'Na PKU, a fenilalanina e o fenilpiruvato acumulam-se no sangue e são excretados na urina.',r:true,e:'Daí o nome "fenilcetonúria".'},
{id:'a10q61',t:'mc',v:'a10v7',s:34,q:'Como se previne a deficiência intelectual na PKU?',a:['Controle rigoroso da dieta (pouca fenilalanina)','Dieta rica em fenilalanina','Suplementação de leucina','Uso de benzoato'],r:0,e:'A fenilalanina é essencial: vem da dieta.'},
{id:'a10q62',t:'mc',v:'a10v7',s:35,fix:1,q:'Na deficiência de enzimas do ciclo da ureia, o benzoato é usado porque:',a:['Liga-se à glicina e forma hipurato, excretado na urina, levando nitrogênio','Ativa a carbamoil-fosfato-sintetase I','Converte amônia em ureia','Inibe a glutaminase'],r:0,e:'A glicina precisa ser regenerada, consumindo nitrogênio.'},
{id:'a10q63',t:'mc',v:'a10v7',s:35,q:'O fenilbutirato é convertido, por β-oxidação, em fenilacetato, que se liga a qual aminoácido para ser excretado?',a:['Glutamina (fenilacetilglutamina)','Glicina','Alanina','Aspartato'],r:0,e:'Slide 35.'},
/* a10v8 */
{id:'a10q64',t:'mc',v:'a10v8',s:36,fix:1,q:'A AST (TGO) transfere o grupo amino do aspartato para o α-cetoglutarato, formando:',a:['Oxaloacetato + glutamato','Piruvato + glutamato','Fumarato + ureia','Alanina + oxaloacetato'],r:0,e:'Glutâmico-oxalacética: os produtos estão no nome.'},
{id:'a10q65',t:'mc',v:'a10v8',s:37,fix:1,q:'A ALT (TGP) forma:',a:['Piruvato + glutamato a partir de alanina + α-cetoglutarato','Oxaloacetato + glutamato a partir de aspartato','Lactato + alanina','Ureia + ornitina'],r:0,e:'Glutâmico-pirúvica.'},
{id:'a10q66',t:'vf',v:'a10v8',s:36,q:'As transaminases no sangue são usadas na avaliação de lesão tecidual.',r:true,e:'Slide 36.'},
{id:'a10q67',t:'mc',v:'a10v8',s:38,q:'No laudo do slide 38, a TGO deu 25,0 U/L (referência: até 35 no masculino e até 31 no feminino). Isso indica:',a:['Valor dentro da referência para os dois sexos','Valor acima da referência','Valor acima da referência só no feminino','Não é possível comparar'],r:0,e:'25 < 31 < 35.'},
/* a10v9 — RELAÇÕES */
{id:'a10q68',t:'mc',v:'a10v9',s:13,rel:1,fix:1,q:'🔗 Qual intermediário do ciclo do ácido cítrico recebe os grupos amino na transaminação e é regenerado na desaminação oxidativa?',a:['α-cetoglutarato','Succinil-CoA','Citrato','Malato'],r:0,e:'α-cetoglutarato ↔ glutamato.'},
{id:'a10q69',t:'mc',v:'a10v9',s:21,rel:1,fix:1,q:'🔗 Como o ciclo da ureia se conecta ao ciclo do ácido cítrico?',a:['O fumarato vira malato e entra no ciclo; o oxaloacetato vira aspartato e volta ao ciclo da ureia','A ureia entra no ciclo como acetil-CoA','A ornitina vira citrato','Não há conexão entre eles'],r:0,e:'Bicicleta de Krebs.'},
{id:'a10q70',t:'mc',v:'a10v9',s:14,rel:1,fix:1,q:'🔗 Qual a relação entre o catabolismo de aminoácidos e a gliconeogênese no ciclo da glicose-alanina?',a:['A alanina do músculo vira piruvato no fígado, que é substrato da gliconeogênese','A alanina inibe a gliconeogênese','A gliconeogênese produz alanina para o músculo','A alanina vira acetil-CoA e depois glicose'],r:0,e:'A glicose volta ao músculo.'},
{id:'a10q71',t:'vf',v:'a10v9',s:26,rel:1,q:'🔗 Os aminoácidos cetogênicos podem gerar glicose, pois o acetil-CoA é substrato da gliconeogênese.',r:false,e:'Acetil-CoA não vira glicose: é oxidado no ciclo ou vira corpos cetônicos.'},
{id:'a10q72',t:'mc',v:'a10v9',s:21,rel:1,q:'🔗 Qual a relação entre o ciclo da ureia e a fosforilação oxidativa?',a:['O NADH da bicicleta de Krebs (malato → oxaloacetato) rende 2,5 ATP na cadeia respiratória, compensando parte do custo da ureia','A ureia doa elétrons ao complexo I','O ciclo da ureia produz o O₂ da cadeia','A fosforilação oxidativa produz carbamoil-fosfato'],r:0,e:'Slide 23.'},
{id:'a10q73',t:'mc',v:'a10v9',s:27,rel:1,q:'🔗 Em qual contexto metabólico os aminoácidos são mais usados como combustível, junto com a gliconeogênese e a cetogênese?',a:['Jejum prolongado, inanição ou diabetes não controlado','Logo após uma refeição rica em carboidratos','Durante o sono, em bem alimentados','Somente durante a digestão'],r:0,e:'Falta de carboidratos.'},
{id:'a10q74',t:'mc',v:'a10v9',s:25,rel:1,q:'🔗 Qual molécula do metabolismo energético participa da ativação da carbamoil-fosfato-sintetase I?',a:['Acetil-CoA (formando N-acetilglutamato com o glutamato)','Piruvato','Citrato','FADH₂'],r:0,e:'Slide 25.'},
{id:'a10q75',t:'ab',v:'a10v9',s:9,rel:1,q:'🔗 Explique a relação entre o catabolismo dos aminoácidos e: (a) o ciclo do ácido cítrico; (b) a gliconeogênese; (c) a cetogênese.',g:'<b>(a)</b> O α-cetoglutarato recebe os grupos amino (→ glutamato) e é devolvido pela glutamato-desidrogenase; o oxaloacetato vira aspartato (2º N da ureia); o fumarato do ciclo da ureia vira malato e volta ao ciclo (bicicleta de Krebs, NADH = 2,5 ATP); os esqueletos entram como α-cetoglutarato, succinil-CoA, fumarato, oxaloacetato. <b>(b)</b> Aminoácidos glicogênicos geram piruvato ou intermediários do ciclo → glicose; no ciclo da glicose-alanina, a alanina do músculo vira piruvato → glicose no fígado. <b>(c)</b> Aminoácidos cetogênicos geram acetil-CoA/acetoacetil-CoA → corpos cetônicos (jejum, diabetes). Só Leu e Lys são exclusivamente cetogênicos.'}
],
ids:[
{id:'a10i1',t:'match',s:8,view:[15,8,70,92],masks:[[18,60,23,9],[44,68,10,5],[61,68,20,5]],pts:[{x:27,y:52,r:'Amônia (íon amônio)'},{x:51,y:56,r:'Ureia'},{x:71,y:57,r:'Ácido úrico'}],e:'Amoniotélicos, ureotélicos e uricotélicos.'},
{id:'a10i2',s:10,q:'Qual molécula (escondida) recebe o grupo amino na transaminação?',view:[1,12,40,86],masks:[[2,47,18,7]],box:[2,47,18,7],r:'α-cetoglutarato',alts:['Oxaloacetato','Piruvato','Fumarato'],ac:['alfa-cetoglutarato','α-cetoglutarato','cetoglutarato','2-oxoglutarato'],e:'Vira L-glutamato.'},
{id:'a10i3',s:10,q:'Qual enzima e qual coenzima (escondidas) catalisam esta reação?',view:[1,12,40,86],masks:[[16,56,15,14]],box:[16,56,15,14],r:'Aminotransferase com PLP',alts:['Glutamato-desidrogenase com NAD⁺','Glutaminase com ATP','Carbamoil-fosfato-sintetase com biotina'],ac:['aminotransferase','transaminase','plp','piridoxal'],e:'Transaminação.'},
{id:'a10i4',s:13,q:'Qual enzima (escondida) faz a desaminação oxidativa do glutamato?',view:[1,6,41,93],masks:[[12,22,16,28]],box:[12,22,16,28],r:'Glutamato-desidrogenase',alts:['Glutaminase','Aminotransferase','Arginase'],ac:['glutamato-desidrogenase','glutamato desidrogenase'],e:'Forma α-cetoglutarato + NH₄⁺.'},
{id:'a10i5',s:13,q:'Qual o modulador POSITIVO (escondido) da glutamato-desidrogenase?',view:[42,28,58,72],masks:[[76,81,7,6]],box:[76,81,7,6],r:'ADP',alts:['GTP','ATP','NADH'],ac:['adp'],e:'O GTP é o negativo.'},
{id:'a10i6',s:12,q:'Em que composto não tóxico (escondido) a amônia livre é convertida para o transporte?',view:[34,8,66,90],masks:[[39,37,28,6],[42,47,14,6],[63,62,15,6]],box:[39,37,28,6],r:'Glutamina',alts:['Ureia','Alanina','Ácido úrico'],ac:['glutamina'],e:'Vai principalmente ao fígado.'},
{id:'a10i7',t:'match',s:9,view:[2,9,46,89],masks:[[6,60,9,9],[16,57,11,18],[28,59,9,11]],pts:[{x:10,y:64,r:'Ciclo da ureia'},{x:21,y:64,r:'Circuito aspartato-argininossuccinato'},{x:32,y:64,r:'Ciclo do ácido cítrico'}],e:'Os três ciclos interligados.'},
{id:'a10i8',t:'match',s:16,view:[8,0,92,100],masks:[[42,86,11,8],[43,47,9,6],[43,64,8,6],[73,61,12,5],[75,49,14,5]],pts:[{x:47,y:90,r:'Carbamoil-fosfato'},{x:47,y:51,r:'Glutamato'},{x:47,y:68,r:'NH₄⁺'},{x:80,y:73,r:'Aspartato'},{x:84,y:46,r:'Oxaloacetato'}],e:'Visão integrada da entrada do nitrogênio.'},
{id:'a10i9',t:'match',s:18,view:[0,0,100,100],masks:[[23,32,10,5],[11,43,8,5],[29,81,11,5],[44,93,26,6],[19,94,12,5],[65,7,9,5]],pts:[{x:27,y:29,r:'Ornitina'},{x:14,y:51,r:'Ureia'},{x:25,y:78,r:'Arginina'},{x:55,y:90,r:'Argininossuccinato'},{x:24,y:90,r:'Fumarato'},{x:68,y:12,r:'Citrulina'}],e:'Intermediários do ciclo da ureia.'},
{id:'a10i10',s:17,q:'Qual molécula (escondida) doa o grupo carbamoil para a ornitina?',view:[10,0,80,45],masks:[[37,2,10,9]],box:[37,2,10,9],r:'Carbamoil-fosfato',alts:['Citrulina','Aspartato','Ureia'],ac:['carbamoil-fosfato','carbamoil fosfato','carbamoilfosfato'],e:'Passo 1, na matriz.'},
{id:'a10i11',s:17,q:'Qual o intermediário (escondido) formado entre citrulina e ATP?',view:[50,30,50,70],masks:[[68,84,17,14]],box:[68,84,17,14],r:'Citrulil-AMP',alts:['Argininossuccinato','Carbamoil-fosfato','Arginina'],ac:['citrulil-amp','citrulil amp'],e:'Passo 2a; libera PPᵢ.'},
{id:'a10i12',s:21,q:'Quanto rende (escondido) o NADH formado na bicicleta de Krebs?',view:[52,8,48,90],masks:[[82,19,17,7]],box:[82,19,17,7],r:'2,5 ATP',alts:['1,5 ATP','3 ATP','1 ATP'],ac:['2,5','2.5','2,5 atp'],e:'Reduz o custo da ureia.'},
{id:'a10i13',s:21,q:'Qual coenzima reduzida (escondida) é formada na conversão de malato a oxaloacetato?',view:[52,50,48,40],masks:[[71,55,15,8]],box:[71,55,15,8],r:'NADH + H⁺',alts:['FADH₂','NADPH','ATP'],ac:['nadh','nadh + h+'],e:'L-malato-desidrogenase.'},
{id:'a10i14',s:22,q:'Qual produto do ciclo da ureia (escondido) liga-se ao ciclo do ácido cítrico?',view:[16,8,72,90],masks:[[37,10,9,5]],box:[37,10,9,5],r:'Fumarato',alts:['Ureia','Ornitina','Arginina'],ac:['fumarato'],e:'Vira malato.'},
{id:'a10i15',s:25,q:'Qual molécula (escondida) ativa a carbamoil-fosfato-sintetase I?',view:[58,0,42,100],masks:[[68,63,14,6]],box:[68,63,14,6],r:'N-acetilglutamato',alts:['Arginina','Glutamina','Acetil-CoA'],ac:['n-acetilglutamato','n-acetil-glutamato','acetilglutamato'],e:'Sintetizado de acetil-CoA + glutamato.'},
{id:'a10i16',t:'match',s:26,view:[0,6,60,92],masks:[[31,23,12,5],[34,37,11,5],[31,53,10,5],[18,53,10,5],[0,45,11,5],[12,68,9,5]],pts:[{x:37,y:25,r:'α-cetoglutarato'},{x:39,y:39,r:'Succinil-CoA'},{x:35,y:55,r:'Fumarato'},{x:23,y:55,r:'Oxaloacetato'},{x:5,y:47,r:'Acetil-CoA'},{x:16,y:70,r:'Piruvato'}],e:'Os 6 produtos (com acetoacetil-CoA levando a corpos cetônicos).'},
{id:'a10i17',s:27,q:'Qual o corpo cetônico (escondido) formado pela HMG-CoA-liase?',view:[38,0,62,100],masks:[[55,53,13,7]],box:[55,53,13,7],r:'Acetoacetato',alts:['Acetona','D-β-hidroxibutirato','Acetil-CoA'],ac:['acetoacetato'],e:'Dele saem acetona e β-hidroxibutirato.'},
{id:'a10i18',t:'match',s:27,view:[38,40,62,60],masks:[[43,90,11,8],[63,90,17,8],[55,53,13,7]],pts:[{x:48,y:86,r:'Acetona'},{x:71,y:86,r:'D-β-hidroxibutirato'},{x:61,y:50,r:'Acetoacetato'}],e:'Os três corpos cetônicos.'},
{id:'a10i19',s:28,q:'Quais aminoácidos (escondidos) são glicogênicos E cetogênicos?',view:[60,25,40,35],masks:[[61,46,38,16]],box:[61,46,38,16],r:'Triptofano, fenilalanina, tirosina, treonina e isoleucina',alts:['Leucina e lisina','Alanina, glicina e serina','Aspartato e asparagina'],ac:['triptofano','fenilalanina','tirosina','treonina','isoleucina'],e:'Não são excludentes.'},
{id:'a10i20',s:31,q:'Qual doença (escondida) resulta da falta da enzima destacada?',view:[0,0,70,98],masks:[[8,20,6,6]],box:[9,17,25,9],r:'Fenilcetonúria (PKU)',alts:['Alcaptonúria','Tirosinemia I','Diabetes'],ac:['fenilcetonuria','fenilcetonúria','pku'],e:'Fenilalanina-hidroxilase.'},
{id:'a10i21',t:'match',s:32,view:[33,20,67,60],masks:[[49,39,18,6],[50,65,16,6],[84,34,12,5],[85,59,10,5]],pts:[{x:57,y:33,r:'Tetra-hidrobiopterina'},{x:57,y:58,r:'Di-hidrobiopterina'},{x:80,y:29,r:'Fenilalanina'},{x:80,y:55,r:'Tirosina'}],e:'Catálise simultânea.'},
{id:'a10i22',s:33,q:'Qual composto (escondido) se forma na transaminação da fenilalanina na PKU?',view:[0,10,37,88],masks:[[11,69,11,5]],box:[11,69,11,5],r:'Fenilpiruvato',alts:['Tirosina','Homogentisato','Fumarato'],ac:['fenilpiruvato'],e:'Acumula e sai na urina.'},
{id:'a10i23',s:35,q:'Qual o produto (escondido) excretado na urina após a ligação do benzoil-CoA com a glicina?',view:[0,8,38,92],masks:[[2,89,13,8]],box:[2,89,13,8],r:'Hipurato (benzoilglicina)',alts:['Fenilacetilglutamina','Ureia','Fenilacetato'],ac:['hipurato','benzoilglicina'],e:'Tratamento de defeitos do ciclo da ureia.'},
{id:'a10i24',s:36,q:'Qual produto (escondido) a AST forma a partir do aspartato?',view:[0,14,100,80],masks:[[54,27,19,7],[53,14,31,6],[31,77,29,13]],box:[54,27,19,7],r:'Oxaloacetato',alts:['Piruvato','Fumarato','Malato'],ac:['oxaloacetato','oxalacetato'],e:'TGO: glutâmico-oxalacética.'},
{id:'a10i25',s:37,q:'Qual produto (escondido) a ALT forma a partir da alanina?',view:[0,14,100,80],masks:[[58,29,13,7],[56,8,26,7],[31,78,30,13]],box:[58,29,13,7],r:'Piruvato',alts:['Oxaloacetato','Lactato','Glutamina'],ac:['piruvato'],e:'TGP: glutâmico-pirúvica.'},
{id:'a10i26',s:11,q:'Onde são metabolizados (escondido) os aminoácidos de cadeia ramificada?',view:[57,58,43,40],masks:[[58,86,41,10]],box:[58,86,41,10],r:'Músculo esquelético, rins e cérebro',alts:['Fígado','Estômago','Hemácias'],ac:['musculo','músculo'],e:'Não há aminotransferases para eles no fígado.'}
],
flash:[
{id:'a10f1',v:'a10v1',f:'Quando os aminoácidos são degradados?',b:'Renovação de proteínas; excesso na dieta (não são armazenados); falta de carboidratos (inanição, diabetes não controlado).'},
{id:'a10f2',v:'a10v1',f:'Gastrina',b:'Estimulada pelas proteínas; estimula HCl e pepsinogênio.'},
{id:'a10f3',v:'a10v1',f:'Secretina × colecistocinina',b:'Secretina (pH baixo) → bicarbonato. Colecistocinina (peptídeos no duodeno) → proteases pancreáticas.'},
{id:'a10f4',v:'a10v1',f:'Ativação dos zimogênios',b:'Enteropeptidase: tripsinogênio → tripsina; a tripsina ativa os outros.'},
{id:'a10f5',v:'a10v2',f:'Etapa comum da degradação',b:'Separar o grupo α-amino do esqueleto carbônico (→ α-cetoácidos).'},
{id:'a10f6',v:'a10v2',f:'Amoniotélicos, ureotélicos, uricotélicos',b:'Amônia: peixes ósseos, larvas de anfíbios. Ureia: muitos vertebrados, tubarões. Ácido úrico: aves e répteis.'},
{id:'a10f7',v:'a10v2',f:'Transaminação',b:'Aminotransferase + PLP: L-aminoácido + α-cetoglutarato → α-cetoácido + L-glutamato.'},
{id:'a10f8',v:'a10v2',f:'Cadeia ramificada (Val, Leu, Ile)',b:'Sem aminotransferases no fígado; músculo, rins e cérebro.'},
{id:'a10f9',v:'a10v3',f:'Transporte de amônia: glutamina',b:'Glutamina-sintetase (ATP) nos tecidos; glutaminase no fígado → glutamato + NH₄⁺.'},
{id:'a10f10',v:'a10v3',f:'Glutamato-desidrogenase',b:'Mitocôndria do fígado: glutamato → α-cetoglutarato + NH₄⁺ (NAD(P)H). + ADP; − GTP.'},
{id:'a10f11',v:'a10v3',f:'Ciclo da glicose-alanina',b:'Músculo: piruvato + N → alanina. Fígado: alanina → piruvato → glicose (gliconeogênese) → músculo.'},
{id:'a10f12',v:'a10v4',f:'Carbamoil-fosfato-sintetase I',b:'Matriz: NH₄⁺ + HCO₃⁻ + 2 ATP → carbamoil-fosfato.'},
{id:'a10f13',v:'a10v4',f:'Passos do ciclo da ureia',b:'1: ornitina → citrulina (matriz). 2: + aspartato → argininossuccinato. 3: → arginina + fumarato. 4: → ureia + ornitina.'},
{id:'a10f14',v:'a10v4',f:'Átomos da ureia',b:'N do NH₄⁺ (carbamoil-P), N do aspartato, C do HCO₃⁻.'},
{id:'a10f15',v:'a10v5',f:'Bicicleta de Krebs',b:'Fumarato → malato → mitocôndria → oxaloacetato + NADH (2,5 ATP); OAA → aspartato → ureia.'},
{id:'a10f16',v:'a10v5',f:'Custo da ureia',b:'2 NH₄⁺ + HCO₃⁻ + 3 ATP + H₂O → ureia + 2 ADP + 4 Pᵢ + AMP + 2 H⁺ (4 ligações ~P).'},
{id:'a10f17',v:'a10v5',f:'Regulação do ciclo da ureia',b:'Síntese das enzimas ↑ (dieta proteica, jejum prolongado); CPS I ativada por N-acetilglutamato.'},
{id:'a10f18',v:'a10v5',f:'N-acetilglutamato',b:'Acetil-CoA + glutamato (N-acetilglutamato-sintase, ativada por arginina).'},
{id:'a10f19',v:'a10v6',f:'6 produtos do catabolismo dos aminoácidos',b:'Piruvato, acetil-CoA, α-cetoglutarato, succinil-CoA, fumarato, oxaloacetato.'},
{id:'a10f20',v:'a10v6',f:'Só cetogênicos',b:'Leucina e lisina.'},
{id:'a10f21',v:'a10v6',f:'Glicogênicos E cetogênicos',b:'Triptofano, fenilalanina, tirosina, treonina, isoleucina.'},
{id:'a10f22',v:'a10v6',f:'Corpos cetônicos',b:'Acetoacetato, D-β-hidroxibutirato, acetona (via acetoacetil-CoA → HMG-CoA).'},
{id:'a10f23',v:'a10v7',f:'Fenilcetonúria (PKU)',b:'Falta de fenilalanina-hidroxilase; autossômica recessiva; Phe → fenilpiruvato (urina); deficiência intelectual; dieta.'},
{id:'a10f24',v:'a10v7',f:'Fenilalanina-hidroxilase',b:'1 O do O₂ hidroxila a Phe (→ Tyr); o outro vira H₂O; cofator tetra-hidrobiopterina.'},
{id:'a10f25',v:'a10v7',f:'Tratamento de defeitos do ciclo da ureia',b:'Benzoato → hipurato (glicina); fenilbutirato → fenilacetilglutamina (glutamina). Saem na urina.'},
{id:'a10f26',v:'a10v8',f:'AST (TGO)',b:'Aspartato + α-cetoglutarato → oxaloacetato + glutamato.'},
{id:'a10f27',v:'a10v8',f:'ALT (TGP)',b:'Alanina + α-cetoglutarato → piruvato + glutamato.'},
{id:'a10f28',v:'a10v9',f:'🔗 Aminoácidos × ciclo de Krebs',b:'α-KG ↔ glutamato; OAA → aspartato; fumarato → malato; esqueletos entram como α-KG, succinil-CoA, fumarato, OAA.'},
{id:'a10f29',v:'a10v9',f:'🔗 Aminoácidos × gliconeogênese',b:'Glicogênicos → piruvato/intermediários → glicose; alanina do músculo → piruvato → glicose no fígado.'},
{id:'a10f30',v:'a10v9',f:'🔗 Aminoácidos × cetogênese',b:'Cetogênicos → acetil-CoA/acetoacetil-CoA → corpos cetônicos.'}
],
pega:[
{t:'A ureia tem DOIS nitrogênios de origens diferentes',d:'Um vem do NH₄⁺ (pelo carbamoil-fosfato); o outro vem do ASPARTATO. O carbono vem do HCO₃⁻.'},
{t:'Arginina NÃO ativa a CPS I diretamente',d:'A arginina ativa a N-acetilglutamato-sintase; quem ativa a carbamoil-fosfato-sintetase I é o N-acetilglutamato.'},
{t:'Carbamoil-fosfato e citrulina: na MATRIZ',d:'Os demais passos do ciclo da ureia são no citosol.'},
{t:'Secretina ≠ colecistocinina',d:'Secretina responde ao pH baixo (→ bicarbonato). Colecistocinina responde aos peptídeos (→ proteases).'},
{t:'Leucina e lisina: SÓ cetogênicos',d:'Trp, Phe, Tyr, Thr e Ile são glicogênicos E cetogênicos.'},
{t:'Acetil-CoA não vira glicose',d:'Por isso aminoácidos que só geram acetil-CoA/acetoacetil-CoA são cetogênicos.'},
{t:'GTP inibe, ADP ativa a glutamato-desidrogenase',d:'Não confunda com ATP/AMP.'},
{t:'Cadeia ramificada não é transaminada no fígado',d:'Val, Leu e Ile: músculo esquelético, rins e cérebro.'},
{t:'TGO × TGP',d:'TGO = AST (aspartato → oxaloacetato). TGP = ALT (alanina → piruvato). Os produtos estão no nome.'},
{t:'Gasto da ureia: 3 ATP, mas 4 ligações',d:'Um ATP vira AMP + PPᵢ. A bicicleta de Krebs devolve 2,5 ATP (1 NADH).'}
],
chave:['Degradação: renovação, excesso (não armazena), falta de carboidrato.','Digestão: gastrina → HCl + pepsinogênio; secretina → bicarbonato; colecistocinina → proteases; enteropeptidase → tripsina.','Etapa comum: retirar o grupo α-amino → α-cetoácido.','Transaminação (PLP): aa + α-cetoglutarato → glutamato + α-cetoácido.','Cadeia ramificada: músculo, rins, cérebro.','Transporte de NH₃: glutamina (glutaminase no fígado) e alanina (glicose-alanina).','Glutamato-desidrogenase: → α-cetoglutarato + NH₄⁺; + ADP, − GTP.','Ureia: CPS I (2 ATP) → carbamoil-P + ornitina → citrulina → + aspartato → argininossuccinato → arginina + fumarato → ureia + ornitina.','Bicicleta de Krebs: fumarato → malato → OAA + NADH (2,5 ATP).','Regulação: síntese das enzimas; N-acetilglutamato ativa CPS I.','6 produtos; só cetogênicos: Leu, Lys; os dois: Trp, Phe, Tyr, Thr, Ile.','PKU: fenilalanina-hidroxilase; dieta. AST/TGO e ALT/TGP.'],
resumo:'<h3>1. Por que e como</h3><ul><li>Degradação na <b>renovação</b>, no <b>excesso</b> (aminoácidos não são armazenados) e na <b>falta de carboidratos</b> (inanição, diabetes não controlado). Carnívoros: até 90% da energia.</li><li><b>Gastrina</b> → HCl + pepsinogênio (HCl: antibacteriano, desenovela, ativa pepsina). <b>Secretina</b> → bicarbonato. <b>Colecistocinina</b> → proteases (pH 7–8). Zimogênios; <b>enteropeptidase</b> → tripsina → ativa os demais.</li></ul><h3>2. Grupo amino</h3><ul><li>Etapa comum: separar o <b>grupo α-amino</b>. Esqueletos → CO₂ + H₂O, gliconeogênese ou cetogênese.</li><li>Excreção: amônia (peixes ósseos), <b>ureia</b> (vertebrados, tubarões), ácido úrico (aves, répteis).</li><li><b>Transaminação</b> (aminotransferase + <b>PLP</b>): aa + α-cetoglutarato → glutamato + α-cetoácido. Cadeia ramificada: músculo, rins, cérebro.</li><li>Amônia viaja como <b>glutamina</b> (glutaminase no fígado) e <b>alanina</b> (ciclo glicose-alanina).</li><li><b>Glutamato-desidrogenase</b> (mitocôndria): → α-cetoglutarato + NH₄⁺ + NAD(P)H; + ADP, − GTP.</li></ul><h3>3. Ciclo da ureia</h3><ul><li><b>CPS I</b> (matriz): NH₄⁺ + HCO₃⁻ + 2 ATP → carbamoil-fosfato.</li><li>1: + ornitina → <b>citrulina</b> (matriz). 2a: + ATP → citrulil-AMP. 2b: + <b>aspartato</b> → argininossuccinato + AMP. 3: → <b>arginina + fumarato</b>. 4: + H₂O → <b>ureia + ornitina</b>.</li><li>Global: 2 NH₄⁺ + HCO₃⁻ + 3 ATP + H₂O → ureia + 2 ADP + 4 Pᵢ + AMP + 2 H⁺.</li><li><b>Bicicleta de Krebs</b>: fumarato → malato → OAA + NADH (2,5 ATP) → reduz o custo.</li><li>Regulação: ↑ síntese das enzimas (dieta proteica, jejum); <b>N-acetilglutamato</b> (acetil-CoA + glutamato; NAG-sintase ativada por arginina) ativa a CPS I.</li></ul><h3>4. Esqueletos carbônicos</h3><ul><li>20 vias → <b>6 produtos</b>: piruvato, acetil-CoA, α-cetoglutarato, succinil-CoA, fumarato, oxaloacetato (10–15% da energia).</li><li>7 cetogênicos; <b>só cetogênicos: Leu e Lys</b>; os dois: Trp, Phe, Tyr, Thr, Ile.</li><li>Corpos cetônicos: 2 acetil-CoA → acetoacetil-CoA → HMG-CoA → <b>acetoacetato</b> → acetona ou D-β-hidroxibutirato (diabetes não controlado).</li></ul><h3>5. Clínica</h3><ul><li><b>PKU</b>: fenilalanina-hidroxilase (O₂, tetra-hidrobiopterina); autossômica recessiva; Phe → fenilpiruvato (urina); deficiência intelectual; dieta pobre em Phe.</li><li>Defeitos do ciclo da ureia: benzoato → hipurato; fenilbutirato → fenilacetilglutamina.</li><li><b>AST/TGO</b>: aspartato → oxaloacetato. <b>ALT/TGP</b>: alanina → piruvato. Lesão tecidual.</li></ul><h3>🔗 6. Relações com outras vias</h3><ul><li><b>Ciclo de Krebs</b>: α-KG recebe o N; OAA → aspartato; fumarato → malato; esqueletos entram no ciclo.</li><li><b>Cadeia respiratória</b>: NADH da glutamato-DH e do malato (2,5 ATP).</li><li><b>Glicólise/gliconeogênese</b>: ciclo glicose-alanina; glicogênicos → glicose.</li><li><b>Cetogênese</b>: cetogênicos → acetil-CoA → corpos cetônicos.</li></ul>'
});
