/* =========================================================================
   Parte 2-C · NA VIDA REAL (EFI & Jejum)
   🟢 No slide — pode cair na prova (com referência do slide)
   🟡 Extra da vida real — contexto fora do slide (não é matéria cobrada)
   Cenas {r:'aNvM#i'} reaproveitam cenas verificadas das aulas.
   ========================================================================= */
(function(){
var B=window.BQI;B.modulos=B.modulos||[];
function R(ref,o){o=o||{};o.r=ref;return o;}
function T(t,k){return [t,null,k==null?-1:k];}

/* ------------------------------------------------------------------ */
/* Tópicos 🟢 (no slide) e 🟡 (extra)                                  */
/* ------------------------------------------------------------------ */
B.vida={
topicos:[
 {ico:'🔁',t:'Ciclo de Cori',sl:[['a12',12]],txt:'Contração vigorosa → anaerobiose → <b>lactato</b>. O lactato vai pelo sangue ao fígado, que refaz glicose (gliconeogênese); a glicose volta ao músculo (e repõe glicogênio muscular).'},
 {ico:'🚚',t:'Ciclo da glicose-alanina',sl:[['a10',14],['a12',13]],txt:'No músculo, o NH₄⁺ da degradação proteica é coletado no glutamato, que passa o grupo amino ao <b>piruvato → alanina</b>. No fígado: alanina → piruvato → glicose; o N vai para a ureia. Economia de esqueletos de carbono; a reciclagem é tarefa do fígado.'},
 {ico:'🥛',t:'Fermentação lática',sl:[['a7',55],['a7',56]],txt:'Eritrócitos, tecido muscular e bactérias láticas. Vertebrados de médio e grande porte usam a fermentação como fornecimento <b>auxiliar</b> de energia; regenera o NAD⁺ para a glicólise continuar.'},
 {ico:'🍝',t:'Glicogênio e glicose-6-fosfatase',sl:[['a7',40],['a7',42],['a7',44]],txt:'Glicogênio endógeno: <b>fígado</b> e músculos (em menor quantidade). A glicogênio-fosforilase faz fosforólise na extremidade não redutora → glicose-1-P → glicose-6-P (fosfoglicomutase). No fígado, a <b>glicose-6-fosfatase</b> remove o fosfato e a glicose livre vai para o sangue (capilar).'},
 {ico:'🔑',t:'Hexocinase I × IV',sl:[['a7',14],['a12',19]],txt:'HK I (músculos, cérebro): maior afinidade, menor Km. HK IV (fígado, pâncreas). Baixa [ATP], alta [AMP] e contração muscular vigorosa aumentam a transcrição do gene da hexocinase IV (slide a12 s19).'},
 {ico:'🚪',t:'GLUT4 e diabetes tipo 1',sl:[['a7',52]],txt:'A insulina desencadeia a inserção de <b>GLUT4</b> (músculo esquelético, cardíaco e tecido adiposo) na membrana. GLUT1/GLUT2: hepatócitos; GLUT3: neurônios. Sem insulina (DM1), músculo e adiposo captam pouca glicose.'},
 {ico:'⚖️',t:'Insulina × glucagon',sl:[['a12',18],['a12',25],['a12',23]],txt:'Glicose alta → insulina; glicose baixa (jejum) → glucagon. PEP-carboxicinase: jejum/glucagon aumentam a transcrição; glicose/insulina, efeito oposto. Insulina → PFK-2 → ↑F2,6BP (glicólise); glucagon → FBPase-2 → ↓F2,6BP (gliconeogênese).'},
 {ico:'🔋',t:'↓ATP / ↑AMP / contração',sl:[['a12',19],['a12',20]],txt:'Sinais de energia baixa: ↑ transcrição da hexocinase IV; AMP ativa PFK-1 e inibe FBPase-1 (a célula não gasta ATP fazendo glicose quando a energia está baixa).'},
 {ico:'🧈',t:'Glucagon mobiliza TAG',sl:[['a11',7]],txt:'Glicose baixa → glucagon → cAMP → <b>PKA</b>, que abre a gotícula de lipídeo para três lipases. Os AG saem ligados à albumina e vão aos tecidos.'},
 {ico:'💪',t:'Músculo em repouso usa gordura',sl:[['a11',2]],txt:'No fígado, coração e musculatura esquelética em repouso, <b>mais de 50%</b> das necessidades energéticas vêm dos triacilgliceróis.'},
 {ico:'🍋',t:'Corpos cetônicos',sl:[['a11',20],['a11',21],['a11',22]],txt:'Jejum e dietas de baixa caloria: a gliconeogênese consome os intermediários do ciclo (OAA); o acetil-CoA do fígado segue para <b>corpos cetônicos</b> (acetoacetato, β-hidroxibutirato, acetona). No diabetes não tratado o acúmulo passa do que os tecidos extra-hepáticos conseguem oxidar.'},
 {ico:'🥩',t:'Aminoácidos no jejum e na inanição',sl:[['a10',2],['a10',24]],txt:'Aminoácidos não são armazenados. Proteínas celulares viram combustível na indisponibilidade de carboidratos (inanição, diabetes não controlado). Dieta proteica e jejum prolongado aumentam a síntese das enzimas do ciclo da ureia.'},
 {ico:'🌿',t:'BCAA (valina, leucina, isoleucina)',sl:[['a10',11]],txt:'Aminoácidos de cadeia ramificada: ausência das aminotransferases no fígado → são metabolizados no <b>músculo esquelético</b>, rins e cérebro.'},
 {ico:'🚢',t:'Lançadeiras: 30 × 32 ATP',sl:[['a9',20],['a9',22],['a9',23]],txt:'Malato-aspartato (fígado, rins, coração): 2,5 ATP por NADH citosólico → 32 ATP. Glicerol-3-fosfato (<b>músculo esquelético</b> e encéfalo): 1,5 ATP → 30 ATP.'},
 {ico:'⚡',t:'Ca²⁺ no músculo',sl:[['a8',26],['a8',28]],txt:'O Ca²⁺ é modulador do complexo PDH e do ciclo nos músculos dos vertebrados. ATP/ADP, NADH/NAD⁺ e acetil-CoA/CoA altos inibem a PDH.'},
 {ico:'🔥',t:'Tecido adiposo marrom (TAM)',sl:[['a9',26]],txt:'A <b>termogenina</b> (proteína desacopladora) deixa os H⁺ voltarem à matriz sem passar pela ATP-sintase: a energia vira calor.'},
 {ico:'🧮',t:'30–32 ATP por glicose',sl:[['a8',5]],txt:'Glicólise (2 ATP) + ciclo (2 ATP/GTP) + fosforilação oxidativa → 30–32 ATP por glicose.'},
 {ico:'🧠',t:'Cérebro: 120 g de glicose/dia',sl:[['a12',2]],txt:'Eritrócitos, testículos e cérebro (120 g/dia) dependem de glicose → por isso o fígado faz gliconeogênese no jejum.'},
 {ico:'🩺',t:'TGO/AST e TGP/ALT',sl:[['a10',36],['a10',37]],txt:'Transaminases usadas na avaliação de lesão tecidual. AST/TGO: aspartato + α-cetoglutarato ⇄ oxaloacetato + glutamato. ALT/TGP: alanina + α-cetoglutarato ⇄ piruvato + glutamato.'},
 {ico:'🧬',t:'Fenilcetonúria (PKU)',sl:[['a10',31],['a10',33],['a10',34]],txt:'Defeito na fenilalanina-hidroxilase (autossômica recessiva). Rota secundária: Phe + piruvato → fenilpiruvato; Phe e fenilpiruvato acumulam e saem na urina. Prevenção da deficiência intelectual: controle rigoroso da dieta.'},
 {ico:'🦟',t:'G6PD e malária',sl:[['a7',64]],txt:'NADPH (via das pentoses) mantém a glutationa reduzida (GSH), que protege contra derivados de O₂. Deficiência de G6PD: a seleção natural mantém o genótipo em regiões de malária — proteção contra o parasita.'},
 {ico:'🎗️',t:'Tumores e glicólise',sl:[['a7',57]],txt:'Células tumorais em hipóxia: captação e degradação de glicose elevadas, mais enzimas glicolíticas e transportadores GLUT1 e GLUT3.'}
],
extras:[
 {ico:'⏱️',t:'Sistema ATP-CP (fosfocreatina)',txt:'Nos primeiros segundos de um esforço máximo, a fosfocreatina regenera ATP rapidamente. <b>Não aparece nos slides de BQI 103</b> — é contexto de fisiologia do exercício.'},
 {ico:'😱',t:'Adrenalina (epinefrina)',txt:'No exercício e no estresse, a adrenalina também mobiliza glicogênio e gordura. <b>Os slides de BQI 103 tratam de insulina e glucagon</b>; adrenalina fica como contexto.'},
 {ico:'📈',t:'Intensidade × gordura/carboidrato',txt:'Quanto mais intenso o esforço, maior a participação dos carboidratos (glicólise rápida); em intensidade leve/moderada e longa duração, a gordura ganha espaço. Contexto de fisiologia — a base que <i>está</i> no slide é: músculo em repouso usa > 50% de TAG (a11 s2) e a fermentação é energia auxiliar (a7 s56).'},
 {ico:'🌅',t:'Treino em jejum',txt:'Com glicogênio hepático mais baixo e glucagon mais alto, aumenta a mobilização de TAG (a11 s7 está no slide). Se isso melhora resultados é discussão fora da matéria — não é conteúdo de prova.'},
 {ico:'🥑',t:'Dietas low-carb',txt:'Pouco carboidrato → menos insulina, mais glucagon → mais β-oxidação e, se muito restrita, corpos cetônicos (a11 s22 fala de dietas de baixa caloria). Efeitos na saúde/desempenho: fora do slide.'},
 {ico:'🍌',t:'Reposição pós-treino',txt:'Comer carboidrato depois do treino eleva a insulina → GLUT4 na membrana (a7 s52, no slide) e reposição do glicogênio. Quantidades e horários: fora da matéria.'},
 {ico:'🔒',t:'Glicogênio muscular fica "preso" no músculo?',txt:'O slide a7 s44 mostra a glicose-6-fosfatase liberando glicose no <b>fígado</b>. Dizer que o músculo não tem glicose-6-fosfatase e por isso usa o próprio glicogênio só para si é a explicação clássica; nos slides de BQI 103, o que está mostrado é a enzima no fígado (a7 s44) — na prova, responda a partir do slide.'}
],

/* ------------------------------------------------------------------ */
/* Linha do tempo                                                        */
/* ------------------------------------------------------------------ */
linha:[
 {id:'alim',ico:'🍽️',t:'Alimentado',cor:'#16a34a',horm:'Insulina ↑ (glicose alta)',
  fig:'Glicólise ↑ (PFK-2 → F2,6BP ↑); PEP-carboxicinase ↓; excesso → síntese de AG e TAG (ACC ativa, malonil-CoA).',
  mus:'Insulina coloca GLUT4 na membrana → capta glicose; usa glicose e guarda glicogênio.',
  adi:'GLUT4; armazena TAG.',cer:'Glicose.',comb:'Glicose da dieta',
  sl:[['a12',18],['a7',52],['a12',23],['a12',25],['a11',37],['a11',38]],v:'vrv4'},
 {id:'curto',ico:'⏰',t:'Jejum curto',cor:'#d97706',horm:'Glucagon ↑ (glicose baixa)',
  fig:'Glicogênio → glicose-1-P → glicose-6-P → <b>glicose-6-fosfatase</b> → glicose no sangue; começa a gliconeogênese (PEP-carboxicinase ↑; F2,6BP ↓).',
  mus:'Usa ácidos graxos (em repouso, > 50% da energia vem de TAG).',
  adi:'cAMP → PKA → 3 lipases: libera AG (com albumina) e glicerol.',cer:'Glicose (120 g/dia).',comb:'Glicogênio hepático + AG',
  sl:[['a7',44],['a12',19],['a12',25],['a11',7],['a11',2],['a12',2]],v:'vrv4'},
 {id:'longo',ico:'🌙',t:'Jejum prolongado',cor:'#dc2626',horm:'Glucagon alto; insulina baixa',
  fig:'Gliconeogênese a partir de <b>aminoácidos</b>, lactato e glicerol; OAA desviado → acetil-CoA vira <b>corpos cetônicos</b>; ↑ enzimas do ciclo da ureia.',
  mus:'Proteína muscular degradada → aminoácidos (alanina) para o fígado; usa AG e corpos cetônicos.',
  adi:'Lipólise contínua.',cer:'Glicose da gliconeogênese; corpos cetônicos (exportados pelo fígado).',comb:'AG, corpos cetônicos, aminoácidos',
  sl:[['a12',26],['a10',2],['a10',24],['a11',22],['a10',14]],v:'vrv5'},
 {id:'tiro',ico:'🏋️',t:'Tiro curto / musculação',cor:'#7c3aed',horm:'(🟡 adrenalina: fora do slide)',
  fig:'Recebe lactato e refaz glicose (ciclo de Cori).',
  mus:'Glicólise rápida + <b>fermentação lática</b> regenera NAD⁺; ↓ATP/↑AMP ativam PFK-1; Ca²⁺ modula PDH e ciclo; usa glicogênio muscular.',
  adi:'Pouca participação no esforço curto.',cer:'Glicose.',comb:'Glicose/glicogênio muscular (🟡 ATP-CP nos primeiros segundos: fora do slide)',
  sl:[['a7',55],['a7',56],['a12',12],['a12',20],['a8',26]],v:'vrv1'},
 {id:'aero',ico:'🚴',t:'Aeróbio prolongado',cor:'#2563eb',horm:'Glucagon ↑ ao longo do tempo',
  fig:'Glicogênio + gliconeogênese (alanina e lactato) mantêm a glicemia.',
  mus:'Ciclo + cadeia: 30 ATP por glicose (lançadeira do glicerol-3-P); ácidos graxos (β-oxidação) ganham espaço; alanina → fígado.',
  adi:'PKA → lipases liberam AG.',cer:'Glicose.',comb:'Glicose + AG (🟡 proporção depende da intensidade: fora do slide)',
  sl:[['a8',5],['a9',23],['a11',7],['a10',14]],v:'vrv1'}
],

/* ------------------------------------------------------------------ */
/* Esquemas de órgãos (animáveis)                                       */
/* ------------------------------------------------------------------ */
esquemas:[
 {id:'org',t:'Fígado ↔ músculo ↔ adiposo',sub:'Toque em um estado e veja as setas acenderem.',
  nos:{fig:[400,75,'Fígado','🟤'],mus:[140,360,'Músculo','💪'],adi:[660,360,'Tecido adiposo','🧈'],cer:[680,215,'Cérebro','🧠'],int:[130,75,'Intestino (dieta)','🍽️']},
  passos:[
   {t:'🍽️ Alimentado',txt:'Insulina alta: glicose da dieta vai ao fígado, ao músculo (GLUT4) e ao adiposo; excesso vira glicogênio e TAG.',e:[['int','fig','glicose',0],['fig','mus','glicose (GLUT4)',0],['fig','adi','glicose → TAG',0],['fig','cer','glicose',0]],sl:[['a12',18],['a7',52],['a11',37]]},
   {t:'⏰ Jejum curto',txt:'Glucagon: fígado libera glicose do glicogênio (glicose-6-fosfatase); adiposo libera AG (PKA); músculo usa AG.',e:[['fig','cer','glicose',0],['fig','mus','glicose',30],['adi','mus','ácidos graxos',30],['adi','fig','glicerol + AG',40]],sl:[['a7',44],['a11',7],['a11',2]]},
   {t:'🌙 Jejum prolongado',txt:'Músculo cede aminoácidos (alanina); fígado faz glicose e corpos cetônicos, que vão ao músculo e ao cérebro.',e:[['mus','fig','alanina',-45],['fig','mus','corpos cetônicos',-45],['fig','cer','glicose + corpos cetônicos',0],['adi','fig','AG + glicerol',40]],sl:[['a10',2],['a11',22],['a12',26]]},
   {t:'🏋️ Exercício intenso',txt:'Músculo faz lactato e alanina; o fígado devolve glicose (Cori e glicose-alanina).',e:[['mus','fig','lactato',-35],['mus','fig','alanina',-110],['fig','mus','glicose',-55]],sl:[['a12',12],['a10',14]]}
  ]},
 {id:'cori',t:'Ciclo de Cori + glicose-alanina',sub:'Siga o carbono (e o nitrogênio) entre músculo e fígado, sempre pelo sangue.',
  nos:{mus:[150,215,'Músculo','💪'],fig:[650,215,'Fígado','🟤'],ure:[650,385,'Ureia (urina)','🚽']},
  passos:[
   {t:'1 · Contração vigorosa',txt:'Glicose → piruvato → lactato (a fermentação regenera NAD⁺); o lactato sai pelo sangue.',e:[['mus','fig','lactato (sangue)',-80]],sl:[['a12',12],['a7',55]]},
   {t:'2 · Fígado recicla',txt:'No fígado: lactato → piruvato → glicose (gliconeogênese, gasta ATP e GTP).',e:[['mus','fig','lactato → glicose',-80]],sl:[['a12',12],['a12',10]]},
   {t:'3 · Glicose volta',txt:'A glicose volta ao músculo pelo sangue (energia e glicogênio muscular).',e:[['mus','fig','lactato',-80],['fig','mus','glicose (sangue)',-80]],sl:[['a12',12]]},
   {t:'4 · Glicose-alanina',txt:'NH₄⁺ → glutamato → grupo amino ao piruvato = alanina. No fígado: alanina → piruvato → glicose; N → ureia.',e:[['mus','fig','alanina (C + N)',-165],['fig','mus','glicose',-80],['fig','ure','N → ureia',0]],sl:[['a10',14],['a12',13]]}
  ]},
 {id:'cc',t:'Corpos cetônicos no jejum',sub:'Por que o acetil-CoA "sobra" no fígado?',
  nos:{adi:[150,75,'Tecido adiposo','🧈'],fig:[400,225,'Fígado','🟤'],ext:[630,75,'Tecidos extra-hepáticos','💪'],gli:[160,370,'Gliconeogênese (OAA)','🍬'],san:[630,370,'Sangue: acetoacetato','🩸']},
  passos:[
   {t:'1 · Glucagon',txt:'PKA abre a gotícula; AG vão ao fígado.',e:[['adi','fig','ácidos graxos',0]],sl:[['a11',7]]},
   {t:'2 · OAA desviado',txt:'A gliconeogênese consome o oxaloacetato; o acetil-CoA da β-oxidação não entra no ciclo.',e:[['fig','gli','OAA',0]],sl:[['a11',22]]},
   {t:'3 · Cetogênese',txt:'2 acetil-CoA → acetoacetil-CoA → HMG-CoA → acetoacetato (→ β-hidroxibutirato, acetona).',e:[['fig','ext','corpos cetônicos',0]],sl:[['a11',21]]},
   {t:'4 · Excesso',txt:'Diabetes não tratado: formação além do que os tecidos oxidam → acetoacetato sobe no sangue (↓ pH).',e:[['fig','san','excesso',0]],sl:[['a11',22]]}
  ]}
],

/* ------------------------------------------------------------------ */
/* 12 casos                                                             */
/* ------------------------------------------------------------------ */
casos:[
 {id:'c1',ico:'🏃',t:'Tiro de 100 m',sit:'Um atleta corre 100 m no máximo, em cerca de 10 segundos.',perg:'Qual via fornece ATP rápido no músculo e por que o lactato aumenta?',
  resp:'A <b>glicólise</b> fornece ATP rápido; como o NADH se acumula, a <b>fermentação lática</b> (lactato-desidrogenase: piruvato + NADH → lactato + NAD⁺) regenera o NAD⁺ para a glicólise continuar. Vertebrados de médio/grande porte usam a fermentação como energia <b>auxiliar</b>.',
  vias:['Glicólise','Fermentação lática','Ciclo de Cori'],sl:[['a7',55],['a7',56],['a12',12]],v:['vrv1','vrv2'],pega:'O lactato não é "lixo": o fígado o transforma em glicose (Cori).',extra:'🟡 Nos primeiros segundos, a fosfocreatina (ATP-CP) também participa — fora do slide.'},
 {id:'c2',ico:'🚴',t:'Corrida longa',sit:'Uma corredora faz 90 minutos em ritmo constante.',perg:'Quais vias predominam e quantos ATP por glicose o músculo esquelético obtém?',
  resp:'Predomina o metabolismo <b>aeróbio</b>: glicólise → PDH → ciclo → cadeia; ácidos graxos mobilizados pelo glucagon/PKA entram na β-oxidação. No músculo esquelético a lançadeira é a do <b>glicerol-3-fosfato</b> (1,5 ATP por NADH citosólico) → <b>30 ATP</b> por glicose.',
  vias:['Ciclo de Krebs','Cadeia respiratória','β-oxidação'],sl:[['a8',5],['a9',23],['a11',7]],v:['vrv1'],pega:'32 ATP é com a lançadeira malato-aspartato (fígado, rins, coração), não no músculo esquelético.',extra:'🟡 A proporção gordura/carboidrato muda com a intensidade — fora do slide.'},
 {id:'c3',ico:'🍌',t:'Pós-treino',sit:'Depois do treino, o aluno come uma refeição rica em carboidrato.',perg:'Que hormônio sobe e como o músculo capta a glicose?',
  resp:'A glicose alta libera <b>insulina</b>, que desencadeia a inserção de <b>GLUT4</b> na membrana do músculo (e adiposo); a glicose entra, repõe o glicogênio e a gliconeogênese hepática é freada (PEP-carboxicinase ↓).',
  vias:['Insulina','GLUT4','Glicogênio'],sl:[['a7',52],['a12',18],['a12',25]],v:['vrv4','vrv3'],pega:'GLUT4 depende de insulina; o hepatócito usa GLUT1/GLUT2.',extra:'🟡 Quantidade e horário da refeição: fora da matéria.'},
 {id:'c4',ico:'🌅',t:'Treino em jejum',sit:'Alguém treina de manhã sem comer desde a noite anterior.',perg:'Que hormônio predomina e o que acontece no adiposo e no fígado?',
  resp:'<b>Glucagon</b> (glicose baixa) → cAMP → PKA → abre a gotícula para as lipases → AG para os músculos. O fígado libera glicose do glicogênio (glicose-6-fosfatase) e intensifica a gliconeogênese (PEP-carboxicinase ↑).',
  vias:['Glucagon','Lipólise','Gliconeogênese'],sl:[['a11',7],['a7',44],['a12',25]],v:['vrv4'],pega:'Quem libera glicose para o sangue é o fígado (glicose-6-fosfatase).',extra:'🟡 Se treinar em jejum é melhor ou pior: fora da matéria.'},
 {id:'c5',ico:'🌙',t:'Jejum prolongado',sit:'Uma pessoa fica dias sem comer.',perg:'De onde vem a glicose do cérebro e por que surgem corpos cetônicos?',
  resp:'Glicogênio hepático acaba; a gliconeogênese usa principalmente <b>aminoácidos</b> (proteína muscular), lactato e glicerol. A gliconeogênese consome o <b>OAA</b>; o acetil-CoA da β-oxidação não entra no ciclo e vira <b>corpos cetônicos</b>. Enzimas do ciclo da ureia aumentam.',
  vias:['Gliconeogênese','Corpos cetônicos','Ciclo da ureia'],sl:[['a12',2],['a12',26],['a11',22],['a10',24]],v:['vrv5'],pega:'Ácido graxo não vira glicose (acetil-CoA → PDH irreversível); o glicerol do TAG vira.'},
 {id:'c6',ico:'🍝',t:'Macarrão antes × depois',sit:'Comparar comer macarrão algumas horas antes do treino e logo depois dele.',perg:'Qual o papel do glicogênio do fígado e do músculo nos dois momentos?',
  resp:'Antes: a insulina favorece a captação e o armazenamento de glicose como <b>glicogênio</b> (fígado e músculo). No treino, o músculo usa o próprio glicogênio e o fígado mantém a glicemia. Depois: insulina + GLUT4 repõem o glicogênio muscular.',
  vias:['Glicogênio','Insulina','GLUT4'],sl:[['a7',40],['a7',44],['a7',52]],v:['vrv3'],pega:'Só o fígado libera glicose livre (glicose-6-fosfatase, a7 s44).',extra:'🟡 Timing de refeições: contexto fora do slide.'},
 {id:'c7',ico:'💉',t:'Diabetes tipo 1 e exercício',sit:'Pessoa com DM1, sem insulina adequada, tenta treinar.',perg:'Por que a glicose sobe no sangue e corpos cetônicos podem aparecer?',
  resp:'Sem insulina não há inserção de <b>GLUT4</b>: músculo e adiposo captam pouca glicose. O metabolismo se comporta como em jejum: AG → acetil-CoA, intermediários do ciclo desviados para a gliconeogênese → <b>corpos cetônicos</b> além do que os tecidos oxidam (↓ pH); proteínas também viram combustível.',
  vias:['GLUT4','Corpos cetônicos','Gliconeogênese'],sl:[['a7',52],['a11',22],['a10',2]],v:['vrv6'],pega:'"Muita glicose no sangue" e "célula sem glicose" acontecem ao mesmo tempo no DM1.',extra:'🟡 Conduta no exercício: com orientação médica — fora da matéria.'},
 {id:'c8',ico:'🥩',t:'Dieta hiperproteica',sit:'Um aluno come muita proteína e pouco carboidrato.',perg:'O excesso de aminoácidos é armazenado? O que acontece com o nitrogênio?',
  resp:'Aminoácidos em excesso <b>não são armazenados</b>: os esqueletos de carbono viram combustível e o nitrogênio vai para a <b>ureia</b>. Dietas basicamente proteicas aumentam a síntese das quatro enzimas do ciclo da ureia e da carbamoil-fosfato-sintetase I. BCAA são metabolizados no músculo.',
  vias:['Ciclo da ureia','Transaminação','BCAA'],sl:[['a10',2],['a10',24],['a10',11]],v:['vrv5'],pega:'BCAA: sem aminotransferases no fígado → músculo, rins e cérebro.'},
 {id:'c9',ico:'🩺',t:'TGO/TGP alteradas',sit:'Um exame mostra TGO e TGP altas no sangue.',perg:'O que essas enzimas fazem e por que servem de marcador?',
  resp:'São <b>transaminases</b> (aminotransferases): AST/TGO (aspartato ⇄ oxaloacetato) e ALT/TGP (alanina ⇄ piruvato), passando o grupo amino ao α-cetoglutarato → glutamato. Como ficam dentro das células, aparecem no sangue em <b>lesão tecidual</b>.',
  vias:['Transaminação','PLP'],sl:[['a10',36],['a10',37]],v:['vrv7'],pega:'TGO = AST (oxaloacetato); TGP = ALT (piruvato). Não troque!'},
 {id:'c10',ico:'🥶',t:'Frio e tecido adiposo marrom',sit:'Exposição ao frio.',perg:'Como o TAM gera calor?',
  resp:'A <b>termogenina</b> (proteína desacopladora) deixa os H⁺ voltarem à matriz sem passar pela ATP-sintase: o gradiente é dissipado como <b>calor</b> em vez de virar ATP.',
  vias:['Cadeia respiratória','ATP-sintase','Termogenina'],sl:[['a9',26]],v:['vrv8'],pega:'No TAM a cadeia continua funcionando (consome O₂), mas forma menos ATP.'},
 {id:'c11',ico:'😮‍💨',t:'Falta de O₂',sit:'Em altitude ou esforço máximo falta O₂ no músculo.',perg:'O que acontece com a cadeia, o ciclo e a glicólise?',
  resp:'Sem O₂ (aceptor final no complexo IV) a <b>cadeia para</b>; NADH acumula → inibe PDH, citrato-sintase e α-cetoglutarato-desidrogenase → ciclo freia. A glicólise segue graças à <b>fermentação lática</b> (regenera NAD⁺), com só 2 ATP por glicose.',
  vias:['Cadeia','Ciclo de Krebs','Fermentação'],sl:[['a9',15],['a8',26],['a8',28],['a7',55]],v:['vrv8'],pega:'Nenhuma etapa do ciclo usa O₂, mas o ciclo depende do O₂ para ter NAD⁺.'},
 {id:'c12',ico:'🔒',t:'Glicogênio do fígado × do músculo',sit:'Por que o fígado mantém a glicemia e o músculo não?',perg:'Compare os dois estoques.',
  resp:'Ambos degradam glicogênio pela <b>glicogênio-fosforilase</b> → glicose-1-P → glicose-6-P. No <b>fígado</b>, a glicose-6-fosfatase remove o fosfato e a glicose vai para o sangue (a7 s44). O músculo usa a glicose-6-P na própria glicólise.',
  vias:['Glicogênio','Glicose-6-fosfatase'],sl:[['a7',40],['a7',42],['a7',44]],v:['vrv3'],pega:'No slide (a7 s44), a glicose-6-fosfatase aparece no fígado; o músculo usa a glicose-6-P na própria glicólise.'}
],

/* ------------------------------------------------------------------ */
/* Simulador "E se…?"                                                   */
/* ------------------------------------------------------------------ */
vias:['Glicólise','Fermentação lática','PDH + ciclo de Krebs','Cadeia + ATP-sintase','Gliconeogênese','β-oxidação','Síntese de AG','Corpos cetônicos','Ciclo da ureia / proteólise'],
sim:[
 {id:'o2',ico:'😮‍💨',t:'Falta de O₂',intro:'O O₂ é o aceptor final de elétrons no complexo IV.',
  ef:{'Cadeia + ATP-sintase':['⏸','Sem aceptor final, os elétrons param e o gradiente não se forma (a9 s15).'],'PDH + ciclo de Krebs':['↓','NADH acumula e inibe PDH, citrato-sintase e α-KG-desidrogenase (a8 s26, s28).'],'Glicólise':['↑','Continua como fonte de ATP rápido, desde que haja NAD⁺.'],'Fermentação lática':['↑','Regenera NAD⁺ (a7 s55).'],'β-oxidação':['↓','Depende de NAD⁺/FAD reoxidados pela cadeia.'],'Gliconeogênese':['↑','No fígado, o lactato vira glicose (Cori, a12 s12).']},
  res:'Rende só 2 ATP por glicose (em vez de 30–32).'},
 {id:'atp',ico:'🔋',t:'ATP alto',intro:'Célula bem suprida de energia.',
  ef:{'Glicólise':['↓','ATP (e citrato) inibem a PFK-1: menor afinidade pela frutose-6-P (a12 s20, s21; a7 s20).'],'PDH + ciclo de Krebs':['↓','ATP/ADP alto inibe a PDH; ATP inibe citrato-sintase e isocitrato-desidrogenase (a8 s26, s28).'],'Gliconeogênese':['↑','Com AMP baixo a FBPase-1 não é inibida: há energia para fazer glicose (a12 s20).'],'Síntese de AG':['↑','Acetil-CoA e ATP altos na mitocôndria → citrato vai ao citosol e ativa a ACC (a11 s37).']},
  res:'Energia sobrando: frear o catabolismo e armazenar.'},
 {id:'amp',ico:'🪫',t:'AMP alto',intro:'Sinal de energia baixa (ex.: contração vigorosa).',
  ef:{'Glicólise':['↑','AMP ativa a PFK-1 (a12 s20); ↓ATP/↑AMP aumentam a transcrição da hexocinase IV (a12 s19).'],'Gliconeogênese':['↓','AMP inibe a FBPase-1: não gastar ATP fazendo glicose (a12 s20).'],'PDH + ciclo de Krebs':['↑','Razão ATP/ADP baixa libera a PDH e o ciclo (a8 s26).']},
  res:'Energia baixa: acelera a quebra da glicose.'},
 {id:'jejum',ico:'🌙',t:'Jejum prolongado',intro:'Glucagon alto, insulina baixa, glicogênio hepático esgotado.',
  ef:{'Gliconeogênese':['↑','PEP-carboxicinase ↑ (transcrição), glicose-6-fosfatase ↑ (a12 s19, s25); fonte de C: principalmente aminoácidos (a12 s26).'],'β-oxidação':['↑','PKA → lipases (a11 s7); ACC inativa → malonil-CoA baixo → CAT I livre (a11 s38).'],'Corpos cetônicos':['↑','OAA desviado para a gliconeogênese; acetil-CoA → corpos cetônicos (a11 s22).'],'Ciclo da ureia / proteólise':['↑','Degradação de proteína muscular; ↑ enzimas do ciclo da ureia (a10 s24).'],'Glicólise':['↓','Glucagon → F2,6BP ↓ no fígado (a12 s23).'],'Síntese de AG':['↓','ACC inativada (a11 s38).']},
  res:'Poupar glicose para o cérebro (120 g/dia) e usar gordura e proteína.'},
 {id:'cadeia',ico:'⛔',t:'Bloqueio da cadeia',intro:'Algo impede os elétrons de chegarem ao O₂.',
  ef:{'Cadeia + ATP-sintase':['⏸','Sem fluxo de elétrons não há bombeamento de H⁺ nem ATP pela ATP-sintase (a9 s18).'],'PDH + ciclo de Krebs':['↓','NADH não é reoxidado e inibe as desidrogenases (a8 s28).'],'β-oxidação':['↓','Sem NAD⁺/FAD reoxidados.'],'Fermentação lática':['↑','Única forma de regenerar NAD⁺ para a glicólise.'],'Glicólise':['↑','Fonte restante de ATP (2 por glicose).']},
  res:'Mesmo efeito da falta de O₂. (Inibidores específicos da cadeia não estão nos slides.)'},
 {id:'ins',ico:'🍽️',t:'Insulina alta',intro:'Logo após uma refeição.',
  ef:{'Glicólise':['↑','GLUT4 na membrana (a7 s52); PFK-2 ativa → F2,6BP ↑ (a12 s23).'],'Gliconeogênese':['↓','PEP-carboxicinase ↓ (a12 s25); insulina inibe a gliconeogênese (a12 s26).'],'Síntese de AG':['↑','ACC ativa → malonil-CoA (a11 s38).'],'β-oxidação':['↓','Malonil-CoA inibe a CAT I (a11 s38).'],'Corpos cetônicos':['↓','Sem desvio do OAA nem excesso de acetil-CoA.']},
  res:'Guardar: glicogênio e TAG.'},
 {id:'glu',ico:'🍽️❌',t:'Glucagon alto',intro:'Glicose baixa no sangue.',
  ef:{'Gliconeogênese':['↑','PEP-carboxicinase ↑ e glicose-6-fosfatase ↑ (a12 s19, s25); F2,6BP ↓ libera a FBPase-1 (a12 s23).'],'Glicólise':['↓','F2,6BP ↓ no fígado (a12 s23).'],'β-oxidação':['↑','cAMP → PKA → lipases (a11 s7); ACC inativa (a11 s38).'],'Síntese de AG':['↓','PKA inativa a ACC (a11 s38).'],'Corpos cetônicos':['↑','Se prolongado (a11 s22).']},
  res:'Liberar: glicose do fígado e AG do adiposo.'}
],

/* ------------------------------------------------------------------ */
/* Tradutor de nomes de enzimas                                          */
/* ------------------------------------------------------------------ */
tradutor:[
 {suf:'-cinase (quinase)',sig:'Transfere um fosfato do <b>ATP</b> (ou outro NTP) para o substrato.',ex:['Hexocinase (glicose → glicose-6-P)','Fosfofrutocinase-1 (PFK-1)','PEP-carboxicinase (usa GTP)','PKA: proteína-cinase dependente de cAMP'],pega:'Cinase põe fosfato usando ATP; fosfatase tira fosfato com água.'},
 {suf:'-fosfatase',sig:'Remove um fosfato por <b>hidrólise</b> (libera Pᵢ, sem formar ATP).',ex:['Glicose-6-fosfatase (fígado)','Frutose-1,6-bifosfatase-1 (FBPase-1)','FBPase-2'],pega:'As fosfatases da gliconeogênese contornam as cinases irreversíveis da glicólise.'},
 {suf:'-fosforilase',sig:'Quebra uma ligação usando <b>fosfato inorgânico</b> (fosforólise).',ex:['Glicogênio-fosforilase → glicose-1-P','Amido-fosforilase (vegetais)'],pega:'Fosforilase ≠ fosfatase: a fosforilase ADICIONA Pᵢ ao quebrar.'},
 {suf:'-desidrogenase',sig:'Oxida o substrato retirando hidrogênios/elétrons para NAD⁺, NADP⁺ ou FAD.',ex:['Lactato-desidrogenase','Isocitrato-desidrogenase','Succinato-desidrogenase (complexo II)','Glicose-6-fosfato-desidrogenase (G6PD)'],pega:'Desidrogenase gera NADH/FADH₂ (ou NADPH na G6PD).'},
 {suf:'-isomerase',sig:'Converte o substrato em um <b>isômero</b> (mesma fórmula, outro arranjo).',ex:['Fosfo-hexose-isomerase (G6P → F6P)','Triose-fosfato-isomerase (DHAP → G3P)'],pega:'Isomerase não adiciona nem retira nada.'},
 {suf:'-mutase',sig:'Muda a <b>posição</b> de um grupo dentro da mesma molécula.',ex:['Fosfoglicomutase (glicose-1-P → glicose-6-P)','Fosfoglicerato-mutase (3-PG → 2-PG)'],pega:'Mutase é um tipo de isomerase que "muda o fosfato de lugar".'},
 {suf:'-sintase × -sintetase',sig:'<b>Sintase</b>: condensação sem gasto direto de NTP. <b>Sintetase</b>: síntese acoplada à quebra de ATP/NTP (regra geral de nomenclatura).',ex:['Citrato-sintase (acetil-CoA + OAA)','Ácido graxo sintase','Carbamoil-fosfato-sintetase I (gasta 2 ATP)','Acil-CoA-sintetase (ATP → AMP + PPᵢ)'],pega:'Succinil-CoA-sintetase recebe o nome pela reação inversa: no ciclo ela FORMA GTP/ATP.'},
 {suf:'-liase',sig:'Quebra (ou forma) ligações sem hidrólise e sem oxirredução.',ex:['Aldolase (F1,6BP → DHAP + G3P)','Citrato-liase (citrato → acetil-CoA + OAA no citosol)','HMG-CoA-liase (→ acetoacetato)','Argininossuccinato-liase'],pega:'Liase quebra sem usar água — não confundir com hidrolase.'},
 {suf:'-carboxilase',sig:'Adiciona CO₂ (bicarbonato); muitas usam <b>biotina</b>.',ex:['Piruvato-carboxilase (piruvato → OAA)','Acetil-CoA-carboxilase (→ malonil-CoA)'],pega:'Carboxilase (põe CO₂) × descarboxilase (tira CO₂, ex.: piruvato-descarboxilase na fermentação alcoólica).'},
 {suf:'-aminotransferase (transaminase)',sig:'Transfere o grupo <b>α-amino</b> de um aminoácido para um α-cetoácido; coenzima <b>PLP</b>.',ex:['AST/TGO (aspartato ⇄ oxaloacetato)','ALT/TGP (alanina ⇄ piruvato)'],pega:'O aceptor mais comum é o α-cetoglutarato, que vira glutamato.'},
 {suf:'-hidroxilase',sig:'Adiciona um grupo –OH usando O₂ (um átomo vai ao substrato, o outro forma H₂O).',ex:['Fenilalanina-hidroxilase (Phe → Tyr)'],pega:'Defeito na fenilalanina-hidroxilase = fenilcetonúria (a10 s31–32).'}
]
};

/* ------------------------------------------------------------------ */
/* 8 vídeos                                                             */
/* ------------------------------------------------------------------ */
var EXTRA='🟡 Extra da vida real · fora do slide';
var V=[];

V.push({id:'vrv1',provas:[2,3],titulo:'🏃 Vida real 1 · Tiro curto × prova longa: de onde vem o ATP do músculo?',slides:'Aulas 7, 8, 9 e 11',
liga:[['a7','Fermentação lática'],['a8','30–32 ATP e Ca²⁺'],['a9','Lançadeira do glicerol-3-fosfato'],['a11','Músculo em repouso usa TAG']],
resumo:'Num <b>tiro curto</b>, o músculo depende da glicólise rápida; a <b>fermentação lática</b> regenera o NAD⁺ (a7 s55) e é energia auxiliar em vertebrados de médio e grande porte (a7 s56). Numa <b>prova longa</b>, o metabolismo aeróbio (ciclo + cadeia) rende 30–32 ATP por glicose (a8 s5); no músculo esquelético a lançadeira do glicerol-3-fosfato dá <b>30 ATP</b> (a9 s23). Em repouso, o músculo tira > 50% da energia de TAG (a11 s2). O Ca²⁺ da contração modula PDH e ciclo (a8 s26). 🟡 Fora do slide: sistema ATP-CP nos primeiros segundos e a relação intensidade × gordura/carboidrato.',
mapa:{c:'ATP no músculo',r:[['Tiro curto',['Glicólise rápida','Fermentação lática regenera NAD⁺']],['Prova longa',['Ciclo + cadeia: 30 ATP (glicerol-3-P)','AG pela β-oxidação']],['Sinais',['Ca²⁺ modula PDH e ciclo','↑AMP ativa PFK-1']],['🟡 Fora do slide',['ATP-CP','Intensidade × combustível']]]},
cenas:[
{card:{tag:'Vida real 1 · EFI',t:'De onde vem o ATP do músculo?',cols:[['⚡ Tiro curto (segundos)',[['Glicólise rápida no citosol',0],['Fermentação lática regenera NAD⁺',1]]],['🚴 Prova longa (minutos–horas)',[['Ciclo + cadeia: 30–32 ATP por glicose',2],['Ácidos graxos ganham espaço',3]]]],foot:'Regra do curso: tudo o que está em verde é slide; o que estiver em amarelo é contexto.'},
 pts:['Glicólise rápida','Fermentação lática','Aeróbio: 30–32 ATP','Ácidos graxos'],
 f:[T('Vamos levar a bioquímica para a pista. De onde vem o ATP do músculo num tiro curto e numa prova longa?',-1),T('No tiro curto, a glicólise no citosol entrega ATP rápido.',0),T('E a fermentação lática regenera o NAD⁺ para a glicólise não parar.',1),T('Na prova longa, o metabolismo aeróbio, com ciclo e cadeia, chega a 30 a 32 ATP por glicose.',2),T('E os ácidos graxos passam a ser combustível importante.',3)]},
{card:{tag:EXTRA,tone:'warn',t:'Sistema ATP-CP (fosfocreatina)',bul:[['Nos primeiros segundos de esforço máximo, a fosfocreatina regenera ATP rapidamente.',0],['Não aparece nos slides de BQI 103: é fisiologia do exercício.',1],['Na prova de Bioquímica, use: glicólise + fermentação lática.',2]],foot:'Contexto para a vida real, não conteúdo cobrado.'},
 pts:['Fosfocreatina','Fora do slide','Na prova: glicólise'],
 f:[T('Um parêntese da educação física, fora do slide.',-1),T('Nos primeiros segundos de um esforço máximo, a fosfocreatina regenera ATP muito rápido.',0),T('Isso não aparece nos slides de Bioquímica Um; é fisiologia do exercício.',1),T('Na prova, a resposta esperada é glicólise com fermentação lática.',2)]},
R('a7v8#2',{pre:[T('Agora sim, o que está no slide. A fermentação lática acontece no tecido muscular.',-1)]}),
R('a7v8#3'),
R('a7v10#3'),
R('a8v1#3',{pre:[T('Quando há oxigênio e tempo, o rendimento é outro.',-1)]}),
R('a9v5#0'),
R('a9v5#3',{add:[T('Guarde: no músculo esquelético, a conta fecha em 30 ATP por glicose.',-1)]}),
R('a11v1#0',{pre:[T('E a gordura? Este slide mostra quem vive de triacilgliceróis.',-1)]}),
R('a8v6#0',{add:[T('Na contração, o cálcio sobe e ajuda a acelerar a piruvato-desidrogenase e o ciclo nos músculos dos vertebrados.',-1)]}),
{card:{tag:EXTRA,tone:'warn',t:'Intensidade × gordura / carboidrato',bul:[['Esforço mais intenso → mais carboidrato (glicólise rápida).',0],['Leve/moderado e longo → gordura ganha espaço.',1],['No slide: músculo em repouso usa > 50% de TAG (a11 s2); fermentação é energia auxiliar (a7 s56).',2]],foot:'A proporção exata é fisiologia, fora da matéria de BQI 103.'},
 pts:['Intenso → carboidrato','Moderado → gordura','Base no slide'],
 f:[T('Outro contexto fora do slide: a intensidade muda o combustível.',-1),T('Quanto mais intenso, mais carboidrato e glicólise rápida.',0),T('Em ritmo leve a moderado e longo, a gordura ganha espaço.',1),T('O que está no slide é a base disso: em repouso o músculo usa mais de cinquenta por cento de triacilgliceróis, e a fermentação é energia auxiliar.',2)]},
{card:{tag:'Resumo · vida real 1',t:'Tiro curto × prova longa',bul:[['Tiro: glicólise + fermentação lática (regenera NAD⁺) — a7 s55–56',0],['Longa: ciclo + cadeia; músculo = glicerol-3-P → 30 ATP — a9 s23',1],['Repouso: > 50% da energia vem de TAG — a11 s2',2],['Ca²⁺ modula PDH e ciclo no músculo — a8 s26',3],['🟡 ATP-CP e intensidade × combustível: fora do slide',4]]},
 pts:['Tiro','Longa: 30 ATP','Repouso: TAG','Ca²⁺','Fora do slide'],
 f:[T('Resumo. No tiro, glicólise e fermentação lática, que regenera o NAD⁺.',0),T('Na prova longa, ciclo e cadeia; no músculo esquelético, lançadeira do glicerol três fosfato e 30 ATP.',1),T('Em repouso, mais da metade da energia vem de triacilgliceróis.',2),T('O cálcio modula a piruvato-desidrogenase e o ciclo no músculo.',3),T('E lembre: sistema ATP-CP e intensidade versus combustível são contexto, fora do slide.',4)]}
]});

V.push({id:'vrv2',provas:[3],titulo:'🔁 Vida real 2 · Ciclo de Cori e glicose-alanina: músculo e fígado em equipe',slides:'Aulas 7, 10 e 12',
liga:[['a7','Fermentação lática'],['a10','Ciclo da glicose-alanina'],['a12','Ciclo de Cori e gliconeogênese']],
resumo:'Na contração vigorosa, o músculo faz <b>lactato</b> (anaerobiose) e usa aminoácidos (a12 s12). O lactato vai ao fígado, que refaz glicose pela gliconeogênese, gastando ATP; a glicose volta ao músculo — <b>ciclo de Cori</b>. No <b>ciclo da glicose-alanina</b>, o NH₄⁺ é coletado no glutamato, que passa o grupo amino ao piruvato → alanina; no fígado, alanina → piruvato → glicose e o N vai para a ureia (a10 s14). Economia de esqueletos de carbono; a reciclagem é tarefa do fígado (a12 s13).',
mapa:{c:'Cori × glicose-alanina',r:[['Cori',['Músculo: glicose → lactato','Fígado: lactato → glicose']],['Glicose-alanina',['Músculo: piruvato + NH₂ → alanina','Fígado: alanina → glicose; N → ureia']],['Quem paga',['Fígado gasta ATP/GTP','Músculo ganha tempo']]]},
cenas:[
{card:{tag:'Vida real 2 · EFI',t:'Músculo e fígado trabalhando em equipe',flow:[['Músculo: glicose → lactato',0],['Sangue',1],['Fígado: lactato → glicose',2],['Glicose volta ao músculo',3]],foot:'Mesmo raciocínio vale para a alanina, que leva também o nitrogênio.'},
 pts:['Músculo faz lactato','Sangue','Fígado refaz glicose','Volta ao músculo'],
 f:[T('Depois de um tiro, para onde vai o lactato? Músculo e fígado trabalham em equipe.',-1),T('O músculo transforma glicose em lactato na contração vigorosa.',0),T('O lactato sai para o sangue,',1),T('e o fígado o transforma de volta em glicose.',2),T('A glicose volta ao músculo. Esse é o ciclo de Cori.',3)]},
R('a12v4#1'),
R('a7v8#2',{pre:[T('Lembre de onde vem o lactato: da lactato-desidrogenase.',-1)]}),
R('a12v3#1',{pre:[T('Mas refazer glicose custa caro, e quem paga é o fígado.',-1)]}),
R('a10v3#2',{pre:[T('Agora o primo do Cori, que carrega também nitrogênio.',-1)]}),
R('a12v4#2'),
R('a12v1#0',{add:[T('Por isso a gliconeogênese é tarefa do fígado: ele abastece quem depende de glicose.',-1)]}),
{card:{tag:'Comparação',t:'Cori × glicose-alanina',cols:[['🔁 Ciclo de Cori',[['Leva: lactato (carbono)',0],['Origem: fermentação lática',1],['Fígado: lactato → glicose',2]]],['🚚 Glicose-alanina',[['Leva: alanina (carbono + nitrogênio)',3],['Origem: NH₄⁺ → glutamato → piruvato',4],['Fígado: glicose + N → ureia',5]]]],foot:'Os dois economizam esqueletos de carbono; a reciclagem é tarefa do fígado (a12 s13).'},
 pts:['Cori: lactato','Fermentação','Fígado: glicose','Alanina: C + N','Glutamato → piruvato','N → ureia'],
 f:[T('Comparando. O ciclo de Cori leva lactato, ou seja, só carbono.',0),T('O lactato vem da fermentação lática.',1),T('No fígado, vira glicose.',2),T('O ciclo da glicose-alanina leva alanina: carbono e nitrogênio juntos.',3),T('O amônio é coletado no glutamato, que passa o grupo amino ao piruvato.',4),T('No fígado, o carbono vira glicose e o nitrogênio vai para a ureia.',5)]},
{card:{tag:'Resumo · vida real 2',t:'O que escrever na prova',bul:[['Contração vigorosa: anaerobiose → lactato; uso de aminoácidos (a12 s12)',0],['Fígado: lactato → glicose (gliconeogênese, gasta ATP/GTP)',1],['Alanina leva o N do músculo; fígado → ureia (a10 s14)',2],['Economia de esqueletos de carbono; reciclagem no fígado (a12 s13)',3]]},
 pts:['Lactato','Gliconeogênese','Alanina → ureia','Economia de C'],
 f:[T('Resumo. Na contração vigorosa, anaerobiose e lactato, e uso de aminoácidos.',0),T('O fígado refaz glicose pela gliconeogênese, gastando ATP e GTP.',1),T('A alanina leva o nitrogênio do músculo; no fígado ele vira ureia.',2),T('Os dois ciclos economizam esqueletos de carbono, e a reciclagem é tarefa do fígado.',3)]}
]});

V.push({id:'vrv3',provas:[2,3],titulo:'🍝 Vida real 3 · Glicogênio do fígado × do músculo e as hexocinases',slides:'Aulas 7 e 12',
liga:[['a7','Glicogênio, glicose-6-fosfatase, HK I × IV, GLUT4'],['a12','Regulação da hexocinase IV e da glicose-6-fosfatase']],
resumo:'Glicogênio endógeno fica no <b>fígado</b> e nos músculos, em menor quantidade (a7 s40). A glicogênio-fosforilase faz fosforólise → glicose-1-P → glicose-6-P (a7 s42). No fígado, a <b>glicose-6-fosfatase</b> libera glicose para o sangue (a7 s44), regulada por transcrição: glicose baixa e glucagon a aumentam (a12 s19). HK I (músculo, cérebro) tem menor Km; HK IV (fígado, pâncreas) — sua transcrição aumenta com ↓ATP, ↑AMP e contração vigorosa (a7 s14; a12 s19). 🟡 A frase "glicogênio muscular fica preso no músculo" é a explicação clássica, fora do slide.',
mapa:{c:'Glicogênio',r:[['Onde',['Fígado (mais)','Músculo (menor quantidade)']],['Degradação',['Fosforólise → glicose-1-P','Fosfoglicomutase → G6P']],['Fígado',['Glicose-6-fosfatase → sangue','↑ por glucagon']],['Hexocinases',['HK I: músculo/cérebro, menor Km','HK IV: fígado/pâncreas']]]},
cenas:[
{card:{tag:'Vida real 3 · EFI',t:'Dois estoques de glicogênio, dois destinos',cols:[['🟤 Fígado',[['Guarda glicogênio',0],['Libera glicose para o sangue',1]]],['💪 Músculo',[['Guarda menos glicogênio',2],['Usa a glicose-6-P na própria glicólise',3]]]]},
 pts:['Fígado guarda','Fígado libera','Músculo guarda menos','Músculo usa'],
 f:[T('Você comeu macarrão. Para onde vai essa glicose, e quem pode devolvê-la ao sangue?',-1),T('O fígado guarda glicogênio,',0),T('e pode liberar glicose para o sangue.',1),T('O músculo também guarda, em menor quantidade,',2),T('mas usa a glicose-6-fosfato na própria glicólise.',3)]},
R('a7v6#1'),R('a7v6#2'),
R('a7v6#4',{add:[T('Essa é a chave: a glicose-6-fosfatase do fígado é quem entrega glicose livre ao sangue.',-1)]}),
R('a7v2#5'),
R('a12v5#3'),
{card:{tag:EXTRA,tone:'warn',t:'O glicogênio muscular fica "preso" no músculo?',bul:[['O slide a7 s44 mostra a glicose-6-fosfatase no fígado.',0],['Explicação clássica: o músculo não libera glicose livre e usa o próprio glicogênio.',1],['Na prova, responda a partir do slide: a enzima mostrada é a do fígado.',2]]},
 pts:['a7 s44: fígado','Explicação clássica','Na prova'],
 f:[T('Atenção a um ponto que fica fora do slide.',-1),T('O slide mostra a glicose-6-fosfatase no fígado.',0),T('A explicação clássica é que o músculo não libera glicose livre e usa o próprio glicogênio.',1),T('Na prova, responda a partir do slide: a enzima mostrada é a do fígado.',2)]},
R('a12v4#1',{pre:[T('Depois do treino, o ciclo de Cori também ajuda a repor o glicogênio muscular.',-1)]}),
R('a7v7#4',{pre:[T('E depois da refeição, a insulina abre a porta do músculo.',-1)]}),
{card:{tag:'Resumo · vida real 3',t:'Fígado × músculo',bul:[['Glicogênio: fígado e músculo (menor quantidade) — a7 s40',0],['Fosforólise → glicose-1-P → glicose-6-P — a7 s42',1],['Fígado: glicose-6-fosfatase → glicose no sangue — a7 s44',2],['HK I (músculo, cérebro) menor Km; HK IV (fígado, pâncreas) — a7 s14',3],['↓ATP, ↑AMP, contração → ↑ HK IV; glucagon → ↑ glicose-6-fosfatase — a12 s19',4]]},
 pts:['Onde','Fosforólise','Glicose-6-fosfatase','HK I × IV','Transcrição'],
 f:[T('Resumo. O glicogênio fica no fígado e, em menor quantidade, no músculo.',0),T('A fosforólise libera glicose-1-fosfato, que vira glicose-6-fosfato.',1),T('No fígado, a glicose-6-fosfatase entrega glicose ao sangue.',2),T('A hexocinase um, do músculo e cérebro, tem menor Km; a quatro fica no fígado e pâncreas.',3),T('E energia baixa aumenta a transcrição da hexocinase quatro, enquanto o glucagon aumenta a da glicose-6-fosfatase.',4)]}
]});

V.push({id:'vrv4',provas:[2,3],titulo:'⚖️ Vida real 4 · Insulina × glucagon: alimentado e jejum',slides:'Aulas 7, 11 e 12',
liga:[['a7','GLUT4'],['a11','Glucagon → PKA → lipases; ACC e malonil-CoA'],['a12','PFK-2/F2,6BP, PEP-carboxicinase, glicose-6-fosfatase']],
resumo:'Glicose alta → <b>insulina</b>; glicose baixa → <b>glucagon</b> (a12 s18). Insulina: GLUT4 na membrana (a7 s52), PFK-2 → F2,6BP ↑ → glicólise (a12 s23), PEP-carboxicinase ↓ (a12 s25), ACC ativa → malonil-CoA ⊣ CAT I (a11 s38). Glucagon: FBPase-2 → F2,6BP ↓ → gliconeogênese; PEP-carboxicinase e glicose-6-fosfatase ↑ (a12 s19, s25); cAMP → PKA → lipases (a11 s7); ACC inativa → β-oxidação. 🟡 Adrenalina: fora do slide.',
mapa:{c:'Insulina × glucagon',r:[['Insulina (alimentado)',['GLUT4','F2,6BP ↑ → glicólise','ACC → malonil-CoA']],['Glucagon (jejum)',['F2,6BP ↓ → gliconeogênese','PEP-carboxicinase e G6Pase ↑','PKA → lipases']],['🟡 Fora do slide',['Adrenalina']]]},
cenas:[
{card:{tag:'Vida real 4 · EFI',t:'Os dois hormônios que comandam o combustível',cols:[['🍽️ Insulina · glicose alta',[['Guardar: glicogênio e TAG',0],['Glicólise ↑, gliconeogênese ↓',1]]],['⏰ Glucagon · glicose baixa',[['Liberar: glicose do fígado e AG do adiposo',2],['Gliconeogênese ↑, β-oxidação ↑',3]]]]},
 pts:['Insulina guarda','Glicólise ↑','Glucagon libera','Gliconeogênese ↑'],
 f:[T('Antes e depois do treino, quem manda no combustível são dois hormônios.',-1),T('A insulina, com glicose alta, manda guardar: glicogênio e triacilgliceróis.',0),T('Ela acelera a glicólise e freia a gliconeogênese.',1),T('O glucagon, com glicose baixa, manda liberar: glicose do fígado e ácidos graxos do adiposo.',2),T('Ele acelera a gliconeogênese e a beta-oxidação.',3)]},
R('a12v5#2'),R('a7v7#4'),R('a12v6#3'),R('a12v7#1'),R('a12v5#3'),
R('a11v2#0',{pre:[T('No treino em jejum, é o glucagon que abre o estoque de gordura.',-1)]}),
R('a11v10#1'),R('a12v7#2'),
{card:{tag:EXTRA,tone:'warn',t:'E a adrenalina?',bul:[['No exercício e no estresse, a adrenalina também mobiliza glicogênio e gordura.',0],['Os slides de BQI 103 tratam de insulina e glucagon.',1],['Na prova, responda com o que está no slide.',2]]},
 pts:['Adrenalina','Slides: insulina e glucagon','Na prova'],
 f:[T('E a adrenalina? Ela também participa no exercício, mobilizando glicogênio e gordura.',0),T('Mas os slides de Bioquímica Um tratam de insulina e glucagon.',1),T('Na prova, responda com o que está no slide.',2)]},
{card:{tag:'Resumo · vida real 4',t:'Insulina × glucagon',bul:[['Glicose alta → insulina; baixa → glucagon — a12 s18',0],['Insulina: GLUT4 (a7 s52), F2,6BP ↑ (a12 s23), PEP-carboxicinase ↓ (a12 s25)',1],['Insulina: ACC → malonil-CoA ⊣ CAT I — a11 s38',2],['Glucagon: F2,6BP ↓, PEP-carboxicinase e G6Pase ↑ — a12 s19, s23, s25',3],['Glucagon: cAMP → PKA → lipases — a11 s7',4]]},
 pts:['Sinais','Insulina: glicose','Insulina: AG','Glucagon: glicose','Glucagon: AG'],
 f:[T('Resumo. Glicose alta libera insulina; glicose baixa, glucagon.',0),T('A insulina coloca GLUT4 na membrana, aumenta a frutose dois seis bifosfato e reduz a PEP-carboxicinase.',1),T('Ela também ativa a acetil-CoA-carboxilase; o malonil-CoA bloqueia a entrada de ácidos graxos na mitocôndria.',2),T('O glucagon faz o contrário no fígado: menos frutose dois seis bifosfato, mais PEP-carboxicinase e glicose-6-fosfatase.',3),T('E no adiposo, AMP cíclico e PKA ativam as lipases.',4)]}
]});

V.push({id:'vrv5',provas:[3],titulo:'⏳ Vida real 5 · Jejum prolongado e dieta hiperproteica: cetonas, cérebro e proteína',slides:'Aulas 10, 11 e 12',
liga:[['a12','Cérebro 120 g/dia; fonte de C: aminoácidos'],['a11','Lipólise e corpos cetônicos'],['a10','Aminoácidos como combustível, ciclo da ureia, BCAA']],
resumo:'O cérebro consome 120 g de glicose/dia (a12 s2). No jejum prolongado, o glucagon mobiliza TAG (a11 s7) e a gliconeogênese usa principalmente <b>aminoácidos</b> (a12 s26): proteínas viram combustível (a10 s2) e as enzimas do ciclo da ureia aumentam (a10 s24). A gliconeogênese consome o OAA; o acetil-CoA vira <b>corpos cetônicos</b> (a11 s20–22). Em dieta hiperproteica, o excesso de aminoácidos não é armazenado: os esqueletos viram combustível e o N vira ureia; BCAA são metabolizados no músculo, rins e cérebro (a10 s11).',
mapa:{c:'Jejum prolongado',r:[['Cérebro',['120 g de glicose/dia']],['Fígado',['Gliconeogênese (aminoácidos)','Corpos cetônicos']],['Músculo',['Proteína → aminoácidos','BCAA no músculo']],['Ureia',['↑ enzimas no jejum e na dieta proteica']]]},
cenas:[
{card:{tag:'Vida real 5 · Jejum',t:'Uma linha do tempo do jejum',flow:[['Alimentado: glicose da dieta',0],['Jejum curto: glicogênio do fígado',1],['Jejum prolongado: aminoácidos → glicose',2],['Corpos cetônicos',3]]},
 pts:['Alimentado','Jejum curto','Jejum prolongado','Corpos cetônicos'],
 f:[T('Vamos seguir o corpo ao longo de um jejum.',-1),T('Alimentado, a glicose vem da dieta.',0),T('No jejum curto, o glicogênio do fígado segura a glicemia.',1),T('No jejum prolongado, o fígado passa a fazer glicose principalmente a partir de aminoácidos.',2),T('E surgem os corpos cetônicos.',3)]},
R('a12v1#0',{pre:[T('Por que o corpo insiste em fazer glicose? Por causa de quem depende dela.',-1)]}),
R('a11v2#0'),R('a11v6#0'),R('a11v6#2'),R('a10v1#0'),R('a10v5#3'),R('a12v7#2'),
R('a10v2#4',{pre:[T('E os famosos BCAA da academia? O slide diz onde eles são metabolizados.',-1)]}),
{card:{tag:'Caso · dieta hiperproteica',t:'Muita proteína, pouco carboidrato',bul:[['Aminoácidos em excesso não são armazenados — a10 s2',0],['Esqueletos de carbono → combustível; N → ureia',1],['Dieta proteica ↑ as enzimas do ciclo da ureia e a CPS I — a10 s24',2],['BCAA: sem aminotransferases no fígado → músculo, rins, cérebro — a10 s11',3]],foot:'🟡 Recomendações de dieta: fora da matéria.'},
 pts:['Não armazena','Esqueleto × N','↑ enzimas da ureia','BCAA'],
 f:[T('Um caso de academia: dieta com muita proteína e pouco carboidrato.',-1),T('Aminoácidos em excesso não são armazenados.',0),T('Os esqueletos de carbono viram combustível e o nitrogênio vira ureia.',1),T('Por isso dietas basicamente proteicas aumentam a síntese das enzimas do ciclo da ureia.',2),T('E os BCAA são metabolizados no músculo, rins e cérebro, porque o fígado não tem as aminotransferases deles.',3)]},
{card:{tag:'Resumo · vida real 5',t:'Jejum prolongado',bul:[['Cérebro: 120 g de glicose/dia — a12 s2',0],['Gliconeogênese: principalmente aminoácidos — a12 s26; a10 s2',1],['OAA desviado → acetil-CoA → corpos cetônicos — a11 s22',2],['↑ enzimas do ciclo da ureia — a10 s24',3],['Corpos cetônicos exportados pelo fígado — a11 s20–22',4]]},
 pts:['Cérebro','Aminoácidos','Corpos cetônicos','Ureia','Exportação'],
 f:[T('Resumo. O cérebro consome cento e vinte gramas de glicose por dia.',0),T('No jejum prolongado, a gliconeogênese usa principalmente aminoácidos.',1),T('O oxaloacetato é desviado e o acetil-CoA vira corpos cetônicos.',2),T('As enzimas do ciclo da ureia aumentam.',3),T('E os corpos cetônicos são exportados pelo fígado para os tecidos.',4)]}
]});

V.push({id:'vrv6',provas:[2,3],titulo:'💉 Vida real 6 · Diabetes tipo 1 e exercício',slides:'Aulas 7, 10, 11 e 12',
liga:[['a7','GLUT4 e diabetes tipo 1'],['a11','Corpos cetônicos no diabetes não tratado'],['a10','Proteínas como combustível'],['a12','Insulina × glucagon']],
resumo:'A insulina desencadeia a inserção de <b>GLUT4</b> no músculo e no adiposo (a7 s52). No DM1 sem tratamento, esses tecidos captam pouca glicose; o fígado segue fazendo glicose (insulina não freia a PEP-carboxicinase, a12 s25). Os AG viram acetil-CoA, que não entra no ciclo porque os intermediários vão para a gliconeogênese → <b>corpos cetônicos</b> além do que os tecidos oxidam, ↓ pH (a11 s22). Proteínas também viram combustível (a10 s2). 🟡 Conduta no exercício: orientação médica, fora da matéria.',
mapa:{c:'DM1',r:[['Sem insulina',['Sem GLUT4 no músculo/adiposo','Glicose alta no sangue']],['Fígado',['Gliconeogênese continua','Corpos cetônicos']],['Consequência',['Acetoacetato ↑, pH ↓','Proteínas como combustível']]]},
cenas:[
{card:{tag:'Vida real 6',t:'Diabetes tipo 1: muita glicose fora, pouca dentro',flow:[['Sem insulina',0],['Sem GLUT4 na membrana',1],['Glicose alta no sangue',2],['Célula "em jejum" → corpos cetônicos',3]]},
 pts:['Sem insulina','Sem GLUT4','Glicose alta','Corpos cetônicos'],
 f:[T('No diabetes tipo um, acontece um paradoxo.',-1),T('Não há insulina suficiente,',0),T('então o GLUT4 não vai para a membrana do músculo e do adiposo.',1),T('A glicose fica alta no sangue,',2),T('mas as células se comportam como se estivessem em jejum, e surgem corpos cetônicos.',3)]},
R('a7v7#4'),R('a12v5#2'),R('a12v7#1'),R('a11v6#2'),R('a11v11#2'),R('a10v1#0'),
{card:{tag:EXTRA,tone:'warn',t:'E o exercício?',bul:[['A bioquímica do slide explica a falta de GLUT4 e os corpos cetônicos.',0],['Ajustes de treino, insulina e alimentação são conduta clínica, com orientação médica.',1],['Nada aqui é orientação de tratamento.',2]]},
 pts:['O que é slide','Conduta clínica','Sem orientação'],
 f:[T('E o exercício? A bioquímica do slide explica a falta de GLUT4 e os corpos cetônicos.',0),T('Ajustes de treino, insulina e alimentação são conduta clínica, com orientação médica.',1),T('Nada aqui é orientação de tratamento.',2)]},
{card:{tag:'Resumo · vida real 6',t:'DM1 na prova',bul:[['Insulina → GLUT4 (músculo, coração, adiposo) — a7 s52',0],['Sem insulina: gliconeogênese não é freada — a12 s25',1],['Intermediários do ciclo → gliconeogênese; acetil-CoA → corpos cetônicos — a11 s22',2],['Acúmulo → acetoacetato ↑ e pH ↓',3],['Proteínas como combustível no diabetes não controlado — a10 s2',4]]},
 pts:['GLUT4','PEP-carboxicinase','Corpos cetônicos','pH ↓','Proteínas'],
 f:[T('Resumo. A insulina coloca o GLUT4 na membrana.',0),T('Sem ela, a gliconeogênese não é freada.',1),T('Os intermediários do ciclo vão para a gliconeogênese, e o acetil-CoA vira corpos cetônicos.',2),T('O acúmulo aumenta o acetoacetato e baixa o pH.',3),T('E as proteínas também viram combustível.',4)]}
]});

V.push({id:'vrv7',provas:[2,3],titulo:'🩺 Vida real 7 · Exames e doenças: TGO/TGP, PKU, G6PD e tumores',slides:'Aulas 7 e 10',
liga:[['a10','Transaminases e fenilcetonúria'],['a7','G6PD/malária e glicólise em tumores']],
resumo:'<b>AST/TGO</b> (aspartato ⇄ oxaloacetato) e <b>ALT/TGP</b> (alanina ⇄ piruvato) servem na avaliação de lesão tecidual (a10 s36–37). <b>PKU</b>: defeito na fenilalanina-hidroxilase; Phe + piruvato → fenilpiruvato acumula; controle rigoroso da dieta (a10 s31–34). <b>G6PD</b>: NADPH mantém a glutationa reduzida; a deficiência protege contra a malária (a7 s64). <b>Tumores</b> em hipóxia: muita captação de glicose, mais enzimas glicolíticas, GLUT1 e GLUT3 (a7 s57).',
mapa:{c:'Clínica no slide',r:[['TGO/TGP',['AST: oxaloacetato','ALT: piruvato']],['PKU',['Fenilalanina-hidroxilase','Dieta']],['G6PD',['NADPH → GSH','Malária']],['Tumores',['Hipóxia','GLUT1, GLUT3']]]},
cenas:[
{card:{tag:'Vida real 7',t:'Quando a bioquímica aparece no exame',cols:[['🩺 Exames',[['TGO/AST e TGP/ALT',0]]],['🧬 Doenças',[['Fenilcetonúria',1],['Deficiência de G6PD',2],['Tumores e glicólise',3]]]]},
 pts:['TGO/TGP','PKU','G6PD','Tumores'],
 f:[T('Quatro situações em que a bioquímica do semestre aparece num exame ou numa doença.',-1),T('As transaminases do exame de sangue,',0),T('a fenilcetonúria,',1),T('a deficiência de G6PD,',2),T('e a glicólise das células tumorais.',3)]},
R('a10v8#0'),R('a10v8#1'),R('a10v7#0'),R('a10v7#2'),R('a10v7#3'),R('a7v9#3'),R('a7v8#4'),
{card:{tag:'Resumo · vida real 7',t:'Clínica que está no slide',bul:[['AST/TGO: aspartato ⇄ oxaloacetato; ALT/TGP: alanina ⇄ piruvato — lesão tecidual',0],['PKU: fenilalanina-hidroxilase; fenilpiruvato na urina; dieta controlada',1],['G6PD: NADPH → GSH; deficiência protege contra malária',2],['Tumores: hipóxia, ↑ captação de glicose, GLUT1 e GLUT3',3]]},
 pts:['Transaminases','PKU','G6PD','Tumores'],
 f:[T('Resumo. A TGO troca aspartato e oxaloacetato; a TGP, alanina e piruvato; ambas indicam lesão tecidual.',0),T('Na fenilcetonúria falha a fenilalanina-hidroxilase, e a prevenção depende da dieta.',1),T('A G6PD fornece NADPH para a glutationa, e sua deficiência protege contra a malária.',2),T('E tumores em hipóxia captam muita glicose, com mais GLUT1 e GLUT3.',3)]}
]});

V.push({id:'vrv8',provas:[2],titulo:'🥶 Vida real 8 · Frio, tecido adiposo marrom e falta de O₂',slides:'Aulas 7, 8 e 9',
liga:[['a9','Termogenina, ATP-sintase e O₂ no complexo IV'],['a8','NADH inibe PDH e ciclo'],['a7','Fermentação lática']],
resumo:'No <b>TAM</b>, a termogenina deixa os H⁺ voltarem à matriz sem passar pela ATP-sintase → <b>calor</b> (a9 s26). Normalmente o retorno dos H⁺ pela ATP-sintase forma ATP (a9 s18). O <b>O₂</b> é o aceptor final no complexo IV (a9 s15): sem ele, a cadeia para, o NADH acumula e inibe PDH, citrato-sintase e α-KG-desidrogenase (a8 s26, s28); a glicólise segue com <b>fermentação lática</b> (a7 s55–56).',
mapa:{c:'Frio × falta de O₂',r:[['TAM',['Termogenina','H⁺ sem ATP-sintase → calor']],['Sem O₂',['Cadeia para','NADH inibe PDH e ciclo']],['Saída',['Fermentação lática','2 ATP por glicose']]]},
cenas:[
{card:{tag:'Vida real 8',t:'Dois "defeitos" úteis da cadeia respiratória',cols:[['🥶 Frio',[['Termogenina desacopla',0],['Energia vira calor',1]]],['😮‍💨 Falta de O₂',[['Cadeia para',2],['Fermentação salva a glicólise',3]]]]},
 pts:['Termogenina','Calor','Cadeia para','Fermentação'],
 f:[T('A cadeia respiratória em duas situações da vida real: frio e falta de oxigênio.',-1),T('No frio, a termogenina desacopla a cadeia,',0),T('e a energia do gradiente vira calor.',1),T('Na falta de oxigênio, a cadeia para,',2),T('e a fermentação lática mantém a glicólise funcionando.',3)]},
R('a9v4#2',{pre:[T('Primeiro, o normal: os prótons voltam pela ATP-sintase.',-1)]}),
R('a9v6#1'),
R('a9v3#4',{pre:[T('Agora, onde entra o oxigênio.',-1)]}),
R('a8v6#2',{pre:[T('Sem oxigênio, o NADH não é reoxidado e se acumula.',-1)]}),
R('a8v6#0'),R('a7v8#2'),R('a7v8#3'),
{card:{tag:'Simulador · E se faltar O₂?',t:'Efeito dominó',flow:[['Sem O₂ no complexo IV',0],['Cadeia para; NADH acumula',1],['PDH e ciclo inibidos',2],['Fermentação regenera NAD⁺',3],['Só 2 ATP por glicose',4]]},
 pts:['Sem O₂','NADH acumula','Ciclo inibido','Fermentação','2 ATP'],
 f:[T('Juntando tudo num efeito dominó.',-1),T('Sem oxigênio no complexo quatro,',0),T('a cadeia para e o NADH se acumula.',1),T('O NADH inibe a piruvato-desidrogenase e o ciclo.',2),T('A fermentação lática regenera o NAD⁺,',3),T('e a célula fica com só dois ATP por glicose.',4)]},
{card:{tag:'Resumo · vida real 8',t:'Frio e falta de O₂',bul:[['TAM: termogenina → H⁺ voltam sem ATP-sintase → calor — a9 s26',0],['O₂: aceptor final no complexo IV — a9 s15',1],['Sem O₂: NADH ↑ inibe PDH, citrato-sintase, α-KG-DH — a8 s26, s28',2],['Fermentação lática regenera NAD⁺ — a7 s55',3]]},
 pts:['TAM','O₂','NADH inibe','Fermentação'],
 f:[T('Resumo. No tecido adiposo marrom, a termogenina deixa os prótons voltarem sem ATP-sintase, gerando calor.',0),T('O oxigênio é o aceptor final no complexo quatro.',1),T('Sem ele, o NADH acumula e inibe a piruvato-desidrogenase e o ciclo.',2),T('E a fermentação lática regenera o NAD⁺.',3)]}
]});

/* ------------------------------------------------------------------ */
/* Questões (q.vida)                                                    */
/* ------------------------------------------------------------------ */
var Q=[
{id:'vq1',v:'vrv1',t:'mc',q:'Num tiro de 100 m, por que o músculo produz lactato?',a:['Para regenerar NAD⁺ e manter a glicólise funcionando','Para produzir mais ATP que a cadeia respiratória','Porque o lactato é a forma de estocar glicose','Para eliminar o nitrogênio dos aminoácidos'],r:0,e:'Aula 7, slide 55: piruvato + NADH → lactato + NAD⁺.'},
{id:'vq2',v:'vrv1',t:'vf',q:'Em vertebrados de médio e grande porte, a fermentação lática é um fornecimento auxiliar de energia.',r:true,e:'Aula 7, slide 56.'},
{id:'vq3',v:'vrv1',t:'mc',q:'Quantos ATP por glicose o músculo esquelético obtém em metabolismo aeróbio, segundo a lançadeira que ele usa?',a:['30 (glicerol-3-fosfato)','32 (malato-aspartato)','2 (glicólise)','38 (lançadeira do citrato)'],r:0,e:'Aula 9, slide 23.'},
{id:'vq4',v:'vrv1',t:'vf',q:'No músculo esquelético em repouso, mais de 50% das necessidades energéticas são supridas por triacilgliceróis.',r:true,e:'Aula 11, slide 2.'},
{id:'vq5',v:'vrv1',t:'vf',q:'O sistema ATP-CP (fosfocreatina) faz parte dos slides de BQI 103 e deve ser citado como via principal do tiro curto na prova.',r:false,e:'Está fora dos slides (🟡 extra). Na prova: glicólise + fermentação lática.'},
{id:'vq6',v:'vrv1',t:'mc',q:'Qual íon é modulador do complexo PDH e do ciclo do ácido cítrico nos músculos dos vertebrados?',a:['Ca²⁺','Na⁺','Cl⁻','Fe³⁺'],r:0,e:'Aula 8, slides 26 e 28.'},
{id:'vq7',v:'vrv2',t:'mc',q:'No ciclo de Cori, qual molécula sai do músculo e qual volta do fígado?',a:['Sai lactato; volta glicose','Sai glicose; volta lactato','Sai alanina; volta ureia','Sai piruvato; volta glicogênio'],r:0,e:'Aula 12, slide 12.'},
{id:'vq8',v:'vrv2',t:'mc',q:'Qual a vantagem do ciclo da glicose-alanina sobre o ciclo de Cori?',a:['Leva também o nitrogênio do músculo para o fígado, onde vira ureia','Produz mais ATP no músculo','Dispensa o fígado','Não usa gliconeogênese'],r:0,e:'Aula 10, slide 14; Aula 12, slide 13.'},
{id:'vq9',v:'vrv2',t:'vf',q:'No ciclo de Cori, quem paga o custo energético da síntese de glicose é o fígado.',r:true,e:'Aula 12, slides 10 e 12: a gliconeogênese gasta 4 ATP, 2 GTP e 2 NADH.'},
{id:'vq10',v:'vrv2',t:'ab',q:'Explique a relação entre fermentação lática, ciclo de Cori e gliconeogênese num atleta após um esforço intenso.',g:'Músculo em anaerobiose → glicólise + <b>fermentação lática</b> (regenera NAD⁺) → lactato no sangue → <b>fígado</b>: lactato → piruvato → glicose (<b>gliconeogênese</b>, gasta ATP/GTP) → glicose volta ao músculo (energia e glicogênio) = <b>ciclo de Cori</b>. (Aula 7 s55; Aula 12 s12.)',e:'Aula 7, slide 55; Aula 12, slide 12.'},
{id:'vq11',v:'vrv3',t:'mc',q:'Qual enzima permite ao fígado liberar glicose livre para o sangue?',a:['Glicose-6-fosfatase','Hexocinase I','Glicogênio-fosforilase','Fosfoglicomutase'],r:0,e:'Aula 7, slide 44.'},
{id:'vq12',v:'vrv3',t:'mc',q:'Qual hexocinase tem menor Km (maior afinidade pela glicose) e onde está?',a:['Hexocinase I — músculos e cérebro','Hexocinase IV — fígado e pâncreas','Hexocinase IV — músculos','Hexocinase I — fígado'],r:0,e:'Aula 7, slide 14.'},
{id:'vq13',v:'vrv3',t:'vf',q:'Baixa [ATP], alta [AMP] e contração muscular vigorosa aumentam a transcrição do gene da hexocinase IV.',r:true,e:'Aula 12, slide 19.'},
{id:'vq14',v:'vrv3',t:'mc',q:'Na mobilização do glicogênio, a glicogênio-fosforilase libera:',a:['Glicose-1-fosfato, por fosforólise na extremidade não redutora','Glicose livre, por hidrólise','Glicose-6-fosfato diretamente','Frutose-6-fosfato'],r:0,e:'Aula 7, slide 42.'},
{id:'vq15',v:'vrv4',t:'mc',q:'Após uma refeição rica em carboidrato, o que a insulina faz no músculo esquelético?',a:['Desencadeia a inserção de GLUT4 na membrana','Ativa a glicose-6-fosfatase','Ativa as lipases do tecido adiposo','Aumenta a transcrição da PEP-carboxicinase'],r:0,e:'Aula 7, slide 52.'},
{id:'vq16',v:'vrv4',t:'mc',q:'No jejum, como o glucagon afeta a PEP-carboxicinase?',a:['Aumenta a taxa de transcrição','Inibe por fosforilação','Não tem efeito','Diminui a transcrição'],r:0,e:'Aula 12, slide 25.'},
{id:'vq17',v:'vrv4',t:'vf',q:'O glucagon ativa a PKA, que abre a gotícula de lipídeo para três lipases no tecido adiposo.',r:true,e:'Aula 11, slide 7.'},
{id:'vq18',v:'vrv4',t:'mc',q:'Insulina e glucagon agem sobre a F2,6BP no fígado. Qual alternativa está correta?',a:['Insulina → PFK-2 ativa → F2,6BP ↑ → glicólise','Glucagon → PFK-2 ativa → F2,6BP ↑','Insulina → FBPase-2 ativa → F2,6BP ↓','F2,6BP é intermediário da glicólise'],r:0,e:'Aula 12, slides 22–23.'},
{id:'vq19',v:'vrv5',t:'mc',q:'No jejum prolongado, qual a principal fonte de carbono para a gliconeogênese nos mamíferos?',a:['Aminoácidos','Ácidos graxos','Acetil-CoA','Corpos cetônicos'],r:0,e:'Aula 12, slide 26.'},
{id:'vq20',v:'vrv5',t:'ab',q:'Por que, no jejum prolongado, o fígado produz corpos cetônicos?',g:'A gliconeogênese consome os intermediários do ciclo (<b>oxaloacetato</b>); o acetil-CoA da β-oxidação não consegue entrar no ciclo e segue para a <b>cetogênese</b> (acetoacetato, β-hidroxibutirato, acetona), exportados aos tecidos extra-hepáticos. (Aula 11 s22.)',e:'Aula 11, slides 20–22.'},
{id:'vq21',v:'vrv5',t:'vf',q:'Aminoácidos ingeridos em excesso são armazenados como proteína de reserva.',r:false,e:'Aula 10, slide 2: não são armazenados.'},
{id:'vq22',v:'vrv5',t:'mc',q:'Onde são metabolizados os aminoácidos de cadeia ramificada (BCAA)?',a:['Músculo esquelético, rins e cérebro','Principalmente no fígado','Apenas no intestino','Nos eritrócitos'],r:0,e:'Aula 10, slide 11: ausência de aminotransferases no fígado.'},
{id:'vq23',v:'vrv5',t:'vf',q:'Dietas basicamente proteicas e jejum prolongado aumentam a síntese das enzimas do ciclo da ureia.',r:true,e:'Aula 10, slide 24.'},
{id:'vq24',v:'vrv6',t:'mc',q:'No diabetes tipo 1 não tratado, por que a glicose fica alta no sangue?',a:['Sem insulina, não há inserção de GLUT4 no músculo e no adiposo','O fígado para de fazer gliconeogênese','A hexocinase IV é inibida pelo AMP','Os eritrócitos param de usar glicose'],r:0,e:'Aula 7, slide 52.'},
{id:'vq25',v:'vrv6',t:'vf',q:'No diabetes não tratado, o acúmulo de acetil-CoA leva à formação de corpos cetônicos além do que os tecidos extra-hepáticos conseguem oxidar.',r:true,e:'Aula 11, slide 22.'},
{id:'vq26',v:'vrv7',t:'mc',q:'Qual par está correto?',a:['TGO = AST (aspartato ⇄ oxaloacetato); TGP = ALT (alanina ⇄ piruvato)','TGO = ALT; TGP = AST','TGO transfere grupos fosfato','TGP é uma desidrogenase'],r:0,e:'Aula 10, slides 36–37.'},
{id:'vq27',v:'vrv7',t:'mc',q:'Na fenilcetonúria, qual enzima é defeituosa e qual produto aparece na urina?',a:['Fenilalanina-hidroxilase; fenilpiruvato','Tirosina-aminotransferase; tirosina','Fenilalanina-hidroxilase; ureia','Glutamato-desidrogenase; amônia'],r:0,e:'Aula 10, slides 31–33.'},
{id:'vq28',v:'vrv7',t:'vf',q:'A deficiência de G6PD é mantida pela seleção natural porque oferece proteção contra a malária.',r:true,e:'Aula 7, slide 64.'},
{id:'vq29',v:'vrv7',t:'mc',q:'Células tumorais em hipóxia apresentam:',a:['Alta captação e degradação de glicose, com mais GLUT1 e GLUT3','Baixa glicólise e muita β-oxidação','Ausência de transportadores de glicose','Só ciclo de Krebs'],r:0,e:'Aula 7, slide 57.'},
{id:'vq30',v:'vrv8',t:'mc',q:'Como o tecido adiposo marrom gera calor?',a:['A termogenina deixa os H⁺ voltarem à matriz sem passar pela ATP-sintase','Queimando ATP na glicólise','Inibindo o complexo IV','Produzindo lactato'],r:0,e:'Aula 9, slide 26.'},
{id:'vq31',v:'vrv8',t:'ab',q:'Explique o "efeito dominó" da falta de O₂ sobre a cadeia, o ciclo de Krebs e a glicólise.',g:'Sem O₂ (aceptor final no <b>complexo IV</b>) a cadeia para → NADH não é reoxidado → NADH alto inibe <b>PDH</b>, citrato-sintase e α-cetoglutarato-desidrogenase → ciclo freia. A glicólise continua com a <b>fermentação lática</b> regenerando NAD⁺, com só 2 ATP/glicose. (Aula 9 s15; Aula 8 s26, s28; Aula 7 s55.)',e:'Aula 9, slide 15; Aula 8, slides 26 e 28; Aula 7, slide 55.'},
{id:'vq32',v:'vrv8',t:'vf',q:'Como nenhuma etapa do ciclo do ácido cítrico usa O₂, o ciclo continua normalmente sem oxigênio.',r:false,e:'Sem O₂ a cadeia para, o NADH acumula e inibe o ciclo (Aula 8, slide 28).'},
{id:'vq33',t:'mc',q:'Tradutor de nomes: o que faz uma "-mutase"?',a:['Muda a posição de um grupo dentro da mesma molécula','Adiciona CO₂','Remove fosfato por hidrólise','Transfere grupo amino'],r:0,e:'Ex.: fosfoglicomutase (glicose-1-P → glicose-6-P), Aula 7 s42.'},
{id:'vq34',t:'mc',q:'Tradutor de nomes: qual a diferença entre glicogênio-fosforilase e glicose-6-fosfatase?',a:['Fosforilase quebra usando Pᵢ (fosforólise); fosfatase remove fosfato por hidrólise','As duas usam ATP','A fosfatase adiciona fosfato; a fosforilase remove','São a mesma enzima'],r:0,e:'Aula 7, slides 42 e 44.'},
{id:'vq35',t:'mc',q:'Tradutor de nomes: piruvato-carboxilase e acetil-CoA-carboxilase têm em comum:',a:['Adicionam CO₂ e usam biotina','Removem CO₂','São desidrogenases','Transferem grupos amino'],r:0,e:'Aula 11, slide 24 (biotina); Aula 12 (piruvato-carboxilase).'},
{id:'vq36',t:'vf',q:'Uma "-desidrogenase" oxida o substrato transferindo elétrons/hidrogênios para coenzimas como NAD⁺ ou FAD.',r:true,e:'Ex.: lactato-, isocitrato-, succinato-desidrogenase.'},
{id:'vq37',t:'mc',q:'Simulador "E se…?": o que acontece com a gliconeogênese quando o AMP está alto?',a:['Diminui: o AMP inibe a FBPase-1','Aumenta: o AMP ativa a FBPase-1','Não muda','Aumenta: o AMP ativa a PEP-carboxicinase'],r:0,e:'Aula 12, slide 20.'},
{id:'vq38',t:'mc',q:'Simulador "E se…?": com insulina alta, o que acontece com a β-oxidação?',a:['Diminui: ACC ativa → malonil-CoA inibe a CAT I','Aumenta: insulina ativa as lipases','Não muda','Aumenta: malonil-CoA ativa a CAT I'],r:0,e:'Aula 11, slide 38.'}
];
Q.forEach(function(q){q.vida=true;});

var F=[
{id:'vf1',v:'vrv1',f:'Tiro curto: via de ATP rápido e por que há lactato',b:'Glicólise; a fermentação lática regenera NAD⁺ (a7 s55).'},
{id:'vf2',v:'vrv1',f:'ATP por glicose no músculo esquelético (aeróbio)',b:'30 — lançadeira do glicerol-3-fosfato (a9 s23).'},
{id:'vf3',v:'vrv2',f:'Ciclo de Cori em uma linha',b:'Músculo: glicose → lactato; fígado: lactato → glicose (a12 s12).'},
{id:'vf4',v:'vrv2',f:'Ciclo da glicose-alanina leva o quê?',b:'Carbono (→ glicose) e nitrogênio (→ ureia) do músculo ao fígado (a10 s14).'},
{id:'vf5',v:'vrv3',f:'Quem libera glicose para o sangue?',b:'O fígado, pela glicose-6-fosfatase (a7 s44).'},
{id:'vf6',v:'vrv3',f:'HK I × HK IV',b:'HK I: músculo/cérebro, menor Km. HK IV: fígado/pâncreas (a7 s14).'},
{id:'vf7',v:'vrv4',f:'Insulina no músculo',b:'Inserção de GLUT4 na membrana (a7 s52).'},
{id:'vf8',v:'vrv4',f:'Glucagon no adiposo',b:'cAMP → PKA → 3 lipases liberam AG (a11 s7).'},
{id:'vf9',v:'vrv5',f:'Por que corpos cetônicos no jejum?',b:'Gliconeogênese consome OAA; acetil-CoA → cetogênese (a11 s22).'},
{id:'vf10',v:'vrv5',f:'BCAA são metabolizados onde?',b:'Músculo, rins e cérebro (sem aminotransferases no fígado, a10 s11).'},
{id:'vf11',v:'vrv7',f:'TGO × TGP',b:'TGO/AST: aspartato ⇄ OAA. TGP/ALT: alanina ⇄ piruvato (a10 s36–37).'},
{id:'vf12',v:'vrv8',f:'TAM: como gera calor?',b:'Termogenina: H⁺ voltam sem ATP-sintase (a9 s26).'},
{id:'vf13',v:'vrv8',f:'Falta de O₂ → ciclo?',b:'Cadeia para; NADH acumula e inibe PDH e o ciclo (a8 s26, s28).'},
{id:'vf14',f:'-cinase × -fosfatase × -fosforilase',b:'Cinase põe fosfato (ATP); fosfatase tira (hidrólise); fosforilase quebra usando Pᵢ.'}
];

B.modulos.push({id:'vida',titulo:'Na Vida Real (EFI & Jejum)',icone:'🏃',cor:'#ea580c',provas:[2,3],videos:V,questoes:Q,flash:F});
})();
