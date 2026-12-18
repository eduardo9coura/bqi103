/* GD2 — resolução em videoaula + prática. As imagens das questões vêm do próprio GD; as explicações usam os slides das aulas 6 a 9. */
(function(){
var Q='img/gd/g2q', A6='img/a6/s-', A7='img/a7/s-', A8='img/a8/s-', A9='img/a9/s-';
function sl(p,n){return p+(n<10?'0':'')+n+'.jpg';}
BQI.gds.push({id:'gd2', prova:2, titulo:'GD2 — Enzimas, glicólise, ciclo do ácido cítrico e fosforilação oxidativa',
nota:'Os slides de Bioenergética não vieram no material. Por isso, a questão 1 é resolvida com os slides de Enzimas (Aula 6) e com as reações acopladas das Aulas 7 e 8. A questão 3 cita um "mapa metabólico", que também não veio: a resolução usa a tabela de rendimento da Aula 9 e a fermentação da Aula 7.',
questoes:[
/* ---------------------------------------------------------------- Q1 */
{id:'gd2q1', n:1, titulo:'Acoplamento, ΔG′° × K′eq e ΔG‡ × velocidade',
enun:'A – Explique como o acoplamento entre processos exergônicos e endergônicos é importante para as funções celulares.<br>B – Explique a relação entre ΔG′° e a constante de equilíbrio de uma reação química.<br>C – Explique a relação entre ΔG‡ (energia de ativação) e a velocidade de uma reação enzimática.',
video:{id:'gd2v1', titulo:'GD2 – Questão 1: acoplamento, ΔG′° e K′eq, ΔG‡ e velocidade', slides:'GD2 Q1 + Aulas 6, 7 e 8',
resumo:'A) Reações com ΔG′° < 0 são exergônicas (a energia dos produtos é menor que a dos reagentes) e ocorrem espontaneamente; com ΔG′° > 0 são endergônicas e não ocorrem sozinhas. A célula acopla uma reação endergônica a uma exergônica por um intermediário comum: os ΔG′° se somam e o processo global fica favorável. Exemplos da aula: etapas 6 (+6,3 kJ/mol) e 7 (−18,5 kJ/mol) da glicólise, com o intermediário comum 1,3-bifosfoglicerato, somam −12,2 kJ/mol; a malato desidrogenase (+29,7 kJ/mol) é puxada pela citrato sintase (−32,2 kJ/mol), altamente exergônica. Assim a célula realiza sínteses, mantém vias funcionando e conserva energia em ATP, NADH e gradientes. B) Para S ⇌ P, K′eq = [P]/[S], e ΔG′° = −RT ln K′eq (R = 8,315 J/mol·K; T = 298 K). K′eq > 1 → ΔG′° negativo (equilíbrio favorece produtos); K′eq < 1 → ΔG′° positivo; K′eq = 1 → ΔG′° = 0. Um grande ΔG′° negativo indica equilíbrio favorável, mas não diz nada sobre a velocidade. C) ΔG‡ é a energia de ativação, a barreira entre o estado fundamental e o estado de transição. A velocidade é V = k[S], com k = (KT/h)·e^(−ΔG‡/RT): quanto menor o ΔG‡, maior k e maior a velocidade. As enzimas diminuem o ΔG‡ (ΔG‡cat < ΔG‡uncat), acelerando a reação sem alterar o ΔG′° nem o equilíbrio.',
mapa:{c:'GD2 · Questão 1',r:[['A · Acoplamento',['Exergônica: ΔG′° < 0','Endergônica: ΔG′° > 0','Intermediário comum; ΔG′° se somam','Ex.: etapas 6 + 7 = −12,2 kJ/mol']],['B · ΔG′° e K′eq',['ΔG′° = −RT ln K′eq','K′eq > 1 → ΔG′° < 0','Não informa velocidade']],['C · ΔG‡',['Barreira até o estado de transição','k = (KT/h)e^(−ΔG‡/RT)','Menor ΔG‡ → maior velocidade','Enzima baixa ΔG‡, não muda o equilíbrio']]]},
cenas:[
 {img:Q+'1.jpg',pts:['A) acoplamento exergônico/endergônico','B) ΔG′° e K′eq','C) ΔG‡ e velocidade'],f:[
  ['Vamos resolver a questão 1 do GD2, sobre energia das reações.',[2,40,96,20],-1],
  ['O item A pede a importância do acoplamento entre processos exergônicos e endergônicos.',[2,44,96,8],0],
  ['O item B, a relação entre delta G zero linha e a constante de equilíbrio.',[2,52,96,4],1],
  ['E o item C, a relação entre a energia de ativação e a velocidade da reação.',[2,55,96,4],2]]},
 {img:sl(A6,15),pts:['ΔG′° > 0: endergônica','ΔG′° < 0: exergônica'],f:[
  ['Primeiro, os conceitos. Se o delta G zero linha é positivo, os produtos têm mais energia livre que os reagentes: a reação é endergônica e não ocorre sozinha.',[13,12,70,7],0],
  ['Se é negativo, os reagentes têm mais energia: a reação é exergônica, favorável.',[13,23,70,7],1],
  ['No gráfico, o delta G zero linha é a diferença entre o estado fundamental do substrato e o do produto.',[19,40,44,52],1]]},
 {img:sl(A7,27),pts:['Etapa 6: +6,3 · etapa 7: −18,5','Intermediário comum: 1,3-bifosfoglicerato','Soma: −12,2 kJ/mol'],f:[
  ['Item A. Como a célula faz uma reação endergônica acontecer? Acoplando-a a uma exergônica.',[42,24,53,20],2],
  ['Na glicólise, a etapa 6 tem delta G zero linha de mais 6,3: sozinha, é desfavorável. A etapa 7 tem menos 18,5.',[55,72,29,18],0],
  ['As duas compartilham um intermediário comum, o 1,3-bifosfoglicerato. Os delta G se somam:',[42,24,53,20],1],
  ['mais 6,3 com menos 18,5 dá menos 12,2 quilojoules por mol. O conjunto é favorável, e ainda forma ATP.',[42,52,54,19],2]]},
 {img:sl(A8,21),pts:['Malato DH: +29,7','Puxada pela citrato sintase (−32,2)'],f:[
  ['Outro exemplo, no ciclo do ácido cítrico: a malato desidrogenase tem delta G zero linha de mais 29,7, bem desfavorável.',[0,13,64,55],0],
  ['Ela anda porque a reação seguinte, da citrato sintase, é altamente exergônica e consome o oxaloacetato.',[63,36,36,61],1],
  ['Conclusão do item A: o acoplamento permite que a célula realize reações endergônicas, como sínteses e passos de vias, usando a energia de reações exergônicas, e conserve energia em ATP e NADH.']]},
 {img:sl(A6,28),pts:['K′eq = [P]/[S]','ΔG′° = −RT ln K′eq','ΔG′° muito negativo ≠ reação rápida'],f:[
  ['Item B. Para uma reação S em equilíbrio com P, a constante de equilíbrio é K′eq igual a P sobre S.',[13,14,67,14],0],
  ['E a relação é: delta G zero linha igual a menos RT vezes o logaritmo natural de K′eq. R é a constante dos gases, e T, a temperatura absoluta.',[13,33,82,13],1],
  ['Então: se K′eq é maior que 1, o logaritmo é positivo e o delta G zero linha fica negativo: o equilíbrio favorece os produtos. Se K′eq é menor que 1, o delta G fica positivo. Se é igual a 1, é zero.',[13,33,82,13],1],
  ['A constante de equilíbrio está diretamente relacionada à energia livre padrão da reação.',[13,56,82,9],1],
  ['Mas atenção: um grande delta G negativo indica equilíbrio favorável, e não significa que a reação será rápida.',[13,69,82,14],2]]},
 {img:sl(A6,16),pts:['V = k[S]','k = (KT/h)·e^(−ΔG‡/RT)','Enzima: ΔG‡cat < ΔG‡uncat'],f:[
  ['Item C. Quem define a velocidade é a energia de ativação, delta G duplo-punhal: a barreira até o estado de transição.',[14,18,41,46],-1],
  ['A velocidade é V igual a k vezes a concentração de S.',[57,18,22,12],0],
  ['E a constante k depende exponencialmente de menos delta G duplo-punhal sobre RT. Quanto menor a barreira, maior o k, e mais rápida a reação.',[58,43,23,15],1],
  ['A enzima oferece um caminho com barreira menor: o delta G duplo-punhal catalisado é bem menor que o não catalisado.',[45,35,12,12],2],
  ['Assim, a enzima acelera a reação, mas não muda o delta G zero linha nem o equilíbrio. Isso fecha a questão 1.',[14,18,41,46],2]]}
]},
partes:[
 {id:'gd2p1',t:'mc',q:'Uma reação com ΔG′° > 0 é:',a:['Endergônica: não ocorre sozinha','Exergônica: espontânea','Sempre rápida','Em equilíbrio'],r:0,e:'G′° dos produtos maior que o dos reagentes.'},
 {id:'gd2p2',t:'calc',q:'A etapa 6 da glicólise tem ΔG′° = +6,3 kJ/mol e a etapa 7, −18,5 kJ/mol. Qual o ΔG′° do processo acoplado?',num:-12.2,unid:'kJ/mol',tol:0.1,passos:['Reações acopladas por intermediário comum: os ΔG′° se somam.','6,3 + (−18,5) = <b>−12,2 kJ/mol</b>.']},
 {id:'gd2p3',t:'mc',q:'Se K′eq > 1, o ΔG′° da reação é:',a:['Negativo','Positivo','Zero','Indeterminado'],r:0,e:'ΔG′° = −RT ln K′eq; ln de número > 1 é positivo.'},
 {id:'gd2p4',t:'vf',q:'Um ΔG′° muito negativo garante que a reação ocorrerá com alta velocidade.',r:false,e:'ΔG′° indica o equilíbrio; a velocidade depende do ΔG‡.'},
 {id:'gd2p5',t:'mc',q:'Como a enzima acelera a reação?',a:['Diminui o ΔG‡ (energia de ativação)','Torna o ΔG′° mais negativo','Desloca o equilíbrio para os produtos','Aumenta a energia do estado de transição'],r:0,e:'Não altera ΔG′° nem K′eq.'},
 {id:'gd2p6',t:'ab',q:'Responda os itens A, B e C por escrito e compare com o gabarito.',g:'<b>A)</b> Reações <b>exergônicas</b> (ΔG′° < 0) liberam energia; <b>endergônicas</b> (ΔG′° > 0) não ocorrem sozinhas. Acopladas por um <b>intermediário comum</b>, os ΔG′° se somam e o conjunto fica favorável (ex.: etapas 6 + 7 da glicólise: +6,3 − 18,5 = −12,2 kJ/mol; malato desidrogenase +29,7 puxada pela citrato sintase −32,2). Isso permite sínteses, manter vias e conservar energia (ATP, NADH). <br><b>B)</b> K′eq = [P]/[S] e <b>ΔG′° = −RT ln K′eq</b>: K′eq > 1 → ΔG′° negativo; K′eq < 1 → positivo; K′eq = 1 → zero. ΔG′° informa o equilíbrio, não a velocidade. <br><b>C)</b> ΔG‡ é a barreira até o estado de transição. V = k[S], com <b>k = (KT/h)e^(−ΔG‡/RT)</b>: quanto <b>menor o ΔG‡, maior a velocidade</b>. Enzimas diminuem o ΔG‡ sem alterar ΔG′° ou o equilíbrio.'}
]},
/* ---------------------------------------------------------------- Q2 */
{id:'gd2q2', n:2, titulo:'Temperatura e pH na atividade enzimática',
enun:'Observe os gráficos da atividade enzimática em função da temperatura (gráfico 1) e do pH (gráfico 2).<br>a – Explique o que representam os pontos A e B, nos dois gráficos.<br>b – Descreva o que ocorre com a enzima quando o evento representado no gráfico 1 alcança o ponto C.<br>c – Por que o pH influencia tanto a atividade enzimática?',
img:Q+'2.jpg',
video:{id:'gd2v2', titulo:'GD2 – Questão 2: temperatura ótima, pH ótimo e desnaturação', slides:'GD2 Q2 + Aula 6',
resumo:'a) O ponto A (gráfico 1, cerca de 35 °C) é a temperatura ótima: a maior velocidade da reação. O ponto B (gráfico 2, pH 7) é o pH ótimo: a maior atividade. b) Até A, o aumento da temperatura aumenta a energia cinética das moléculas e a velocidade. Acima da temperatura ótima, a enzima começa a ser desnaturada pelo calor (perde a estrutura tridimensional e o sítio ativo); no ponto C (cerca de 50 °C), a velocidade cai a quase zero: a enzima está desnaturada. c) O pH altera o estado de ionização (protonação) dos grupos R dos aminoácidos do sítio ativo e do substrato, e das interações que mantêm a estrutura da proteína; fora do pH ótimo, as cargas necessárias para a ligação do substrato e para a catálise mudam, e em pH extremos a enzima pode desnaturar (ponto D). Cada enzima tem seu pH ótimo (pepsina ≈ 1,6; glicose-6-fosfatase ≈ 7,8).',
mapa:{c:'GD2 · Questão 2',r:[['Ponto A',['Temperatura ótima (~35 °C)','Velocidade máxima']],['Ponto B',['pH ótimo (pH 7)','Atividade máxima']],['Ponto C',['Acima do ótimo: desnaturação','Perde estrutura e sítio ativo']],['pH',['Ionização dos grupos R','Ligação do substrato e catálise','Cada enzima tem seu pH ótimo']]]},
cenas:[
 {img:Q+'2.jpg',pts:['a) pontos A e B','b) ponto C','c) influência do pH'],f:[
  ['Questão 2: os gráficos de temperatura e de pH.',[2,11,96,77],-1],
  ['No gráfico 1, a velocidade sobe com a temperatura até o ponto A e depois despenca até C.',[6,36,30,38],0],
  ['No gráfico 2, a velocidade é máxima no ponto B, em pH 7, e cai dos dois lados, até D.',[50,36,28,37],0],
  ['O item a pergunta o que são A e B; o b, o que acontece em C; e o c, por que o pH influencia tanto.',[2,76,96,13],2]]},
 {img:sl(A6,49),pts:['Temperatura ótima: pico da curva','Acima: desnaturação'],f:[
  ['Este é o slide da aula 6 sobre o efeito da temperatura. Cada enzima tem uma temperatura ótima, o pico da curva.',[29,44,46,54],0],
  ['Até o pico, o aumento da temperatura acelera a reação: as moléculas se movem mais e colidem mais.',[33,55,10,30],0],
  ['Depois do pico, a velocidade cai rápido: o calor desnatura a enzima, que perde a estrutura tridimensional e o sítio ativo.',[41,55,9,30],1],
  ['Repare que a enzima B tem um ótimo bem mais alto que a A: cada enzima tem o seu.',[52,55,14,30],0]]},
 {img:Q+'2.jpg',pts:['A: temperatura ótima (~35 °C)','C: enzima desnaturada'],f:[
  ['Então, no gráfico 1, o ponto A, perto de 35 graus, é a temperatura ótima: a velocidade máxima da reação.',[21,38,10,8],0],
  ['E no ponto C, perto de 50 graus, a velocidade é quase zero: a enzima foi desnaturada pelo calor. Perdeu a conformação e o sítio ativo, e não catalisa mais.',[31,62,7,9],1]]},
 {img:sl(A6,48),pts:['pH ótimo: cada enzima tem o seu','Pepsina × glicose-6-fosfatase'],f:[
  ['Agora o pH. Este slide mostra duas enzimas com ótimos bem diferentes.',[19,42,66,55]],
  ['A pepsina, do estômago, tem atividade máxima em pH bem ácido, perto de 2.',[19,42,31,55],1],
  ['Já a glicose-6-fosfatase tem o máximo perto de pH 8.',[53,42,31,55],1],
  ['No GD, o ponto B, em pH 7, é o pH ótimo daquela enzima: a atividade máxima.',[53,42,31,55],0]]},
 {img:Q+'2.jpg',pts:['B: pH ótimo (pH 7)','c) pH muda as cargas'],f:[
  ['Resposta do item a: A é a temperatura ótima e B é o pH ótimo. Em ambos, a enzima tem a maior velocidade.',[60,36,10,8],0],
  ['Item c: o pH muda a protonação dos grupos ionizáveis. Os grupos R do sítio ativo e o substrato precisam de cargas certas para se ligar e para a catálise acontecer.',[50,36,28,37],1],
  ['O pH também afeta as interações iônicas que mantêm a estrutura da proteína. Longe do ótimo, a atividade cai; em pH extremos, como no ponto D, a enzima pode desnaturar.',[70,61,8,8],1]]}
]},
partes:[
 {id:'gd2p7',t:'mc',q:'No gráfico 1, o ponto A representa:',a:['A temperatura ótima: velocidade máxima','A temperatura de desnaturação','A temperatura mínima de atividade','O ponto de equilíbrio da reação'],r:0,e:'Cerca de 35 °C no gráfico.'},
 {id:'gd2p8',t:'mc',q:'No gráfico 2, o ponto B representa:',a:['O pH ótimo da enzima','O pI da enzima','O pH de desnaturação','O pKa do substrato'],r:0,e:'pH 7 no gráfico.'},
 {id:'gd2p9',t:'mc',q:'No ponto C do gráfico 1, a enzima:',a:['Está desnaturada pelo calor, perdendo a estrutura e o sítio ativo','Está saturada de substrato','Atingiu a Vmáx','Está em equilíbrio'],r:0,e:'Acima da temperatura ótima, a atividade despenca.'},
 {id:'gd2p10',t:'vf',q:'Todas as enzimas têm pH ótimo igual a 7.',r:false,e:'Pepsina ≈ 2; glicose-6-fosfatase ≈ 8 (slide 48 da Aula 6).'},
 {id:'gd2p11',t:'ab',q:'Responda os itens a, b e c por escrito.',g:'<b>a)</b> <b>A</b> = temperatura ótima (~35 °C) e <b>B</b> = pH ótimo (pH 7): condições de <b>maior velocidade</b> da reação. <br><b>b)</b> Até A, o aumento de temperatura acelera a reação (mais energia cinética e colisões). Acima, a enzima é <b>desnaturada</b>: perde a estrutura tridimensional e o <b>sítio ativo</b>; em <b>C</b> a atividade é praticamente nula. <br><b>c)</b> O pH altera a <b>ionização</b> dos grupos R do sítio ativo e do substrato (cargas necessárias para ligação e catálise) e as interações que mantêm a estrutura da proteína. Fora do ótimo, a atividade cai; em pH extremos (ponto D), há desnaturação. Cada enzima tem seu pH ótimo.'}
]},
/* ---------------------------------------------------------------- Q3 */
{id:'gd2q3', n:3, titulo:'Leveduras: ATP em aerobiose e anaerobiose',
enun:'As leveduras são organismos aeróbicos facultativos: podem crescer em anaerobiose e em aerobiose.<br>a) Quantos ATPs seriam formados para cada molécula de glicose oxidada nessas duas condições? Deixe seu raciocínio indicado.<br>b) A degradação da glicose em aerobiose é mais vantajosa em termos energéticos, mas a degradação em anaerobiose também é importante biologicamente. Explique por que, mesmo produzindo menos ATP, a degradação anaeróbica da glicose é importante.',
video:{id:'gd2v3', titulo:'GD2 – Questão 3: leveduras com e sem oxigênio', slides:'GD2 Q3 + Aulas 7 e 9',
resumo:'a) Anaerobiose (fermentação alcoólica): glicose → 2 piruvato pela glicólise (gasta 2 ATP, forma 4: saldo 2 ATP, e 2 NADH); piruvato → acetaldeído + CO₂ (piruvato descarboxilase, TPP) → etanol (álcool desidrogenase), que reoxida o NADH a NAD⁺. Saldo: 2 ATP por glicose. Aerobiose: piruvato → acetil-CoA (PDH) → ciclo do ácido cítrico → cadeia respiratória. Pela tabela da Aula 9: glicólise 2 ATP + 2 NADH citosólicos (3 ou 5 ATP); PDH 2 NADH (5 ATP); ciclo 6 NADH (15 ATP), 2 FADH₂ (3 ATP) e 2 GTP (2 ATP). Total: 30 ou 32 ATP por glicose (NADH = 2,5 ATP; FADH₂ = 1,5 ATP; o valor depende da lançadeira). b) Sem O₂, o NADH não pode ser reoxidado na cadeia respiratória; sem NAD⁺, a etapa 6 da glicólise (gliceraldeído-3-fosfato desidrogenase) para. A fermentação regenera o NAD⁺ e mantém a glicólise funcionando, garantindo ATP mesmo sem oxigênio, ainda que pouco. Para a levedura, isso permite sobreviver e crescer em anaerobiose; além disso, a fermentação alcoólica é usada na produção de etanol, cerveja, vinho e na panificação (o CO₂ faz a massa crescer).',
mapa:{c:'GD2 · Questão 3',r:[['Anaerobiose',['Glicólise: saldo 2 ATP','Piruvato → acetaldeído + CO₂ → etanol','NADH → NAD⁺','Total: 2 ATP']],['Aerobiose',['Glicólise 2 ATP + 2 NADH','PDH 2 NADH','Ciclo 6 NADH, 2 FADH₂, 2 GTP','Total: 30 ou 32 ATP']],['Por que fermentar?',['Regenera NAD⁺','Glicólise continua sem O₂','Etanol, cerveja, pão']]]},
cenas:[
 {img:Q+'3.jpg',pts:['a) ATP em aerobiose e anaerobiose','b) importância da via anaeróbica'],f:[
  ['Questão 3: as leveduras são aeróbicas facultativas: vivem com ou sem oxigênio.',[2,35,96,13],-1],
  ['O item a pede quantos ATP se formam por glicose em cada condição, com o raciocínio.',[2,46,96,7],0],
  ['O item b pede por que a via anaeróbica é importante, mesmo rendendo menos.',[2,53,96,12],1]]},
 {img:sl(A7,36),pts:['Glicólise: saldo 2 ATP + 2 NADH'],f:[
  ['Nas duas condições, tudo começa na glicólise: glicose mais 2 NAD⁺, 2 ADP e 2 fosfatos formam 2 piruvatos, 2 NADH e 2 ATP.',[2,18,93,10],0],
  ['Saldo da glicólise: 2 ATP. Gasta 2 na fase preparatória e forma 4 na fase de pagamento.',[2,18,93,10],0]]},
 {img:sl(A7,59),pts:['Anaerobiose: fermentação alcoólica','NADH → NAD⁺; sem ATP extra','Total: 2 ATP'],f:[
  ['Sem oxigênio, a levedura faz fermentação alcoólica.',[0,8,62,46],0],
  ['A piruvato descarboxilase, com TPP, retira um CO₂ do piruvato e forma acetaldeído.',[0,20,32,33],0],
  ['A álcool desidrogenase reduz o acetaldeído a etanol, usando o NADH, que volta a ser NAD⁺.',[33,20,30,33],1],
  ['Essas etapas não formam ATP. Então, em anaerobiose: 2 ATP por glicose, só os da glicólise.',[0,20,62,33],2]]},
 {img:sl(A9,20),pts:['Aerobiose: 30 ou 32 ATP','NADH 2,5 · FADH₂ 1,5'],f:[
  ['Com oxigênio, o piruvato vira acetil-CoA, entra no ciclo, e os NADH e FADH₂ vão para a cadeia respiratória. Use a tabela da aula 9.',[5,8,88,57]],
  ['Glicólise: 2 ATP, mais 2 NADH citosólicos, que rendem 3 ou 5 ATP, conforme a lançadeira.',[5,24,88,9],0],
  ['Oxidação do piruvato: 2 NADH, que rendem 5 ATP.',[5,34,88,5],0],
  ['Ciclo do ácido cítrico: 6 NADH rendem 15, 2 FADH₂ rendem 3, e 2 GTP rendem 2.',[5,41,88,13],0],
  ['Total em aerobiose: 30 ou 32 ATP por glicose, contra 2 ATP em anaerobiose. Cada NADH vale 2,5 ATP, e cada FADH₂, 1,5.',[5,54,88,11],0]]},
 {img:sl(A7,54),pts:['Sem O₂: NADH não é reoxidado na cadeia','Fermentação regenera NAD⁺'],f:[
  ['Item b. Por que a via anaeróbica é importante? Veja os destinos do piruvato.',[15,20,65,65]],
  ['Sem oxigênio, o NADH formado na glicólise não pode entregar seus elétrons à cadeia respiratória.',[15,20,65,65],0],
  ['Sem NAD⁺, a etapa 6 da glicólise para, e a célula fica sem ATP nenhum.',[15,20,65,65],0],
  ['A fermentação, seja alcoólica, seja lática, regenera o NAD⁺. Assim a glicólise continua, e a célula mantém pelo menos 2 ATP por glicose.',[15,40,36,45],1]]},
 {img:sl(A7,59),pts:['Sobrevivência sem O₂','Etanol, cerveja, vinho, pão'],f:[
  ['Para a levedura, isso significa sobreviver e crescer sem oxigênio.',[0,8,62,46],0],
  ['E a fermentação alcoólica é importante também para nós: produção de etanol, cerveja, vinho e panificação, onde o CO₂ faz a massa crescer. Isso fecha a questão 3.',[0,81,62,13],1]]}
]},
partes:[
 {id:'gd2p12',t:'calc',q:'Quantos ATP a levedura forma por glicose em anaerobiose (fermentação alcoólica)?',num:2,unid:'ATP',passos:['Glicólise: gasta 2 ATP e forma 4 → saldo <b>2 ATP</b>.','Piruvato → acetaldeído → etanol: <b>nenhum ATP</b> (só regenera NAD⁺).','Total: <b>2 ATP</b>.']},
 {id:'gd2p13',t:'calc',q:'Usando a tabela da Aula 9 com a lançadeira do malato-aspartato, quantos ATP por glicose em aerobiose?',num:32,unid:'ATP',passos:['Glicólise: 2 ATP + 2 NADH × 2,5 = <b>7</b>.','PDH: 2 NADH × 2,5 = <b>5</b>.','Ciclo: 6 NADH × 2,5 = 15; 2 FADH₂ × 1,5 = 3; 2 GTP = 2 → <b>20</b>.','Total: <b>32 ATP</b> (30 com a lançadeira do glicerol-3-fosfato).']},
 {id:'gd2p14',t:'mc',q:'Na fermentação alcoólica, qual enzima regenera o NAD⁺?',a:['Álcool desidrogenase','Piruvato descarboxilase','Lactato desidrogenase','Piruvato desidrogenase'],r:0,e:'Acetaldeído + NADH → etanol + NAD⁺.'},
 {id:'gd2p15',t:'mc',q:'Por que a fermentação é essencial em anaerobiose?',a:['Regenera o NAD⁺, permitindo que a glicólise continue','Produz mais ATP que a respiração','Forma acetil-CoA','Produz O₂'],r:0,e:'Sem NAD⁺, a etapa 6 da glicólise para.'},
 {id:'gd2p16',t:'ab',q:'Responda os itens a e b por escrito, com o raciocínio.',g:'<b>a) Anaerobiose:</b> glicólise (saldo <b>2 ATP</b> + 2 NADH) → piruvato → acetaldeído + CO₂ (piruvato descarboxilase) → <b>etanol</b> (álcool desidrogenase, reoxida o NADH). Total: <b>2 ATP/glicose</b>. <b>Aerobiose:</b> glicólise 2 ATP + 2 NADH (3 ou 5 ATP); PDH 2 NADH (5); ciclo 6 NADH (15), 2 FADH₂ (3), 2 GTP (2). Total: <b>30 ou 32 ATP/glicose</b> (NADH = 2,5; FADH₂ = 1,5; depende da lançadeira). <br><b>b)</b> Sem O₂ o NADH não é reoxidado na cadeia; sem <b>NAD⁺</b> a glicólise para (etapa 6). A fermentação <b>regenera NAD⁺</b>, mantendo a glicólise e a produção de ATP (pouco, mas suficiente para sobreviver e crescer). Além disso, é a base da produção de etanol, cerveja, vinho e da panificação.'}
]},
/* ---------------------------------------------------------------- Q4 */
{id:'gd2q4', n:4, titulo:'Ciclo do ácido cítrico: regulação e caráter anfibólico',
enun:'Com relação ao ciclo do ácido cítrico:<br>a) Discuta como ocorre sua regulação, quais moduladores atuam no processo e de que forma.<br>b) Discuta seu caráter anfibólico.',
video:{id:'gd2v4', titulo:'GD2 – Questão 4: regulação e caráter anfibólico do ciclo', slides:'GD2 Q4 + Aula 8',
resumo:'a) Regulação: o complexo da piruvato desidrogenase (PDH), que fornece acetil-CoA, é inibido alostericamente quando as razões [ATP]/[ADP], [NADH]/[NAD⁺] e [acetil-CoA]/[CoA] estão altas (energia suficiente): inibidores ATP, acetil-CoA, NADH e ácidos graxos; ativadores AMP, CoA, NAD⁺ e Ca²⁺. A E1 também é inibida por fosforilação: a PDH-cinase (ativada por ATP, NADH e acetil-CoA; inibida por ADP, NAD⁺ e piruvato) fosforila e inativa; a PDH-fosfatase reativa. No ciclo, o acúmulo de produto inibe as três etapas limitantes: citrato sintase (NADH, succinil-CoA, citrato e ATP inibem; ADP ativa), isocitrato desidrogenase (ATP inibe; Ca²⁺ e ADP ativam) e α-cetoglutarato desidrogenase (succinil-CoA e NADH inibem; Ca²⁺ ativa). O Ca²⁺ é um modulador nos músculos dos vertebrados. b) Caráter anfibólico: o ciclo participa do catabolismo (oxida acetil-CoA de carboidratos, ácidos graxos e aminoácidos a CO₂, gerando NADH, FADH₂ e GTP) e do anabolismo (seus intermediários são precursores de biossínteses: oxaloacetato → glicose, aspartato, asparagina, pirimidinas; citrato → ácidos graxos e esteróis; α-cetoglutarato → glutamato, glutamina, prolina, arginina, purinas; succinil-CoA → porfirinas e heme). Quando intermediários são retirados, as reações anapleróticas os repõem: piruvato carboxilase (fígado, rins), PEP carboxicinase (coração, músculo esquelético), PEP carboxilase (vegetais, leveduras, bactérias) e enzima málica.',
mapa:{c:'GD2 · Questão 4',r:[['PDH',['Inibem: ATP, acetil-CoA, NADH, ácidos graxos','Ativam: AMP, CoA, NAD⁺, Ca²⁺','PDH-cinase inativa; fosfatase reativa']],['3 etapas limitantes',['Citrato sintase: NADH, succinil-CoA, citrato, ATP','Isocitrato DH: ATP','α-KG DH: succinil-CoA, NADH','Ca²⁺ e ADP ativam']],['Anfibólico',['Catabolismo: acetil-CoA → CO₂','Anabolismo: precursores','Anapleróticas repõem']]]},
cenas:[
 {img:Q+'4.jpg',pts:['a) regulação e moduladores','b) caráter anfibólico'],f:[
  ['Questão 4, sobre o ciclo do ácido cítrico.',[2,42,96,16],-1],
  ['O item a pede a regulação: quais moduladores atuam e como.',[2,49,96,5],0],
  ['O item b pede o caráter anfibólico.',[2,53,96,5],1]]},
 {img:sl(A8,26),pts:['PDH: inibida com energia suficiente','Ativadores: AMP, CoA, NAD⁺, Ca²⁺'],f:[
  ['A regulação começa antes do ciclo, no complexo da piruvato desidrogenase, que fornece o acetil-CoA.',[0,5,42,93]],
  ['Ele é inibido alostericamente quando as razões ATP sobre ADP, NADH sobre NAD⁺ e acetil-CoA sobre CoA estão altas, ou seja, quando a célula já tem energia suficiente.',[42,11,57,28],0],
  ['No esquema: ATP, acetil-CoA, NADH e ácidos graxos inibem; AMP, CoA, NAD⁺ e cálcio ativam.',[12,8,30,14],1]]},
 {img:sl(A8,27),pts:['PDH-cinase: fosforila → inativa','PDH-fosfatase: reativa'],f:[
  ['A E1 também é regulada por fosforilação. A PDH-cinase fosforila e inativa o complexo.',[25,31,20,33],0],
  ['Ela é ativada por ATP, NADH e acetil-CoA, e inibida por ADP, NAD⁺ e piruvato.',[20,13,20,17],0],
  ['A PDH-fosfatase retira o fosfato e reativa a enzima.',[24,62,12,12],1]]},
 {img:sl(A8,28),pts:['Citrato sintase: NADH, succinil-CoA, citrato, ATP','Isocitrato DH: ATP','α-KG DH: succinil-CoA, NADH'],f:[
  ['No ciclo, o acúmulo de produto inibe as três etapas limitantes.',[42,9,57,13]],
  ['Citrato sintase: inibida por NADH, succinil-CoA, citrato e ATP; o ADP ativa.',[42,25,57,14],0],
  ['Isocitrato desidrogenase: inibida por ATP; ativada por cálcio e ADP.',[42,42,57,8],1],
  ['Alfa-cetoglutarato desidrogenase: inibida por succinil-CoA e NADH; ativada por cálcio.',[42,52,57,14],2],
  ['A lógica: muito ATP e NADH, sinais de energia sobrando, desligam o ciclo; ADP e cálcio, sinais de demanda, como na contração muscular, ligam. O cálcio é um modulador nos músculos dos vertebrados.',[42,72,57,14],2]]},
 {img:sl(A8,23),pts:['Anfibólico: catabolismo + anabolismo','Precursores de biossíntese','Anapleróticas repõem'],f:[
  ['Item b. O ciclo é uma via anfibólica: participa de processos catabólicos e anabólicos.',[61,9,38,21],0],
  ['No catabolismo, oxida o acetil-CoA vindo de carboidratos, ácidos graxos e aminoácidos, formando CO₂, NADH, FADH₂ e GTP.',[61,36,38,25],0],
  ['No anabolismo, fornece precursores: oxaloacetato para glicose e aspartato; citrato para ácidos graxos e esteróis; alfa-cetoglutarato para glutamato e purinas; succinil-CoA para porfirinas e heme.',[0,13,59,84],1],
  ['Como esses intermediários saem do ciclo, reações anapleróticas os repõem, como a da piruvato carboxilase, que forma oxaloacetato.',[61,65,38,31],2]]},
 {img:sl(A8,24),pts:['Reações anapleróticas'],f:[
  ['As anapleróticas da aula: piruvato carboxilase, no fígado e rins; PEP carboxicinase, no coração e músculo esquelético; PEP carboxilase, em vegetais, leveduras e bactérias; e a enzima málica, amplamente distribuída. Isso fecha a questão 4.',[0,16,100,40],0]]}
]},
partes:[
 {id:'gd2p17',t:'mc',q:'Quais são as três etapas limitantes (reguladas) do ciclo?',a:['Citrato sintase, isocitrato desidrogenase e α-cetoglutarato desidrogenase','Aconitase, fumarase e malato desidrogenase','Succinil-CoA sintetase, succinato desidrogenase e fumarase','PDH, piruvato carboxilase e enzima málica'],r:0,e:'Slide 28 da Aula 8.'},
 {id:'gd2p18',t:'mc',q:'Qual sinal ATIVA o ciclo no músculo em contração?',a:['Ca²⁺','ATP','NADH','Succinil-CoA'],r:0,e:'Ca²⁺ ativa a PDH, a isocitrato DH e a α-cetoglutarato DH.'},
 {id:'gd2p19',t:'vf',q:'A fosforilação da E1 pela PDH-cinase ativa o complexo PDH.',r:false,e:'Inativa; a PDH-fosfatase reativa.'},
 {id:'gd2p20',t:'mc',q:'O que são reações anapleróticas?',a:['Reações que repõem intermediários do ciclo retirados para biossíntese','Reações que degradam acetil-CoA','Reações da cadeia respiratória','Reações de fermentação'],r:0,e:'Ex.: piruvato carboxilase.'},
 {id:'gd2p21',t:'ab',q:'Responda os itens a e b por escrito.',g:'<b>a)</b> <b>PDH</b>: inibida alostericamente quando ATP/ADP, NADH/NAD⁺ e acetil-CoA/CoA estão altos (ATP, acetil-CoA, NADH, ácidos graxos inibem; AMP, CoA, NAD⁺, Ca²⁺ ativam); a <b>PDH-cinase</b> fosforila e inativa a E1 (ativada por ATP, NADH, acetil-CoA), e a <b>PDH-fosfatase</b> reativa. No ciclo, acúmulo de produto inibe as 3 etapas limitantes: <b>citrato sintase</b> (NADH, succinil-CoA, citrato, ATP; ADP ativa), <b>isocitrato desidrogenase</b> (ATP; Ca²⁺ e ADP ativam), <b>α-cetoglutarato desidrogenase</b> (succinil-CoA, NADH; Ca²⁺ ativa). Ca²⁺ é modulador no músculo. <br><b>b)</b> <b>Anfibólico</b>: catabólico (oxida acetil-CoA → CO₂, NADH, FADH₂, GTP) e anabólico (precursores: oxaloacetato → glicose; citrato → ácidos graxos, esteróis; α-cetoglutarato → glutamato, purinas; succinil-CoA → porfirinas, heme). <b>Reações anapleróticas</b> repõem os intermediários (piruvato carboxilase, PEP carboxicinase, PEP carboxilase, enzima málica).'}
]},
/* ---------------------------------------------------------------- Q5 */
{id:'gd2q5', n:5, titulo:'Acoplamento da cadeia transportadora à fosforilação oxidativa',
enun:'Explique o acoplamento entre os processos da cadeia transportadora de elétrons e as forças que dirigem a fosforilação oxidativa.',
video:{id:'gd2v5', titulo:'GD2 – Questão 5: cadeia respiratória, força próton-motriz e ATP-sintase', slides:'GD2 Q5 + Aula 9',
resumo:'NADH e FADH₂ doam elétrons à cadeia transportadora na membrana mitocondrial interna (impermeável a H⁺). Os elétrons fluem do menor para o maior E′° (NADH −0,320 V → O₂ +0,816 V), passando pelos complexos I (NADH desidrogenase), II (succinato desidrogenase), III (citocromo bc₁) e IV (citocromo oxidase), com Q e citocromo c como carreadores móveis; o O₂ é reduzido a H₂O. A energia liberada nesse fluxo exergônico é usada pelos complexos I, III e IV para bombear H⁺ da matriz para o espaço intermembrana (o complexo II não bombeia). Forma-se um gradiente eletroquímico, a força próton-motriz, com dois componentes: o potencial químico (diferença de concentração de H⁺) e o potencial elétrico (separação de cargas: lado P positivo, lado N negativo). Os prótons voltam passivamente para a matriz pelo poro de F₀ da ATP-sintase; isso gira o rotor, e as subunidades β de F₁ mudam de conformação (β-ADP → β-ATP), sintetizando ATP a partir de ADP + Pi (catálise rotacional). O acoplamento é o gradiente de prótons: a oxidação (transporte de elétrons) só continua se os prótons puderem voltar, e o ATP só é feito se houver gradiente. Desacopladores como a termogenina (tecido adiposo marrom) deixam os H⁺ voltarem sem ATP-sintase, liberando calor.',
mapa:{c:'GD2 · Questão 5',r:[['Cadeia',['NADH/FADH₂ → complexos → O₂','Menor → maior E′°','I, III e IV bombeiam H⁺']],['Força próton-motriz',['Química: Δ[H⁺]','Elétrica: separação de cargas']],['ATP-sintase',['H⁺ voltam por F₀','F₁: β-ADP → β-ATP']],['Acoplamento',['Gradiente liga oxidação e fosforilação','Termogenina desacopla → calor']]]},
cenas:[
 {img:Q+'5.jpg',pts:['Cadeia transportadora × forças da fosforilação oxidativa'],f:[
  ['Questão 5: como a cadeia transportadora de elétrons se acopla à síntese de ATP?',[2,43,96,13],0]]},
 {img:sl(A9,3),pts:['1. Combustível doa e⁻','2. Carregadores bombeiam H⁺','3. Potencial eletroquímico','4. ATP-sintase'],f:[
  ['A resposta está resumida neste esquema, em quatro passos.',[7,6,48,90]],
  ['Passo 1: o substrato reduzido, por meio do NADH e do FADH₂, doa elétrons à cadeia.',[10,14,20,10],0],
  ['Passo 2: os carregadores de elétrons bombeiam H⁺ para fora quando os elétrons fluem para o O₂.',[29,14,25,11],1],
  ['Passo 3: a energia do fluxo de elétrons fica estocada como potencial eletroquímico.',[17,52,28,8],2],
  ['Passo 4: a ATP-sintase usa esse potencial para sintetizar ATP.',[14,59,30,37],3]]},
 {img:sl(A9,6),pts:['Elétrons: menor → maior E′°','I, III e IV bombeiam H⁺; II não'],f:[
  ['Detalhando o passo 2: os elétrons fluem espontaneamente do menor para o maior potencial de redução, do NADH até o O₂.',[0,8,99,72],0],
  ['Os complexos I, III e IV usam a energia desse fluxo exergônico para bombear prótons da matriz para o espaço intermembrana.',[0,8,99,72],1],
  ['O complexo II, que recebe os elétrons do succinato, não bombeia prótons. No fim, o O₂ recebe os elétrons e vira água.',[33,22,17,50],1]]},
 {img:sl(A9,16),pts:['Força próton-motriz','Química (Δ[H⁺]) + elétrica (cargas)'],f:[
  ['Como a membrana interna é impermeável a H⁺, eles se acumulam no espaço intermembrana. A energia estocada nesse gradiente é a força próton-motriz.',[46,12,53,14],0],
  ['Ela tem dois componentes. O químico: a diferença de concentração de H⁺ entre os dois lados.',[46,27,53,29],1],
  ['E o elétrico: a separação de cargas, com o lado P positivo e o lado N negativo.',[46,60,53,22],1]]},
 {img:sl(A9,18),pts:['H⁺ voltam por F₀','Rotação → β-ADP → β-ATP em F₁'],f:[
  ['Essa força empurra os prótons de volta para a matriz, passivamente, pelo poro da ATP-sintase.',[35,7,64,22],0],
  ['F₀, na membrana, é o poro de prótons. A passagem dos prótons gira a enzima.',[35,31,64,15],0],
  ['F₁ sintetiza o ATP: a rotação muda a conformação das subunidades beta, de beta-ADP para beta-ATP.',[35,65,64,24],1]]},
 {img:sl(A9,26),pts:['Acoplamento = gradiente de prótons','Desacoplador: termogenina → calor'],f:[
  ['Esse é o acoplamento: o gradiente de prótons liga a oxidação, na cadeia, à fosforilação, na ATP-sintase.',[11,9,84,86],0],
  ['A prova disso: a termogenina, no tecido adiposo marrom, deixa os prótons voltarem sem passar pela ATP-sintase. O transporte de elétrons continua, mas a energia vira calor, e não ATP. Isso fecha o GD2.',[18,26,26,60],1]]}
]},
partes:[
 {id:'gd2p22',t:'mc',q:'Quais complexos bombeiam prótons para o espaço intermembrana?',a:['I, III e IV','I, II, III e IV','Somente o IV','II e III'],r:0,e:'O complexo II não bombeia.'},
 {id:'gd2p23',t:'mc',q:'Quais são os componentes da força próton-motriz?',a:['Potencial químico (Δ[H⁺]) e potencial elétrico (separação de cargas)','ATP e ADP','NADH e FADH₂','Temperatura e pressão'],r:0,e:'Slide 16 da Aula 9.'},
 {id:'gd2p24',t:'mc',q:'Por onde os prótons voltam à matriz para a síntese de ATP?',a:['Pelo poro de F₀ da ATP-sintase','Pelo complexo II','Pela bicamada lipídica','Pelo citocromo c'],r:0,e:'A volta é passiva, a favor do gradiente.'},
 {id:'gd2p25',t:'vf',q:'Um desacoplador (como a termogenina) mantém o transporte de elétrons, mas a energia é liberada como calor em vez de ATP.',r:true,e:'Slide 26 da Aula 9.'},
 {id:'gd2p26',t:'ab',q:'Responda a questão 5 por escrito.',g:'NADH e FADH₂ doam elétrons à <b>cadeia transportadora</b> (membrana interna). Os elétrons fluem do <b>menor para o maior E′°</b> até o <b>O₂</b> (→ H₂O). A energia desse fluxo é usada pelos complexos <b>I, III e IV</b> para <b>bombear H⁺</b> da matriz para o espaço intermembrana (o II não bombeia). Como a membrana é impermeável a H⁺, forma-se a <b>força próton-motriz</b>: componente <b>químico</b> (Δ[H⁺]) + <b>elétrico</b> (separação de cargas). Os prótons voltam <b>passivamente</b> pela <b>F₀</b> da ATP-sintase; a rotação muda a conformação das <b>β de F₁</b> (β-ADP → β-ATP) e forma ATP. O <b>gradiente de prótons</b> é o elo que acopla oxidação e fosforilação; desacopladores (termogenina) dissipam o gradiente como <b>calor</b>.'}
]}
]});
})();
