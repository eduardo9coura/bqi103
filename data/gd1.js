/* GD1 — resolução em videoaula + prática. As imagens das questões vêm do próprio GD; as explicações usam os slides das aulas. */
(function(){
var Q='img/gd/q', A1='img/a1/s-', A2='img/a2/s-', A3='img/a3/s-', A4='img/a4/s-';
function sl(p,n){return p+(n<10?'0':'')+n+'.jpg';}
BQI.gds.push({id:'gd1', titulo:'GD1 — Carboidratos, lipídeos, nucleotídeos e proteínas',
nota:'A questão 2, item b, está em branco no GD original. Por isso não tem resolução.',
questoes:[
/* ---------------------------------------------------------------- Q1 */
{id:'gd1q1', n:1, titulo:'Carboidratos',
enun:'Com relação aos carboidratos:<br>a) Esquematize uma aldohexose e uma cetohexose, numerando os carbonos, identificando o carbono anomérico e qual dos anômeros está esquematizado.<br>b) Dê a estrutura do dissacarídeo constituído dos monossacarídeos esquematizados acima. Identifique o tipo de ligação glicosídica.',
video:{id:'gd1v1', titulo:'GD1 – Questão 1: aldohexose, cetohexose e dissacarídeo', slides:'GD1 Q1 + Aula 1',
resumo:'Aldohexose: D-glicose (carbonila aldeído no C1; C1 a C6). Cetohexose: D-frutose (carbonila cetona no C2). Na ciclização, a glicose forma hemiacetal (C1 + OH do C5 → anel piranose); o C1 é o carbono anomérico. A frutose forma hemicetal (C2 + OH do C5 → anel furanose); o C2 é o anomérico. Em Haworth, α: OH anomérico abaixo do anel (lado oposto ao CH₂OH do último carbono quiral); β: OH acima (mesmo lado). Glicose + frutose = sacarose: Glc(α1↔2β)Fru, ligação O-glicosídica α1→β2, entre os dois carbonos anoméricos, por isso não redutora.',
mapa:{c:'GD1 · Questão 1',r:[['Aldohexose',['D-glicose','C1 aldeído','Anomérico: C1 (piranose)']],['Cetohexose',['D-frutose','C2 cetona','Anomérico: C2 (furanose)']],['Anômeros',['α: OH abaixo do anel','β: OH acima']],['Dissacarídeo',['Sacarose','Glc(α1↔2β)Fru','O-glicosídica, não redutora']]]},
cenas:[
 {img:Q+'1.jpg',pts:['a) aldohexose e cetohexose: numerar, carbono anomérico, anômero','b) dissacarídeo e tipo de ligação glicosídica'],f:[
  ['Vamos resolver a questão 1 do GD, sobre carboidratos.',[2,38,96,24],-1],
  ['No item a, precisamos desenhar uma aldohexose e uma cetohexose, numerar os carbonos, apontar o carbono anomérico e dizer qual anômero foi desenhado.',[2,42,96,11],0],
  ['No item b, juntamos as duas num dissacarídeo e dizemos o tipo de ligação glicosídica.',[2,52,96,9],1]]},
 {img:sl(A1,4),pts:['Aldohexose: D-glicose (C1 = aldeído)','Cetohexose: D-frutose (C2 = cetona)'],f:[
  ['Os exemplos mais clássicos estão neste slide da Aula 1.'],
  ['A D-glicose é uma aldo-hexose: seis carbonos, com a carbonila de aldeído no carbono 1. Numeramos de cima para baixo, de C1 a C6.',[34,27,12,48],0],
  ['A D-frutose é uma ceto-hexose: também seis carbonos, mas a carbonila é uma cetona, no carbono 2.',[51,27,13,48],1],
  ['Na projeção de Fischer da glicose, as hidroxilas ficam: direita, esquerda, direita, direita. A última, no C5, à direita, faz dela um açúcar da série D.',[34,27,12,48],0]]},
 {img:sl(A1,17),pts:['Glicose: aldeído (C1) + OH do C5 → hemiacetal','Carbono anomérico = C1','α: OH do C1 para baixo · β: para cima'],f:[
  ['Na água, a glicose se fecha em anel. O aldeído do C1 reage com a hidroxila do C5 e forma um hemiacetal.',[5,0,30,36],0],
  ['O carbono 1 vira um novo centro quiral: é o carbono anomérico. É ele que você deve identificar no desenho.',[11,36,24,26],1],
  ['Se a hidroxila do C1 ficar para baixo, do lado oposto ao CH2OH, é o anômero alfa: alfa-D-glicopiranose.',[3,66,22,34],2],
  ['Se ficar para cima, do mesmo lado do CH2OH, é o anômero beta: beta-D-glicopiranose. Na resposta, escreva qual dos dois você desenhou.',[26,66,22,34],2]]},
 {img:sl(A1,21),pts:['Frutose: cetona (C2) + OH do C5 → hemicetal','Carbono anomérico = C2','Anel de 5 membros: furanose'],f:[
  ['Na frutose acontece o mesmo, mas com a cetona. A hidroxila do C5 ataca o carbono 2 e forma um hemicetal.'],
  ['Por isso, na frutose, o carbono anomérico é o C2, e o anel tem cinco membros: é uma furanose.',[0,10,100,80],1],
  ['Alfa ou beta segue a mesma regra: hidroxila do carbono anomérico do lado oposto ao CH2OH do C5 é alfa; do mesmo lado é beta.',[0,10,100,80],2]]},
 {img:sl(A1,32),pts:['Sacarose: glicose C1(α) — C2(β) frutose','Ligação O-glicosídica entre os dois carbonos anoméricos','Não redutora'],f:[
  ['Item b. Unindo glicose e frutose, obtemos a sacarose.',[1,13,45,47],-1],
  ['O carbono 1 alfa da glicose se liga ao carbono 2 beta da frutose, com saída de uma água. É uma ligação O-glicosídica alfa 1, beta 2.',[1,13,45,47],0],
  ['Os dois carbonos anoméricos participam da ligação. Nenhum fica livre, e por isso a sacarose não é um açúcar redutor.',[1,13,45,47],2]]},
 {img:sl(A1,30),pts:['Abreviação: Glc(α1↔2β)Fru','Seta dupla: liga dois carbonos anoméricos'],f:[
  ['Na abreviação do slide, a sacarose fica Fru, beta 2, seta dupla, alfa 1, Glc. A seta dupla indica que a ligação une os dois carbonos anoméricos.',[47,5,46,46],0],
  ['Resposta completa: aldo-hexose glicose, com o anomérico no C1; ceto-hexose frutose, com o anomérico no C2; dissacarídeo sacarose, com ligação O-glicosídica alfa 1 para beta 2.']]}
]},
partes:[
 {id:'gd1p1',t:'mc',q:'Na D-glicose em anel (piranose), qual é o carbono anomérico?',a:['C1','C2','C5','C6'],r:0,e:'O aldeído do C1 reage com o OH do C5 (hemiacetal).'},
 {id:'gd1p2',t:'mc',q:'Na D-frutose em anel (furanose), qual é o carbono anomérico?',a:['C2','C1','C5','C6'],r:0,e:'A cetona do C2 reage com o OH do C5 (hemicetal).'},
 {id:'gd1p3',t:'vf',q:'No anômero β (projeção de Haworth), o OH do carbono anomérico fica do mesmo lado do CH₂OH terminal (acima do anel).',r:true,e:'α: lado oposto (abaixo do anel).'},
 {id:'gd1p4',t:'mc',q:'O dissacarídeo de glicose + frutose e sua ligação são:',a:['Sacarose: Glc(α1↔2β)Fru, O-glicosídica','Maltose: Glc(α1→4)Glc','Lactose: Gal(β1→4)Glc','Celobiose: Glc(β1→4)Glc'],r:0,e:'Envolve os dois carbonos anoméricos: não redutora.'},
 {id:'gd1p5',t:'ab',q:'Responda o item a e o item b por escrito (estruturas descritas em palavras) e compare com o gabarito.',g:'<b>a)</b> Aldo-hexose: <b>D-glicose</b> (Fischer: C1 = CHO; OH em C2 direita, C3 esquerda, C4 direita, C5 direita; C6 = CH₂OH). Em anel (piranose), o <b>C1</b> é o carbono anomérico. Ceto-hexose: <b>D-frutose</b> (C1 = CH₂OH; <b>C2 = C=O</b>; C3 esquerda, C4 e C5 direita; C6 = CH₂OH). Em anel (furanose), o <b>C2</b> é o anomérico. Indicar o anômero: <b>α</b> se o OH anomérico estiver abaixo do anel (Haworth), <b>β</b> se estiver acima. <br><b>b)</b> <b>Sacarose</b>: α-D-glicopiranosil-(1↔2)-β-D-frutofuranosídeo, Glc(α1↔2β)Fru. Ligação <b>O-glicosídica α1→β2</b> entre os dois carbonos anoméricos (não redutora).'}
]},
/* ---------------------------------------------------------------- Q2 */
{id:'gd1q2', n:2, titulo:'Lipídeos',
enun:'Com relação aos lipídeos:<br>a) Mostre a fórmula estrutural de um triglicerídeo simples formado pelo ácido graxo poli-insaturado 18:2 (Δ<sup>9,12</sup>), indicando o segmento de glicerol e o segmento de ácidos graxos.<br>b) <i>(em branco no GD original)</i><br>c) Considerando a série de ácidos graxos 18:0, 18:1, 18:2 e 18:3, elenque a ordem decrescente de ponto de fusão e justifique as razões moleculares para esse fenômeno ocorrer.',
video:{id:'gd1v2', titulo:'GD1 – Questão 2: triglicerídeo de 18:2 e pontos de fusão', slides:'GD1 Q2 + Aula 2',
resumo:'Triglicerídeo simples = glicerol esterificado com três ácidos graxos iguais. Com o ácido linoleico 18:2 (Δ9,12): trilinoleína. Segmento de glicerol: CH₂–O, CH–O, CH₂–O; segmento de ácidos graxos: três –CO–(CH₂)₇–CH=CH–CH₂–CH=CH–(CH₂)₄–CH₃ (duplas cis nos carbonos 9 e 12, contados a partir da carboxila). O item b está em branco no GD. Ordem decrescente de ponto de fusão: 18:0 (69,6 °C) > 18:1 (13,4 °C) > 18:2 (1–5 °C) > 18:3 (−11 °C). Cada dupla cis cria uma dobra, que atrapalha o empacotamento das cadeias e reduz as interações de van der Waals; com menos interações, é preciso menos energia para fundir.',
mapa:{c:'GD1 · Questão 2',r:[['Triglicerídeo simples',['3 AG iguais','Trilinoleína']],['Segmentos',['Glicerol: 3 C com O','AG: 18:2 Δ9,12']],['Ponto de fusão',['18:0 > 18:1 > 18:2 > 18:3']],['Por quê',['Duplas cis = dobras','Pior empacotamento','Menos van der Waals']]]},
cenas:[
 {img:Q+'2.jpg',pts:['a) Triglicerídeo simples de 18:2 Δ9,12','b) em branco no GD','c) Ordem de ponto de fusão de 18:0, 18:1, 18:2, 18:3'],f:[
  ['Questão 2, sobre lipídeos.',[2,36,96,28],-1],
  ['No item a, desenhamos um triglicerídeo simples com o ácido graxo 18:2, delta 9 e 12, marcando o glicerol e os ácidos graxos.',[2,40,96,12],0],
  ['O item b está em branco no próprio GD, então seguimos direto para o c.',[2,51,30,5],1],
  ['No item c, ordenamos 18:0, 18:1, 18:2 e 18:3 pelo ponto de fusão e explicamos o porquê.',[2,55,96,9],2]]},
 {img:sl(A2,20),pts:['Glicerol + 3 ácidos graxos → triacilglicerol + 3 H₂O','Triglicerídeo simples: os 3 ácidos graxos são iguais'],f:[
  ['O triglicerídeo se forma por esterificação: o glicerol, um triálcool, reage com três ácidos graxos.',[3,23,15,41],0],
  ['Cada hidroxila do glicerol forma uma ligação éster com a carboxila de um ácido graxo, liberando água.',[35,33,14,22],0],
  ['No produto, a parte de cima, com os três carbonos ligados aos oxigênios, é o segmento de glicerol. As três cadeias longas são o segmento de ácidos graxos.',[50,17,30,55],0],
  ['Triglicerídeo simples quer dizer que R1, R2 e R3 são o mesmo ácido graxo. Aqui, os três são o 18:2. Esse triglicerídeo se chama trilinoleína.',[50,17,30,55],1]]},
 {img:sl(A2,12),pts:['18:2 Δ9,12 = ácido linoleico (ω-6)','Duplas cis nos carbonos 9 e 12, contados a partir da carboxila'],f:[
  ['E como é o 18:2, delta 9 e 12? É o ácido linoleico: 18 carbonos e duas duplas ligações cis, nos carbonos 9 e 12, contando a partir do carbono da carboxila.'],
  ['Na fórmula de cada cadeia: C O, sete CH2, CH dupla CH, um CH2, CH dupla CH, quatro CH2 e o CH3 final.',[0,10,100,80],1],
  ['Desenhe isso três vezes, cada uma ligada por éster a um carbono do glicerol, e marque com uma chave cada segmento.']]},
 {img:sl(A2,6),pts:['18:1 = 13,4 °C · 18:2 = 1–5 °C · 18:3 = −11 °C','Mais duplas → menor ponto de fusão'],f:[
  ['Item c. A tabela da Aula 2 traz os valores dos insaturados.',[2,28,98,70],-1],
  ['O oleico, 18:1, funde a 13,4 graus.',[2,38,98,9],0],
  ['O linoleico, 18:2, entre 1 e 5 graus.',[2,47,98,12],0],
  ['E o alfa-linolênico, 18:3, a menos 11 graus. Na outra tabela, o esteárico, 18:0, funde a 69,6 graus.',[2,60,98,13],0],
  ['Ordem decrescente: 18:0, maior que 18:1, maior que 18:2, maior que 18:3.',[74,26,10,72],1]]},
 {img:sl(A2,4),pts:['Saturados: arranjos ordenados → maior temperatura de fusão','Duplas cis: dobras → arranjos desordenados → menor temperatura de fusão'],f:[
  ['A justificativa molecular está neste slide.'],
  ['As cadeias saturadas são retas e se empacotam de forma ordenada, com muitas interações de van der Waals. É preciso muita energia para separá-las.',[25,18,16,52],0],
  ['Cada dupla ligação cis cria uma dobra na cadeia. As dobras atrapalham o empacotamento e diminuem as interações entre as cadeias.',[43,18,40,52],1],
  ['Com menos interações, é preciso menos energia para fundir. Por isso, quanto mais duplas, menor o ponto de fusão.',[52,72,34,26],1]]}
]},
partes:[
 {id:'gd1p6',t:'mc',q:'Um triglicerídeo SIMPLES formado por 18:2 (Δ9,12) tem:',a:['Três cadeias de ácido linoleico esterificadas ao glicerol','Uma cadeia de linoleico e duas de palmítico','Glicerol ligado a fosfato','Três cadeias saturadas de 18 carbonos'],r:0,e:'Simples = três ácidos graxos iguais (trilinoleína).'},
 {id:'gd1p7',t:'mc',q:'No 18:2 (Δ9,12), as duplas ligações ficam:',a:['Nos carbonos 9 e 12, contados a partir da carboxila','Nos carbonos 9 e 12, contados a partir do metil','Nos carbonos 2 e 18','Fora da cadeia'],r:0,e:'Δ conta a partir do C1 (carboxila); é um ω-6.'},
 {id:'gd1p8',t:'mc',q:'Ordem DECRESCENTE de ponto de fusão:',a:['18:0 > 18:1 > 18:2 > 18:3','18:3 > 18:2 > 18:1 > 18:0','18:1 > 18:0 > 18:2 > 18:3','Todos iguais'],r:0,e:'69,6 °C > 13,4 °C > 1–5 °C > −11 °C.'},
 {id:'gd1p9',t:'ab',q:'Justifique, em nível molecular, a ordem de ponto de fusão da série 18:0, 18:1, 18:2 e 18:3.',g:'Todos têm 18 carbonos; muda só o número de duplas ligações <b>cis</b>. Cadeias saturadas (18:0) são retas e se empacotam de forma <b>ordenada</b>, com muitas <b>interações de van der Waals</b>. Cada dupla cis gera uma <b>dobra</b> na cadeia, que atrapalha o empacotamento e reduz essas interações. Com menos interações, é preciso <b>menos energia</b> (temperatura) para fundir: 18:0 (69,6 °C) > 18:1 (13,4 °C) > 18:2 (1–5 °C) > 18:3 (−11 °C).'}
]},
/* ---------------------------------------------------------------- Q3 */
{id:'gd1q3', n:3, titulo:'Nucleotídeos (ATP)', img:'img/gd/atp.jpg',
enun:'Além de formarem os ácidos nucleicos, os monômeros de nucleotídeos também desempenham outras importantes funções biológicas. Abaixo está representada a estrutura do ATP.<br>a) Na estrutura, circule a base nitrogenada e faça um quadrado em torno da ribose.<br>b) Você esperaria que o nucleotídeo abaixo fosse um monômero do DNA ou do RNA? Justifique.',
video:{id:'gd1v3', titulo:'GD1 – Questão 3: partes do ATP; DNA ou RNA?', slides:'GD1 Q3 + Aula 3',
resumo:'No ATP, a base nitrogenada é a adenina (purina: anel duplo com NH₂), ligada ao C1′ da ribose por ligação N-β-glicosídica. A ribose é o anel de cinco membros (4 C + 1 O) com OH no C2′ e no C3′; o C5′ (CH₂) liga-se aos três fosfatos (α, β, γ). Como o açúcar tem OH no C2′, é ribose: o nucleotídeo seria monômero do RNA. No DNA, o açúcar é a desoxirribose (H no C2′), e o monômero seria o dATP.',
mapa:{c:'GD1 · Questão 3',r:[['Base',['Adenina (purina)','Ligada ao C1′']],['Açúcar',['Ribose','OH no C2′ e no C3′']],['Fosfatos',['3 fosfatos no C5′']],['DNA ou RNA?',['RNA (2′-OH)','DNA usaria dATP']]]},
cenas:[
 {img:Q+'3.jpg',pts:['a) Circular a base e fazer um quadrado na ribose','b) Monômero do DNA ou do RNA?'],f:[
  ['Questão 3: a estrutura do ATP.',[2,26,96,48],-1],
  ['No item a, circulamos a base nitrogenada e fazemos um quadrado na ribose.',[2,26,96,18],0],
  ['A base nitrogenada é o anel duplo no alto, à direita, com o grupo NH2: é a adenina, uma purina. É ela que você circula.',[52,44,12,19],0],
  ['A ribose é o anel de cinco membros logo abaixo, com um oxigênio no anel e duas hidroxilas embaixo. É nela que vai o quadrado.',[48,58,14,17],0],
  ['À esquerda ficam os três grupos fosfato, ligados ao carbono 5 linha da ribose pelo CH2.',[17,48,33,14],0]]},
 {img:sl(A3,9),pts:['Desoxirribose (DNA): H no C2′','Ribose (RNA): OH no C2′'],f:[
  ['Item b. A pista está no carbono 2 linha do açúcar.'],
  ['A desoxirribose do DNA tem apenas um hidrogênio no carbono 2 linha.',[5,24,38,52],0],
  ['A ribose do RNA tem uma hidroxila no carbono 2 linha.',[50,24,40,52],1],
  ['No ATP do GD, o açúcar tem hidroxila no carbono 2 linha e no 3 linha. Então é ribose.',[10,82,85,13],1]]},
 {img:sl(A3,12),pts:['Ribonucleotídeos: AMP, GMP, UMP, CMP','OH no C2′ → RNA'],f:[
  ['Os ribonucleotídeos, como o AMP, têm essa hidroxila no carbono 2 linha.',[20,53,8,9],1],
  ['Resposta: o ATP seria um monômero do RNA, porque contém ribose, com o grupo OH no carbono 2 linha. O monômero equivalente do DNA seria o dATP, com desoxirribose.',[4,13,25,62],0]]},
 {img:sl(A3,51),pts:['ATP: função energética','Ligações anidrido ≈ 30 kJ/mol'],f:[
  ['E o enunciado lembra que os nucleotídeos têm outras funções. O ATP é a moeda de energia: a hidrólise das ligações anidrido entre os fosfatos libera cerca de 30 quilojoules por mol.',[0,10,100,80],1]]}
]},
partes:[
 {id:'gd1p10',t:'mc',q:'Qual é a base nitrogenada do ATP?',a:['Adenina (purina)','Guanina','Timina','Uracila'],r:0,e:'Anel duplo com NH₂, ligado ao C1′ da ribose.'},
 {id:'gd1p11',t:'mc',q:'Como reconhecer a ribose na estrutura do ATP?',a:['Anel de 5 membros (4 C + 1 O) com OH no C2′ e no C3′','Anel duplo com NH₂','Cadeia de três fosfatos','Anel de 6 membros com N'],r:0,e:'O C5′ (CH₂) liga-se aos fosfatos.'},
 {id:'gd1p12',t:'vf',q:'O nucleotídeo do GD (ATP, com OH no C2′) seria um monômero do RNA.',r:true,e:'DNA usa desoxirribose (H no C2′): dATP.'},
 {id:'gd1p13',t:'ab',q:'Justifique por escrito o item b.',g:'O ATP contém <b>ribose</b>: a pentose tem <b>OH no carbono 2′</b> (e no 3′). Os nucleotídeos do <b>RNA</b> têm ribose; os do DNA têm <b>desoxirribose</b>, com apenas H no C2′. Portanto, ele seria um monômero do <b>RNA</b> (o equivalente do DNA seria o dATP).'}
]},
/* ---------------------------------------------------------------- Q4 */
{id:'gd1q4', n:4, titulo:'Temperatura de fusão do DNA',
enun:'A tabela abaixo mostra a temperatura média de fusão do DNA total de diferentes espécies de bactérias. Explique como é possível um mesmo tipo de biomolécula, constituída pelos mesmos monômeros, desnaturar em temperaturas tão distintas.<br><i>Streptococcus pneumoniae</i>: 83 °C · <i>Escherichia coli</i>: 89 °C · <i>Serratia marcescens</i>: 94 °C',
video:{id:'gd1v4', titulo:'GD1 – Questão 4: por que a tm do DNA varia?', slides:'GD1 Q4 + Aula 3',
resumo:'Cada DNA tem uma temperatura de desnaturação característica (tm), que depende da composição de bases. O par G≡C faz três ligações de hidrogênio e o par A=T faz duas; DNAs com mais G + C precisam de mais energia para separar as fitas, e têm tm maior. Assim, a ordem de tm (S. pneumoniae 83 °C < E. coli 89 °C < S. marcescens 94 °C) indica a ordem crescente de conteúdo de G + C. Os monômeros são os mesmos; muda a proporção entre eles.',
mapa:{c:'GD1 · Questão 4',r:[['tm',['Metade do DNA desnaturado','Característica de cada DNA']],['Composição de bases',['G≡C: 3 ligações de H','A=T: 2 ligações de H']],['Conclusão',['Mais G+C → maior tm','S. marcescens: mais G+C']]]},
cenas:[
 {img:Q+'4.jpg',pts:['Mesmos monômeros, tm diferentes','S. pneumoniae 83 · E. coli 89 · S. marcescens 94 °C'],f:[
  ['Questão 4: três bactérias, três temperaturas de fusão do DNA.',[2,33,96,34],-1],
  ['O DNA de Streptococcus funde a 83 graus, o de Escherichia coli a 89, e o de Serratia a 94.',[26,49,47,17],0],
  ['Como, se todos são DNA, feitos dos mesmos quatro nucleotídeos?',[2,33,96,14],0]]},
 {img:sl(A3,43),pts:['Cada DNA tem uma tm característica','tm depende da composição de bases','Mais G + C → maior tm'],f:[
  ['A Aula 3 responde: cada espécie de DNA tem uma temperatura de desnaturação característica, a tm.',[2,10,96,9],0],
  ['E a tm depende da composição de bases.',[2,19,60,6],1],
  ['O gráfico mostra: quanto maior a porcentagem de G mais C, maior a tm.',[1,28,40,70],2]]},
 {img:sl(A3,44),pts:['A=T: duas ligações de hidrogênio','G≡C: três ligações de hidrogênio'],f:[
  ['O motivo: adenina e timina fazem duas ligações de hidrogênio, enquanto guanina e citosina fazem três.',[62,42,36,10],0],
  ['Com mais pares G C, há mais ligações de hidrogênio para quebrar, e é preciso mais energia, ou seja, temperatura mais alta, para separar as fitas.'],
  ['Resposta: os monômeros são os mesmos, mas a proporção muda. O DNA de Serratia, com tm de 94 graus, tem mais G mais C; o de Streptococcus, com 83, tem menos.',[2,15,58,43],1]]}
]},
partes:[
 {id:'gd1p14',t:'mc',q:'Qual DNA da tabela deve ter MAIOR conteúdo de G + C?',a:['Serratia marcescens (94 °C)','Streptococcus pneumoniae (83 °C)','Escherichia coli (89 °C)','Todos têm o mesmo'],r:0,e:'Maior tm → mais pares G≡C.'},
 {id:'gd1p15',t:'vf',q:'O par G≡C forma três ligações de hidrogênio, e o par A=T forma duas.',r:true,e:'Por isso mais G + C eleva a tm.'},
 {id:'gd1p16',t:'ab',q:'Explique por escrito como o mesmo tipo de biomolécula pode desnaturar em temperaturas tão distintas.',g:'A <b>tm</b> (temperatura em que metade do DNA está desnaturado) depende da <b>composição de bases</b>. Os monômeros são os mesmos, mas a <b>proporção</b> muda entre as espécies. O par <b>G≡C</b> tem <b>3 ligações de hidrogênio</b> e o par A=T tem 2; DNA com mais G + C precisa de mais energia para separar as fitas, e tem tm maior. Logo: <i>S. pneumoniae</i> (83 °C) tem menos G + C, e <i>S. marcescens</i> (94 °C) tem mais.'}
]},
/* ---------------------------------------------------------------- Q5 */
{id:'gd1q5', n:5, titulo:'Titulação de aminoácidos e pI',
enun:'A seguir são mostrados dados de alguns aminoácidos:<br>Alanina (Ala): pKa1 (α-carboxi) 2,34 · pKa2 (α-amino) 6,69 · pKaR –<br>Lisina (Lys): 2,2 · 9,2 · 10,8<br>Leucina (Leu): 2,36 · 9,60 · –<br>a) Esquematize o gráfico da titulação de cada um deles.<br>b) Indique todas as espécies ionizáveis envolvidas durante a titulação a partir do pH 1 ao pH 14.<br>c) Indique em qual ponto do gráfico o pI (ponto isoelétrico) estará.',
video:{id:'gd1v5', titulo:'GD1 – Questão 5: titulação de Ala, Lys e Leu e pI', slides:'GD1 Q5 + Aula 4',
resumo:'Alanina e leucina (R não ionizável): curva com dois platôs (pK₁ e pK₂). Espécies: +1 (COOH, NH₃⁺) → 0 (COO⁻, NH₃⁺, zwitterion) → −1 (COO⁻, NH₂). pI = (pK₁ + pK₂)/2: Ala (2,34 + 6,69)/2 = 4,515 com os valores do GD (com o pK₂ 9,69 da tabela da aula, o pI seria 6,01); Leu (2,36 + 9,60)/2 = 5,98. Lisina (R básico): três platôs (2,2; 9,2; 10,8). Espécies: +2 (COOH, α-NH₃⁺, ε-NH₃⁺) → +1 (COO⁻) → 0 (α-NH₂) → −1 (ε-NH₂). pI = (9,2 + 10,8)/2 = 10,0. No gráfico, o pI fica no ponto de inflexão (subida íngreme) entre os dois pK que cercam a forma neutra.',
mapa:{c:'GD1 · Questão 5',r:[['Ala e Leu',['2 platôs','+1 → 0 → −1','pI = (pK₁+pK₂)/2']],['Valores',['Ala 4,515 (dados do GD)','Leu 5,98','Lys 10,0']],['Lisina',['3 platôs','+2 → +1 → 0 → −1','pI = (pK₂+pKR)/2']],['pI no gráfico',['Inflexão entre os pK','Carga líquida zero']]]},
cenas:[
 {img:Q+'5.jpg',pts:['a) Curva de titulação de Ala, Lys e Leu','b) Espécies iônicas do pH 1 ao 14','c) Onde fica o pI'],f:[
  ['Questão 5: titulação de três aminoácidos.',[2,29,96,42],-1],
  ['A tabela dá os pKs. Alanina: 2,34 e 6,69. Lisina: 2,2, 9,2 e 10,8, porque tem grupo R ionizável. Leucina: 2,36 e 9,60.',[17,37,65,17],0],
  ['Atenção: o GD traz 6,69 para o pK2 da alanina. Na tabela da aula, ele é 9,69. Vamos usar o valor do GD e comentar os dois.',[17,43,65,4],0],
  ['Pedem o gráfico, as espécies iônicas e o ponto do pI.',[5,56,80,14],1]]},
 {img:sl(A4,37),pts:['R não ionizável: curva com dois platôs (pK₁ e pK₂)','+1 → 0 → −1'],f:[
  ['Alanina e leucina se parecem com a glicina: o grupo R não se ioniza, e a curva tem dois platôs.',[5,28,35,70],0],
  ['Em pH 1, a forma é COOH com NH3 mais: carga mais 1. No primeiro platô, no pK1, a carboxila perde o próton.',[8,66,15,18],0],
  ['Surge o zwitterion, COO menos com NH3 mais: carga zero.',[5,4,30,24],1],
  ['No segundo platô, no pK2, o grupo amino perde o próton: COO menos com NH2, carga menos 1, até o pH 14.',[24,34,14,14],1]]},
 {img:sl(A4,38),pts:['pI = (pK₁ + pK₂)/2','Ala: (2,34 + 6,69)/2 = 4,515 (dados do GD)','Leu: (2,36 + 9,60)/2 = 5,98'],f:[
  ['O pI fica no meio do caminho entre os dois platôs, no ponto de inflexão da curva, onde a carga líquida é zero.',[20,55,14,10],0],
  ['Alanina com os dados do GD: 2,34 mais 6,69, dividido por 2, dá 4,515. Com o valor da tabela da aula, 9,69, o pI seria 6,01.',[45,42,50,24],1],
  ['Leucina: 2,36 mais 9,60, dividido por 2, dá 5,98.',[45,42,50,24],2]]},
 {img:sl(A4,40),pts:['Lisina: 3 platôs (2,2 · 9,2 · 10,8)','+2 → +1 → 0 → −1','pI = (9,2 + 10,8)/2 = 10,0'],f:[
  ['A lisina tem um grupo R básico, o épsilon-amino. Então a curva tem três platôs, como a histidina deste slide.',[16,46,35,52],0],
  ['Em pH 1, carga mais 2: COOH, alfa-NH3 mais e épsilon-NH3 mais. Em 2,2, a carboxila perde o próton: carga mais 1.',[16,46,35,52],1],
  ['Em 9,2, o alfa-amino perde o próton: carga zero. Em 10,8, o épsilon-amino perde o próton: carga menos 1.',[16,46,35,52],1],
  ['A forma neutra fica entre 9,2 e 10,8. O pI é a média: 9,2 mais 10,8, dividido por 2, dá 10,0.',[16,46,35,52],2],
  ['Resumo: Ala e Leu, dois platôs e pI entre eles; Lys, três platôs e pI entre os dois últimos, em 10.']]}
]},
partes:[
 {id:'gd1p17',t:'calc',q:'Calcule o pI da alanina com os dados do GD (pKa1 = 2,34; pKa2 = 6,69).',num:4.515,passos:['R não ionizável: forma neutra entre pK₁ e pK₂.','pI = (2,34 + 6,69)/2 = 9,03/2.','pI = <b>4,515</b>. (Com o pK₂ = 9,69 da tabela da aula, o pI seria 6,01.)']},
 {id:'gd1p18',t:'calc',q:'Calcule o pI da lisina (pKa1 = 2,2; pKa2 = 9,2; pKaR = 10,8).',num:10,passos:['Cargas: +2 → (2,2) +1 → (9,2) 0 → (10,8) −1.','A forma neutra fica entre 9,2 e 10,8.','pI = (9,2 + 10,8)/2 = <b>10,0</b>.']},
 {id:'gd1p19',t:'calc',q:'Calcule o pI da leucina (pKa1 = 2,36; pKa2 = 9,60).',num:5.98,passos:['R não ionizável.','pI = (2,36 + 9,60)/2 = 11,96/2.','pI = <b>5,98</b>.']},
 {id:'gd1p20',t:'mc',q:'Quantos platôs (regiões de tamponamento) tem a curva de titulação da lisina?',a:['Três','Dois','Um','Quatro'],r:0,e:'α-carboxila, α-amino e ε-amino (grupo R).'},
 {id:'gd1p21',t:'mc',q:'Em pH 1, a lisina está predominantemente com carga:',a:['+2','+1','0','−1'],r:0,e:'COOH, α-NH₃⁺ e ε-NH₃⁺.'},
 {id:'gd1p22',t:'ab',q:'Descreva as espécies iônicas da alanina do pH 1 ao pH 14 e diga onde fica o pI no gráfico.',g:'pH 1: <b>H₃N⁺–CH(CH₃)–COOH</b> (carga +1). Após o pK₁ (2,34): <b>H₃N⁺–CH(CH₃)–COO⁻</b> (zwitterion, carga 0). Após o pK₂: <b>H₂N–CH(CH₃)–COO⁻</b> (carga −1), até o pH 14. A curva tem dois platôs (nos pKs). O <b>pI</b> fica no <b>ponto de inflexão entre os dois platôs</b> (subida íngreme), onde a carga líquida é zero: (2,34 + 6,69)/2 = 4,515 com os dados do GD.'}
]},
/* ---------------------------------------------------------------- Q6 */
{id:'gd1q6', n:6, titulo:'pH e função das proteínas',
enun:'Existe alguma relação entre o pH do ambiente e a funcionalidade das proteínas? Por que uma proteína se desnatura em pH baixo?',
video:{id:'gd1v6', titulo:'GD1 – Questão 6: pH, carga e desnaturação', slides:'GD1 Q6 + Aula 4',
resumo:'Sim. O pH define o estado de protonação dos grupos ionizáveis (extremidades N e C-terminal e grupos R de Asp, Glu, His, Lys, Arg, Cys, Tyr) e, portanto, as cargas da proteína. As cargas participam de interações iônicas e ligações de hidrogênio que mantêm a estrutura 3D, e também do sítio ativo. Em pH baixo, o excesso de H⁺ protona os grupos COO⁻ (que ficam neutros) e mantém os amino positivos: a carga líquida fica muito positiva. Há repulsão eletrostática, perda de interações iônicas (pontes salinas) e de ligações de hidrogênio; a proteína perde a estrutura tridimensional (desnaturação) e, com ela, a função.',
mapa:{c:'GD1 · Questão 6',r:[['pH',['Protonação dos grupos ionizáveis','Cargas da proteína']],['Estrutura',['Interações iônicas','Ligações de H','Sítio ativo']],['pH baixo',['COO⁻ → COOH','Carga muito positiva','Repulsão eletrostática']],['Resultado',['Desnaturação','Perda de função']]]},
cenas:[
 {img:Q+'6.jpg',pts:['pH do ambiente × função das proteínas','Por que a proteína desnatura em pH baixo?'],f:[
  ['Última questão: o pH tem relação com a função das proteínas? E por que o pH baixo desnatura uma proteína?',[2,43,96,14],0]]},
 {img:sl(A4,32),pts:['pH ácido: grupos protonados','pH básico: grupos desprotonados'],f:[
  ['Sim, tem relação. O pH controla se cada grupo ionizável está protonado ou não.',[2,24,94,8],0],
  ['Em pH ácido, com muito H mais, a carboxila fica COOH e o amino fica NH3 mais: a carga tende a ficar positiva.',[9,40,28,55],0],
  ['Em pH básico, os grupos perdem prótons, e a carga tende a ficar negativa.',[62,40,28,55],1]]},
 {img:sl(A4,69),pts:['A estrutura 3D depende de interações iônicas e ligações de H'],f:[
  ['Numa proteína, essas cargas estão nas extremidades e nos grupos R de aspartato, glutamato, histidina, lisina e arginina.'],
  ['Elas formam ligações iônicas e ligações de hidrogênio, que ajudam a manter a estrutura terciária. E a estrutura define a função.',[37,26,44,26],0]]},
 {img:sl(A4,77),pts:['pH extremo altera a carga líquida','Repulsão eletrostática e perda de ligações de H','Desnaturação → perda de função'],f:[
  ['Em pH baixo, o excesso de H mais protona os grupos COO menos, que ficam neutros, enquanto os grupos amino continuam positivos.',[47,50,51,18],0],
  ['A carga líquida fica muito positiva. As cargas iguais se repelem, as pontes salinas se desfazem e as ligações de hidrogênio são rompidas.',[47,50,51,18],1],
  ['Resultado: a proteína perde a estrutura tridimensional, ou seja, se desnatura, e com isso perde a função.',[40,22,56,40],2]]}
]},
partes:[
 {id:'gd1p23',t:'vf',q:'O pH do ambiente influencia a função das proteínas, porque altera a carga dos seus grupos ionizáveis.',r:true,e:'Cargas participam da estrutura e do sítio ativo.'},
 {id:'gd1p24',t:'mc',q:'Em pH muito baixo, o que acontece com os grupos carboxilato (COO⁻) de Asp e Glu?',a:['São protonados (COOH) e perdem a carga negativa','Perdem mais prótons','Formam ligações peptídicas','Não mudam'],r:0,e:'A proteína fica com carga líquida muito positiva.'},
 {id:'gd1p25',t:'ab',q:'Responda a questão 6 por escrito e compare com o gabarito.',g:'<b>Sim.</b> O pH determina a <b>protonação</b> dos grupos ionizáveis (extremidades e grupos R de Asp, Glu, His, Lys, Arg…), e portanto as <b>cargas</b> da proteína, que participam de <b>interações iônicas</b>, <b>ligações de hidrogênio</b> e do sítio ativo. Em <b>pH baixo</b>, o excesso de H⁺ protona os COO⁻ (ficam neutros) e os grupos amino continuam positivos: a <b>carga líquida</b> fica muito positiva. Ocorre <b>repulsão eletrostática</b>, rompem-se as pontes salinas e as ligações de hidrogênio, e a proteína perde a estrutura 3D (<b>desnaturação</b>) e, com ela, a <b>função</b>.'}
]}
]});
})();
