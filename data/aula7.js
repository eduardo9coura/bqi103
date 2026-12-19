/* AULA 7 — GLICÓLISE, FERMENTAÇÃO E VIA DAS PENTOSES FOSFATO (slides 1–69) — PROVA 2 */
BQI.aulas.push({
id:'a7', n:7, prova:2, titulo:'Glicólise, fermentação e via das pentoses', icone:'🍬', cor:'#f97316',
videos:[
/* ------------------------------------------------------------------ 7.1 */
{id:'a7v1', titulo:'Glicose e visão geral da glicólise', slides:'2–7',
resumo:'A glicose é o principal combustível da maioria dos organismos e ocupa uma posição central no metabolismo de plantas, animais e muitos microrganismos. Ela pode ser usada na síntese de polímeros estruturais (matriz extracelular e polissacarídeos da parede celular), no armazenamento (glicogênio, amido, sacarose), na oxidação pela via das pentoses-fosfato (ribose-5-fosfato) e na oxidação por glicólise (piruvato). Glicólise vem do grego glykys ("doce" ou "açúcar") e lysis ("quebra"). A glicólise é uma via central quase universal do catabolismo da glicose. Em alguns tecidos e tipos celulares de mamíferos (eritrócitos, medula renal, cérebro e espermatozoides), a glicose, por meio da glicólise, é a única fonte de energia metabólica. Na glicólise, a glicose (6 carbonos) é oxidada liberando 2 moléculas de piruvato (3 carbonos), e parte da energia livre liberada é conservada na forma de ATP e NADH + H⁺. Visão geral: todos os açúcares e seus derivados são isômeros D; a quebra da glicose até piruvato ocorre em uma sequência de 10 etapas; a glicólise tem duas fases: as primeiras cinco etapas constituem a fase preparatória e as restantes, a fase de pagamento.',
mapa:{c:'Glicose e glicólise', r:[
 ['Destinos da glicose',['Polímeros estruturais','Armazenamento (glicogênio, amido, sacarose)','Via das pentoses → ribose-5-fosfato','Glicólise → piruvato']],
 ['Glicólise',['glykys = doce; lysis = quebra','Via quase universal','Única fonte: eritrócitos, medula renal, cérebro, espermatozoides']],
 ['Resultado',['Glicose (6C) → 2 piruvato (3C)','Energia em ATP e NADH + H⁺']],
 ['Organização',['10 etapas','Isômeros D','Fase preparatória: 1–5','Fase de pagamento: 6–10']]]},
cenas:[
 {s:2, pts:['Glicose: posição central no metabolismo','Estrutura, armazenamento, pentoses-fosfato, glicólise'], f:[
  ['Bem-vindo à aula de glicólise, fermentação e via das pentoses-fosfato!'],
  ['A glicose é o principal combustível da maioria dos organismos e ocupa uma posição central no metabolismo.',[2,1,96,21],0],
  ['Ela pode virar polímeros estruturais, como a matriz extracelular e a parede celular,',[31,22,24,30],1],
  ['pode ser armazenada, como glicogênio, amido ou sacarose,',[57,25,32,30],1],
  ['pode ser oxidada pela via das pentoses-fosfato, gerando ribose-5-fosfato,',[31,68,24,30],1],
  ['ou pela glicólise, gerando piruvato. Hoje vamos estudar esses dois últimos caminhos.',[59,68,28,30],1]]},
 {s:3, pts:['Glicólise: glykys = doce · lysis = quebra'], f:[
  ['Glicólise vem do grego: glykys, doce ou açúcar, e lysis, quebra. Literalmente, a quebra do açúcar.',[12,50,80,12],0]]},
 {s:4, pts:['Via central, quase universal','Única fonte de energia: eritrócitos, medula renal, cérebro, espermatozoides'], f:[
  ['A glicólise é uma via central, quase universal, do catabolismo da glicose. Bactérias, plantas e animais a fazem.',[3,24,92,10],0],
  ['Em alguns tecidos de mamíferos, como eritrócitos, medula renal, cérebro e espermatozoides, a glicose, por meio da glicólise, é a única fonte de energia.',[3,43,92,32],1],
  ['O eritrócito, por exemplo, não tem mitocôndria: só sobra a glicólise.']]},
 {s:6, pts:['Glicose (6C) → 2 piruvato (3C)','Energia conservada em ATP e NADH + H⁺'], f:[
  ['A glicose, com 6 carbonos, é oxidada e libera 2 moléculas de piruvato, com 3 carbonos cada.',[4,20,64,19],0],
  ['Aqui está a glicose,',[17,58,22,40],0],
  ['e, depois de várias setas, isto é, várias etapas, o piruvato.',[70,55,28,44],0],
  ['Parte da energia livre liberada é conservada como ATP e NADH⁺ H⁺.',[4,40,64,18],1]]},
 {s:7, pts:['Açúcares: isômeros D','10 etapas','Fase preparatória (1–5) e fase de pagamento (6–10)'], f:[
  ['Visão geral: todos os açúcares e derivados da via são isômeros D.',[4,31,88,10],0],
  ['A quebra da glicose até piruvato ocorre em 10 etapas.',[4,43,88,16],1],
  ['E a glicólise tem duas fases.',[4,62,88,9],2],
  ['As cinco primeiras formam a fase preparatória, onde se gasta ATP. As cinco restantes formam a fase de pagamento, onde se ganha ATP.',[4,74,88,17],2],
  ['Pense num investimento: primeiro você aplica dinheiro, depois recebe de volta com lucro.']]}
]},
/* ------------------------------------------------------------------ 7.2 */
{id:'a7v2', titulo:'Etapa 1: hexocinase e suas isoenzimas', slides:'8–15',
resumo:'Etapa 1 – fosforilação da glicose: a glicose é ativada para as reações subsequentes pela sua fosforilação em C-6, liberando a glicose-6-fosfato; o doador do grupo fosforila é o ATP (na forma MgATP; Mg²⁺ como cofator). ΔG′° = −16,7 kJ/mol. Cinases catalisam a transferência do grupo fosforila terminal (γ) do ATP a um aceptor nucleofílico. A reação é irreversível sob as condições intracelulares e é catalisada pela hexocinase, que também fosforila outras hexoses comuns, como a D-frutose e a D-manose. A hexocinase está presente em todas as células de todos os organismos; os hepatócitos também contêm a hexocinase IV, ou glicocinase. Existem 4 isoenzimas. A concentração de glicose que entra nos miócitos é de 4–5 mM. A hexocinase IV (hepatócitos) atinge metade da saturação em concentração de glicose de 10 mM, maior que a concentração no sangue: ela tem Km alto, menor afinidade. A hexocinase I (músculos, cérebro) tem maior afinidade pela glicose (menor Km); a hexocinase IV está no fígado e no pâncreas. Regulação: as hexocinases I, II e III são inibidas alostericamente pelo produto (glicose-6-fosfato); a hexocinase IV não é inibida pela G-6-P e é inibida quando a concentração de glicose no sangue é menor que 5 mM.',
mapa:{c:'Etapa 1: hexocinase', r:[
 ['Reação',['Glicose + ATP → glicose-6-fosfato + ADP','Fosforilação em C-6','Mg²⁺; ΔG′° = −16,7 kJ/mol','Irreversível']],
 ['Cinases',['Transferem o fosforila terminal do ATP','Para um aceptor nucleofílico']],
 ['Hexocinase',['Todas as células','Também frutose e manose','4 isoenzimas']],
 ['Isoenzimas',['HK I: músculo, cérebro; Km baixo','HK IV (glicocinase): fígado, pâncreas; Km alto (10 mM)']],
 ['Regulação',['HK I–III: inibidas pela G-6-P','HK IV: não inibida pela G-6-P; inibida se glicemia < 5 mM']]]},
cenas:[
 {s:8, pts:['Glicose + ATP → glicose-6-fosfato + ADP','Fosforilação em C-6 · Mg²⁺','ΔG′° = −16,7 kJ/mol','Cinases: transferem o fosforila terminal do ATP'], f:[
  ['Etapa 1: fosforilação da glicose.',[5,24,92,12],-1],
  ['A glicose é ativada pela fosforilação no carbono 6, formando glicose-6-fosfato. O doador do fosfato é o ATP.',[0,47,45,32],0],
  ['A enzima é a hexocinase, e o magnésio é cofator: o ATP entra como Mg-ATP.',[17,54,11,13],1],
  ['O delta G zero linha é de menos 16,7 quilojoules por mol: bem favorável.',[29,80,18,10],2],
  ['E o que é uma cinase? Uma enzima que transfere o grupo fosforila terminal do ATP para um aceptor nucleofílico.',[47,37,28,51],3]]},
 {s:9, pts:['Hexocinase com glicose e ATP no sítio ativo'], f:[
  ['Esta é a hexocinase, com a glicose e o ATP no sítio ativo.',[25,30,66,68],0],
  ['Lembra da aula de enzimas? Ela se fecha sobre o substrato ao ligar a glicose.',[25,30,66,68],0]]},
 {s:11, pts:['Fosforila γ do ATP → ADP','Mg²⁺ complexado ao ATP (MgATP²⁻)'], f:[
  ['O ATP tem três fosfatos: alfa, beta e gama.',[4,38,52,20],0],
  ['A hexocinase transfere o fosfato gama, o da ponta, e sobra ADP. É a transferência de fosforil, opção a.',[4,62,14,25],0],
  ['Na célula, o ATP está complexado com o magnésio, formando Mg-ATP.',[56,41,38,52],1]]},
 {s:12, pts:['Irreversível nas condições intracelulares','Hexocinase: também frutose e manose','Presente em todas as células','Fígado: hexocinase IV (glicocinase)'], f:[
  ['Características da etapa 1.',[5,12,92,12],-1],
  ['É irreversível sob as condições intracelulares.',[5,31,90,8],0],
  ['A hexocinase também fosforila outras hexoses, como a D-frutose e a D-manose.',[5,42,90,13],1],
  ['Está presente em todas as células de todos os organismos.',[5,56,90,7],2],
  ['E os hepatócitos têm uma forma especial: a hexocinase IV, ou glicocinase.',[5,66,90,14],3]]},
 {s:13, pts:['4 isoenzimas','Glicose nos miócitos: 4–5 mM','HK IV: meia saturação em 10 mM (Km alto)'], f:[
  ['Existem 4 isoenzimas da hexocinase.',[59,19,32,6],0],
  ['O gráfico compara duas: a hexocinase I, em preto, satura com pouquíssima glicose.',[2,18,56,26],0],
  ['A hexocinase IV, a glicocinase, em vermelho, sobe devagar e só atinge metade da saturação com 10 milimolar de glicose.',[2,34,56,44],2],
  ['A glicose que entra nos miócitos está em 4 a 5 milimolar. E a glicocinase precisa de mais que a concentração do sangue para chegar à metade.',[59,27,39,53],1]]},
 {s:14, pts:['Maior afinidade = menor Km → hexocinase I','HK I: músculos, cérebro','HK IV: fígado, pâncreas'], f:[
  ['Pergunta: qual delas tem maior afinidade pela glicose, ou seja, menor Km?',[58,18,40,18],0],
  ['A hexocinase I! Ela fica no músculo e no cérebro, que precisam captar glicose mesmo quando há pouca.',[58,38,40,10],1],
  ['A hexocinase IV fica no fígado e no pâncreas. Como tem Km alto, ela só trabalha muito quando a glicose do sangue está alta, por exemplo depois de uma refeição.',[58,53,40,13],2],
  ['Faz sentido: o fígado guarda o excesso, e o cérebro nunca fica sem combustível.']]},
 {s:15, pts:['HK I, II e III: inibidas pela G-6-P','HK IV: não é inibida pela G-6-P','HK IV: inibida se glicemia < 5 mM'], f:[
  ['Regulação da etapa 1.',[2,12,30,6],-1],
  ['As hexocinases I, II e III são inibidas alostericamente pelo próprio produto, a glicose-6-fosfato.',[54,20,42,30],0],
  ['A hexocinase IV não é inibida pela glicose-6-fosfato,',[54,62,42,20],1],
  ['mas é inibida quando a glicose no sangue cai abaixo de 5 milimolar. Assim o fígado não rouba glicose quando ela está escassa.',[54,80,42,18],2]]}
]},
/* ------------------------------------------------------------------ 7.3 */
{id:'a7v3', titulo:'Etapas 2 a 5: isomerase, PFK-1, aldolase e triose-fosfato isomerase', slides:'16–23',
resumo:'Etapa 2 – conversão da glicose-6-fosfato em frutose-6-fosfato, catalisada pela fosfo-hexose isomerase (fosfoglicose isomerase), com Mg²⁺; ΔG′° = 1,7 kJ/mol (reversível). O mecanismo envolve abertura do anel, formação de um intermediário cis-enediol (catálise ácido-base por um Glu e uma His do sítio ativo) e fechamento do anel na forma de furanose. Etapa 3 – fosforilação da frutose-6-fosfato em frutose-1,6-bifosfato: a fosfofrutocinase-1 (PFK-1) transfere um grupo fosforila do ATP para a frutose-6-fosfato; ΔG′° = −14,2 kJ/mol; essencialmente irreversível nas condições celulares. Alguns protistas, bactérias e talvez todos os vegetais têm uma fosfofrutocinase que usa pirofosfato (PPi) e não ATP como doador (frutose-6-fosfato + PPi → frutose-1,6-bifosfato + Pi; ΔG′° = −2,9 kJ/mol). Regulação da PFK-1: ATP e citrato inibem; AMP, ADP e frutose-2,6-bifosfato ativam; há inibição quando a célula está bem suprida de outro combustível; a frutose-2,6-bifosfato é um ativador alostérico (aumenta a afinidade da enzima pela frutose-6-fosfato). A PFK-1 tem 4 subunidades e reguladores alostéricos; em alta [ATP], a curva de atividade fica sigmoide e deslocada (menor afinidade). Etapa 4 – clivagem da frutose-1,6-bifosfato pela frutose-1,6-bifosfato aldolase (aldolase), formando di-hidroxiacetona fosfato e gliceraldeído-3-fosfato; ΔG′° = 23,8 kJ/mol (fortemente positiva no sentido da clivagem). Etapa 5 – interconversão das trioses-fosfato pela triose-fosfato isomerase; ΔG′° = 7,5 kJ/mol: apenas o gliceraldeído-3-fosfato pode ser degradado nas etapas seguintes; a di-hidroxiacetona fosfato é rápida e reversivelmente convertida em gliceraldeído-3-fosfato. Ao final da fase preparatória, a glicose virou 2 gliceraldeído-3-fosfato, gastando 2 ATP.',
mapa:{c:'Etapas 2 a 5', r:[
 ['Etapa 2',['G6P ⇌ F6P','Fosfo-hexose isomerase','ΔG′° = +1,7 kJ/mol']],
 ['Etapa 3',['F6P + ATP → F1,6BP','PFK-1; irreversível','ΔG′° = −14,2 kJ/mol','Vegetais: PFK com PPi']],
 ['Regulação PFK-1',['Inibem: ATP, citrato','Ativam: AMP, ADP, frutose-2,6-bifosfato']],
 ['Etapa 4',['F1,6BP → DHAP + G3P','Aldolase','ΔG′° = +23,8 kJ/mol']],
 ['Etapa 5',['DHAP ⇌ G3P','Triose-fosfato isomerase','ΔG′° = +7,5 kJ/mol','Só G3P segue na via']]]},
cenas:[
 {s:16, pts:['Etapa 2: glicose-6-fosfato ⇌ frutose-6-fosfato','Fosfo-hexose isomerase','ΔG′° = +1,7 kJ/mol'], f:[
  ['Etapa 2: a glicose-6-fosfato vira frutose-6-fosfato.',[2,14,96,12],0],
  ['A enzima é a fosfo-hexose isomerase, também chamada fosfoglicose isomerase. Uma aldose vira uma cetose.',[40,47,16,13],1],
  ['Repare na seta azul: o carbono 1 fica livre, como CH2OH, pronto para receber o próximo fosfato.',[60,34,20,27],0],
  ['O delta G zero linha é de 1,7 quilojoules por mol: pequeno, a reação é reversível.',[60,77,17,10],2]]},
 {s:17, pts:['Abertura do anel → cis-enediol → fechamento do anel'], f:[
  ['Como a isomerase trabalha? Primeiro, ela abre o anel da glicose-6-fosfato.',[25,22,22,35],0],
  ['Por catálise ácido-base, forma-se um intermediário cis-enediol.',[58,52,24,46],0],
  ['E o anel se fecha de novo, agora como frutose-6-fosfato, um anel de cinco membros.',[76,21,24,36],0]]},
 {s:18, pts:['Etapa 3: frutose-6-fosfato + ATP → frutose-1,6-bifosfato','Fosfofrutocinase-1 (PFK-1)','ΔG′° = −14,2 kJ/mol'], f:[
  ['Etapa 3: mais um fosfato. A fosfofrutocinase-1, a PFK-1, transfere um fosforila do ATP para a frutose-6-fosfato.',[3,16,96,14],0],
  ['O fosfato entra no carbono 1, e forma-se a frutose-1,6-bifosfato.',[12,32,48,66],0],
  ['A enzima é a PFK-1.',[31,47,18,7],1],
  ['Delta G zero linha de menos 14,2 quilojoules por mol. Este é o segundo ATP gasto da fase preparatória.',[41,93,18,6],2]]},
 {s:19, pts:['PFK-1: essencialmente irreversível','Vegetais e alguns microrganismos: PFK com PPi (ΔG′° = −2,9 kJ/mol)'], f:[
  ['A reação da PFK-1 é essencialmente irreversível nas condições celulares. Ela é o principal ponto de controle da glicólise.',[8,29,90,8],0],
  ['Curiosidade: alguns protistas, bactérias e talvez todos os vegetais têm uma fosfofrutocinase que usa pirofosfato, e não ATP, como doador.',[8,45,90,17],1],
  ['Essa reação tem delta G de menos 2,9 quilojoules por mol.',[23,68,57,26],1]]},
 {s:20, pts:['Inibem a PFK-1: ATP e citrato','Ativam: AMP, ADP e frutose-2,6-bifosfato','Inibida quando há outro combustível'], f:[
  ['Regulação da PFK-1.',[4,12,45,7],-1],
  ['O ATP em excesso inibe: se a célula já tem energia, não precisa quebrar glicose.',[28,22,10,18],0],
  ['AMP e ADP ativam: são sinais de que a energia está acabando.',[35,22,13,18],1],
  ['O citrato também inibe. Ele sinaliza que a célula está bem suprida de outro combustível.',[27,42,10,21],0],
  ['E a frutose-2,6-bifosfato é um ativador alostérico: aumenta a afinidade da enzima pela frutose-6-fosfato.',[36,42,14,26],1],
  ['Resumo: inibição quando há combustível de sobra, ativação quando falta energia.',[6,75,90,19],2]]},
 {s:21, pts:['PFK-1: 4 subunidades e reguladores alostéricos','Alta [ATP]: curva sigmoide, menor afinidade'], f:[
  ['A PFK-1 é uma enzima alostérica com quatro subunidades e sítios reguladores para o ATP.',[1,8,47,90],0],
  ['No gráfico, com baixa concentração de ATP, a curva sobe rápido.',[51,10,47,46],1],
  ['Com alta concentração de ATP, a curva fica sigmoide e deslocada para a direita: a enzima perde afinidade pela frutose-6-fosfato.',[51,10,47,46],1],
  ['É exatamente o comportamento das enzimas alostéricas que vimos na aula anterior.']]},
 {s:22, pts:['Etapa 4: frutose-1,6-bifosfato → DHAP + G3P','Aldolase','ΔG′° = +23,8 kJ/mol'], f:[
  ['Etapa 4: a clivagem. A aldolase corta a frutose-1,6-bifosfato ao meio.',[5,9,90,10],0],
  ['Da frutose-1,6-bifosfato, com seis carbonos,',[6,21,22,33],0],
  ['saem duas trioses-fosfato: a di-hidroxiacetona fosfato e o gliceraldeído-3-fosfato.',[25,52,35,34],0],
  ['O delta G zero linha é bem positivo: 23,8 quilojoules por mol no sentido da clivagem.',[44,82,18,14],2],
  ['Como a reação ocorre na célula? Porque os produtos são consumidos logo em seguida, e as concentrações reais deixam o delta G real próximo de zero.',[60,18,38,43],2]]},
 {s:23, pts:['Etapa 5: DHAP ⇌ gliceraldeído-3-fosfato','Triose-fosfato isomerase','Só o G3P segue na glicólise'], f:[
  ['Etapa 5: a interconversão das trioses-fosfato.',[2,13,92,6],0],
  ['Apenas o gliceraldeído-3-fosfato pode seguir nas próximas etapas.',[2,19,92,11],2],
  ['Então a triose-fosfato isomerase converte, rápida e reversivelmente, a di-hidroxiacetona fosfato em gliceraldeído-3-fosfato.',[22,52,52,40],1],
  ['Fim da fase preparatória: uma glicose virou dois gliceraldeído-3-fosfato, e foram gastos dois ATP.']]}
]},
/* ------------------------------------------------------------------ 7.4 */
{id:'a7v4', titulo:'Fase de pagamento: etapas 6 a 10', slides:'24–31',
resumo:'A fase de pagamento inclui as etapas de fosforilação que conservam energia: parte da energia química da glicose é conservada como ATP e NADH + H⁺ (tudo ocorre duas vezes por glicose). Etapa 6 – oxidação do gliceraldeído-3-fosfato em 1,3-bifosfoglicerato pela gliceraldeído-3-fosfato desidrogenase, com fosfato inorgânico e NAD⁺ → NADH + H⁺; ΔG′° = +6,3 kJ/mol (reação endergônica). O grupo aldeído é desidrogenado em um anidrido de ácido carboxílico com o ácido fosfórico; a maior parte da energia livre de oxidação do aldeído é conservada pela formação do grupo acil-fosfato em C-1 do 1,3-bifosfoglicerato; o receptor de hidrogênio é o NAD⁺. Etapa 7 – transferência de uma fosforila do 1,3-bifosfoglicerato para o ADP pela fosfoglicerato cinase (Mg²⁺), formando 3-fosfoglicerato e ATP; ΔG′° = −18,5 kJ/mol. As etapas 6 e 7 constituem um acoplamento de energia em que o intermediário comum é o 1,3-bifosfoglicerato: soma G3P + ADP + Pi + NAD⁺ ⇌ 3-fosfoglicerato + ATP + NADH + H⁺, ΔG′° = −12,2 kJ/mol. A formação de ATP pela transferência de fosforila de um substrato é chamada fosforilação ao nível do substrato, distinta da fosforilação ligada à respiração. Etapa 8 – fosfoglicerato mutase (Mg²⁺) transfere o fosforila entre C-3 e C-2: 3-fosfoglicerato → 2-fosfoglicerato; ΔG′° = 4,4 kJ/mol. Etapa 9 – a enolase remove reversivelmente uma molécula de água do 2-fosfoglicerato, liberando fosfoenolpiruvato (PEP); ΔG′° = 7,5 kJ/mol; é a segunda reação que gera um composto com alto potencial de transferência de fosforila (ΔG′° de hidrólise: 2-fosfoglicerato −17,6 kJ/mol; PEP −61,9 kJ/mol). Etapa 10 – a piruvato cinase (Mg²⁺, K⁺) transfere o fosforila do PEP para o ADP, formando piruvato e ATP; ΔG′° = −31,4 kJ/mol. O piruvato forma-se na forma enólica e tautomeriza para a forma cetônica, predominante em pH 7,0.',
mapa:{c:'Fase de pagamento', r:[
 ['Etapa 6',['G3P + Pi + NAD⁺ → 1,3-BPG + NADH','G3P desidrogenase','+6,3 kJ/mol; acil-fosfato']],
 ['Etapa 7',['1,3-BPG + ADP → 3-PG + ATP','Fosfoglicerato cinase','−18,5 kJ/mol']],
 ['Acoplamento 6+7',['Intermediário comum: 1,3-BPG','Soma: −12,2 kJ/mol','Fosforilação ao nível do substrato']],
 ['Etapas 8 e 9',['3-PG → 2-PG (mutase, +4,4)','2-PG → PEP + H₂O (enolase, +7,5)','PEP: hidrólise −61,9 kJ/mol']],
 ['Etapa 10',['PEP + ADP → piruvato + ATP','Piruvato cinase (Mg²⁺, K⁺)','−31,4 kJ/mol; enol → ceto']]]},
cenas:[
 {s:24, pts:['Etapas que conservam energia','ATP e NADH + H⁺'], f:[
  ['Começa a fase de pagamento.',[14,17,50,6],-1],
  ['Ela inclui as etapas de fosforilação que conservam energia.',[14,31,80,11],0],
  ['Parte da energia química da glicose é guardada como ATP e NADH⁺ H⁺.',[14,55,80,11],1],
  ['Atenção: como a glicose virou dois gliceraldeído-3-fosfato, cada etapa daqui para frente acontece duas vezes por glicose.']]},
 {s:25, pts:['Etapa 6: G3P + Pi + NAD⁺ → 1,3-bifosfoglicerato + NADH + H⁺','ΔG′° (6) = +6,3 · ΔG′° (7) = −18,5 kJ/mol','1,3-BPG: intermediário do acoplamento'], f:[
  ['Etapa 6: oxidação do gliceraldeído-3-fosfato.',[6,27,55,35],0],
  ['A gliceraldeído-3-fosfato desidrogenase usa um fosfato inorgânico, não ATP, e o NAD⁺ recebe os elétrons, virando NADH⁺ H⁺.',[30,29,28,20],0],
  ['O produto é o 1,3-bifosfoglicerato, com uma ligação acil-fosfato muito rica em energia.',[39,52,24,40],0],
  ['Sozinha, a etapa 6 é endergônica: mais 6,3 quilojoules por mol.',[42,90,26,8],1],
  ['Mas a etapa 7 libera menos 18,5. O 1,3-bifosfoglicerato é o intermediário que acopla as duas reações.',[7,76,27,19],2]]},
 {s:26, pts:['Aldeído → anidrido com ácido fosfórico','Energia conservada no acil-fosfato em C-1','Receptor de hidrogênio: NAD⁺'], f:[
  ['O grupo aldeído do gliceraldeído-3-fosfato é desidrogenado em um anidrido de ácido carboxílico com o ácido fosfórico.',[2,32,72,18],0],
  ['A maior parte da energia da oxidação do aldeído fica guardada no grupo acil-fosfato, no carbono 1.',[2,55,72,23],1],
  ['Aqui está ele, no destaque.',[75,32,23,56],1],
  ['E quem recebe o hidrogênio é o NAD⁺, que vira NADH.',[2,80,72,14],2]]},
 {s:27, pts:['Etapa 7: 1,3-BPG + ADP → 3-fosfoglicerato + ATP','Fosfoglicerato cinase','Soma 6 + 7: ΔG′° = −12,2 kJ/mol'], f:[
  ['Etapa 7: o 1,3-bifosfoglicerato passa um fosfato para o ADP.',[0,7,40,91],0],
  ['A enzima é a fosfoglicerato cinase, com magnésio. Formam-se 3-fosfoglicerato e ATP!',[13,42,20,9],1],
  ['As etapas 6 e 7 constituem um processo de acoplamento, e o intermediário comum é o 1,3-bifosfoglicerato.',[45,23,48,24],2],
  ['Somando: mais 6,3 com menos 18,5 dá menos 12,2 quilojoules por mol. O conjunto é favorável.',[42,51,55,46],2]]},
 {s:28, pts:['Energia da oxidação do aldeído → ATP','Fosforilação ao nível do substrato','≠ fosforilação ligada à respiração'], f:[
  ['A equação somada das etapas 6 e 7.',[18,17,64,19],-1],
  ['A energia liberada na oxidação de um aldeído a carboxilato é conservada pela formação de ATP a partir de ADP e Pi.',[3,40,94,14],0],
  ['Formar ATP transferindo um fosforila de um substrato, como o 1,3-bifosfoglicerato, chama-se fosforilação ao nível do substrato.',[3,63,94,18],1],
  ['Ela é diferente da fosforilação ligada à respiração, a oxidativa, que veremos na aula 9.',[3,80,94,10],2]]},
 {s:29, pts:['Etapa 8: 3-fosfoglicerato → 2-fosfoglicerato','Fosfoglicerato mutase (Mg²⁺)','ΔG′° = +4,4 kJ/mol'], f:[
  ['Etapa 8: a fosfoglicerato mutase muda o fosfato de lugar, do carbono 3 para o carbono 2.',[6,15,92,12],0],
  ['O 3-fosfoglicerato vira 2-fosfoglicerato.',[8,29,78,58],0],
  ['Mutase é uma enzima que move um grupo dentro da mesma molécula. Delta G zero linha: mais 4,4.',[62,84,24,10],2]]},
 {s:30, pts:['Etapa 9: 2-fosfoglicerato → fosfoenolpiruvato + H₂O','Enolase · ΔG′° = +7,5 kJ/mol','Hidrólise: 2-PG −17,6 · PEP −61,9 kJ/mol'], f:[
  ['Etapa 9: a enolase remove uma molécula de água do 2-fosfoglicerato e forma fosfoenolpiruvato, o PEP.',[2,12,96,12],0],
  ['É a segunda reação da glicólise que gera um composto com alto potencial de transferência de fosforila.',[2,28,96,12],2],
  ['Veja a diferença: a hidrólise do 2-fosfoglicerato libera menos 17,6 quilojoules por mol; a do PEP, menos 61,9!',[56,47,42,43],2],
  ['A reação em si quase não muda a energia, mas reorganiza a molécula e deixa o fosfato pronto para ser transferido.',[2,47,54,52],1]]},
 {s:31, pts:['Etapa 10: PEP + ADP → piruvato + ATP','Piruvato cinase (Mg²⁺, K⁺) · ΔG′° = −31,4 kJ/mol','Piruvato: enol → ceto (predomina em pH 7)'], f:[
  ['Etapa 10: o PEP transfere seu fosforila para o ADP.',[0,12,39,86],0],
  ['A enzima é a piruvato cinase, que precisa de magnésio e potássio. Delta G de menos 31,4: irreversível.',[0,40,39,58],1],
  ['O piruvato sai na forma enólica e tautomeriza para a forma cetônica.',[48,27,43,40],2],
  ['A forma cetônica é a predominante em pH 7,0.',[52,70,38,15],2],
  ['Fim das dez etapas! Mais dois ATP por gliceraldeído-3-fosfato, quatro no total.']]}
]},
/* ------------------------------------------------------------------ 7.5 */
{id:'a7v5', titulo:'Piruvato cinase, balanço e importância dos fosfatos', slides:'32–38',
resumo:'Regulação da etapa 10 – piruvato cinase: em vertebrados há 3 isoenzimas, que diferem na distribuição tecidual e nas respostas a moduladores; elevadas concentrações de ATP, acetil-CoA e ácidos graxos de cadeia longa provocam inibição alostérica das três; a isoenzima L (fígado) é inibida por fosforilação em condição de baixa concentração de glicose sanguínea. Balanço final: fase preparatória – duas fosforilações (ATP é o doador), a frutose-1,6-bifosfato é dividida em di-hidroxiacetona fosfato e gliceraldeído-3-fosfato, e duas moléculas de ATP são gastas, aumentando a energia livre dos intermediários. Fase de pagamento – o gliceraldeído-3-fosfato é convertido a piruvato; formam-se quatro ATP; saldo líquido de duas moléculas de ATP por glicose; também se formam duas moléculas de NADH. Equação global: glicose + 2 NAD⁺ + 2 ADP + 2 Pi → 2 piruvato + 2 NADH + 2 H⁺ + 2 ATP + 2 H₂O. Glicose completamente oxidada a CO₂ e H₂O: ΔG′° = −2.840 kJ/mol; degradação até piruvato: ΔG′° = −146 kJ/mol; os dois piruvatos ainda contêm a maior parte da energia potencial química da glicose. Importância dos intermediários fosforilados: todos os nove intermediários entre glicose e piruvato são fosforilados; eles não podem sair da célula; os grupos fosforila são essenciais na conservação enzimática da energia (formação de glicose-6-fosfato; 1,3-bifosfoglicerato e fosfoenolpiruvato doam fosfato ao ADP); e contribuem para baixar a energia de ativação pela ligação ao sítio ativo das enzimas. A transferência de elétrons do NADH para o O₂ nas mitocôndrias (2 NADH + 2 H⁺ + O₂ → 2 NAD⁺ + 2 H₂O) fornece energia para a síntese de ATP pela fosforilação oxidativa; cada NADH citosólico rende 1,5 ou 3,0 ATP.',
mapa:{c:'Balanço da glicólise', r:[
 ['Piruvato cinase',['3 isoenzimas','Inibem: ATP, acetil-CoA, ácidos graxos','Isoenzima L: fosforilação (glicemia baixa)']],
 ['Preparatória',['2 ATP gastos','F1,6BP → DHAP + G3P']],
 ['Pagamento',['4 ATP formados','2 NADH','Saldo: 2 ATP']],
 ['Energia',['Glicose → CO₂: −2.840 kJ/mol','Glicose → piruvato: −146 kJ/mol','Piruvato guarda a maior parte']],
 ['Fosfatos',['9 intermediários fosforilados','Não saem da célula','Doam fosfato; baixam energia de ativação']],
 ['NADH',['Vai à mitocôndria (O₂)','1,5 ou 3,0 ATP cada']]]},
cenas:[
 {s:32, pts:['Piruvato cinase: 3 isoenzimas','Inibem: ATP, acetil-CoA, ácidos graxos de cadeia longa','Isoenzima L (fígado): inibida por fosforilação'], f:[
  ['Regulação da etapa 10, a piruvato cinase.',[4,18,50,7],-1],
  ['Em vertebrados há três isoenzimas, com distribuição e respostas diferentes.',[4,30,92,12],0],
  ['Altas concentrações de ATP, acetil-CoA e ácidos graxos de cadeia longa inibem alostericamente as três. Todos são sinais de energia sobrando.',[4,52,92,12],1],
  ['E a isoenzima L, do fígado, é inibida por fosforilação quando a glicose do sangue está baixa. Assim o fígado poupa glicose para o resto do corpo.',[4,73,92,13],2]]},
 {s:33, pts:['Balanço = balança: o que entra e o que sai'], f:[
  ['Hora do balanço final da glicólise. Repare na brincadeira: balanço!',[30,10,42,88],0]]},
 {s:34, pts:['Fase preparatória: 2 fosforilações (ATP)','F1,6BP → DHAP + G3P','2 ATP gastos'], f:[
  ['Na fase preparatória, há duas fosforilações, e o ATP é o doador.',[2,20,94,8],0],
  ['A frutose-1,6-bifosfato é dividida em di-hidroxiacetona fosfato e gliceraldeído-3-fosfato.',[2,38,94,15],1],
  ['Duas moléculas de ATP são gastas, aumentando a energia livre dos intermediários.',[2,62,94,15],2]]},
 {s:35, pts:['4 ATP formados','Saldo líquido: 2 ATP por glicose','2 NADH formados'], f:[
  ['Na fase de pagamento, o gliceraldeído-3-fosfato vira piruvato.',[2,28,92,8],0],
  ['Formam-se quatro ATP: dois na etapa 7 e dois na etapa 10.',[2,40,92,8],0],
  ['Então o saldo líquido é de quatro menos dois: dois ATP por glicose.',[2,52,92,8],1],
  ['E formam-se também dois NADH, na etapa 6.',[2,64,92,8],2]]},
 {s:36, pts:['Glicose + 2NAD⁺ + 2ADP + 2Pi → 2 piruvato + 2NADH + 2H⁺ + 2ATP + 2H₂O','Até piruvato: −146 kJ/mol · até CO₂: −2.840 kJ/mol'], f:[
  ['A equação global da glicólise.',[1,18,97,11],0],
  ['Se a glicose fosse completamente oxidada a CO₂ e água, liberaria 2.840 quilojoules por mol.',[2,32,70,15],1],
  ['Mas só até piruvato, a glicólise libera 146.',[2,50,70,15],1],
  ['Ou seja: os dois piruvatos ainda guardam a maior parte da energia da glicose. Ela vai ser extraída nas próximas aulas, no ciclo de Krebs e na cadeia respiratória.',[2,69,94,16],1]]},
 {s:37, pts:['9 intermediários fosforilados','Não saem da célula','Conservam energia e baixam a energia de ativação'], f:[
  ['Todos os nove intermediários entre a glicose e o piruvato são fosforilados. Por quê?',[2,14,96,14],0],
  ['Primeiro: intermediários fosforilados têm carga negativa e não conseguem sair da célula.',[2,45,96,7],1],
  ['Segundo: os fosfatos são essenciais na conservação da energia. O 1,3-bifosfoglicerato e o PEP doam fosfato ao ADP.',[2,56,96,23],2],
  ['Terceiro: a ligação dos grupos fosfato ao sítio ativo ajuda a baixar a energia de ativação.',[2,83,96,13],2]]},
 {s:38, pts:['NADH → O₂ na mitocôndria → ATP','Fosforilação oxidativa','NADH citosólico: 1,5 ou 3,0 ATP'], f:[
  ['E o NADH? A transferência de elétrons do NADH para o oxigênio nas mitocôndrias fornece energia para fazer ATP. É a fosforilação oxidativa.',[5,8,90,16],0],
  ['Dois NADH, dois H⁺ e um O₂ formam dois NAD⁺ e duas águas.',[1,28,38,8],0],
  ['Cada NADH do citosol rende 1,5 ou 3,0 ATP, dependendo da lançadeira usada para entrar na mitocôndria.',[6,55,28,15],2],
  ['Esse caminho, a cadeia respiratória, será o assunto da aula 9.',[38,20,60,77],1]]}
]},
/* ------------------------------------------------------------------ 7.6 */
{id:'a7v6', titulo:'Vias alimentadoras: glicogênio, amido e dissacarídeos', slides:'39–47',
resumo:'Destinos catabólicos do piruvato (visão geral): glicose → glicólise (10 reações) → 2 piruvato; em hipóxia ou condições anaeróbias: 2 etanol + 2 CO₂ (fermentação até etanol na levedura) ou 2 lactato (fermentação até lactato no músculo em contração vigorosa, nos eritrócitos, em outras células e em microrganismos); em condições aeróbias: 2 acetil-CoA + 2 CO₂ → ciclo do ácido cítrico → 4 CO₂ + 4 H₂O (animais, vegetais e muitas células microbianas). Vias alimentadoras da glicólise: polissacarídeos precisam ser hidrolisados para liberar monossacarídeos; o glicogênio endógeno fica no fígado e nos músculos (em menor quantidade). Mobilização de glicogênio e amido endógenos: fosforólise na extremidade não redutora até atingir um ponto de ramificação, pela glicogênio-fosforilase (amido-fosforilase em vegetais), liberando glicose-1-fosfato; a fosfoglicomutase converte glicose-1-fosfato em glicose-6-fosfato. Enzimas de desramificação (transferase e glicosidase α1→6) removem as ramificações, liberando glicose livre. No fígado, a glicose-6-fosfatase remove o fosfato e a glicose sai para o capilar. Hidrólise de dissacarídeos e dextrinas no intestino: para a entrada na célula é necessária a hidrólise prévia, com liberação de monossacarídeos: dextrina + nH₂O → n D-glicose (dextrinase); maltose + H₂O → 2 D-glicose (maltase); lactose + H₂O → D-galactose + D-glicose (lactase); sacarose + H₂O → D-frutose + D-glicose (sacarase); trealose + H₂O → 2 D-glicose (trealase). Digestão do amido: a α-amilase salivar atua nas ligações glicosídicas α1→4 internas → oligossacarídeos; a α-amilase pancreática → maltose, maltotriose e dextrinas limite (fragmentos de amilopectina contendo pontos de ramificação α1→6), que são quebradas pelas dextrinases-limite.',
mapa:{c:'Vias alimentadoras', r:[
 ['Destinos do piruvato',['Anaeróbio: etanol + CO₂ ou lactato','Aeróbio: acetil-CoA → ciclo → CO₂ + H₂O']],
 ['Glicogênio endógeno',['Fígado e músculo','Fosforólise na ponta não redutora','Glicogênio fosforilase → glicose-1-fosfato','Fosfoglicomutase → G6P']],
 ['No fígado',['Glicose-6-fosfatase','Glicose vai ao sangue']],
 ['Intestino',['Maltase, lactase, sacarase, trealase, dextrinase','Hidrólise prévia obrigatória']],
 ['Amido',['α-Amilase salivar: α1→4 internas','α-Amilase pancreática: maltose, maltotriose, dextrinas limite','Dextrinases-limite: α1→6']]]},
cenas:[
 {s:39, pts:['Anaeróbio: 2 etanol + 2 CO₂ ou 2 lactato','Aeróbio: 2 acetil-CoA → ciclo → CO₂ + H₂O'], f:[
  ['Antes de ver as vias alimentadoras, olhe o mapa completo: a glicose vira dois piruvatos pela glicólise.',[62,1,14,31],0],
  ['Sem oxigênio, na levedura, o piruvato vira etanol e CO₂.',[44,35,18,20],0],
  ['No músculo em contração vigorosa, nos eritrócitos e em alguns microrganismos, o piruvato vira lactato.',[76,35,22,35],0],
  ['Com oxigênio, o piruvato vira acetil-CoA, entra no ciclo do ácido cítrico e termina como CO₂ e água.',[60,46,24,52],1]]},
 {s:40, pts:['Polissacarídeos: hidrólise antes da glicólise','Glicogênio endógeno: fígado e músculos'], f:[
  ['Vias alimentadoras: como outros açúcares entram na glicólise?',[59,2,39,10],-1],
  ['Polissacarídeos precisam ser hidrolisados para liberar monossacarídeos.',[59,25,39,16],0],
  ['O glicogênio endógeno fica no fígado e, em menor quantidade, nos músculos.',[59,46,39,18],1],
  ['Este mapa mostra todas as portas de entrada. Vamos por partes.',[0,0,57,98],0]]},
 {s:42, pts:['Fosforólise na extremidade não redutora','Glicogênio-fosforilase (amido-fosforilase nos vegetais)','Glicose-1-fosfato → glicose-6-fosfato (fosfoglicomutase)'], f:[
  ['Mobilização do glicogênio e do amido dentro das células.',[46,13,52,12],-1],
  ['A enzima faz fosforólise: em vez de água, usa fosfato para cortar a ligação, a partir da extremidade não redutora, até chegar perto de um ponto de ramificação.',[46,30,52,12],0],
  ['A enzima é a glicogênio-fosforilase; nos vegetais, a amido-fosforilase.',[46,45,52,20],1],
  ['Cada glicose sai como glicose-1-fosfato, já fosforilada, sem gastar ATP.',[3,16,38,74],0],
  ['E a fosfoglicomutase converte a glicose-1-fosfato em glicose-6-fosfato, que entra na glicólise.',[49,73,48,13],2]]},
 {s:43, pts:['Fosforilase → glicose-1-fosfato','Enzima de desramificação: transferase + glicosidase α1→6'], f:[
  ['Na prática: a fosforilase vai tirando glicoses das extremidades não redutoras.',[0,20,34,25],0],
  ['Perto da ramificação, a enzima de desramificação transfere um bloco de glicoses, com sua atividade de transferase.',[0,48,34,22],1],
  ['Depois, a atividade de glicosidase alfa 1 para 6 libera a glicose do ponto de ramificação, como glicose livre.',[0,70,34,28],1]]},
 {s:44, pts:['Fígado: glicose-6-fosfatase remove o fosfato','Glicose livre vai para o sangue (capilar)'], f:[
  ['E no fígado há um passo extra: a glicose-6-fosfatase remove o fosfato.',[28,45,30,13],0],
  ['A glicose livre atravessa a membrana e vai para o capilar, alimentando o resto do corpo.',[78,20,20,78],1],
  ['O músculo não tem glicose-6-fosfatase: ele usa o próprio glicogênio só para si.']]},
 {s:45, pts:['Hidrólise prévia no intestino','Maltase, lactase, sacarase, trealase, dextrinase'], f:[
  ['No intestino, polissacarídeos e dissacarídeos só entram na célula depois da hidrólise.',[2,16,96,10],0],
  ['A dextrinase quebra a dextrina em várias glicoses. A maltase quebra a maltose em duas glicoses.',[5,31,61,21],1],
  ['A lactase quebra a lactose em galactose e glicose. A sacarase quebra a sacarose em frutose e glicose.',[5,52,61,21],1],
  ['E a trealase quebra a trealose, o açúcar dos fungos e insetos, em duas glicoses.',[5,72,61,12],1]]},
 {s:46, pts:['α-Amilase salivar','α-Amilase pancreática → maltose, maltotriose, dextrinas limite','Dextrinases-limite'], f:[
  ['No mapa, a entrada do amido e do glicogênio da dieta é pela alfa-amilase.',[3,3,54,95],-1],
  ['A digestão começa com a alfa-amilase salivar.',[58,31,40,8],0],
  ['Depois, a alfa-amilase pancreática gera maltose, maltotriose e dextrinas limite, que são fragmentos da amilopectina com os pontos de ramificação alfa 1 para 6.',[58,41,40,30],1],
  ['E as dextrinases-limite cortam essas ramificações.',[58,72,40,10],2]]},
 {s:47, pts:['α-Amilase salivar: α1→4 internas → oligossacarídeos','α-Amilase pancreática → maltose, maltotriose, dextrinas limite'], f:[
  ['Resumindo a digestão do amido.',[22,1,56,8],-1],
  ['A alfa-amilase salivar atua nas ligações alfa 1 para 4 internas e gera oligossacarídeos.',[45,20,52,14],0],
  ['A alfa-amilase pancreática gera maltose, maltotriose e dextrinas limite.',[45,40,52,13],1],
  ['Na figura: a amilose é linear; a amilopectina tem ramificações, e os pedaços com ramificação são as dextrinas limite.',[45,60,54,38],1]]}
]},
/* ------------------------------------------------------------------ 7.7 */
{id:'a7v7', titulo:'Frutose, galactose e diabetes tipo 1', slides:'48–52',
resumo:'Utilização de outros monossacarídeos na via glicolítica. Frutose nos músculos e rins: a hexocinase fosforila a frutose (frutose + ATP → frutose-6-fosfato + ADP), que entra na etapa 3 da glicólise. Frutose no fígado: a frutocinase forma frutose-1-fosfato; a frutose-1-fosfato aldolase a quebra em gliceraldeído + di-hidroxiacetona fosfato; a DHAP vira gliceraldeído-3-fosfato pela triose-fosfato isomerase (etapa 5); e a triose-cinase fosforila o gliceraldeído a gliceraldeído-3-fosfato (gliceraldeído + ATP → gliceraldeído-3-fosfato + ADP). Hidrólise da lactose: a lactase quebra a lactose (galactose β1→4 glicose) em galactose e glicose. Conversão da galactose em glicose-1-fosfato (no fígado): a galactocinase fosforila a galactose (ATP → ADP; Mg²⁺) em galactose-1-fosfato; a galactose-1-fosfato uridil transferase transfere o UMP da UDP-glicose, formando glicose-1-fosfato (que vai à glicólise) e UDP-galactose; a UDP-glicose 4-epimerase (NAD⁺/NADH) converte UDP-galactose de volta em UDP-glicose. O difosfato de uridina (UDP) é um transportador de grupos hexose. Galactose e glicose são epímeros em C-4. A deficiência da galactose-1-fosfato uridil transferase leva à galactosemia severa: retardo no crescimento, alteração na fala, deficiência intelectual e dano hepático. Diabetes tipo 1: a insulina desencadeia a inserção do GLUT4 (músculo esquelético, cardíaco e tecido adiposo) na membrana plasmática; GLUT1 e GLUT2 – hepatócitos; GLUT3 – neurônios. No diabetes tipo 1, o principal defeito é a falta de secreção de insulina pelo pâncreas: o GLUT4 não chega à membrana, a glicose não entra nessas células, e o corpo mobiliza triacilgliceróis e produz corpos cetônicos como combustível alternativo.',
mapa:{c:'Outros açúcares', r:[
 ['Frutose (músculo, rim)',['Hexocinase → frutose-6-fosfato','Entra na etapa 3']],
 ['Frutose (fígado)',['Frutocinase → frutose-1-fosfato','Aldolase → gliceraldeído + DHAP','Triose-cinase → G3P']],
 ['Galactose',['Lactase: lactose → galactose + glicose','Galactocinase → galactose-1-P','Uridil transferase (UDP-glicose) → glicose-1-P','Epimerase: UDP-gal → UDP-glc']],
 ['Galactosemia',['Falta a uridil transferase','Retardo, fala, deficiência intelectual, fígado']],
 ['Insulina e GLUT',['Insulina → GLUT4 na membrana','GLUT4: músculo, coração, adiposo','GLUT1/2: fígado · GLUT3: neurônios','Diabetes tipo 1: falta insulina']]]},
cenas:[
 {s:48, pts:['Músculos e rins: frutose → frutose-6-fosfato (hexocinase) → etapa 3','Fígado: frutocinase → frutose-1-fosfato → gliceraldeído + DHAP','Triose-cinase: gliceraldeído → G3P'], f:[
  ['Como a frutose entra na glicólise? Depende do tecido.',[8,1,90,8],-1],
  ['Nos músculos e rins, a própria hexocinase fosforila a frutose em frutose-6-fosfato, que entra direto na etapa 3.',[0,13,85,23],0],
  ['No fígado, a frutocinase forma frutose-1-fosfato.',[1,37,64,14],1],
  ['A frutose-1-fosfato aldolase a quebra em gliceraldeído e di-hidroxiacetona fosfato.',[48,51,40,19],1],
  ['A di-hidroxiacetona fosfato vira gliceraldeído-3-fosfato pela triose-fosfato isomerase, como na etapa 5.',[11,55,46,32],1],
  ['E a triose-cinase fosforila o gliceraldeído, usando ATP, em gliceraldeído-3-fosfato.',[48,80,50,18],2]]},
 {s:49, pts:['Lactose = galactose β(1→4) glicose','Lactase → galactose + glicose','Galactose-1-fosfato uridil transferase'], f:[
  ['A lactose, o açúcar do leite, é formada por galactose ligada à glicose por ligação beta 1 para 4.',[1,4,55,64],0],
  ['No intestino, a lactase quebra a lactose e libera galactose e glicose.',[57,64,41,30],0],
  ['A galactose precisa ser convertida. Guarde o nome desta enzima: galactose-1-fosfato uridil transferase.',[56,40,42,9],2]]},
 {s:50, pts:['Galactocinase → galactose-1-fosfato','Uridil transferase: troca com UDP-glicose → glicose-1-fosfato','Epimerase: UDP-galactose → UDP-glicose','Galactose = epímero da glicose em C-4'], f:[
  ['No fígado, a galactocinase fosforila a galactose em galactose-1-fosfato, gastando ATP.',[1,0,42,36],0],
  ['A uridil transferase troca: a galactose-1-fosfato recebe o UDP da UDP-glicose. Sai glicose-1-fosfato, que vai para a glicólise, e forma-se UDP-galactose.',[11,40,32,25],1],
  ['O UDP, difosfato de uridina, é um transportador de grupos hexose.',[40,9,32,13],1],
  ['Depois, a UDP-glicose 4-epimerase converte a UDP-galactose de volta em UDP-glicose, usando NAD.',[48,47,26,52],2],
  ['Por que epimerase? Glicose e galactose só diferem na posição do OH do carbono 4: são epímeros em C-4.',[67,22,32,49],3]]},
 {s:51, pts:['Deficiência da uridil transferase → galactosemia','Retardo, alteração na fala, deficiência intelectual, dano hepático'], f:[
  ['Se a galactose-1-fosfato uridil transferase faltar, acontece a galactosemia severa.',[46,14,52,14],0],
  ['A galactose-1-fosfato se acumula, porque não consegue ir adiante.',[25,49,12,7],0],
  ['As consequências: retardo no crescimento, alteração na fala, deficiência intelectual e dano hepático.',[46,26,52,17],1]]},
 {s:52, pts:['Insulina → inserção do GLUT4 (músculo, coração, adiposo)','GLUT1, GLUT2: hepatócitos','GLUT3: neurônios'], f:[
  ['Por fim, o diabetes tipo 1.',[10,1,30,9],-1],
  ['A insulina desencadeia a inserção do GLUT4 na membrana do músculo esquelético, do coração e do tecido adiposo.',[1,38,44,26],0],
  ['Os hepatócitos usam GLUT1 e GLUT2, e os neurônios, GLUT3. Esses não dependem da insulina.',[1,80,44,12],1],
  ['No diabetes tipo 1, o pâncreas não secreta insulina. As vesículas com GLUT4 não se fundem à membrana, e a glicose não entra.',[46,2,53,40],0],
  ['Sem glicose, a célula mobiliza triacilglicerol da gota de gordura e produz corpos cetônicos, um combustível alternativo.',[66,38,33,48],0]]}
]},
/* ------------------------------------------------------------------ 7.8 */
{id:'a7v8', titulo:'Destinos do piruvato: fermentação lática e alcoólica', slides:'53–60',
resumo:'Destinos do piruvato: em condições aeróbias, o piruvato é oxidado a acetato (acetil-CoA), que entra no ciclo do ácido cítrico e é oxidado até CO₂ e H₂O; o NADH + H⁺ formado na desidrogenação do gliceraldeído-3-fosfato é reoxidado a NAD⁺ pela passagem de seus elétrons ao O₂ na respiração mitocondrial. Sem O₂, o piruvato pode virar lactato (com NADH → NAD⁺) ou acetaldeído (com saída de CO₂) e depois etanol (com NADH → NAD⁺). Fermentação lática: piruvato + NADH + H⁺ → L-lactato + NAD⁺, pela lactato desidrogenase; ΔG′° = −25,1 kJ/mol; regenera o NAD⁺ consumido pela gliceraldeído-3-fosfato desidrogenase (2 piruvato + 2 NADH → 2 lactato + 2 NAD⁺), permitindo que a glicólise continue. Ocorre em eritrócitos, tecido muscular e bactérias láticas. Vertebrados de pequeno porte realizam atividades intensas sem necessidade da fermentação lática; vertebrados de médio e grande porte usam a fermentação lática como fornecimento auxiliar de energia; também espécies marinhas que vivem em grandes profundidades. Taxa glicolítica em tumores: células tumorais em condições de hipóxia têm taxas elevadas de captação e degradação de glicose, elevada síntese de enzimas glicolíticas (hexocinase) e de transportadores GLUT1 e GLUT3; compostos como 2-desoxiglicose, lonidamina e 3-bromopiruvato inibem a hexocinase. Produtos alimentícios da fermentação lática: iogurte, kefir, shoyu, chucrute, queijos, picles. Fermentação alcoólica: piruvato → acetaldeído + CO₂ (piruvato descarboxilase, com TPP e Mg²⁺); acetaldeído + NADH + H⁺ → etanol + NAD⁺ (álcool desidrogenase). Realizada por microrganismos (Saccharomyces cerevisiae, levedura; Zymomonas mobilis, bactéria); usada na produção de etanol combustível, cerveja, vinho, outras bebidas alcoólicas e na panificação.',
mapa:{c:'Destinos do piruvato', r:[
 ['Aeróbio',['Piruvato → acetil-CoA → ciclo','NADH reoxidado pelo O₂ (mitocôndria)']],
 ['Fermentação lática',['Piruvato + NADH → lactato + NAD⁺','Lactato desidrogenase; −25,1 kJ/mol','Eritrócitos, músculo, bactérias láticas']],
 ['Por que fermentar?',['Regenerar NAD⁺','Glicólise continua sem O₂']],
 ['Tumores',['Hipóxia: muita glicólise','↑ GLUT1, GLUT3, hexocinase']],
 ['Fermentação alcoólica',['Piruvato descarboxilase (TPP) → acetaldeído + CO₂','Álcool desidrogenase → etanol','Levedura: pão, cerveja, vinho, etanol']]]},
cenas:[
 {s:53, pts:['Aeróbio: piruvato → acetato → ciclo do ácido cítrico → CO₂ + H₂O','NADH reoxidado pelo O₂ na mitocôndria'], f:[
  ['Destinos do piruvato.',[2,1,40,7],-1],
  ['Com oxigênio, o piruvato é oxidado a acetato, na forma de acetil-CoA, que entra no ciclo do ácido cítrico e vira CO₂ e água.',[2,19,96,13],0],
  ['E o NADH formado na etapa 6 da glicólise devolve seus elétrons ao O₂, na respiração mitocondrial, voltando a ser NAD⁺.',[2,43,96,23],1]]},
 {s:54, pts:['Lactato: NADH → NAD⁺','Acetaldeído (+ CO₂) → etanol: NADH → NAD⁺','Acetil-CoA (+ CO₂): oxidação completa'], f:[
  ['Três caminhos a partir do piruvato.',[39,21,18,11],-1],
  ['Sem oxigênio, ele pode virar lactato, gastando NADH.',[38,30,19,27],0],
  ['Ou pode perder CO₂ e virar acetaldeído, que depois vira etanol, também gastando NADH.',[15,28,22,54],1],
  ['Com oxigênio, perde CO₂ e vira acetil-CoA, para a oxidação completa.',[60,28,22,60],2],
  ['Repare no ponto central: nas fermentações, o objetivo é transformar NADH de volta em NAD⁺.']]},
 {s:55, pts:['Piruvato + NADH + H⁺ → L-lactato + NAD⁺','Lactato desidrogenase · ΔG′° = −25,1 kJ/mol','Eritrócitos, músculo, bactérias láticas'], f:[
  ['Fermentação lática: a lactato desidrogenase reduz o piruvato a L-lactato, usando NADH.',[2,28,56,42],0],
  ['O NAD⁺ regenerado volta para a etapa 6 da glicólise.',[23,37,11,8],0],
  ['Veja o ciclo: dois NAD⁺ viram dois NADH na glicólise, e voltam a ser NAD⁺ ao formar dois lactatos. Sem isso, a glicólise pararia!',[4,69,41,30],1],
  ['Ocorre em eritrócitos, no tecido muscular e nas bactérias láticas.',[59,17,36,20],2]]},
 {s:56, pts:['Pequeno porte: atividade intensa sem fermentação lática','Médio e grande porte: energia auxiliar','Espécies marinhas de grandes profundidades'], f:[
  ['Vertebrados de pequeno porte realizam atividades intensas sem precisar da fermentação lática.',[2,23,66,15],0],
  ['Vertebrados de médio e grande porte, como um atleta num tiro de cem metros ou um jacaré no ataque, usam a fermentação lática como fonte auxiliar de energia.',[2,50,96,16],1],
  ['E espécies marinhas que vivem em grandes profundidades também dependem dela.',[2,78,66,15],2]]},
 {s:57, pts:['Tumores em hipóxia: muita captação e degradação de glicose','↑ enzimas glicolíticas e GLUT1, GLUT3','Inibidores da hexocinase: 2-desoxiglicose, lonidamina, 3-bromopiruvato'], f:[
  ['Taxa glicolítica em tumores.',[2,8,40,7],-1],
  ['Células tumorais muitas vezes vivem em hipóxia, com pouco oxigênio.',[50,18,48,6],0],
  ['Elas captam e degradam muita glicose, e fazem muito lactato.',[50,27,48,12],0],
  ['Produzem mais enzimas glicolíticas e mais transportadores GLUT1 e GLUT3. Veja as setas verdes.',[10,20,15,36],1],
  ['Por isso, compostos como 2-desoxiglicose, lonidamina e 3-bromopiruvato, que inibem a hexocinase, são estudados contra o câncer.',[24,44,24,19],2]]},
 {s:58, pts:['Iogurte, kefir, shoyu, chucrute, queijos, picles'], f:[
  ['A fermentação lática está na sua mesa: iogurte, kefir, shoyu,',[1,10,98,40],0],
  ['chucrute, queijos e picles.',[1,53,98,45],0]]},
 {s:59, pts:['Piruvato → acetaldeído + CO₂ (piruvato descarboxilase, TPP, Mg²⁺)','Acetaldeído + NADH → etanol + NAD⁺ (álcool desidrogenase)','Levedura (Saccharomyces) e Zymomonas'], f:[
  ['Fermentação alcoólica, em duas etapas.',[1,9,64,6],-1],
  ['Primeiro, a piruvato descarboxilase, com TPP e magnésio, retira um CO₂ do piruvato e forma acetaldeído.',[2,20,36,36],0],
  ['Lembra da TPP? A coenzima derivada da vitamina B1, que carrega aldeídos.',[14,28,13,20],0],
  ['Depois, a álcool desidrogenase reduz o acetaldeído a etanol, usando NADH. O NAD⁺ é regenerado.',[39,20,23,36],1],
  ['É feita por microrganismos, como a levedura Saccharomyces cerevisiae e a bactéria Zymomonas mobilis.',[2,65,58,12],2],
  ['E é usada para produzir etanol combustível, cerveja, vinho e outras bebidas, e na panificação: o CO₂ faz o pão crescer.',[2,81,58,11],2]]},
 {s:60, pts:['Etanol combustível, destilados, cerveja'], f:[
  ['Etanol combustível, uísque, cerveja e bebidas destiladas: todos dependem da fermentação alcoólica.',[3,10,94,88],0]]}
]},
/* ------------------------------------------------------------------ 7.9 */
{id:'a7v9', titulo:'Via das pentoses-fosfato', slides:'61–69',
resumo:'Via das pentoses-fosfato (via do fosfogliconato, via da hexose-monofosfato): via alternativa de oxidação da glicose (glicose-6-fosfato) que leva à produção de 3 compostos: ribose-5-fosfato, CO₂ e NADPH (nicotinamida adenina dinucleotídeo fosfato); a energia da oxidação da glicose é armazenada na forma de NADPH + H⁺. NADPH: necessário em processos que usam a energia livre da oxidação metabólica para a biossíntese redutora; NADH + H⁺: usado para sintetizar ATP (fosforilação oxidativa). Células de divisão rápida (medula óssea, pele, mucosa intestinal) usam a ribose-5-fosfato para síntese de RNA, DNA e coenzimas (NADH, FADH₂, coenzima A). Em outros tecidos o NADPH é o produto essencial: reduções biossintéticas (síntese de ácidos graxos no tecido adiposo, fígado e glândulas mamárias; colesterol e hormônios esteroides) e mecanismos de proteção contra o estresse oxidativo. A via tem duas fases. Fase oxidativa: glicose-6-fosfato → 6-fosfoglicono-δ-lactona (glicose-6-fosfato desidrogenase, G6PD, gerando um NADPH) → 6-fosfogliconato (lactonase) → ribulose-5-fosfato + CO₂ (6-fosfogliconato desidrogenase, gerando outro NADPH) → ribose-5-fosfato (fosfopentose isomerase). Equação: glicose-6-fosfato + 2 NADP⁺ + H₂O → ribose-5-fosfato + CO₂ + 2 NADPH + 2 H⁺. Quando a D-ribose é necessária, esse é o ponto final. NADPH e glutationa: o NADPH mantém a glutationa reduzida (GSH, via glutationa redutase), que a glutationa peroxidase usa para eliminar peróxido de hidrogênio (H₂O₂ → 2 H₂O), protegendo lipídeos, proteínas e DNA de danos oxidativos (desintoxicação). Deficiência de G6PD: alta incidência em regiões de malária (África tropical, Oriente Médio, sul da Ásia); a seleção natural mantém o genótipo deficiente porque protege contra o parasita; frequência aproximada de 25%. Fase não oxidativa: quando a ribose-5-fosfato não é a prioridade (a célula quer NADPH), as pentoses-fosfato são recicladas em glicose-6-fosfato; a ribulose-5-fosfato epimerase forma xilulose-5-fosfato; transcetolase e transaldolase rearranjam os esqueletos de carbono: seis açúcares-fosfato de cinco carbonos são convertidos em cinco açúcares-fosfato de seis carbonos. Regulação: quando o NADPH é formado mais rápido do que é consumido (biossíntese e redução da glutationa), a [NADPH] aumenta e inibe a primeira enzima da via (glicose-6-fosfato desidrogenase); a glicose-6-fosfato então vai para a glicólise.',
mapa:{c:'Via das pentoses-fosfato', r:[
 ['Produtos',['Ribose-5-fosfato','CO₂','NADPH']],
 ['Para quê?',['Ribose: RNA, DNA, coenzimas','NADPH: biossíntese redutora (ácidos graxos, colesterol, esteroides)','NADPH: proteção antioxidante']],
 ['Fase oxidativa',['G6P → 6-fosfogliconato (G6PD, 1º NADPH)','→ ribulose-5-P + CO₂ (2º NADPH)','→ ribose-5-fosfato']],
 ['Glutationa',['NADPH mantém GSH','GSH elimina H₂O₂','Deficiência de G6PD × malária']],
 ['Fase não oxidativa',['Epimerase → xilulose-5-P','Transcetolase e transaldolase','6 C5 → 5 C6']],
 ['Regulação',['NADPH alto inibe a G6PD']]]},
cenas:[
 {s:61, pts:['Via alternativa de oxidação da glicose-6-fosfato','Produtos: ribose-5-fosfato, CO₂ e NADPH','Energia guardada como NADPH + H⁺'], f:[
  ['Última parte da aula: a via das pentoses-fosfato, também chamada via do fosfogliconato ou da hexose-monofosfato.',[5,1,92,12],-1],
  ['É uma via alternativa de oxidação da glicose-6-fosfato, que produz três compostos.',[2,18,96,12],0],
  ['Ribose-5-fosfato, a pentose dos nucleotídeos,',[3,33,60,30],1],
  ['CO₂,',[3,57,15,9],1],
  ['e NADPH, nicotinamida adenina dinucleotídeo fosfato.',[3,70,82,10],1],
  ['A energia da oxidação da glicose fica guardada como NADPH⁺ H⁺, e não como ATP.',[2,88,96,9],2]]},
 {s:62, pts:['NADPH: biossíntese redutora · NADH: ATP','Divisão rápida: ribose-5-fosfato para DNA, RNA, coenzimas','Outros tecidos: NADPH para ácidos graxos, colesterol, esteroides e proteção'], f:[
  ['Qual a diferença entre NADPH e NADH?',[4,18,94,24],-1],
  ['O NADPH é usado na biossíntese redutora. O NADH é usado para fazer ATP, na fosforilação oxidativa. Dica: o P de NADPH lembra Produção de moléculas.',[4,18,94,24],0],
  ['Células de divisão rápida, como medula óssea, pele e mucosa intestinal, usam a ribose-5-fosfato para fazer RNA, DNA e coenzimas.',[4,49,94,12],1],
  ['Em outros tecidos, o NADPH é o produto essencial: para síntese de ácidos graxos, no tecido adiposo, fígado e glândulas mamárias, de colesterol e de hormônios esteroides,',[4,67,94,20],2],
  ['e para os mecanismos de proteção contra o estresse oxidativo.',[4,88,94,8],2]]},
 {s:63, pts:['Fase oxidativa: G6P → 6-fosfogliconato (1º NADPH)','6-fosfogliconato → ribulose-5-fosfato + CO₂ (2º NADPH)','→ ribose-5-fosfato'], f:[
  ['A via das pentoses tem duas fases.',[2,25,40,10],-1],
  ['Na fase oxidativa, a glicose-6-fosfato é convertida em 6-fosfogliconato, gerando um NADPH.',[54,22,26,32],0],
  ['Depois, o 6-fosfogliconato perde um CO₂, vira ribulose-5-fosfato, e gera outro NADPH.',[54,45,26,25],1],
  ['A ribulose-5-fosfato vira ribose-5-fosfato, usada para nucleotídeos, coenzimas, DNA e RNA.',[54,62,20,36],2],
  ['Repare à direita: o NADPH vai para a glutationa redutase e para a biossíntese de ácidos graxos e esteróis.',[79,27,18,38],2],
  ['E à esquerda, a transcetolase e a transaldolase: a fase não oxidativa, que recicla os açúcares.',[44,22,14,64],0]]},
 {s:64, pts:['NADPH → glutationa reduzida (GSH)','GSH + glutationa peroxidase: H₂O₂ → 2 H₂O','Deficiência de G6PD: proteção contra malária (~25%)'], f:[
  ['NADPH e glutationa na proteção contra espécies reativas de oxigênio, um processo de desintoxicação.',[37,12,23,10],-1],
  ['O peróxido de hidrogênio é perigoso: pode gerar radicais que danificam lipídeos, proteínas e DNA.',[1,24,30,48],0],
  ['A glutationa peroxidase usa a glutationa reduzida, GSH, para transformar o peróxido em água.',[24,30,36,30],0],
  ['A glutationa oxidada, GSSG, volta a ser GSH pela glutationa redutase, que gasta NADPH. E o NADPH vem da G6PD, a primeira enzima da via das pentoses.',[22,63,30,34],1],
  ['Curiosidade: a deficiência de G6PD é comum onde há malária, na África tropical, Oriente Médio e sul da Ásia, com frequência de cerca de 25%.',[61,14,37,42],2],
  ['A seleção natural mantém esse genótipo porque ele protege contra o parasita da malária.',[61,30,37,18],2]]},
 {s:65, pts:['G6P + 2 NADP⁺ + H₂O → ribose-5-fosfato + CO₂ + 2 NADPH + 2 H⁺','Ponto final quando a D-ribose é necessária'], f:[
  ['A fase oxidativa em detalhe.',[68,1,30,8],-1],
  ['A glicose-6-fosfato desidrogenase oxida a glicose-6-fosfato, gerando o primeiro NADPH e uma lactona.',[3,1,30,60],0],
  ['A lactonase abre o anel e forma o 6-fosfogliconato.',[3,58,30,40],0],
  ['A 6-fosfogliconato desidrogenase gera o segundo NADPH e libera CO₂, formando a ribulose-5-fosfato.',[33,8,28,44],0],
  ['A fosfopentose isomerase forma a D-ribose-5-fosfato. Quando a ribose é necessária, a via termina aqui.',[34,52,55,26],1],
  ['Equação: glicose-6-fosfato mais dois NADP⁺ e água dá ribose-5-fosfato, CO₂ e dois NADPH.',[53,83,46,15],0]]},
 {s:66, pts:['Fase não oxidativa: quando a ribose-5-fosfato não é prioridade','Pentoses voltam a ser glicose-6-fosfato'], f:[
  ['E se a célula precisa de NADPH, mas não de ribose? Por exemplo, no tecido adiposo, fazendo ácidos graxos.',[9,68,34,13],0],
  ['Aí entra a fase não oxidativa: a transcetolase e a transaldolase reciclam as pentoses de volta a glicose-6-fosfato.',[44,30,16,40],1],
  ['Assim a via pode girar várias vezes, produzindo muito NADPH.',[60,8,38,60],1]]},
 {s:67, pts:['Ribulose-5-fosfato ⇌ xilulose-5-fosfato (epimerase)','Pentoses recicladas em glicose-6-fosfato'], f:[
  ['Na fase não oxidativa, as pentoses-fosfato produzidas na fase oxidativa são recicladas em glicose-6-fosfato.',[3,16,95,13],0],
  ['Primeiro, a ribulose-5-fosfato epimerase converte a ribulose-5-fosfato em xilulose-5-fosfato.',[15,35,56,58],1]]},
 {s:68, pts:['Transcetolase e transaldolase','6 açúcares de 5C → 5 açúcares de 6C'], f:[
  ['A reciclagem envolve uma série de rearranjos dos esqueletos de carbono, pela transcetolase e pela transaldolase.',[10,13,60,67],0],
  ['A conta fecha: seis moléculas de cinco carbonos, trinta carbonos, viram cinco moléculas de seis carbonos, também trinta carbonos.',[64,13,30,67],1],
  ['Como um jogo de troca de peças: os carbonos são redistribuídos, nenhum se perde.',[5,81,90,17],1]]},
 {s:69, pts:['NADPH alto inibe a 1ª enzima (G6PD)','G6P vai para a glicólise'], f:[
  ['Regulação da via das pentoses.',[8,9,84,20],-1],
  ['Quando o NADPH é formado mais rápido do que é consumido, na biossíntese e na redução da glutationa, a concentração de NADPH aumenta',[8,9,84,20],0],
  ['e inibe a primeira enzima da via, a glicose-6-fosfato desidrogenase. Veja o X.',[12,52,25,10],0],
  ['Aí a glicose-6-fosfato segue pela glicólise.',[12,45,25,10],1],
  ['Fim da aula 7! Agora, quiz e identificação.']]}
]},
/* ------------------------------------------------------------------ RESUMÃO */
{id:'a7vR', titulo:'Resumão: Glicólise, fermentação e via das pentoses', slides:'2–69', resumao:true,
resumo:'Revisão da Aula 7: glicose central; glicólise = 10 etapas (preparatória 1–5, gasta 2 ATP; pagamento 6–10, forma 4 ATP + 2 NADH); enzimas e ΔG′° de cada etapa; pontos irreversíveis e regulados: hexocinase (HK I–III inibidas pela G6P; HK IV/glicocinase no fígado, Km alto), PFK-1 (ATP e citrato inibem; AMP, ADP e frutose-2,6-bifosfato ativam), piruvato cinase (ATP, acetil-CoA e ácidos graxos inibem; isoenzima L inibida por fosforilação); fosforilação ao nível do substrato (etapas 7 e 10); saldo 2 ATP; −146 kJ/mol até piruvato; vias alimentadoras (glicogênio fosforilase, fosfoglicomutase, glicose-6-fosfatase, dissacaridases, amilases, frutose, galactose e galactosemia, GLUT4 e insulina); destinos do piruvato (acetil-CoA, lactato, etanol); fermentações regeneram NAD⁺; via das pentoses (ribose-5-fosfato, CO₂, 2 NADPH; G6PD; glutationa; fase não oxidativa; NADPH inibe a G6PD).',
mapa:{c:'Resumão: Glicólise', r:[
 ['Preparatória',['Hexocinase (ATP)','Isomerase','PFK-1 (ATP)','Aldolase','Triose-P isomerase']],
 ['Pagamento',['G3P desidrogenase (NADH)','Fosfoglicerato cinase (ATP)','Mutase, enolase','Piruvato cinase (ATP)']],
 ['Balanço',['2 ATP + 2 NADH + 2 piruvato','−146 kJ/mol']],
 ['Regulação',['HK, PFK-1, PK (irreversíveis)']],
 ['Piruvato',['Aeróbio: acetil-CoA','Lactato ou etanol: regeneram NAD⁺']],
 ['Pentoses',['Ribose-5-P + CO₂ + 2 NADPH','NADPH inibe a G6PD']]]},
cenas:[
 {s:7, pts:['10 etapas, duas fases'], f:[
  ['Bem-vindo ao resumão da aula 7!'],
  ['A glicólise tem dez etapas: cinco na fase preparatória, que gasta ATP, e cinco na fase de pagamento, que gera ATP e NADH.',[4,31,88,60]]]},
 {s:8, pts:['Hexocinase: 1º ATP gasto'], f:[
  ['Etapa 1: a hexocinase fosforila a glicose em glicose-6-fosfato, gastando o primeiro ATP. É irreversível.',[0,24,75,66]]]},
 {s:15, pts:['HK I–III × HK IV'], f:[
  ['As hexocinases I a III são inibidas pela glicose-6-fosfato. A hexocinase IV, a glicocinase do fígado, tem Km alto e não é inibida por ela.',[2,12,96,86]]]},
 {s:20, pts:['PFK-1: principal ponto de controle'], f:[
  ['Etapa 3: a PFK-1 gasta o segundo ATP. ATP e citrato inibem; AMP, ADP e frutose-2,6-bifosfato ativam.',[4,12,92,82]]]},
 {s:22, pts:['Aldolase e triose-fosfato isomerase'], f:[
  ['A aldolase quebra a frutose-1,6-bifosfato em duas trioses, e a triose-fosfato isomerase transforma tudo em gliceraldeído-3-fosfato.',[4,8,94,88]]]},
 {s:27, pts:['Etapas 6 e 7: NADH e ATP'], f:[
  ['Na etapa 6 forma-se NADH e o 1,3-bifosfoglicerato; na etapa 7, o primeiro ATP, por fosforilação ao nível do substrato.',[0,6,97,92]]]},
 {s:31, pts:['Piruvato cinase: ATP'], f:[
  ['Depois da mutase e da enolase, a piruvato cinase transfere o fosfato do PEP para o ADP: mais ATP.',[0,8,92,90]]]},
 {s:35, pts:['Saldo: 2 ATP e 2 NADH'], f:[
  ['Saldo: quatro ATP formados, menos dois gastos, dá dois ATP, além de dois NADH e dois piruvatos.',[2,26,94,50]]]},
 {s:42, pts:['Glicogênio → glicose-1-fosfato → G6P'], f:[
  ['O glicogênio é quebrado por fosforólise pela glicogênio fosforilase, gerando glicose-1-fosfato, que a fosfoglicomutase converte em glicose-6-fosfato.',[3,12,94,78]]]},
 {s:50, pts:['Galactose e galactosemia'], f:[
  ['A galactose é convertida em glicose-1-fosfato com ajuda da UDP-glicose. A falta da uridil transferase causa galactosemia.',[1,0,98,98]]]},
 {s:54, pts:['Destinos do piruvato'], f:[
  ['O piruvato vira acetil-CoA com oxigênio; sem oxigênio, vira lactato ou etanol, regenerando o NAD⁺.',[15,18,66,70]]]},
 {s:63, pts:['Via das pentoses'], f:[
  ['A via das pentoses gera ribose-5-fosfato, CO₂ e dois NADPH. O NADPH serve para biossíntese e para manter a glutationa reduzida.',[2,12,94,86]],
  ['Fim do resumão! Agora, quiz e identificação.']]}
]}
],
/* =================================================================== QUESTÕES */
questoes:[
/* a7v1 */
{id:'a7q1',t:'mc',v:'a7v1',s:6,fix:1,q:'Na glicólise, uma molécula de glicose (6C) origina:',a:['2 moléculas de piruvato (3C)','1 piruvato e 3 CO₂','2 acetil-CoA','6 CO₂'],r:0,e:'Parte da energia é conservada como ATP e NADH + H⁺.'},
{id:'a7q2',t:'mc',v:'a7v1',s:7,fix:1,q:'Quantas etapas tem a glicólise e como se dividem?',a:['10 etapas: 1–5 preparatória e 6–10 pagamento','8 etapas: 1–4 e 5–8','10 etapas: 1–3 preparatória e 4–10 pagamento','5 etapas, todas de pagamento'],r:0,e:'Slide 7.'},
{id:'a7q3',t:'mc',v:'a7v1',s:4,fix:1,q:'Em quais células a glicose, por meio da glicólise, é a única fonte de energia metabólica?',a:['Eritrócitos, medula renal, cérebro e espermatozoides','Hepatócitos e adipócitos','Todas as células musculares','Nenhuma'],r:0,e:'Slide 4.'},
{id:'a7q4',t:'vf',v:'a7v1',s:7,q:'Todos os açúcares e derivados da glicólise são isômeros L.',r:false,e:'Falso: são isômeros D (slide 7).'},
{id:'a7q5',t:'mc',v:'a7v1',s:2,q:'Qual destino da glicose produz ribose-5-fosfato?',a:['Oxidação pela via das pentoses-fosfato','Glicólise','Armazenamento como glicogênio','Síntese de polímeros estruturais'],r:0,e:'A glicólise produz piruvato.'},
{id:'a7q6',t:'vf',v:'a7v1',s:3,q:'A palavra glicólise significa "quebra do açúcar" (glykys = doce; lysis = quebra).',r:true,e:'Slide 3.'},
/* a7v2 */
{id:'a7q7',t:'mc',v:'a7v2',s:8,fix:1,q:'Na etapa 1, a glicose é fosforilada em qual carbono e por qual doador?',a:['C-6, pelo ATP','C-1, pelo fosfato inorgânico','C-6, pelo GTP','C-2, pelo PEP'],r:0,e:'Glicose + ATP → glicose-6-fosfato + ADP (hexocinase, Mg²⁺).'},
{id:'a7q8',t:'mc',v:'a7v2',s:8,q:'O que fazem as cinases?',a:['Transferem o grupo fosforila terminal do ATP para um aceptor nucleofílico','Removem fosfatos por hidrólise','Isomerizam açúcares','Oxidam aldeídos'],r:0,e:'Slide 8.'},
{id:'a7q9',t:'vf',v:'a7v2',s:12,fix:1,q:'A reação da hexocinase é reversível sob as condições intracelulares.',r:false,e:'Falso: a reação da hexocinase é irreversível nas condições intracelulares (ΔG′° = −16,7 kJ/mol).'},
{id:'a7q10',t:'mc',v:'a7v2',s:14,fix:1,q:'Qual isoenzima tem maior afinidade pela glicose (menor Km)?',a:['Hexocinase I (músculo, cérebro)','Hexocinase IV (fígado, pâncreas)','As duas têm o mesmo Km','Nenhuma liga glicose'],r:0,e:'A HK IV atinge metade da saturação só com 10 mM de glicose.'},
{id:'a7q11',t:'mc',v:'a7v2',s:15,fix:1,q:'As hexocinases I, II e III são inibidas alostericamente por:',a:['Glicose-6-fosfato (produto)','Glicose','AMP','Frutose-2,6-bifosfato'],r:0,e:'A HK IV não é inibida pela G-6-P.'},
{id:'a7q12',t:'mc',v:'a7v2',s:15,q:'A hexocinase IV (glicocinase) é inibida quando:',a:['A glicose no sangue está abaixo de 5 mM','A G-6-P se acumula','O ATP está baixo','A insulina está alta'],r:0,e:'Slide 15.'},
{id:'a7q13',t:'mc',v:'a7v2',s:12,q:'Além da glicose, a hexocinase fosforila:',a:['D-frutose e D-manose','Galactose e lactose','Ribose e desoxirribose','Glicerol'],r:0,e:'Slide 12.'},
{id:'a7q14',t:'ab',v:'a7v2',s:14,q:'Por que faz sentido fisiológico o fígado usar a hexocinase IV (Km alto) e o cérebro a hexocinase I (Km baixo)?',g:'A <b>hexocinase I</b> (Km baixo) fica quase saturada mesmo com pouca glicose: o <b>cérebro e o músculo</b> captam glicose sempre. A <b>hexocinase IV</b> (Km alto, meia saturação em ~10 mM, acima da glicemia) só trabalha intensamente quando a glicose do sangue está <b>alta</b> (após refeição): o <b>fígado</b> armazena o excesso, sem "roubar" glicose dos outros tecidos quando ela está baixa (e ainda é inibida se a glicemia < 5 mM, não sendo inibida pela G-6-P).'},
/* a7v3 */
{id:'a7q15',t:'mc',v:'a7v3',s:16,fix:1,q:'A etapa 2 da glicólise converte:',a:['Glicose-6-fosfato em frutose-6-fosfato (fosfo-hexose isomerase)','Frutose-6-fosfato em frutose-1,6-bifosfato','Glicose em glicose-6-fosfato','DHAP em gliceraldeído-3-fosfato'],r:0,e:'ΔG′° = +1,7 kJ/mol.'},
{id:'a7q16',t:'mc',v:'a7v3',s:18,fix:1,q:'Qual enzima catalisa a etapa 3 (frutose-6-fosfato → frutose-1,6-bifosfato)?',a:['Fosfofrutocinase-1 (PFK-1)','Aldolase','Hexocinase','Piruvato cinase'],r:0,e:'ΔG′° = −14,2 kJ/mol; essencialmente irreversível.'},
{id:'a7q17',t:'mc',v:'a7v3',s:20,fix:1,q:'São ATIVADORES da PFK-1:',a:['AMP, ADP e frutose-2,6-bifosfato','ATP e citrato','Glicose-6-fosfato e ATP','Acetil-CoA e ácidos graxos'],r:0,e:'ATP e citrato inibem.'},
{id:'a7q18',t:'vf',v:'a7v3',s:20,q:'A PFK-1 é inibida quando a célula está bem suprida de outro combustível.',r:true,e:'Ex.: citrato elevado.'},
{id:'a7q19',t:'mc',v:'a7v3',s:20,q:'A frutose-2,6-bifosfato atua na PFK-1 como:',a:['Ativador alostérico que aumenta a afinidade pela frutose-6-fosfato','Inibidor competitivo','Substrato da reação','Produto da reação'],r:0,e:'Slide 20.'},
{id:'a7q20',t:'mc',v:'a7v3',s:19,q:'Alguns protistas, bactérias e vegetais possuem uma fosfofrutocinase que usa como doador de fosfato:',a:['Pirofosfato (PPi)','GTP','Fosfoenolpiruvato','Fosfato inorgânico apenas'],r:0,e:'ΔG′° = −2,9 kJ/mol.'},
{id:'a7q21',t:'mc',v:'a7v3',s:22,fix:1,q:'A aldolase cliva a frutose-1,6-bifosfato em:',a:['Di-hidroxiacetona fosfato e gliceraldeído-3-fosfato','Dois piruvatos','Glicose e frutose','Duas moléculas de 3-fosfoglicerato'],r:0,e:'ΔG′° = +23,8 kJ/mol.'},
{id:'a7q22',t:'mc',v:'a7v3',s:23,fix:1,q:'Por que a triose-fosfato isomerase é necessária?',a:['Apenas o gliceraldeído-3-fosfato segue nas etapas seguintes','Para formar ATP','Para regenerar NAD⁺','Para liberar CO₂'],r:0,e:'A DHAP é rápida e reversivelmente convertida em G3P.'},
{id:'a7q23',t:'vf',v:'a7v3',s:22,q:'A etapa da aldolase tem ΔG′° positivo (+23,8 kJ/mol) e, mesmo assim, ocorre na célula.',r:true,e:'Os produtos são removidos rapidamente, e o ΔG real fica próximo de zero.'},
{id:'a7q24',t:'mc',v:'a7v3',s:21,q:'Em alta concentração de ATP, a curva de atividade da PFK-1 versus [frutose-6-fosfato]:',a:['Fica sigmoide e deslocada para a direita (menor afinidade)','Fica hiperbólica e mais alta','Não muda','Cai a zero'],r:0,e:'Comportamento de enzima alostérica.'},
/* a7v4 */
{id:'a7q25',t:'mc',v:'a7v4',s:25,fix:1,q:'Na etapa 6, a gliceraldeído-3-fosfato desidrogenase usa:',a:['Fosfato inorgânico e NAD⁺','ATP e NADH','FAD e GTP','ADP e NADP⁺'],r:0,e:'Forma 1,3-bifosfoglicerato + NADH + H⁺.'},
{id:'a7q26',t:'mc',v:'a7v4',s:26,q:'A energia da oxidação do aldeído na etapa 6 fica conservada:',a:['No grupo acil-fosfato em C-1 do 1,3-bifosfoglicerato','No CO₂ liberado','Na água formada','No piruvato'],r:0,e:'Slide 26.'},
{id:'a7q27',t:'mc',v:'a7v4',s:27,fix:1,q:'O intermediário comum que acopla as etapas 6 e 7 é:',a:['1,3-Bifosfoglicerato','3-Fosfoglicerato','Fosfoenolpiruvato','Gliceraldeído-3-fosfato'],r:0,e:'Slide 27.'},
{id:'a7q28',t:'calc',v:'a7v4',s:27,q:'A etapa 6 tem ΔG′° = +6,3 kJ/mol e a etapa 7, −18,5 kJ/mol. Qual o ΔG′° da reação somada?',num:-12.2,unid:'kJ/mol',tol:0.1,passos:['Reações acopladas: os ΔG′° se somam.','ΔG′° = 6,3 + (−18,5).','ΔG′° = <b>−12,2 kJ/mol</b>: o conjunto é favorável.']},
{id:'a7q29',t:'mc',v:'a7v4',s:28,fix:1,q:'A formação de ATP pela transferência de fosforila do 1,3-bifosfoglicerato para o ADP é chamada:',a:['Fosforilação ao nível do substrato','Fosforilação oxidativa','Fosforilação ligada à respiração','Fotofosforilação'],r:0,e:'Também ocorre na etapa 10 (PEP → piruvato).'},
{id:'a7q30',t:'mc',v:'a7v4',s:29,q:'A fosfoglicerato mutase:',a:['Transfere o fosforila de C-3 para C-2 do glicerato','Remove água do 2-fosfoglicerato','Forma ATP','Oxida o gliceraldeído'],r:0,e:'3-PG → 2-PG; ΔG′° = +4,4 kJ/mol.'},
{id:'a7q31',t:'mc',v:'a7v4',s:30,fix:1,q:'A enolase converte 2-fosfoglicerato em:',a:['Fosfoenolpiruvato, removendo uma molécula de água','Piruvato e ATP','3-fosfoglicerato','Lactato'],r:0,e:'Segunda reação que gera composto com alto potencial de transferência de fosforila.'},
{id:'a7q32',t:'mc',v:'a7v4',s:30,q:'O ΔG′° de hidrólise do PEP é cerca de:',a:['−61,9 kJ/mol','−17,6 kJ/mol','−30,5 kJ/mol','+7,5 kJ/mol'],r:0,e:'O do 2-fosfoglicerato é −17,6 kJ/mol.'},
{id:'a7q33',t:'mc',v:'a7v4',s:31,fix:1,q:'A etapa 10 é catalisada pela:',a:['Piruvato cinase (Mg²⁺, K⁺), formando piruvato e ATP','Piruvato descarboxilase','Lactato desidrogenase','Enolase'],r:0,e:'ΔG′° = −31,4 kJ/mol.'},
{id:'a7q34',t:'vf',v:'a7v4',s:31,q:'O piruvato formado na etapa 10 predomina, em pH 7,0, na forma enólica.',r:false,e:'Forma-se a enólica, que tautomeriza; a forma <b>cetônica</b> predomina em pH 7,0.'},
{id:'a7q35',t:'mc',v:'a7v4',s:25,q:'Em quais etapas se forma ATP na glicólise?',a:['Etapas 7 e 10','Etapas 1 e 3','Etapas 6 e 9','Etapas 4 e 5 (fase preparatória)'],r:0,e:'Nas etapas 1 e 3 o ATP é gasto; na 6 forma-se NADH.'},
/* a7v5 */
{id:'a7q36',t:'mc',v:'a7v5',s:32,fix:1,q:'A piruvato cinase é inibida alostericamente por:',a:['ATP, acetil-CoA e ácidos graxos de cadeia longa','AMP e ADP','Frutose-1,6-bifosfato','Glicose'],r:0,e:'Todos sinalizam energia abundante.'},
{id:'a7q37',t:'mc',v:'a7v5',s:32,q:'A isoenzima L (fígado) da piruvato cinase é inibida por fosforilação quando:',a:['A glicose sanguínea está baixa','A glicose sanguínea está alta','O ATP está baixo','O oxigênio falta'],r:0,e:'O fígado poupa glicose.'},
{id:'a7q38',t:'mc',v:'a7v5',s:35,fix:1,q:'O saldo líquido de ATP da glicólise por glicose é:',a:['2 ATP','4 ATP','36 ATP','0 ATP'],r:0,e:'4 formados − 2 gastos.'},
{id:'a7q39',t:'calc',v:'a7v5',s:35,q:'Monte o balanço de ATP da glicólise para 1 glicose: quantos são gastos, quantos formados e qual o saldo?',num:2,unid:'ATP',passos:['Gastos: etapa 1 (hexocinase) + etapa 3 (PFK-1) = <b>2 ATP</b>.','Formados: etapa 7 (×2) + etapa 10 (×2) = <b>4 ATP</b>.','Saldo = 4 − 2 = <b>2 ATP</b> (+ 2 NADH, etapa 6 ×2).']},
{id:'a7q40',t:'calc',v:'a7v5',s:38,q:'Em condições aeróbias, cada NADH citosólico rende 1,5 ATP (lançadeira menos eficiente). Quantos ATP, no total, a glicólise de 1 glicose rende contando o saldo e os NADH?',num:5,unid:'ATP',passos:['Saldo direto: 2 ATP.','2 NADH × 1,5 = 3 ATP.','Total = 2 + 3 = <b>5 ATP</b> (seriam 8 com 3,0 ATP por NADH).']},
{id:'a7q41',t:'mc',v:'a7v5',s:36,fix:1,q:'A degradação da glicose até piruvato tem ΔG′° = −146 kJ/mol, enquanto a oxidação completa a CO₂ e H₂O tem −2.840 kJ/mol. Isso indica que:',a:['Os dois piruvatos ainda contêm a maior parte da energia da glicose','A glicólise extrai quase toda a energia','O piruvato não tem energia','A glicólise é endergônica'],r:0,e:'Slide 36.'},
{id:'a7q42',t:'mc',v:'a7v5',s:37,fix:1,q:'Uma função dos grupos fosforila nos intermediários glicolíticos é:',a:['Impedir que eles saiam da célula','Torná-los apolares','Aumentar a energia de ativação','Transportá-los para o núcleo'],r:0,e:'Também conservam energia e ajudam a baixar a energia de ativação.'},
{id:'a7q43',t:'vf',v:'a7v5',s:37,q:'Nenhum dos nove intermediários entre a glicose e o piruvato é fosforilado.',r:false,e:'Falso: todos os nove intermediários entre a glicose e o piruvato são fosforilados (slide 37).'},
{id:'a7q44',t:'mc',v:'a7v5',s:36,q:'A equação global da glicólise é:',a:['Glicose + 2NAD⁺ + 2ADP + 2Pi → 2 piruvato + 2NADH + 2H⁺ + 2ATP + 2H₂O','Glicose + 6O₂ → 6CO₂ + 6H₂O','Glicose + 2ATP → 2 lactato','Glicose → 2 etanol + 2CO₂'],r:0,e:'Slide 36.'},
{id:'a7q45',t:'ab',v:'a7v5',q:'Quais são as três etapas irreversíveis (e reguladas) da glicólise? Cite um regulador de cada.',g:'<b>Etapa 1 – hexocinase</b>: HK I–III inibidas pela glicose-6-fosfato (HK IV inibida com glicemia < 5 mM). <b>Etapa 3 – PFK-1</b>: inibida por ATP e citrato; ativada por AMP, ADP e frutose-2,6-bifosfato. <b>Etapa 10 – piruvato cinase</b>: inibida por ATP, acetil-CoA e ácidos graxos de cadeia longa; isoenzima L inibida por fosforilação (glicemia baixa).'},
/* a7v6 */
{id:'a7q46',t:'mc',v:'a7v6',s:42,fix:1,q:'A glicogênio fosforilase libera glicose do glicogênio na forma de:',a:['Glicose-1-fosfato, por fosforólise na extremidade não redutora','Glicose livre, por hidrólise','Glicose-6-fosfato, gastando ATP','Maltose'],r:0,e:'A fosfoglicomutase converte G1P em G6P.'},
{id:'a7q47',t:'mc',v:'a7v6',s:42,fix:1,q:'Qual enzima converte glicose-1-fosfato em glicose-6-fosfato?',a:['Fosfoglicomutase','Hexocinase','Glicose-6-fosfatase','Fosfo-hexose isomerase'],r:0,e:'Slide 42.'},
{id:'a7q48',t:'mc',v:'a7v6',s:44,q:'No fígado, o que permite liberar glicose livre para o sangue?',a:['A glicose-6-fosfatase, que remove o fosfato','A hexocinase','A fosforilase sozinha','A PFK-1'],r:0,e:'O músculo não libera glicose para o sangue.'},
{id:'a7q49',t:'mc',v:'a7v6',s:45,fix:1,q:'A lactase hidrolisa a lactose em:',a:['D-galactose + D-glicose','2 D-glicose','D-frutose + D-glicose','D-galactose + D-frutose'],r:0,e:'Sacarase: frutose + glicose; maltase e trealase: 2 glicose.'},
{id:'a7q50',t:'mc',v:'a7v6',s:45,q:'A sacarase hidrolisa a sacarose em:',a:['D-frutose + D-glicose','2 D-glicose','D-galactose + D-glicose','Dextrinas'],r:0,e:'Slide 45.'},
{id:'a7q51',t:'mc',v:'a7v6',s:47,fix:1,q:'A α-amilase salivar atua em:',a:['Ligações α1→4 internas do amido, gerando oligossacarídeos','Ligações α1→6 (ramificações)','Ligações β1→4 da celulose','Ligações peptídicas'],r:0,e:'As dextrinases-limite atacam as ramificações α1→6.'},
{id:'a7q52',t:'mc',v:'a7v6',s:46,q:'Dextrinas limite são:',a:['Fragmentos de amilopectina contendo pontos de ramificação α1→6','Dissacarídeos de glicose e frutose','Produtos da glicólise','Polímeros de frutose'],r:0,e:'Produzidas pela α-amilase pancreática.'},
{id:'a7q53',t:'vf',v:'a7v6',s:45,q:'Polissacarídeos e dissacarídeos são absorvidos intactos pela célula intestinal, sem hidrólise.',r:false,e:'Falso: eles precisam ser hidrolisados antes de entrar na célula intestinal; só monossacarídeos são absorvidos.'},
{id:'a7q54',t:'mc',v:'a7v6',s:39,q:'Em condições aeróbias, o piruvato é convertido em:',a:['Acetil-CoA + CO₂, que segue para o ciclo do ácido cítrico','Lactato','Etanol + CO₂','Glicose'],r:0,e:'Slide 39.'},
/* a7v7 */
{id:'a7q55',t:'mc',v:'a7v7',s:48,fix:1,q:'No fígado, a frutose é fosforilada por qual enzima e em que produto?',a:['Frutocinase → frutose-1-fosfato','Hexocinase → frutose-6-fosfato','PFK-1 → frutose-1,6-bifosfato','Triose-cinase → gliceraldeído-3-fosfato'],r:0,e:'Nos músculos e rins, a hexocinase forma frutose-6-fosfato (entra na etapa 3).'},
{id:'a7q56',t:'mc',v:'a7v7',s:48,q:'A frutose-1-fosfato aldolase quebra a frutose-1-fosfato em:',a:['Gliceraldeído + di-hidroxiacetona fosfato','Dois gliceraldeído-3-fosfato','Glicose e frutose','Piruvato e lactato'],r:0,e:'O gliceraldeído é fosforilado pela triose-cinase.'},
{id:'a7q57',t:'mc',v:'a7v7',s:51,fix:1,q:'A galactosemia severa é causada pela deficiência de:',a:['Galactose-1-fosfato uridil transferase','Lactase','Galactocinase apenas','Glicose-6-fosfatase'],r:0,e:'Retardo no crescimento, alteração na fala, deficiência intelectual e dano hepático.'},
{id:'a7q58',t:'mc',v:'a7v7',s:50,q:'Galactose e glicose são epímeros em qual carbono?',a:['C-4','C-2','C-1','C-6'],r:0,e:'A UDP-glicose 4-epimerase interconverte UDP-galactose e UDP-glicose.'},
{id:'a7q59',t:'mc',v:'a7v7',s:50,q:'Qual o papel do UDP na conversão da galactose?',a:['Transportador de grupos hexose','Doador de fosfato para a glicólise','Coenzima de oxirredução','Inibidor da galactocinase'],r:0,e:'Difosfato de uridina (UDP).'},
{id:'a7q60',t:'mc',v:'a7v7',s:52,fix:1,q:'A insulina estimula a captação de glicose no músculo e no tecido adiposo porque:',a:['Desencadeia a inserção do GLUT4 na membrana plasmática','Ativa o GLUT3 dos neurônios','Inibe a hexocinase','Degrada glicogênio'],r:0,e:'GLUT1/GLUT2: hepatócitos; GLUT3: neurônios.'},
{id:'a7q61',t:'ab',v:'a7v7',s:52,q:'Explique por que, no diabetes tipo 1, o músculo e o tecido adiposo captam pouca glicose e passam a usar outros combustíveis.',g:'No diabetes tipo 1 falta <b>insulina</b>. Sem ela, as vesículas com <b>GLUT4</b> não se fundem à membrana do músculo esquelético, do coração e do tecido adiposo, e a <b>glicose não entra</b>. A célula passa a mobilizar <b>triacilgliceróis</b> (ácidos graxos) e o fígado produz <b>corpos cetônicos</b> como combustível alternativo. (GLUT1/2 do fígado e GLUT3 dos neurônios não dependem de insulina.)'},
/* a7v8 */
{id:'a7q62',t:'mc',v:'a7v8',s:55,fix:1,q:'Qual o principal objetivo da fermentação lática para a célula?',a:['Regenerar NAD⁺ para que a glicólise continue','Produzir mais ATP que a respiração','Produzir CO₂','Formar glicose'],r:0,e:'O NAD⁺ é necessário na etapa 6 (G3P desidrogenase).'},
{id:'a7q63',t:'mc',v:'a7v8',s:55,fix:1,q:'A enzima que converte piruvato em lactato é:',a:['Lactato desidrogenase','Piruvato descarboxilase','Álcool desidrogenase','Piruvato cinase'],r:0,e:'Piruvato + NADH + H⁺ → L-lactato + NAD⁺; ΔG′° = −25,1 kJ/mol.'},
{id:'a7q64',t:'mc',v:'a7v8',s:59,fix:1,q:'Na fermentação alcoólica, a piruvato descarboxilase forma:',a:['Acetaldeído + CO₂ (com TPP e Mg²⁺)','Etanol diretamente','Lactato','Acetil-CoA'],r:0,e:'Depois, a álcool desidrogenase reduz o acetaldeído a etanol com NADH.'},
{id:'a7q65',t:'mc',v:'a7v8',s:59,q:'São microrganismos citados que realizam fermentação alcoólica:',a:['Saccharomyces cerevisiae e Zymomonas mobilis','Lactobacillus e Streptococcus','Escherichia coli e Salmonella','Plasmodium e Trypanosoma'],r:0,e:'Slide 59.'},
{id:'a7q66',t:'vf',v:'a7v8',s:55,q:'A fermentação lática ocorre em eritrócitos, tecido muscular e bactérias láticas.',r:true,e:'Slide 55.'},
{id:'a7q67',t:'mc',v:'a7v8',s:57,q:'Células tumorais em hipóxia apresentam:',a:['Alta captação e degradação de glicose e mais GLUT1 e GLUT3','Glicólise muito reduzida','Ausência de hexocinase','Apenas fosforilação oxidativa'],r:0,e:'Inibidores da hexocinase (2-desoxiglicose, lonidamina, 3-bromopiruvato) são estudados.'},
{id:'a7q68',t:'calc',v:'a7v8',s:55,q:'Quantos ATP (saldo) a fermentação lática de 1 glicose produz? E quantos NADH sobram no final?',num:2,unid:'ATP',passos:['Glicólise: saldo de 2 ATP e 2 NADH.','2 piruvato + 2 NADH → 2 lactato + 2 NAD⁺.','Saldo: <b>2 ATP</b> e <b>0 NADH</b> (todo o NADH é reoxidado).']},
{id:'a7q69',t:'mc',v:'a7v8',s:56,q:'Vertebrados de médio e grande porte usam a fermentação lática:',a:['Como fornecimento auxiliar de energia em atividades intensas','Como única fonte de energia','Nunca','Só durante o sono'],r:0,e:'Os de pequeno porte fazem atividades intensas sem precisar dela.'},
{id:'a7q70',t:'ab',v:'a7v8',s:54,q:'Compare os três destinos do piruvato quanto à presença de O₂, aos produtos e ao destino do NADH.',g:'<b>Aeróbio</b>: piruvato → <b>acetil-CoA + CO₂</b> → ciclo do ácido cítrico → CO₂ + H₂O; o NADH é reoxidado pelo <b>O₂</b> na mitocôndria. <b>Fermentação lática</b> (sem O₂; músculo, eritrócitos, bactérias láticas): piruvato + NADH → <b>lactato</b> + NAD⁺. <b>Fermentação alcoólica</b> (levedura): piruvato → <b>acetaldeído + CO₂</b> (piruvato descarboxilase, TPP) → <b>etanol</b> (álcool desidrogenase, NADH → NAD⁺). Nas fermentações o NAD⁺ é regenerado para manter a glicólise.'},
/* a7v9 */
{id:'a7q71',t:'mc',v:'a7v9',s:61,fix:1,q:'A via das pentoses-fosfato produz:',a:['Ribose-5-fosfato, CO₂ e NADPH','Piruvato, ATP e NADH','Lactato e NAD⁺','Acetil-CoA e FADH₂'],r:0,e:'Energia armazenada como NADPH + H⁺.'},
{id:'a7q72',t:'mc',v:'a7v9',s:62,fix:1,q:'O NADPH é usado principalmente em:',a:['Biossíntese redutora e proteção contra estresse oxidativo','Síntese de ATP na fosforilação oxidativa','Fermentação lática','Hidrólise de dissacarídeos'],r:0,e:'O NADH é que vai para a fosforilação oxidativa.'},
{id:'a7q73',t:'mc',v:'a7v9',s:62,q:'Células de divisão rápida (medula óssea, pele, mucosa intestinal) usam a via das pentoses principalmente para obter:',a:['Ribose-5-fosfato para DNA, RNA e coenzimas','Lactato','Glicogênio','Ácidos graxos'],r:0,e:'Slide 62.'},
{id:'a7q74',t:'mc',v:'a7v9',s:63,fix:1,q:'Quantos NADPH são formados na fase oxidativa por glicose-6-fosfato?',a:['2','1','4','0'],r:0,e:'G6P + 2 NADP⁺ + H₂O → ribose-5-fosfato + CO₂ + 2 NADPH + 2 H⁺.'},
{id:'a7q75',t:'mc',v:'a7v9',s:64,fix:1,q:'A primeira enzima da via das pentoses, cuja deficiência é comum em regiões de malária, é:',a:['Glicose-6-fosfato desidrogenase (G6PD)','Glutationa peroxidase','Transcetolase','Hexocinase'],r:0,e:'A seleção natural mantém o genótipo deficiente (proteção contra o parasita).'},
{id:'a7q76',t:'mc',v:'a7v9',s:64,q:'Qual o papel do NADPH na proteção contra o H₂O₂?',a:['Mantém a glutationa reduzida (GSH), usada pela glutationa peroxidase','Reage diretamente com o O₂','Forma ATP para a célula','Inibe a catalase'],r:0,e:'GSSG + NADPH → 2 GSH (glutationa redutase).'},
{id:'a7q77',t:'mc',v:'a7v9',s:67,q:'Na fase não oxidativa, a ribulose-5-fosfato epimerase forma:',a:['Xilulose-5-fosfato','Ribose-5-fosfato','Glicose-6-fosfato (hexose)','6-Fosfogliconato'],r:0,e:'Slide 67.'},
{id:'a7q78',t:'calc',v:'a7v9',s:68,q:'Na reciclagem das pentoses, 6 açúcares-fosfato de 5 carbonos viram quantos açúcares de 6 carbonos? Verifique pelos carbonos.',num:5,passos:['6 × 5 C = 30 carbonos.','30 ÷ 6 = 5.','<b>5 hexoses-fosfato</b> (nenhum carbono é perdido; transcetolase e transaldolase).']},
{id:'a7q79',t:'mc',v:'a7v9',s:69,fix:1,q:'O que regula a via das pentoses-fosfato?',a:['NADPH em excesso inibe a glicose-6-fosfato desidrogenase','ATP ativa a transcetolase','Insulina inibe a via','Glicose-6-fosfato inibe a via'],r:0,e:'A G6P então segue para a glicólise.'},
{id:'a7q80',t:'vf',v:'a7v9',s:66,q:'Quando a célula precisa de NADPH, mas não de ribose-5-fosfato, as pentoses são recicladas em glicose-6-fosfato pela fase não oxidativa.',r:true,e:'Slides 66–68.'},
{id:'a7q81',t:'ab',v:'a7v9',s:63,q:'Descreva as duas fases da via das pentoses-fosfato e quando cada produto é prioritário.',g:'<b>Fase oxidativa</b>: glicose-6-fosfato → 6-fosfogliconato (G6PD, <b>1º NADPH</b>) → ribulose-5-fosfato + <b>CO₂</b> (<b>2º NADPH</b>) → <b>ribose-5-fosfato</b>. É o ponto final quando a <b>ribose</b> é necessária (células de divisão rápida: DNA, RNA, coenzimas). <b>Fase não oxidativa</b>: quando a ribose não é prioridade e a célula quer <b>NADPH</b> (síntese de ácidos graxos, esteroides, proteção antioxidante), epimerase, <b>transcetolase e transaldolase</b> reciclam as pentoses (6 C5 → 5 C6) em glicose-6-fosfato.'}
],
/* =================================================================== IDENTIFICAÇÃO */
ids:[
{id:'a7i1',t:'match',s:2,view:[30,20,62,80],masks:[[34,89,19,8],[61,89,13,8],[58,27,19,11],[32,23,21,15]],pts:[{x:43,y:92,r:'Ribose-5-fosfato (via das pentoses)'},{x:67,y:92,r:'Piruvato (glicólise)'},{x:66,y:32,r:'Glicogênio, amido, sacarose'},{x:42,y:30,r:'Polímeros estruturais (matriz, parede celular)'}],e:'Os quatro grandes destinos da glicose.'},
{id:'a7i2',s:8,q:'Qual enzima catalisa a etapa 1 da glicólise?',view:[0,45,48,45],masks:[[17,62,9,5]],box:[17,55,10,12],r:'Hexocinase',alts:['Fosfofrutocinase-1','Piruvato cinase','Glicose-6-fosfatase'],ac:['hexocinase','hexoquinase'],e:'Glicose + ATP → glicose-6-fosfato + ADP (Mg²⁺).'},
{id:'a7i3',t:'match',s:13,view:[0,16,58,70],masks:[[23,30,13,8],[28,48,14,9]],pts:[{x:14,y:31,r:'Hexocinase I (Km baixo)'},{x:37,y:44,r:'Hexocinase IV / glicocinase (Km alto)'}],e:'A HK IV só atinge metade da saturação com ~10 mM de glicose.'},
{id:'a7i4',s:15,q:'Qual isoenzima NÃO é inibida pela glicose-6-fosfato?',view:[2,16,96,82],masks:[[55,63,21,7]],box:[54,63,42,35],r:'Hexocinase IV (glicocinase)',alts:['Hexocinase I','Hexocinase II','Hexocinase III'],ac:['hexocinase iv','glicocinase','hk iv'],e:'É inibida quando a glicemia fica abaixo de 5 mM.'},
{id:'a7i5',s:16,q:'Qual enzima converte glicose-6-fosfato em frutose-6-fosfato?',view:[0,10,100,80],masks:[[2,14,96,12],[42,54,13,8]],box:[41,51,15,11],r:'Fosfo-hexose isomerase (fosfoglicose isomerase)',alts:['Hexocinase','Aldolase','Fosfoglicerato mutase'],ac:['fosfo hexose isomerase','fosfoglicose isomerase','isomerase'],e:'Etapa 2; ΔG′° = +1,7 kJ/mol.'},
{id:'a7i6',s:18,q:'Qual enzima catalisa esta etapa (frutose-6-fosfato → frutose-1,6-bifosfato)?',view:[0,12,80,88],masks:[[1,14,98,18],[31,48,17,6]],box:[30,43,19,10],r:'Fosfofrutocinase-1 (PFK-1)',alts:['Hexocinase','Aldolase','Piruvato cinase'],ac:['pfk-1','pfk1','fosfofrutocinase','fosfofrutoquinase'],e:'Etapa 3; principal ponto de controle; ΔG′° = −14,2 kJ/mol.'},
{id:'a7i7',t:'match',s:20,view:[6,18,72,52],masks:[[28,23,6,5],[35,23,12,5],[27,57,9,5],[35,57,15,10]],pts:[{"x":31,"y":25.5,"r":"ATP (inibe)"},{"x":41,"y":25.5,"r":"AMP, ADP (ativam)"},{"x":31.5,"y":59.5,"r":"Citrato (inibe)"},{"x":42.5,"y":62,"r":"Frutose-2,6-bifosfato (ativa)"}],e:'X vermelho = inibição; triângulo verde = ativação.'},
{id:'a7i8',t:'match',s:22,view:[4,18,58,80],masks:[[7,46,19,6],[25,74,16,9],[44,74,14,9]],pts:[{x:15,y:35,r:'Frutose-1,6-bifosfato'},{x:31,y:68,r:'Di-hidroxiacetona fosfato'},{x:50,y:68,r:'Gliceraldeído-3-fosfato'}],e:'Etapa 4: a aldolase cliva a hexose em duas trioses.'},
{id:'a7i9',s:23,q:'Qual enzima interconverte as trioses-fosfato?',view:[22,48,62,52],masks:[[40,65,13,10]],box:[38,63,17,13],r:'Triose-fosfato isomerase',alts:['Aldolase','Fosfo-hexose isomerase','Enolase'],ac:['triose fosfato isomerase','triose-fosfato isomerase','tpi'],e:'Etapa 5: DHAP ⇌ G3P (ΔG′° = +7,5 kJ/mol).'},
{id:'a7i10',t:'match',s:25,view:[5,24,60,74],masks:[[7,51,14,8],[24,51,10,8],[43,82,17,5],[37,42,17,6]],pts:[{x:12,y:40,r:'Gliceraldeído-3-fosfato'},{x:29,y:40,r:'Fosfato inorgânico (Pi)'},{x:52,y:68,r:'1,3-Bifosfoglicerato'},{x:45,y:44,r:'Gliceraldeído-3-fosfato desidrogenase'}],e:'Etapa 6: oxidação com NAD⁺ → NADH + H⁺.'},
{id:'a7i11',s:27,q:'Qual enzima transfere o fosforila do 1,3-bifosfoglicerato para o ADP?',view:[0,6,42,94],masks:[[16,45,13,6]],box:[15,43,15,9],r:'Fosfoglicerato cinase',alts:['Piruvato cinase','Hexocinase','Fosfoglicerato mutase'],ac:['fosfoglicerato cinase','fosfoglicerato quinase'],e:'Etapa 7: primeiro ATP da glicólise.'},
{id:'a7i12',s:28,q:'Como se chama esse tipo de formação de ATP (termo escondido)?',view:[4,60,92,32],masks:[[56,72,38,7]],box:[56,72,38,7],r:'Fosforilação ao nível do substrato',alts:['Fosforilação oxidativa','Fotofosforilação','Fosforilação ligada à respiração'],ac:['fosforilacao ao nivel do substrato','nivel do substrato'],e:'Diferente da fosforilação ligada à respiração.'},
{id:'a7i13',s:29,q:'Qual enzima converte 3-fosfoglicerato em 2-fosfoglicerato?',view:[6,14,82,84],masks:[[6,17,38,5],[38,48,13,11]],box:[37,45,15,12],r:'Fosfoglicerato mutase',alts:['Enolase','Fosfoglicerato cinase','Triose-fosfato isomerase'],ac:['fosfoglicerato mutase','mutase'],e:'Etapa 8: move o fosfato de C-3 para C-2.'},
{id:'a7i14',s:30,q:'Qual enzima remove água do 2-fosfoglicerato?',view:[2,12,96,86],masks:[[5,14,14,6],[20,63,10,7]],box:[19,54,14,16],r:'Enolase',alts:['Piruvato cinase','Aldolase','Fosfoglicerato mutase'],ac:['enolase'],e:'Etapa 9: forma fosfoenolpiruvato (PEP).'},
{id:'a7i15',s:31,q:'Qual enzima catalisa a etapa 10 (PEP + ADP → piruvato + ATP)?',view:[0,8,42,92],masks:[[15,44,8,6]],box:[14,43,10,8],r:'Piruvato cinase',alts:['Hexocinase','Enolase','Fosfofrutocinase-1'],ac:['piruvato cinase','piruvato quinase'],e:'Mg²⁺ e K⁺; ΔG′° = −31,4 kJ/mol.'},
{id:'a7i16',t:'match',s:31,view:[45,26,55,62],masks:[[49,55,14,10],[75,55,16,10],[53,71,36,13]],pts:[{x:56,y:44,r:'Piruvato: forma enólica'},{x:83,y:44,r:'Piruvato: forma cetônica (predomina em pH 7)'}],e:'Tautomerização após a etapa 10.'},
{id:'a7i17',s:36,q:'Qual o ΔG′° da degradação da glicose até piruvato (valor escondido)?',view:[0,16,100,72],masks:[[8,58,22,6]],box:[8,58,22,6],r:'−146 kJ/mol',alts:['−2.840 kJ/mol','−30,5 kJ/mol','+146 kJ/mol'],ac:['-146','146'],e:'A oxidação completa a CO₂ libera −2.840 kJ/mol.'},
{id:'a7i18',s:38,q:'Quantos ATP rende cada NADH citosólico (valor escondido)?',view:[0,6,100,92],masks:[[9,61,22,7]],box:[6,55,28,15],r:'1,5 ou 3,0 ATP',alts:['Nenhum ATP','10 ATP','0,5 ATP'],ac:['1,5 ou 3','1,5','3'],e:'Depende da lançadeira usada para entrar na mitocôndria.'},
{id:'a7i19',t:'match',s:39,view:[43,0,57,100],masks:[[45,36,15,6],[80,36,11,6],[62,48,12,6],[45,44,16,10],[77,44,21,26]],pts:[{x:52,y:39,r:'2 Etanol + 2 CO₂'},{x:85,y:39,r:'2 Lactato'},{x:68,y:51,r:'2 Acetil-CoA'}],e:'Hipóxia: etanol (levedura) ou lactato; aeróbio: acetil-CoA.'},
{id:'a7i20',s:42,q:'Qual enzima converte glicose-1-fosfato em glicose-6-fosfato?',view:[44,12,56,80],masks:[[63,75,22,8]],box:[49,75,48,11],r:'Fosfoglicomutase',alts:['Glicogênio fosforilase','Hexocinase','Glicose-6-fosfatase'],ac:['fosfoglicomutase'],e:'A G6P entra na glicólise.'},
{id:'a7i21',s:44,q:'Qual enzima do fígado remove o fosfato e libera glicose para o capilar?',view:[20,15,80,80],masks:[[29,46,15,9]],box:[29,46,15,9],r:'Glicose-6-fosfatase',alts:['Hexocinase','Glicogênio fosforilase','Fosfoglicomutase'],ac:['glicose 6 fosfatase','glicose-6-fosfatase'],e:'O músculo não tem essa enzima.'},
{id:'a7i22',t:'match',s:45,view:[5,30,62,56],masks:[[28,37,11,5],[27,47,9,5],[27,57,9,5],[27,66,11,5],[27,76,10,5]],pts:[{x:33,y:39.5,r:'Dextrinase'},{x:31,y:49.5,r:'Maltase'},{x:31,y:59.5,r:'Lactase'},{x:32,y:68.5,r:'Sacarase'},{x:32,y:78.5,r:'Trealase'}],e:'Hidrólise de dissacarídeos e dextrinas no intestino.'},
{id:'a7i23',t:'match',s:47,view:[45,58,55,42],masks:[[47,67,7,5],[47,89,11,5],[85,89,13,5]],pts:[{x:52,y:62,r:'Amilose (linear)'},{x:55,y:82,r:'Amilopectina (ramificada)'},{x:92,y:82,r:'Dextrina limite'}],e:'Dextrinas limite contêm os pontos de ramificação α1→6.'},
{id:'a7i24',s:48,q:'Qual enzima do fígado fosforila a frutose em frutose-1-fosfato?',view:[0,8,100,92],masks:[[32,48,9,5]],box:[31,47,11,7],r:'Frutocinase',alts:['Hexocinase','Fosfofrutocinase-1','Triose-cinase'],ac:['frutocinase','frutoquinase'],e:'Depois, a frutose-1-fosfato aldolase gera gliceraldeído + DHAP.'},
{id:'a7i25',s:51,q:'A deficiência de qual enzima causa galactosemia severa?',view:[0,4,100,96],masks:[[46,14,52,11]],box:[46,14,52,11],r:'Galactose-1-fosfato uridil transferase',alts:['Lactase','Galactocinase','UDP-glicose 4-epimerase'],ac:['galactose 1 fosfato uridil transferase','uridil transferase'],e:'Retardo no crescimento, alteração na fala, deficiência intelectual e dano hepático.'},
{id:'a7i26',s:50,q:'Em qual carbono D-glicose e D-galactose diferem (linha destacada)?',view:[64,20,36,52],masks:[],box:[68,40,31,8],r:'C-4 (são epímeros em C-4)',alts:['C-2','C-1','C-6'],ac:['c4','c-4','carbono 4','4'],e:'Por isso a enzima é a UDP-glicose 4-epimerase.'},
{id:'a7i27',s:52,q:'Qual transportador é levado à membrana pela insulina (escondido)?',view:[0,30,100,70],masks:[[21.5,43.5,10,7],[70,24,6,5]],box:[21.5,43.5,10,7],r:'GLUT4',alts:['GLUT1','GLUT2','GLUT3'],ac:['glut4','glut 4'],e:'Músculo esquelético, cardíaco e tecido adiposo.'},
{id:'a7i28',t:'match',s:54,view:[12,16,72,74],masks:[[15,49,18,8],[38,49,17,8],[61,49,18,8],[15,73,18,8]],pts:[{x:24,y:53,r:'Acetaldeído'},{x:47,y:53,r:'Lactato'},{x:70,y:53,r:'Acetil-CoA'},{x:24,y:77,r:'Etanol'}],e:'Destinos do piruvato.'},
{id:'a7i29',s:55,q:'Qual enzima reduz o piruvato a lactato?',view:[0,26,58,74],masks:[[18,51,11,10]],box:[17,48,13,12],r:'Lactato desidrogenase',alts:['Piruvato descarboxilase','Álcool desidrogenase','Piruvato cinase'],ac:['lactato desidrogenase','ldh'],e:'Regenera NAD⁺; ΔG′° = −25,1 kJ/mol.'},
{id:'a7i30',s:57,q:'Quais transportadores de glicose estão aumentados em tumores (setas verdes)?',view:[0,15,100,85],masks:[[16,22,7,11],[52,44,46,11]],box:[16,22,7,11],r:'GLUT1 e GLUT3',alts:['GLUT4 e GLUT2','Somente GLUT4','Nenhum'],ac:['glut1 e glut3','glut1','glut3'],e:'Tumores em hipóxia: muita captação de glicose.'},
{id:'a7i31',t:'match',s:59,view:[0,16,64,44],masks:[[14,37,13,11],[38,37,15,11],[26,47,12,5],[54,47,8,5]],pts:[{x:20,y:41,r:'Piruvato descarboxilase'},{x:45,y:41,r:'Álcool desidrogenase'},{x:32,y:35,r:'Acetaldeído'},{x:58,y:35,r:'Etanol'}],e:'Fermentação alcoólica: perde CO₂ e depois recebe elétrons do NADH.'},
{id:'a7i32',t:'match',s:63,view:[0,10,100,90],masks:[[70,37,9,6],[57,45,14,6],[55,63,16,6],[55,75,16,6],[2,40,40,45]],pts:[{x:74,y:40,r:'NADPH'},{x:63,y:48,r:'6-Fosfogliconato'},{x:63,y:66,r:'Ribulose-5-fosfato'},{x:63,y:78,r:'Ribose-5-fosfato'}],e:'Fase oxidativa da via das pentoses.'},
{id:'a7i33',s:64,q:'Qual enzima (sigla escondida) tem deficiência que protege contra a malária?',view:[0,10,100,90],masks:[[74,35,10,7],[26,90,12,5]],box:[26,85,12,10],r:'Glicose-6-fosfato desidrogenase (G6PD)',alts:['Glutationa peroxidase','Glutationa redutase','Hexocinase'],ac:['g6pd','glicose 6 fosfato desidrogenase'],e:'Frequência aproximada de 25% em regiões de malária.'},
{id:'a7i34',s:67,q:'Qual é o produto da ribulose-5-fosfato epimerase?',view:[12,30,62,66],masks:[[50,78,21,6]],box:[50,36,22,50],r:'Xilulose-5-fosfato',alts:['Ribose-5-fosfato','Frutose-6-fosfato','Sedoeptulose-7-fosfato'],ac:['xilulose 5 fosfato','xilulose'],e:'Início da fase não oxidativa.'},
{id:'a7i35',s:69,q:'O X marca a inibição da primeira enzima da via das pentoses. Quem inibe?',view:[10,32,40,68],masks:[],mk:[21,57],r:'NADPH em excesso',alts:['ATP','Glicose-6-fosfato','Ribose-5-fosfato'],ac:['nadph'],e:'A G6P então segue para a glicólise.'}
],
/* =================================================================== FLASHCARDS */
flash:[
{id:'a7f1',v:'a7v1',f:'Glicólise: resultado',b:'Glicose (6C) → 2 piruvato (3C) + 2 ATP + 2 NADH.'},
{id:'a7f2',v:'a7v1',f:'Fases da glicólise',b:'Preparatória (1–5, gasta 2 ATP) e pagamento (6–10, forma 4 ATP + 2 NADH).'},
{id:'a7f3',v:'a7v1',f:'Só glicose (glicólise)',b:'Eritrócitos, medula renal, cérebro, espermatozoides.'},
{id:'a7f4',v:'a7v2',f:'Etapa 1',b:'Glicose + ATP → G6P + ADP; hexocinase; Mg²⁺; −16,7 kJ/mol; irreversível.'},
{id:'a7f5',v:'a7v2',f:'Cinases',b:'Transferem o fosforila terminal do ATP a um aceptor nucleofílico.'},
{id:'a7f6',v:'a7v2',f:'Hexocinase I × IV',b:'HK I: músculo/cérebro, Km baixo. HK IV (glicocinase): fígado/pâncreas, Km alto (½ sat. em 10 mM).'},
{id:'a7f7',v:'a7v2',f:'Regulação da hexocinase',b:'HK I–III: inibidas pela G6P. HK IV: não inibida pela G6P; inibida se glicemia < 5 mM.'},
{id:'a7f8',v:'a7v3',f:'Etapa 2',b:'G6P ⇌ F6P; fosfo-hexose isomerase; +1,7 kJ/mol.'},
{id:'a7f9',v:'a7v3',f:'Etapa 3',b:'F6P + ATP → F1,6BP; PFK-1; −14,2 kJ/mol; irreversível.'},
{id:'a7f10',v:'a7v3',f:'Regulação da PFK-1',b:'Inibem: ATP, citrato. Ativam: AMP, ADP, frutose-2,6-bifosfato.'},
{id:'a7f11',v:'a7v3',f:'PFK com PPi',b:'Protistas, bactérias e vegetais: F6P + PPi → F1,6BP + Pi (−2,9 kJ/mol).'},
{id:'a7f12',v:'a7v3',f:'Etapa 4',b:'F1,6BP → DHAP + G3P; aldolase; +23,8 kJ/mol.'},
{id:'a7f13',v:'a7v3',f:'Etapa 5',b:'DHAP ⇌ G3P; triose-fosfato isomerase; +7,5 kJ/mol. Só o G3P segue.'},
{id:'a7f14',v:'a7v4',f:'Etapa 6',b:'G3P + Pi + NAD⁺ → 1,3-BPG + NADH + H⁺; G3P desidrogenase; +6,3 kJ/mol.'},
{id:'a7f15',v:'a7v4',f:'Etapa 7',b:'1,3-BPG + ADP → 3-PG + ATP; fosfoglicerato cinase; −18,5 kJ/mol.'},
{id:'a7f16',v:'a7v4',f:'Acoplamento 6 + 7',b:'Intermediário comum: 1,3-BPG; soma −12,2 kJ/mol.'},
{id:'a7f17',v:'a7v4',f:'Fosforilação ao nível do substrato',b:'ATP formado por transferência de fosforila de um substrato (1,3-BPG, PEP).'},
{id:'a7f18',v:'a7v4',f:'Etapas 8 e 9',b:'3-PG → 2-PG (mutase, +4,4); 2-PG → PEP + H₂O (enolase, +7,5).'},
{id:'a7f19',v:'a7v4',f:'PEP',b:'Hidrólise: −61,9 kJ/mol (2-PG: −17,6). Alto potencial de transferência de fosforila.'},
{id:'a7f20',v:'a7v4',f:'Etapa 10',b:'PEP + ADP → piruvato + ATP; piruvato cinase (Mg²⁺, K⁺); −31,4 kJ/mol; enol → ceto.'},
{id:'a7f21',v:'a7v5',f:'Regulação da piruvato cinase',b:'Inibem: ATP, acetil-CoA, ácidos graxos de cadeia longa. Isoenzima L: fosforilação (glicemia baixa).'},
{id:'a7f22',v:'a7v5',f:'ΔG′° glicose',b:'Até piruvato: −146 kJ/mol. Até CO₂ e H₂O: −2.840 kJ/mol.'},
{id:'a7f23',v:'a7v5',f:'Intermediários fosforilados',b:'Não saem da célula; conservam energia; baixam a energia de ativação.'},
{id:'a7f24',v:'a7v5',f:'NADH citosólico',b:'Elétrons vão ao O₂ (fosforilação oxidativa): 1,5 ou 3,0 ATP.'},
{id:'a7f25',v:'a7v6',f:'Glicogênio fosforilase',b:'Fosforólise na extremidade não redutora → glicose-1-fosfato.'},
{id:'a7f26',v:'a7v6',f:'Fosfoglicomutase',b:'Glicose-1-fosfato ⇌ glicose-6-fosfato.'},
{id:'a7f27',v:'a7v6',f:'Glicose-6-fosfatase',b:'No fígado: remove o fosfato e libera glicose para o sangue.'},
{id:'a7f28',v:'a7v6',f:'Dissacaridases',b:'Maltase (2 glc), lactase (gal + glc), sacarase (fru + glc), trealase (2 glc), dextrinase.'},
{id:'a7f29',v:'a7v6',f:'Amilases',b:'Salivar: α1→4 internas. Pancreática: maltose, maltotriose, dextrinas limite. Dextrinases: α1→6.'},
{id:'a7f30',v:'a7v7',f:'Frutose no fígado',b:'Frutocinase → F1P → aldolase → gliceraldeído + DHAP; triose-cinase → G3P.'},
{id:'a7f31',v:'a7v7',f:'Frutose no músculo/rim',b:'Hexocinase → frutose-6-fosfato → etapa 3.'},
{id:'a7f32',v:'a7v7',f:'Galactose → glicose-1-P',b:'Galactocinase; uridil transferase (UDP-glicose); UDP-glicose 4-epimerase.'},
{id:'a7f33',v:'a7v7',f:'Galactosemia',b:'Deficiência da galactose-1-fosfato uridil transferase.'},
{id:'a7f34',v:'a7v7',f:'GLUTs',b:'GLUT4 (insulina): músculo, coração, adiposo. GLUT1/2: fígado. GLUT3: neurônios.'},
{id:'a7f35',v:'a7v8',f:'Fermentação lática',b:'Piruvato + NADH → lactato + NAD⁺ (LDH; −25,1 kJ/mol). Regenera NAD⁺.'},
{id:'a7f36',v:'a7v8',f:'Fermentação alcoólica',b:'Piruvato → acetaldeído + CO₂ (descarboxilase, TPP) → etanol (álcool desidrogenase, NADH).'},
{id:'a7f37',v:'a7v8',f:'Tumores',b:'Hipóxia: ↑ captação de glicose, enzimas glicolíticas, GLUT1 e GLUT3.'},
{id:'a7f38',v:'a7v9',f:'Via das pentoses: produtos',b:'Ribose-5-fosfato, CO₂ e NADPH.'},
{id:'a7f39',v:'a7v9',f:'NADPH × NADH',b:'NADPH: biossíntese redutora e antioxidante. NADH: ATP (fosforilação oxidativa).'},
{id:'a7f40',v:'a7v9',f:'Fase oxidativa',b:'G6P + 2 NADP⁺ + H₂O → ribose-5-P + CO₂ + 2 NADPH + 2 H⁺.'},
{id:'a7f41',v:'a7v9',f:'G6PD e glutationa',b:'NADPH mantém GSH; GSH elimina H₂O₂. Deficiência de G6PD: proteção contra malária (~25%).'},
{id:'a7f42',v:'a7v9',f:'Fase não oxidativa',b:'Epimerase, transcetolase, transaldolase: 6 C5 → 5 C6 (recicla em G6P).'},
{id:'a7f43',v:'a7v9',f:'Regulação das pentoses',b:'NADPH alto inibe a G6PD.'}
],
/* =================================================================== PEGA-RATÃO */
pega:[
{t:'Saldo é 2 ATP, não 4',d:'Formam-se 4 ATP (etapas 7 e 10), mas 2 são gastos (etapas 1 e 3).'},
{t:'Etapa 6 usa Pi, não ATP',d:'A G3P desidrogenase incorpora fosfato inorgânico e forma NADH.'},
{t:'HK IV tem Km ALTO',d:'Menor afinidade; HK I (Km baixo) tem maior afinidade pela glicose.'},
{t:'HK IV não é inibida pela G6P',d:'As HK I, II e III é que são.'},
{t:'Frutose-2,6-bifosfato ATIVA a PFK-1',d:'Não confunda com frutose-1,6-bifosfato, o produto da reação.'},
{t:'ATP inibe a PFK-1, mesmo sendo substrato',d:'Em excesso, liga-se ao sítio regulador e reduz a afinidade pela F6P.'},
{t:'Fermentação não gera ATP extra',d:'Serve para regenerar NAD⁺; o ATP vem só da glicólise (2 ATP).'},
{t:'Fosforilase faz fosforólise',d:'Usa Pi (não água) e libera glicose-1-fosfato, não glicose livre.'},
{t:'Músculo não libera glicose no sangue',d:'Só o fígado tem glicose-6-fosfatase.'},
{t:'NADPH ≠ NADH',d:'NADPH: biossíntese e antioxidante (via das pentoses). NADH: ATP.'},
{t:'Galactosemia: uridil transferase',d:'Não é a lactase (intolerância à lactose é outra coisa).'},
{t:'Piruvato em pH 7 é cetônico',d:'Sai na forma enólica da piruvato cinase e tautomeriza.'}
],
chave:['Glicose → 2 piruvato + 2 ATP + 2 NADH; 10 etapas (1–5 preparatória, 6–10 pagamento).','Irreversíveis e reguladas: hexocinase (1), PFK-1 (3), piruvato cinase (10).','HK I: Km baixo (músculo, cérebro); HK IV/glicocinase: Km alto (fígado), não inibida por G6P.','PFK-1: ATP e citrato inibem; AMP, ADP e frutose-2,6-bifosfato ativam.','Aldolase: F1,6BP → DHAP + G3P; triose-P isomerase: DHAP → G3P.','Etapa 6: G3P desidrogenase (Pi, NAD⁺); etapas 7 e 10: fosforilação ao nível do substrato.','Acoplamento 6 + 7: +6,3 − 18,5 = −12,2 kJ/mol.','Até piruvato: −146 kJ/mol; até CO₂: −2.840 kJ/mol.','Glicogênio: fosforilase → G1P → fosfoglicomutase → G6P; fígado: glicose-6-fosfatase.','Frutose (frutocinase no fígado), galactose (uridil transferase; galactosemia); insulina → GLUT4.','Fermentações (lática: LDH; alcoólica: descarboxilase + álcool desidrogenase) regeneram NAD⁺.','Via das pentoses: ribose-5-P + CO₂ + 2 NADPH; G6PD; glutationa; NADPH inibe a G6PD.'],
resumo:'<h3>1. Visão geral</h3><ul><li>Glicose: central no metabolismo (estrutura, armazenamento, pentoses-fosfato, glicólise). Glicólise: via quase universal; única fonte em eritrócitos, medula renal, cérebro e espermatozoides.</li><li>Glicose (6C) → <b>2 piruvato</b> (3C); energia conservada em ATP e NADH. <b>10 etapas</b>: preparatória (1–5) e pagamento (6–10).</li></ul><h3>2. Fase preparatória</h3><ul><li><b>1. Hexocinase</b>: glicose + ATP → G6P (Mg²⁺; −16,7 kJ/mol; irreversível). HK I (músculo, cérebro; Km baixo) × <b>HK IV/glicocinase</b> (fígado, pâncreas; Km alto, ½ saturação em 10 mM). HK I–III inibidas pela G6P; HK IV não, mas é inibida se glicemia < 5 mM.</li><li><b>2. Fosfo-hexose isomerase</b>: G6P ⇌ F6P (+1,7).</li><li><b>3. PFK-1</b>: F6P + ATP → F1,6BP (−14,2; irreversível). Inibem: ATP, citrato; ativam: AMP, ADP, <b>frutose-2,6-bifosfato</b>. Vegetais: PFK com PPi.</li><li><b>4. Aldolase</b>: F1,6BP → DHAP + G3P (+23,8). <b>5. Triose-fosfato isomerase</b>: DHAP ⇌ G3P (+7,5).</li></ul><h3>3. Fase de pagamento (×2)</h3><ul><li><b>6. G3P desidrogenase</b>: G3P + Pi + NAD⁺ → 1,3-BPG + NADH (+6,3); acil-fosfato.</li><li><b>7. Fosfoglicerato cinase</b>: 1,3-BPG + ADP → 3-PG + ATP (−18,5). Acoplamento 6+7 = −12,2. <b>Fosforilação ao nível do substrato</b>.</li><li><b>8. Mutase</b>: 3-PG → 2-PG (+4,4). <b>9. Enolase</b>: 2-PG → PEP + H₂O (+7,5); PEP: hidrólise −61,9.</li><li><b>10. Piruvato cinase</b>: PEP + ADP → piruvato + ATP (−31,4; Mg²⁺, K⁺); enol → ceto. Inibida por ATP, acetil-CoA, ácidos graxos; isoenzima L por fosforilação.</li></ul><h3>4. Balanço</h3><ul><li>2 ATP gastos, 4 formados: <b>saldo 2 ATP + 2 NADH</b>. Glicose + 2NAD⁺ + 2ADP + 2Pi → 2 piruvato + 2NADH + 2H⁺ + 2ATP + 2H₂O.</li><li>Até piruvato: −146 kJ/mol (até CO₂: −2.840). Intermediários fosforilados não saem da célula. NADH citosólico: 1,5 ou 3,0 ATP.</li></ul><h3>5. Vias alimentadoras</h3><ul><li>Glicogênio: <b>fosforilase</b> (fosforólise) → G1P → <b>fosfoglicomutase</b> → G6P; desramificação; fígado: <b>glicose-6-fosfatase</b>.</li><li>Intestino: maltase, lactase, sacarase, trealase, dextrinase. Amido: α-amilase salivar e pancreática; dextrinas limite.</li><li>Frutose: hexocinase (músculo) ou <b>frutocinase</b> → F1P → aldolase → gliceraldeído + DHAP (fígado). Galactose: galactocinase, <b>uridil transferase</b>, epimerase; <b>galactosemia</b>.</li><li>Insulina → <b>GLUT4</b> (músculo, coração, adiposo); GLUT1/2 fígado; GLUT3 neurônios; diabetes tipo 1.</li></ul><h3>6. Destinos do piruvato</h3><ul><li>Aeróbio: acetil-CoA → ciclo → CO₂ + H₂O.</li><li><b>Lática</b>: lactato desidrogenase (−25,1); eritrócitos, músculo, bactérias. <b>Alcoólica</b>: piruvato descarboxilase (TPP) → acetaldeído + CO₂ → álcool desidrogenase → etanol. Ambas <b>regeneram NAD⁺</b>.</li><li>Tumores: muita glicólise, GLUT1 e GLUT3.</li></ul><h3>7. Via das pentoses-fosfato</h3><ul><li>Produtos: <b>ribose-5-fosfato, CO₂, NADPH</b>. NADPH: biossíntese redutora e proteção antioxidante.</li><li>Fase oxidativa: G6P → 6-fosfogliconato (<b>G6PD</b>, NADPH) → ribulose-5-P + CO₂ (NADPH) → ribose-5-P.</li><li>Glutationa: NADPH → GSH → elimina H₂O₂. Deficiência de G6PD × malária.</li><li>Fase não oxidativa: epimerase, transcetolase, transaldolase (6 C5 → 5 C6). <b>NADPH alto inibe a G6PD</b>.</li></ul>'
});
