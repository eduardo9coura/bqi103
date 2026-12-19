/* AULA 9 — CADEIA DE TRANSPORTE DE ELÉTRONS E FOSFORILAÇÃO OXIDATIVA (slides 1–26; s27 = vídeo do YouTube, ignorado) — PROVA 2 */
BQI.aulas.push({
id:'a9', n:9, prova:2, titulo:'Cadeia de transporte de elétrons e fosforilação oxidativa', icone:'⚡', cor:'#eab308',
videos:[
/* ------------------------------------------------------------------ 9.1 */
{id:'a9v1', titulo:'Visão geral: NADH, FADH₂ e a membrana mitocondrial interna', slides:'2–5',
resumo:'Após a glicólise, durante a respiração celular, a energia liberada pela oxidação de compostos orgânicos é conservada nos transportadores de elétrons NADH e FADH₂. A cadeia transportadora de elétrons (CTE) é a última dessas etapas: as coenzimas reduzidas são oxidadas na CTE, acoplando o fluxo de elétrons à geração de uma força próton-motriz e à síntese de ATP. Na respiração, o fluxo de elétrons transportados por NADH e FADH₂ ocorre nas mitocôndrias e consiste na fosforilação oxidativa: (1) o substrato reduzido (combustível) doa elétrons; (2) os carregadores de elétrons bombeiam H⁺ para fora quando os elétrons fluem para o O₂; (3) a energia do fluxo de elétrons fica estocada na forma de potencial eletroquímico; (4) a ATP-sintase usa esse potencial para sintetizar ATP. A membrana mitocondrial interna é impermeável à maioria das moléculas pequenas e íons, incluindo H⁺, e contém os transportadores de elétrons da cadeia respiratória (complexos I–IV), a ATP-sintase e outros transportadores de membrana. Balanço de coenzimas por glicose: glicólise: 2 NADH + H⁺, 2 ATP, 2 piruvato; complexo da piruvato desidrogenase: 2 NADH + H⁺; ciclo do ácido cítrico: 6 NADH + H⁺, 2 FADH₂, 2 GTP (2 ATP).',
mapa:{c:'Visão geral da CTE', r:[
 ['Função',['Oxida NADH e FADH₂','Gera força próton-motriz','Síntese de ATP (fosforilação oxidativa)']],
 ['4 passos',['Combustível doa e⁻','Carregadores bombeiam H⁺','Potencial eletroquímico','ATP-sintase faz ATP']],
 ['Membrana interna',['Impermeável a H⁺','Complexos I–IV','ATP-sintase','Outros transportadores']],
 ['Por glicose',['Glicólise: 2 NADH, 2 ATP','PDH: 2 NADH','Ciclo: 6 NADH, 2 FADH₂, 2 GTP']]]},
cenas:[
 {s:2, pts:['Energia conservada em NADH e FADH₂','CTE: última etapa da respiração'], f:[
  ['Bem-vindo à aula de cadeia de transporte de elétrons e fosforilação oxidativa!'],
  ['Depois da glicólise, na respiração celular, a energia liberada pela oxidação dos compostos orgânicos fica guardada nos transportadores de elétrons NADH e FADH₂.',[30,15,69,28],0],
  ['A cadeia transportadora de elétrons é a última dessas etapas, o estágio 3 do esquema.',[0,70,30,28],1],
  ['Nela, as coenzimas reduzidas são oxidadas, e o fluxo de elétrons é acoplado à geração de uma força próton-motriz e à síntese de ATP.',[30,52,69,34],1]]},
 {s:3, pts:['Fluxo de elétrons de NADH e FADH₂ = fosforilação oxidativa','4 passos: doa e⁻ → bombeia H⁺ → potencial → ATP'], f:[
  ['Na respiração, o fluxo de elétrons transportados por NADH e FADH₂ ocorre nas mitocôndrias e consiste na fosforilação oxidativa.',[55,19,44,34],0],
  ['Passo 1: o substrato reduzido, o combustível, doa elétrons.',[10,14,20,10],1],
  ['Passo 2: os carregadores de elétrons bombeiam H⁺ para fora quando os elétrons fluem para o O₂, o aceptor final.',[29,14,25,11],1],
  ['Veja: do doador de elétrons reduzido até o O₂.',[11,41,40,13],1],
  ['Passo 3: a energia do fluxo de elétrons fica estocada como potencial eletroquímico.',[17,52,28,8],1],
  ['Passo 4: a ATP-sintase usa esse potencial eletroquímico para sintetizar ATP.',[14,59,30,37],1]]},
 {s:4, pts:['Impermeável a H⁺','Complexos I–IV, ATP-sintase e transportadores'], f:[
  ['Tudo acontece na membrana mitocondrial interna.',[0,26,39,72]],
  ['Ela é impermeável à maioria das moléculas pequenas e íons, inclusive o H⁺. É isso que permite acumular prótons de um lado.',[41,8,58,12],0],
  ['Ela contém os transportadores de elétrons da cadeia respiratória, os complexos I a IV,',[41,22,58,11],1],
  ['a ATP-sintase e outros transportadores de membrana.',[41,35,58,13],1],
  ['No esquema: os complexos na membrana interna, com NADH e FADH₂ entrando pelo lado da matriz e os H⁺ indo para o espaço intermembrana.',[39,51,32,46],1]]},
 {s:5, pts:['Glicólise: 2 NADH, 2 ATP','PDH: 2 NADH','Ciclo: 6 NADH, 2 FADH₂, 2 GTP'], f:[
  ['De onde vêm os elétrons? Vamos contar por glicose.',[0,9,44,88]],
  ['Na glicólise: 2 NADH + H⁺, 2 ATP e 2 piruvatos.',[49,0,30,26],0],
  ['No complexo da piruvato desidrogenase: mais 2 NADH + H⁺.',[49,35,49,19],1],
  ['E no ciclo do ácido cítrico: 6 NADH + H⁺, 2 FADH₂ e 2 GTP, que equivalem a 2 ATP. Todos esses NADH e FADH₂ vão para a cadeia respiratória.',[49,63,40,27],2]]}
]},
/* ------------------------------------------------------------------ 9.2 */
{id:'a9v2', titulo:'Complexos e carreadores: ubiquinona, citocromos, Fe-S e E′°', slides:'6–10',
resumo:'Os transportadores de elétrons da cadeia respiratória são organizados em complexos supramoleculares inseridos na membrana (complexos I, II, III e IV, com Q e citocromo c entre eles). Ubiquinona (coenzima Q, ou Q): molécula pequena e hidrofóbica que se difunde livremente na camada lipídica da membrana interna e transporta equivalentes redutores entre transportadores de elétrons menos móveis; existe como ubiquinona (Q, totalmente oxidada), radical semiquinona (•QH) e ubiquinol (QH₂, totalmente reduzido), recebendo H⁺ + e⁻ de cada vez. Citocromos: proteínas com grupos prostéticos heme contendo ferro; três classes nas mitocôndrias (a, b e c), com hemes diferentes (ferro-protoporfirina IX nos citocromos b; heme c ligado covalentemente por Cys nos citocromos c; heme a nos citocromos a); absorvem luz de modo característico (cit c oxidado × reduzido). Proteínas ferro-enxofre: o Fe está associado a enxofre inorgânico ou a resíduos de Cys; os centros Fe-S vão de um único Fe coordenado a quatro Cys-SH até centros com dois ou quatro átomos de Fe. Fluxo de elétrons: segue uma hierarquia crescente de afinidade do receptor por elétrons; os elétrons fluem espontaneamente de transportadores com menor E′° para os de maior E′° (NAD⁺/NADH −0,320 V; ubiquinona 0,045 V; citocromo b 0,077; c₁ 0,22; c 0,254; a 0,29; a₃ 0,35; ½O₂/H₂O 0,8166 V).',
mapa:{c:'Carreadores de elétrons', r:[
 ['Complexos',['I, II, III, IV na membrana','Q e cit c: móveis']],
 ['Ubiquinona (Q)',['Pequena, hidrofóbica, difunde na membrana','Q → •QH → QH₂']],
 ['Citocromos',['Heme com Fe','Classes a, b, c']],
 ['Ferro-enxofre',['Fe + S inorgânico ou Cys','1, 2 ou 4 Fe']],
 ['E′°',['Menor → maior E′°','NADH −0,320 V','O₂ +0,816 V']]]},
cenas:[
 {s:6, pts:['Complexos supramoleculares na membrana'], f:[
  ['Os transportadores de elétrons da cadeia respiratória são organizados em complexos supramoleculares inseridos na membrana.',[0,84,99,14],0],
  ['Complexo I: recebe os elétrons do NADH, do lado da matriz, e bombeia 4 H⁺.',[0,14,37,68],0],
  ['Complexo II: recebe os elétrons do succinato, que vira fumarato. Os dois passam os elétrons para a ubiquinona, que vira QH₂.',[33,22,17,50],0],
  ['Complexo III: passa os elétrons do QH₂ para o citocromo c, bombeando mais 4 H⁺.',[49,8,19,62],0],
  ['E o complexo IV entrega os elétrons ao oxigênio, formando água, e bombeia 2 H⁺.',[67,8,32,62],0]]},
 {s:7, pts:['Ubiquinona: pequena e hidrofóbica, móvel na membrana','Q → •QH → QH₂'], f:[
  ['A ubiquinona, também chamada coenzima Q ou simplesmente Q, é uma molécula pequena e hidrofóbica, que se difunde livremente na camada lipídica da membrana interna.',[1,15,58,22],0],
  ['Ela transporta equivalentes redutores entre transportadores de elétrons menos móveis na membrana.',[1,37,58,18],0],
  ['Ela recebe um H⁺ e um elétron e vira o radical semiquinona;',[62,12,37,50],1],
  ['recebe mais um H⁺ e um elétron e vira o ubiquinol, QH₂, totalmente reduzido.',[62,55,37,40],1],
  ['No esquema, os círculos vermelhos marcam a Q na membrana.',[1,56,57,42],0]]},
 {s:8, pts:['Citocromos: heme com ferro','Classes a, b e c'], f:[
  ['Os citocromos são proteínas com grupos prostéticos heme, que contêm ferro.',[0,11,70,7],0],
  ['Nas mitocôndrias, há três classes: a, b e c.',[0,18,70,7],1],
  ['Cada classe tem um heme diferente: a ferro-protoporfirina nove, nos citocromos b;',[12,28,23,34],1],
  ['o heme c, ligado à proteína por cisteínas, nos citocromos c;',[40,26,25,36],1],
  ['e o heme a, com uma longa cauda, nos citocromos a.',[0,63,45,34],1],
  ['O gráfico mostra que o citocromo c reduzido e o oxidado absorvem luz de forma diferente.',[66,33,33,64],0]]},
 {s:9, pts:['Fe ligado a S inorgânico ou a Cys','Centros com 1, 2 ou 4 Fe'], f:[
  ['Nas proteínas ferro-enxofre, o ferro está associado a enxofre inorgânico ou a resíduos de cisteína da proteína.',[1,11,98,12],0],
  ['Os centros variam: de um único ferro coordenado a quatro grupos Cys-SH,',[2,58,18,38],1],
  ['até centros mais complexos, com dois',[21,58,25,38],1],
  ['ou quatro átomos de ferro.',[47,55,28,41],1]]},
 {s:10, pts:['Hierarquia crescente de afinidade por elétrons','Elétrons vão do menor para o maior E′°'], f:[
  ['Como os elétrons sabem para onde ir? A tabela mostra os potenciais de redução padrão, E zero linha.',[5,7,90,68]],
  ['O par NAD⁺/NADH tem E zero linha de menos 0,320 volt: muito negativo, ou seja, o NADH doa elétrons com facilidade.',[5,26,90,6],0],
  ['Depois vêm ubiquinona, citocromo b, c um, c, a e a três, com potenciais cada vez maiores.',[5,40,90,30],0],
  ['E no fim, o oxigênio: mais 0,8166 volt, a maior afinidade por elétrons.',[5,68,90,7],0],
  ['O fluxo segue uma hierarquia crescente de afinidade do receptor por elétrons.',[6,77,93,10],0],
  ['Os elétrons fluem espontaneamente de transportadores com menor E zero linha para transportadores com maior E zero linha.',[6,86,93,11],1]]}
]},
/* ------------------------------------------------------------------ 9.3 */
{id:'a9v3', titulo:'Complexos I, II, III e IV', slides:'11–15',
resumo:'Complexo I (NADH:ubiquinona oxidorredutase, ou NADH-desidrogenase): composto de 45 cadeias polipeptídicas diferentes, incluindo uma flavoproteína com FMN e pelo menos 8 centros de ferro-enxofre; os elétrons do NADH passam por FMN e pela série de centros Fe-S (até N-2) até a ubiquinona; os prótons são transferidos para formar QH₂ (coenzima reduzida); quatro prótons são bombeados para o espaço intermembrana; a transferência exergônica de elétrons impulsiona a transferência endergônica de prótons; os íons H⁺ se acumulam no espaço intermembrana. Complexo II (succinato desidrogenase): succinato → fumarato; 4 subunidades proteicas diferentes, 2 transmembrana (C e D); A e B têm três centros 2Fe-2S, além de FAD; tem heme b; a transferência de elétrons não é acompanhada pelo bombeamento de prótons. Complexo III (citocromo bc₁): da ubiquinona ao citocromo c; formado por um dímero, e cada monômero tem três proteínas: citocromo b, citocromo c₁ e proteína ferro-enxofre; transfere os elétrons do QH₂ para o citocromo c. Ciclo Q: cada QH₂ doa um elétron para o citocromo c e um elétron para Q; equação resultante: QH₂ + 2 cit c₁ (oxidado) + 2 H⁺N → Q + 2 cit c₁ (reduzido) + 4 H⁺P. Complexo IV (citocromo oxidase): do citocromo c ao O₂; enzima dimérica, cada monômero com 13 subunidades; os elétrons do citocromo c (proteína solúvel) são transferidos ao oxigênio molecular, reduzindo-o a H₂O (via CuA, heme a, heme a₃ e CuB); para cada 4 elétrons, a enzima consome 4 H⁺ da matriz (lado N, substrato) na conversão de O₂ em H₂O, e o transporte é concomitante com o bombeamento de prótons: 4 cit c (reduzido) + 8 H⁺N + O₂ → 4 cit c (oxidado) + 4 H⁺P + 2 H₂O.',
mapa:{c:'Complexos I–IV', r:[
 ['I – NADH desidrogenase',['45 cadeias; FMN; ≥ 8 Fe-S','NADH → Q (QH₂)','Bombeia 4 H⁺']],
 ['II – succinato desidrogenase',['Succinato → fumarato','FAD; 3 centros 2Fe-2S; heme b','NÃO bombeia H⁺']],
 ['III – citocromo bc₁',['QH₂ → cit c','Dímero: cit b, cit c₁, Fe-S','Ciclo Q; 4 H⁺ para o lado P']],
 ['IV – citocromo oxidase',['Cit c → O₂ → H₂O','13 subunidades/monômero','4 H⁺ substrato + 4 H⁺ bombeados (por 4 e⁻)']]]},
cenas:[
 {s:11, pts:['45 cadeias, FMN e ≥ 8 centros Fe-S','Forma QH₂','Bombeia 4 H⁺'], f:[
  ['Complexo I: NADH:ubiquinona oxidorredutase, ou NADH-desidrogenase.',[2,7,96,5]],
  ['Ele tem 45 cadeias polipeptídicas diferentes, incluindo uma flavoproteína com FMN, e pelo menos 8 centros de ferro-enxofre.',[3,8,95,10],0],
  ['Os elétrons do NADH chegam à ubiquinona, e prótons da matriz são usados para formar QH₂, a coenzima reduzida.',[11,50,21,45],1],
  ['E quatro prótons são bombeados para o espaço intermembrana.',[11,47,10,15],2],
  ['Repare nas setas: a transferência exergônica de elétrons, lá embaixo, impulsiona a transferência endergônica de prótons, lá em cima.',[2,43,42,54],2]]},
 {s:12, pts:['NADH → FMN → Fe-S (N-2) → Q','H⁺ se acumulam no espaço intermembrana'], f:[
  ['Olhe o caminho dos elétrons dentro do complexo I. O NADH entrega dois elétrons ao FMN, no braço da matriz.',[0,52,30,26],0],
  ['Eles passam por uma série de centros ferro-enxofre até o centro N-2,',[2,15,25,45],0],
  ['e então chegam à ubiquinona, no braço da membrana, que vira QH₂.',[13,8,20,22],0],
  ['Assim, os íons H⁺ se acumulam no espaço intermembrana da mitocôndria.',[76,46,23,18],1]]},
 {s:13, pts:['Complexo II = succinato desidrogenase','FAD e 3 centros 2Fe-2S','NÃO bombeia prótons'], f:[
  ['O complexo II é a enzima succinato desidrogenase, a mesma da etapa 6 do ciclo do ácido cítrico: succinato vira fumarato.',[33,15,42,40],0],
  ['Ele tem 4 subunidades proteicas diferentes, duas transmembrana, C e D. As subunidades A e B têm três centros 2Fe-2S, além do FAD.',[0,24,33,70],1],
  ['Os elétrons vão do succinato para o FAD, passam pelos centros Fe-S e chegam à ubiquinona.',[0,25,33,70],1],
  ['Atenção: no complexo II, a transferência de elétrons não é acompanhada pelo bombeamento de prótons.',[76,30,23,22],2],
  ['No esquema geral, o complexo II não tem setas de H⁺.',[52,72,13,26],2]]},
 {s:14, pts:['Citocromo bc₁: QH₂ → citocromo c','Dímero: cit b, cit c₁, proteína Fe-S','Ciclo Q'], f:[
  ['Complexo III: o citocromo bc um, que leva os elétrons da ubiquinona ao citocromo c.',[0,0,99,10],0],
  ['Ele é um dímero, e cada monômero tem três proteínas: citocromo b, citocromo c um e uma proteína ferro-enxofre.',[0,5,99,11],1],
  ['Ele transfere os elétrons do QH₂ para o citocromo c, a proteína solúvel do espaço intermembrana.',[0,36,38,44],0],
  ['No ciclo Q, cada QH₂ doa um elétron para o citocromo c e um elétron para uma Q.',[1,15,75,6],2],
  ['Primeira metade: o QH₂ entrega um elétron, pela proteína ferro-enxofre, ao citocromo c, e o outro, pelos hemes b, a uma Q, formando o radical semiquinona.',[38,20,30,60],2],
  ['Segunda metade: outro QH₂ faz o mesmo, e o radical recebe o segundo elétron, voltando a QH₂.',[68,20,31,60],2],
  ['Resultado: um QH₂ é oxidado, dois citocromos c um são reduzidos, e quatro H⁺ vão para o lado P.',[38,90,61,9],2]]},
 {s:15, pts:['Citocromo oxidase: cit c → O₂','4 e⁻: consome 4 H⁺ da matriz e forma 2 H₂O','Bombeia prótons'], f:[
  ['Complexo IV: a citocromo oxidase, do citocromo c ao O₂.',[2,12,38,83]],
  ['É uma enzima dimérica, e cada monômero tem 13 subunidades.',[45,12,53,11],0],
  ['Os elétrons do citocromo c, uma proteína solúvel, são transferidos para o oxigênio molecular, que é reduzido a água.',[45,27,53,19],1],
  ['No caminho, passam pelos centros de cobre e pelos hemes a e a três. O O₂ entra aqui.',[5,44,25,15],1],
  ['Para cada 4 elétrons, a enzima consome 4 H⁺ da matriz, o lado N, para converter O₂ em água.',[45,51,53,19],1],
  ['Esses são os 4 H⁺ substrato, na caixa vermelha. E forma-se 2 H₂O, na caixa verde.',[13,74,20,15],1],
  ['Além disso, o transporte é acompanhado de bombeamento de prótons: mais 4 H⁺ vão para o lado P.',[45,75,53,9],2],
  ['A equação: 4 citocromos c reduzidos + 8 H⁺ da matriz + O₂ formam 4 citocromos c oxidados, 4 H⁺ do lado P e 2 H₂O.',[45,83,53,15],2]]}
]},
/* ------------------------------------------------------------------ 9.4 */
{id:'a9v4', titulo:'Força próton-motriz e ATP-sintase', slides:'16–19',
resumo:'A energia estocada no gradiente de prótons é chamada de força próton-motriz e tem dois componentes: (1) a energia potencial química, devida à diferença de concentração de H⁺ nas duas regiões separadas pela membrana (lado P × lado N); (2) a energia potencial elétrica, que resulta da separação de cargas quando um próton se move através da membrana. A energia eletroquímica inerente à diferença na concentração de H⁺ através da membrana mitocondrial interna dirige a síntese de ATP, à medida que os prótons retornam passivamente para a matriz através de um poro na ATP-sintase. Subunidade F₀: parte integrante da membrana; forma o poro de prótons (anel c, c₈ a c₁₅; c₁₀ em mitocôndrias de levedura) e interage com F₁ através de uma haste b₂. Subunidade F₁: responsável pela síntese de ATP a partir de ADP + Pi; tem subunidades α e β (as β têm, cada uma, um sítio catalítico), γ e ε. Catálise rotacional: movimentos rotacionais durante a entrada de H⁺ promovem alterações conformacionais nos domínios β, que alternam da conformação β-ADP para β-ATP (vista superior de F₁: os três β em estados diferentes).',
mapa:{c:'Síntese de ATP', r:[
 ['Força próton-motriz',['Química: diferença de [H⁺]','Elétrica: separação de cargas']],
 ['ATP-sintase',['H⁺ voltam passivamente à matriz','Pelo poro da ATP-sintase']],
 ['F₀',['Na membrana','Poro de prótons (anel c)','Haste b₂ liga a F₁']],
 ['F₁',['ADP + Pi → ATP','α₃β₃; sítio catalítico nas β']],
 ['Catálise rotacional',['Rotação com a entrada de H⁺','β-ADP → β-ATP']]]},
cenas:[
 {s:16, pts:['Força próton-motriz','1. Potencial químico (Δ[H⁺])','2. Potencial elétrico (cargas)'], f:[
  ['A energia estocada no gradiente de prótons é chamada de força próton-motriz.',[46,12,53,14],0],
  ['A bomba de prótons, na membrana, leva H⁺ do lado N para o lado P.',[13,20,26,60],0],
  ['Ela tem dois componentes. Primeiro, a energia potencial química, pela diferença de concentração de H⁺ nas duas regiões separadas pela membrana.',[46,27,53,29],1],
  ['Segundo, a energia potencial elétrica, que vem da separação de cargas quando o próton atravessa a membrana: o lado P fica positivo, e o lado N, negativo.',[46,60,53,22],2]]},
 {s:17, pts:['F₁ (α, β, γ, δ, ε) na matriz','F₀ (anel c) na membrana'], f:[
  ['A ATP-sintase.',[0,12,48,86]],
  ['Na matriz fica a cabeça F₁, com as subunidades alfa e beta. É ali que ADP + fosfato viram ATP.',[15,15,22,35],0],
  ['Na membrana fica a parte F₀, com o anel de subunidades c. Os prótons entram pelo lado P.',[10,55,35,40],1],
  ['A haste b dois liga as duas partes pelo lado de fora.',[11,14,12,48],1],
  ['À direita, a mesma enzima em estrutura tridimensional.',[60,12,32,80]]]},
 {s:18, pts:['H⁺ voltam à matriz pelo poro da ATP-sintase','F₀: poro de prótons · F₁: síntese de ATP','Rotação: β-ADP → β-ATP'], f:[
  ['A energia eletroquímica da diferença de concentração de H⁺ dirige a síntese de ATP, à medida que os prótons voltam passivamente para a matriz, através de um poro na ATP-sintase.',[35,7,64,22],0],
  ['A subunidade F₀ é parte integrante da membrana, forma o poro de prótons e interage com F₁ pela haste b dois.',[35,31,64,15],1],
  ['A subunidade F₁ é responsável pela síntese de ATP a partir de ADP + fosfato.',[35,52,64,10],1],
  ['Os movimentos rotacionais durante a entrada de prótons promovem mudanças de conformação nos domínios beta, que alternam de beta-ADP para beta-ATP.',[35,65,64,24],2]]},
 {s:19, pts:['β: um sítio catalítico cada','Rotação → β-ADP → β-ATP'], f:[
  ['A catálise rotacional, vista por cima de F₁.',[1,8,38,88]],
  ['O componente F₁ sintetiza ATP a partir de ADP + fosfato. Cada subunidade beta tem um sítio catalítico.',[40,10,58,17],0],
  ['Os movimentos rotacionais durante a entrada de H⁺ mudam a conformação dos domínios beta.',[40,31,58,23],1],
  ['Repare: cada beta passa por estados diferentes: um com ADP + fosfato, outro com ATP, outro vazio. A cada giro, as setas verdes, os estados se alternam.',[1,8,38,88],1],
  ['Essa é a fosforilação oxidativa mitocondrial.',[66,77,30,13],1]]}
]},
/* ------------------------------------------------------------------ 9.5 */
{id:'a9v5', titulo:'Lançadeiras, transporte de ADP e Pi e o rendimento de 30–32 ATP', slides:'20–24',
resumo:'Produção de ATP a partir da oxidação completa da glicose (Tabela 19-5): glicólise: 2 NADH (citosólico) → 3 ou 5 ATP; 2 ATP → 2; oxidação do piruvato (dois por glicose): 2 NADH (matriz) → 5; ciclo do ácido cítrico (duas acetil-CoA por glicose): 6 NADH (matriz) → 15; 2 FADH₂ → 3; 2 ATP ou 2 GTP → 2; produção total por glicose: 30 ou 32 ATP. O número depende do sistema de lançadeira que transfere os equivalentes redutores para a mitocôndria (cada NADH da matriz rende 2,5 ATP; cada FADH₂, 1,5 ATP). Lançadeira do malato-aspartato (mitocôndrias de fígado, rins e coração): 2,5 ATP por NADH; total 32 ATP: o NADH citosólico reduz oxaloacetato a malato (malato desidrogenase); o malato entra pelo transportador de malato-α-cetoglutarato e é reoxidado na matriz, formando NADH; o oxaloacetato vira aspartato (aspartato aminotransferase) e sai pelo transportador de glutamato-aspartato; efeito: NADH do lado P → NADH do lado N. Lançadeira do glicerol-3-fosfato (músculo esquelético e encéfalo): 1,5 ATP por NADH; total 30 ATP: o NADH citosólico reduz a di-hidroxiacetona-fosfato a glicerol-3-fosfato (glicerol-3-fosfato desidrogenase citosólica); a glicerol-3-fosfato desidrogenase mitocondrial passa os elétrons para FAD → FADH₂ → Q (QH₂) → complexo III. Transporte de ADP, Pi e ATP através da membrana interna: adenina-nucleotídeo-translocase (antiportador: ADP³⁻ entra, ATP⁴⁻ sai) e fosfato-translocase (simportador: H₂PO₄⁻ entra com H⁺). Respiração celular: 30–32 ATP por glicose.',
mapa:{c:'Rendimento', r:[
 ['Tabela',['2 NADH glicólise: 3 ou 5','2 NADH PDH: 5','6 NADH ciclo: 15','2 FADH₂: 3','ATP/GTP: 2 + 2','Total: 30 ou 32']],
 ['Malato-aspartato',['Fígado, rins, coração','2,5 ATP/NADH → 32 ATP']],
 ['Glicerol-3-fosfato',['Músculo esquelético, encéfalo','FAD → QH₂','1,5 ATP/NADH → 30 ATP']],
 ['Transporte',['ANT: ADP³⁻ entra, ATP⁴⁻ sai','Fosfato-translocase: H₂PO₄⁻ + H⁺']]]},
cenas:[
 {s:20, pts:['Total: 30 ou 32 ATP por glicose','Malato-aspartato: 2,5 ATP · glicerol-3-fosfato: 1,5 ATP'], f:[
  ['Vamos fechar a conta da glicose, com a tabela.',[5,8,88,57]],
  ['Glicólise: 2 NADH citosólicos rendem 3 ou 5 ATP, e há mais 2 ATP diretos.',[5,24,88,9],0],
  ['A oxidação do piruvato: 2 NADH na matriz rendem 5 ATP.',[5,34,88,5],0],
  ['No ciclo: 6 NADH rendem 15 ATP, 2 FADH₂ rendem 3, e 2 GTP ou ATP rendem 2.',[5,41,88,13],0],
  ['Total por glicose: 30 ou 32 ATP. O número depende da lançadeira usada para levar os equivalentes redutores à mitocôndria.',[5,54,88,11],0],
  ['No fígado, rins e coração, a lançadeira do malato-aspartato rende 2,5 ATP por NADH.',[2,73,96,12],1],
  ['No músculo esquelético e no encéfalo, a lançadeira do glicerol-3-fosfato rende 1,5 ATP por NADH.',[2,88,96,10],1]]},
 {s:21, pts:['ANT: antiportador ADP³⁻/ATP⁴⁻','Fosfato-translocase: simportador H₂PO₄⁻/H⁺'], f:[
  ['A ATP-sintase precisa de ADP e fosfato na matriz, e o ATP precisa sair. Quem faz isso?',[1,12,54,86]],
  ['A adenina-nucleotídeo-translocase é um antiportador: entra ADP, sai ATP.',[11,17,20,66],0],
  ['A fosfato-translocase é um simportador: o fosfato entra junto com um H⁺.',[42,17,14,66],1],
  ['E, no meio, a ATP-sintase usa o ADP e o fosfato para fazer o ATP.',[27,18,16,62]]]},
 {s:22, pts:['Malato-aspartato: fígado, rins, coração','Efeito: NADH do lado P → NADH do lado N','32 ATP'], f:[
  ['O NADH do citosol não atravessa a membrana interna. A lançadeira do malato-aspartato resolve isso, nas mitocôndrias do fígado, rins e coração.',[0,0,73,98],0],
  ['Passo 1: no espaço intermembrana, o NADH reduz o oxaloacetato a malato, pela malato desidrogenase.',[0,24,22,20],0],
  ['Passo 2: o malato entra na matriz pelo transportador de malato-alfa-cetoglutarato.',[30,10,24,18],0],
  ['Passo 3: na matriz, o malato é oxidado de volta a oxaloacetato, e forma-se NADH, que vai para a cadeia.',[51,24,22,20],1],
  ['Passos 4 a 6: o oxaloacetato vira aspartato, pela aspartato aminotransferase, sai pelo transportador de glutamato-aspartato e volta a ser oxaloacetato.',[0,46,73,52],1],
  ['Efeito: o NADH do lado P vira NADH do lado N. Resultado: 32 ATP por glicose.',[76,3,22,33],2]]},
 {s:23, pts:['Glicerol-3-fosfato: músculo esquelético e encéfalo','Elétrons entram via FAD → QH₂','30 ATP'], f:[
  ['No músculo esquelético e no encéfalo, funciona a lançadeira do glicerol-3-fosfato.',[61,35,29,22],0],
  ['O NADH da glicólise, no citosol, reduz a di-hidroxiacetona-fosfato a glicerol-3-fosfato, pela glicerol-3-fosfato desidrogenase citosólica.',[0,10,48,40],1],
  ['A glicerol-3-fosfato desidrogenase mitocondrial, na face externa da membrana interna, passa os elétrons ao FAD, que vira FADH₂,',[10,50,30,20],1],
  ['e daí para a ubiquinona, formando QH₂, que segue para o complexo III. Como o complexo I é pulado, rende menos.',[22,66,26,12],1],
  ['Resultado: 30 ATP por glicose.',[61,35,29,22],2]]},
 {s:24, pts:['Glicólise 2 ATP + ciclo 2 ATP + fosforilação oxidativa','30–32 ATP por glicose'], f:[
  ['Respiração celular, juntando tudo.',[32,13,67,85]],
  ['Glicólise, no citosol: 2 ATP.',[34,52,14,46],0],
  ['Oxidação do piruvato e ciclo de Krebs, na mitocôndria: mais 2 ATP, e muitos NADH e FADH₂.',[50,40,16,58],0],
  ['A fosforilação oxidativa usa esses elétrons e o O₂, forma água e produz a maior parte do ATP.',[70,36,20,62],0],
  ['Total: 30 a 32 ATP por glicose.',[76,82,12,16],1]]}
]},
/* ------------------------------------------------------------------ 9.6 */
{id:'a9v6', titulo:'ERO na mitocôndria e termogênese no tecido adiposo marrom', slides:'25–26',
resumo:'Formação de ERO (espécies reativas de oxigênio) na mitocôndria e mecanismo de proteção: elétrons podem escapar (na região da ubiquinona) e reduzir o O₂ a radical superóxido (•O₂⁻); a superóxido-dismutase converte o superóxido em H₂O₂; a glutationa-peroxidase converte o H₂O₂ em H₂O usando 2 GSH (glutationa reduzida), que viram GSSG; a glutationa-redutase regenera a GSH usando NADPH; a nicotinamida-nucleotídeo-transidrogenase da membrana interna produz NADPH a partir de NADH; a GSH também reduz tióis proteicos de enzimas inativadas por estresse oxidativo (Enz com S–S inativa → Enz com SH ativa). O radical •OH também aparece no esquema. Termogênese no tecido adiposo marrom (TAM): a proteína desacopladora (termogenina) permite que os H⁺ voltem do espaço intermembrana (lado P) para a matriz (lado N) sem passar pela ATP-sintase (F₀F₁); a energia do gradiente é liberada como calor.',
mapa:{c:'ERO e termogênese', r:[
 ['ERO',['O₂ → •O₂⁻ (superóxido)','Superóxido-dismutase → H₂O₂','Glutationa-peroxidase → H₂O']],
 ['Glutationa',['2 GSH → GSSG','Glutationa-redutase + NADPH','Transidrogenase: NADH → NADPH']],
 ['Proteção de enzimas',['GSH reduz tióis proteicos','Enz S–S (inativa) → SH (ativa)']],
 ['TAM',['Termogenina = proteína desacopladora','H⁺ voltam sem ATP-sintase','Energia vira calor']]]},
cenas:[
 {s:25, pts:['O₂ → superóxido → H₂O₂ → H₂O','Glutationa (GSH) e NADPH','Reativação de enzimas'], f:[
  ['A cadeia respiratória também pode gerar espécies reativas de oxigênio, as ERO. Veja o esquema.',[20,8,55,89]],
  ['Na região da ubiquinona, um elétron pode escapar e reduzir o O₂ ao radical superóxido.',[40,24,17,22],0],
  ['A superóxido-dismutase transforma o superóxido em peróxido de hidrogênio, o H₂O₂.',[49,40,15,20],0],
  ['A glutationa-peroxidase transforma o H₂O₂ em água, usando duas glutationas reduzidas, GSH, que viram GSSG.',[42,54,24,16],1],
  ['A glutationa-redutase regenera a GSH usando NADPH.',[24,55,28,15],1],
  ['E o NADPH vem da nicotinamida-nucleotídeo-transidrogenase, que usa o NADH.',[22,10,16,52],1],
  ['A GSH também reduz os tióis de enzimas inativadas pelo estresse oxidativo, reativando-as. As setas vermelhas apontam essas duas regenerações.',[20,70,32,27],2]]},
 {s:26, pts:['Termogenina (proteína desacopladora)','H⁺ voltam sem ATP-sintase → calor'], f:[
  ['Termogênese no tecido adiposo marrom.',[11,9,84,86]],
  ['Os complexos I a IV bombeiam H⁺ para o espaço intermembrana, normalmente.',[44,40,51,46],0],
  ['Mas o tecido adiposo marrom tem a proteína desacopladora, a termogenina.',[19,26,26,36],0],
  ['Ela deixa os H⁺ voltarem para a matriz sem passar pela ATP-sintase, F₀ F₁.',[18,36,24,50],1],
  ['A energia do gradiente, em vez de virar ATP, é liberada como calor.',[18,72,12,17],1]]}
]},
/* ------------------------------------------------------------------ RESUMÃO */
{id:'a9vR', titulo:'Resumão: Cadeia de transporte de elétrons e fosforilação oxidativa', slides:'2–26', resumao:true,
resumo:'Revisão da Aula 9: NADH e FADH₂ levam elétrons à CTE na membrana mitocondrial interna (impermeável a H⁺); carreadores: ubiquinona (Q → •QH → QH₂), citocromos (heme; a, b, c), proteínas ferro-enxofre; elétrons fluem do menor para o maior E′° (NADH −0,320 V → O₂ +0,816 V); complexo I (NADH desidrogenase; FMN, Fe-S; 4 H⁺), complexo II (succinato desidrogenase; FAD; não bombeia), complexo III (citocromo bc₁; ciclo Q; 4 H⁺), complexo IV (citocromo oxidase; O₂ → H₂O; 4 H⁺ substrato + bombeamento); força próton-motriz (química + elétrica); ATP-sintase (F₀ poro; F₁ síntese; catálise rotacional β-ADP → β-ATP); ANT e fosfato-translocase; lançadeiras malato-aspartato (2,5 ATP/NADH; 32 ATP) e glicerol-3-fosfato (1,5; 30 ATP); 30–32 ATP por glicose; ERO e glutationa; termogenina no tecido adiposo marrom.',
mapa:{c:'Resumão: Fosforilação oxidativa', r:[
 ['Carreadores',['Q (móvel)','Citocromos (heme)','Fe-S']],
 ['Complexos',['I: NADH → Q, 4 H⁺','II: succinato → Q, 0 H⁺','III: QH₂ → cit c, 4 H⁺','IV: cit c → O₂, 2 H⁺']],
 ['ATP',['Força próton-motriz','ATP-sintase F₀F₁','Rotação β-ADP → β-ATP']],
 ['Rendimento',['NADH 2,5 · FADH₂ 1,5','30–32 ATP/glicose']],
 ['Extras',['ERO: SOD, glutationa','TAM: termogenina → calor']]]},
cenas:[
 {s:6, pts:['Complexos I–IV'], f:[
  ['Bem-vindo ao resumão da aula 9!'],
  ['Os elétrons do NADH entram no complexo I; os do succinato, no complexo II. Os dois passam à ubiquinona.',[0,14,50,68],0],
  ['O complexo III leva os elétrons ao citocromo c, e o complexo IV entrega ao O₂, formando água. I, III e IV bombeiam prótons.',[49,8,50,62],0]]},
 {s:10, pts:['Menor E′° → maior E′°'], f:[
  ['Os elétrons fluem do menor para o maior potencial de redução: do NADH, a menos 0,320 volt, até o O₂, a mais 0,816.',[5,7,90,68],0]]},
 {s:16, pts:['Força próton-motriz'], f:[
  ['O bombeamento cria a força próton-motriz, com um componente químico, a diferença de H⁺, e um elétrico, a separação de cargas.',[0,12,99,72],0]]},
 {s:18, pts:['ATP-sintase: F₀ + F₁'], f:[
  ['Os prótons voltam pela ATP-sintase: F₀ forma o poro, F₁ faz o ATP, e a rotação alterna as subunidades beta entre beta-ADP e beta-ATP.',[0,7,99,82],0]]},
 {s:20, pts:['30 ou 32 ATP por glicose'], f:[
  ['Cada NADH da matriz rende 2,5 ATP, e cada FADH₂ rende 1,5. Por glicose: 30 ou 32 ATP, conforme a lançadeira.',[2,8,96,90],0]]},
 {s:26, pts:['Termogenina'], f:[
  ['E, no tecido adiposo marrom, a termogenina desacopla: os prótons voltam sem fazer ATP, e a energia vira calor. Bons estudos!',[11,9,84,86],0]]}
]}
],
/* =================================================================== QUESTÕES */
questoes:[
/* a9v1 */
{id:'a9q1',t:'mc',v:'a9v1',s:2,fix:1,q:'Na cadeia transportadora de elétrons, o fluxo de elétrons é acoplado a:',a:['Geração de força próton-motriz e síntese de ATP','Produção de glicose','Síntese de NADH','Fermentação lática'],r:0,e:'Slide 2.'},
{id:'a9q2',t:'mc',v:'a9v1',s:3,fix:1,q:'Onde ocorre a fosforilação oxidativa nos eucariotos?',a:['Nas mitocôndrias (membrana interna)','No citosol','No núcleo','No retículo endoplasmático'],r:0,e:'Slide 3.'},
{id:'a9q3',t:'mc',v:'a9v1',s:3,q:'Qual é a ordem correta dos passos da fosforilação oxidativa?',a:['Combustível doa e⁻ → carregadores bombeiam H⁺ → potencial eletroquímico → ATP-sintase faz ATP','ATP-sintase → bombeamento → doação de e⁻','Bombeamento de H⁺ → síntese de NADH → glicólise','O₂ doa elétrons → NADH → ATP'],r:0,e:'Os 4 passos do slide 3.'},
{id:'a9q4',t:'mc',v:'a9v1',s:4,fix:1,q:'Uma característica essencial da membrana mitocondrial interna é:',a:['Ser impermeável à maioria das moléculas pequenas e íons, incluindo H⁺','Ser livremente permeável a H⁺','Não conter proteínas','Conter apenas a ATP-sintase'],r:0,e:'Isso permite manter o gradiente de prótons.'},
{id:'a9q5',t:'vf',v:'a9v1',s:4,q:'A membrana mitocondrial interna contém os complexos I–IV, a ATP-sintase e outros transportadores.',r:true,e:'Slide 4.'},
{id:'a9q6',t:'mc',v:'a9v1',s:5,fix:1,q:'Por glicose, quantos NADH + H⁺ e FADH₂ o ciclo do ácido cítrico produz?',a:['6 NADH e 2 FADH₂','3 NADH e 1 FADH₂','2 NADH e 2 FADH₂','8 NADH e 0 FADH₂'],r:0,e:'Duas voltas do ciclo.'},
{id:'a9q7',t:'calc',v:'a9v1',s:5,q:'Somando glicólise, PDH e ciclo, quantos NADH são produzidos por glicose?',num:10,unid:'NADH',passos:['Glicólise: <b>2 NADH</b>.','PDH: <b>2 NADH</b>.','Ciclo: <b>6 NADH</b>.','Total: 2 + 2 + 6 = <b>10 NADH</b> (mais 2 FADH₂).']},
/* a9v2 */
{id:'a9q8',t:'mc',v:'a9v2',s:7,fix:1,q:'Sobre a ubiquinona (coenzima Q):',a:['É pequena e hidrofóbica e se difunde livremente na bicamada da membrana interna','É uma proteína solúvel do espaço intermembrana','Contém heme com ferro','Fica presa à ATP-sintase'],r:0,e:'Transporta equivalentes redutores entre carreadores menos móveis.'},
{id:'a9q9',t:'mc',v:'a9v2',s:7,q:'Qual a forma totalmente reduzida da ubiquinona?',a:['Ubiquinol (QH₂)','Radical semiquinona (•QH)','Ubiquinona (Q)','NADH'],r:0,e:'Q → •QH → QH₂, com 1 H⁺ + 1 e⁻ por vez.'},
{id:'a9q10',t:'mc',v:'a9v2',s:8,fix:1,q:'Os citocromos são:',a:['Proteínas com grupos prostéticos heme contendo ferro','Lipídios hidrofóbicos móveis','Proteínas com centros Fe-S apenas','Coenzimas derivadas de vitaminas'],r:0,e:'Três classes: a, b e c.'},
{id:'a9q11',t:'mc',v:'a9v2',s:8,q:'Quantas classes de citocromos existem nas mitocôndrias?',a:['Três: a, b e c','Duas: a e b','Quatro: a, b, c e d','Uma'],r:0,e:'Slide 8.'},
{id:'a9q12',t:'mc',v:'a9v2',s:9,fix:1,q:'Nas proteínas ferro-enxofre, o Fe está associado a:',a:['Enxofre inorgânico ou resíduos de Cys','Heme','Grupos fosfato','Nitrogênio da histidina apenas'],r:0,e:'Centros com 1, 2 ou 4 Fe.'},
{id:'a9q13',t:'vf',v:'a9v2',s:9,q:'Os centros Fe-S podem ter um único átomo de ferro coordenado a quatro Cys-SH.',r:true,e:'Até centros com 2 ou 4 Fe.'},
{id:'a9q14',t:'mc',v:'a9v2',s:10,fix:1,q:'Os elétrons fluem espontaneamente de transportadores com:',a:['Menor E′° para maior E′°','Maior E′° para menor E′°','E′° igual','Qualquer direção'],r:0,e:'Hierarquia crescente de afinidade por elétrons.'},
{id:'a9q15',t:'mc',v:'a9v2',s:10,q:'Qual par tem o maior E′° da tabela da cadeia respiratória?',a:['½O₂/H₂O (0,8166 V)','NAD⁺/NADH (−0,320 V)','Ubiquinona (0,045 V)','Citocromo c (0,254 V)'],r:0,e:'Por isso o O₂ é o aceptor final.'},
{id:'a9q16',t:'mc',v:'a9v2',s:10,q:'Pela tabela de E′°, qual ordem está correta?',a:['NADH (−0,320) → Q (0,045) → cit c (0,254) → O₂ (0,816)','O₂ → cit c → Q → NADH','Q → NADH → O₂ → cit c','cit c → NADH → Q → O₂'],r:0,e:'Do menor para o maior E′°.'},
{id:'a9q17',t:'calc',v:'a9v2',s:10,q:'Calcule a diferença de potencial ΔE′° entre o par ½O₂/H₂O (+0,8166 V) e o par NAD⁺/NADH (−0,320 V).',num:1.14,unid:'V',tol:0.01,passos:['ΔE′° = E′°(aceptor) − E′°(doador).','ΔE′° = 0,8166 − (−0,320) = <b>1,14 V</b>.','Diferença grande e positiva: fluxo espontâneo do NADH para o O₂.']},
{id:'a9q18',t:'vf',v:'a9v2',s:6,q:'Os transportadores da cadeia respiratória estão organizados em complexos supramoleculares inseridos na membrana.',r:true,e:'Slide 6.'},
{id:'a9q19',t:'ab',v:'a9v2',s:7,q:'Cite os três tipos de carreadores de elétrons da cadeia e uma característica de cada.',g:'<b>Ubiquinona (Q)</b>: pequena, hidrofóbica, móvel na membrana; Q → •QH → QH₂. <b>Citocromos</b>: proteínas com <b>heme</b> com ferro; classes a, b e c. <b>Proteínas ferro-enxofre</b>: Fe ligado a S inorgânico ou Cys; centros com 1, 2 ou 4 Fe.'},
/* a9v3 */
{id:'a9q20',t:'mc',v:'a9v3',s:11,fix:1,q:'Outro nome do complexo I é:',a:['NADH:ubiquinona oxidorredutase (NADH-desidrogenase)','Citocromo oxidase','Succinato desidrogenase','Citocromo bc₁'],r:0,e:'Slide 11.'},
{id:'a9q21',t:'mc',v:'a9v3',s:11,fix:1,q:'Quantos prótons o complexo I bombeia para o espaço intermembrana (por par de elétrons)?',a:['4','2','0','10'],r:0,e:'Slide 11.'},
{id:'a9q22',t:'mc',v:'a9v3',s:11,q:'O complexo I contém:',a:['Flavoproteína com FMN e pelo menos 8 centros Fe-S','FAD e 3 centros 2Fe-2S','Cobre e heme a₃','Apenas citocromo c'],r:0,e:'45 cadeias polipeptídicas.'},
{id:'a9q23',t:'vf',v:'a9v3',s:11,q:'No complexo I, a transferência exergônica de elétrons impulsiona a transferência endergônica de prótons.',r:true,e:'Setas do slide 11.'},
{id:'a9q24',t:'mc',v:'a9v3',s:13,fix:1,q:'O complexo II corresponde a qual enzima?',a:['Succinato desidrogenase','Malato desidrogenase','NADH-desidrogenase','Citocromo oxidase'],r:0,e:'Succinato → fumarato.'},
{id:'a9q25',t:'mc',v:'a9v3',s:13,fix:1,q:'Qual complexo NÃO bombeia prótons?',a:['Complexo II','Complexo I','Complexo III','Complexo IV'],r:0,e:'A transferência de elétrons no complexo II não é acompanhada de bombeamento.'},
{id:'a9q26',t:'mc',v:'a9v3',s:13,q:'O complexo II possui:',a:['FAD e três centros 2Fe-2S; 4 subunidades (C e D transmembrana)','FMN e 8 centros Fe-S','Cu e heme a₃','45 cadeias'],r:0,e:'Slide 13.'},
{id:'a9q27',t:'mc',v:'a9v3',s:14,fix:1,q:'O complexo III (citocromo bc₁) transfere elétrons de:',a:['QH₂ para o citocromo c','NADH para Q','Citocromo c para O₂','Succinato para Q'],r:0,e:'Slide 14.'},
{id:'a9q28',t:'mc',v:'a9v3',s:14,fix:1,q:'No ciclo Q, cada QH₂:',a:['Doa um elétron ao citocromo c e um elétron a Q','Doa dois elétrons ao O₂','Doa dois elétrons ao citocromo c','Recebe elétrons do citocromo c'],r:0,e:'Slide 14.'},
{id:'a9q29',t:'mc',v:'a9v3',s:14,q:'Cada monômero do complexo III tem:',a:['Citocromo b, citocromo c₁ e proteína ferro-enxofre','Citocromo a e a₃','FAD e Fe-S','FMN e Fe-S'],r:0,e:'O complexo é um dímero.'},
{id:'a9q30',t:'mc',v:'a9v3',s:15,fix:1,q:'O complexo IV transfere os elétrons do citocromo c para:',a:['O₂, formando H₂O','NAD⁺','Ubiquinona','FAD'],r:0,e:'Citocromo oxidase.'},
{id:'a9q31',t:'mc',v:'a9v3',s:15,q:'Para cada 4 elétrons que passam pelo complexo IV, quantos H⁺ da matriz são consumidos na formação de água?',a:['4 H⁺','2 H⁺','8 H⁺','Nenhum'],r:0,e:'Além disso, o complexo bombeia prótons.'},
{id:'a9q32',t:'vf',v:'a9v3',s:15,q:'O citocromo c é uma proteína integral da membrana mitocondrial interna.',r:false,e:'Falso: o citocromo c é uma proteína solúvel (slide 15), que se move entre os complexos III e IV.'},
{id:'a9q33',t:'vf',v:'a9v3',s:15,q:'Cada monômero da citocromo oxidase tem 3 subunidades.',r:false,e:'Falso: cada monômero tem 13 subunidades; a enzima é dimérica.'},
{id:'a9q34',t:'calc',v:'a9v3',s:11,q:'Pelo esquema dos complexos, quantos H⁺ são bombeados no total quando 2 elétrons do NADH passam pelos complexos I (4 H⁺), III (4 H⁺) e IV (2 H⁺)?',num:10,unid:'H⁺',passos:['Complexo I: <b>4 H⁺</b>.','Complexo III: <b>4 H⁺</b>.','Complexo IV: <b>2 H⁺</b>.','Total: <b>10 H⁺</b> por NADH.']},
{id:'a9q35',t:'calc',v:'a9v3',s:11,q:'E quando 2 elétrons do succinato (FADH₂) entram pelo complexo II, quantos H⁺ são bombeados?',num:6,unid:'H⁺',passos:['Complexo II: <b>0 H⁺</b> (não bombeia).','Complexo III: 4 H⁺; complexo IV: 2 H⁺.','Total: <b>6 H⁺</b>: por isso o FADH₂ rende menos ATP que o NADH.']},
{id:'a9q36',t:'ab',v:'a9v3',s:11,q:'Descreva o caminho dos elétrons do NADH até o O₂, citando os complexos e os carreadores móveis.',g:'NADH → <b>complexo I</b> (NADH-desidrogenase: FMN, Fe-S; bombeia 4 H⁺) → <b>ubiquinona</b> (QH₂, móvel na membrana) → <b>complexo III</b> (citocromo bc₁; ciclo Q; 4 H⁺) → <b>citocromo c</b> (proteína solúvel) → <b>complexo IV</b> (citocromo oxidase; Cu e hemes a/a₃) → <b>O₂</b>, que vira H₂O (consome H⁺ da matriz e bombeia prótons). O succinato entra pelo complexo II (sem bombear) direto na Q.'},
/* a9v4 */
{id:'a9q37',t:'mc',v:'a9v4',s:16,fix:1,q:'Quais são os dois componentes da força próton-motriz?',a:['Energia potencial química (Δ[H⁺]) e energia potencial elétrica (separação de cargas)','Energia térmica e luminosa','ATP e NADH','Pressão osmótica e temperatura'],r:0,e:'Slide 16.'},
{id:'a9q38',t:'mc',v:'a9v4',s:18,fix:1,q:'Como os prótons voltam à matriz para dirigir a síntese de ATP?',a:['Passivamente, por um poro na ATP-sintase','Por transporte ativo com gasto de ATP','Pelo complexo II','Atravessando a bicamada livremente'],r:0,e:'Slide 18.'},
{id:'a9q39',t:'mc',v:'a9v4',s:18,fix:1,q:'Qual subunidade da ATP-sintase forma o poro de prótons na membrana?',a:['F₀','F₁','β','γ'],r:0,e:'F₀ interage com F₁ pela haste b₂.'},
{id:'a9q40',t:'mc',v:'a9v4',s:18,fix:1,q:'Qual subunidade da ATP-sintase sintetiza ATP a partir de ADP + Pi?',a:['F₁','F₀','Haste b₂','Anel c'],r:0,e:'Slide 18.'},
{id:'a9q41',t:'mc',v:'a9v4',s:19,q:'Na catálise rotacional, onde ficam os sítios catalíticos de síntese de ATP?',a:['Nas subunidades β (um em cada)','Nas subunidades α','No anel c','Na haste b₂'],r:0,e:'Slide 19.'},
{id:'a9q42',t:'vf',v:'a9v4',s:19,q:'A rotação durante a entrada de H⁺ altera a conformação dos domínios β, que alternam entre β-ADP e β-ATP.',r:true,e:'Slides 18 e 19.'},
{id:'a9q43',t:'vf',v:'a9v4',s:16,q:'A força próton-motriz depende apenas da diferença de concentração de H⁺.',r:false,e:'Também há o componente elétrico (separação de cargas).'},
{id:'a9q44',t:'ab',v:'a9v4',s:18,q:'Explique como o gradiente de prótons é usado pela ATP-sintase.',g:'Os complexos bombeiam H⁺ para o espaço intermembrana, criando a <b>força próton-motriz</b> (química + elétrica). Os H⁺ voltam <b>passivamente</b> à matriz pelo <b>poro de F₀</b> (na membrana). Isso gera <b>rotação</b>, transmitida a <b>F₁</b>; as subunidades <b>β</b> mudam de conformação (β-ADP → β-ATP) e sintetizam ATP a partir de ADP + Pi (<b>catálise rotacional</b>).'},
/* a9v5 */
{id:'a9q45',t:'mc',v:'a9v5',s:20,fix:1,q:'Qual a produção total de ATP por glicose, segundo a tabela?',a:['30 ou 32 ATP','36 ou 38 ATP','2 ATP','15 ATP'],r:0,e:'Depende da lançadeira.'},
{id:'a9q46',t:'mc',v:'a9v5',s:20,fix:1,q:'A lançadeira do malato-aspartato (fígado, rins, coração) rende quantos ATP por NADH?',a:['2,5 ATP','1,5 ATP','3 ATP','1 ATP'],r:0,e:'Slide 20.'},
{id:'a9q47',t:'mc',v:'a9v5',s:20,fix:1,q:'A lançadeira do glicerol-3-fosfato ocorre em:',a:['Músculo esquelético e encéfalo','Fígado, rins e coração','Eritrócitos','Tecido adiposo marrom apenas'],r:0,e:'Rende 1,5 ATP por NADH.'},
{id:'a9q48',t:'mc',v:'a9v5',s:20,q:'Pela tabela, os 6 NADH do ciclo do ácido cítrico rendem:',a:['15 ATP','18 ATP','12 ATP','6 ATP'],r:0,e:'2,5 ATP por NADH.'},
{id:'a9q49',t:'mc',v:'a9v5',s:20,q:'Pela tabela, os 2 FADH₂ rendem:',a:['3 ATP','4 ATP','5 ATP','2 ATP'],r:0,e:'1,5 ATP por FADH₂.'},
{id:'a9q50',t:'calc',v:'a9v5',s:20,q:'Usando a tabela, calcule o ATP por glicose com a lançadeira do malato-aspartato (NADH citosólico = 2,5 ATP).',num:32,unid:'ATP',passos:['Glicólise: 2 ATP + 2 NADH × 2,5 = <b>5</b> → 7.','PDH: 2 NADH × 2,5 = <b>5</b>.','Ciclo: 6 NADH × 2,5 = <b>15</b>; 2 FADH₂ × 1,5 = <b>3</b>; 2 GTP = <b>2</b>.','Total: 7 + 5 + 15 + 3 + 2 = <b>32 ATP</b>.']},
{id:'a9q51',t:'calc',v:'a9v5',s:20,q:'E com a lançadeira do glicerol-3-fosfato (NADH citosólico = 1,5 ATP)?',num:30,unid:'ATP',passos:['Glicólise: 2 ATP + 2 NADH × 1,5 = <b>3</b> → 5.','PDH: <b>5</b>; ciclo: 15 + 3 + 2 = <b>20</b>.','Total: 5 + 5 + 20 = <b>30 ATP</b>.']},
{id:'a9q52',t:'mc',v:'a9v5',s:21,fix:1,q:'A adenina-nucleotídeo-translocase é:',a:['Um antiportador: ADP entra na matriz e ATP sai','Um simportador de fosfato e H⁺','Parte da ATP-sintase','Um canal de H⁺'],r:0,e:'Slide 21.'},
{id:'a9q53',t:'mc',v:'a9v5',s:21,q:'A fosfato-translocase transporta:',a:['H₂PO₄⁻ junto com H⁺ (simportador)','ATP para fora','ADP para dentro','NADH para dentro'],r:0,e:'Slide 21.'},
{id:'a9q54',t:'mc',v:'a9v5',s:22,q:'Na lançadeira do malato-aspartato, o que atravessa a membrana interna levando os elétrons do NADH citosólico?',a:['Malato','NADH','Oxaloacetato','Glicerol-3-fosfato'],r:0,e:'Pelo transportador de malato-α-cetoglutarato.'},
{id:'a9q55',t:'mc',v:'a9v5',s:23,q:'Na lançadeira do glicerol-3-fosfato, os elétrons entram na cadeia por meio de:',a:['FAD → QH₂ (sem passar pelo complexo I)','NADH da matriz → complexo I','Citocromo c','O₂'],r:0,e:'Por isso rende menos (30 ATP).'},
{id:'a9q56',t:'vf',v:'a9v5',s:22,q:'O efeito da lançadeira do malato-aspartato é transformar NADH do lado P em NADH do lado N.',r:true,e:'Slide 22.'},
{id:'a9q57',t:'ab',v:'a9v5',s:22,q:'Por que a glicose rende 30 ou 32 ATP? Explique a diferença entre as lançadeiras.',g:'O NADH da glicólise está no <b>citosol</b> e não atravessa a membrana interna. Na lançadeira do <b>malato-aspartato</b> (fígado, rins, coração), os elétrons voltam como <b>NADH na matriz</b> → complexo I → <b>2,5 ATP</b> por NADH → total <b>32 ATP</b>. Na do <b>glicerol-3-fosfato</b> (músculo esquelético, encéfalo), os elétrons vão para <b>FAD → QH₂</b>, pulando o complexo I → <b>1,5 ATP</b> por NADH → total <b>30 ATP</b>.'},
/* a9v6 */
{id:'a9q58',t:'mc',v:'a9v6',s:25,fix:1,q:'Qual enzima converte o radical superóxido em H₂O₂?',a:['Superóxido-dismutase','Glutationa-peroxidase','Glutationa-redutase','Transidrogenase'],r:0,e:'Slide 25.'},
{id:'a9q59',t:'mc',v:'a9v6',s:25,fix:1,q:'A glutationa-peroxidase converte H₂O₂ em H₂O usando:',a:['2 GSH (que viram GSSG)','NADH','FADH₂','ATP'],r:0,e:'Slide 25.'},
{id:'a9q60',t:'mc',v:'a9v6',s:25,q:'O que regenera a GSH a partir da GSSG?',a:['Glutationa-redutase, usando NADPH','Superóxido-dismutase','Citocromo c','ATP-sintase'],r:0,e:'O NADPH vem da transidrogenase.'},
{id:'a9q61',t:'mc',v:'a9v6',s:26,fix:1,q:'No tecido adiposo marrom, a termogenina:',a:['Deixa os H⁺ voltarem à matriz sem passar pela ATP-sintase, gerando calor','Aumenta a síntese de ATP','Bloqueia o complexo IV','Transporta ATP para fora'],r:0,e:'Proteína desacopladora.'},
{id:'a9q62',t:'vf',v:'a9v6',s:26,q:'Na termogênese, a energia do gradiente de prótons é convertida em ATP em vez de ser liberada como calor.',r:false,e:'Falso: na termogênese a energia do gradiente é liberada como calor, em vez de virar ATP (slide 26).'},
{id:'a9q63',t:'vf',v:'a9v6',s:25,q:'A GSH pode reativar enzimas inativadas por estresse oxidativo, reduzindo seus tióis.',r:true,e:'Enz S–S (inativa) → SH (ativa).'},
{id:'a9q64',t:'ab',v:'a9v6',s:25,q:'Explique como a mitocôndria se protege das ERO formadas na cadeia respiratória.',g:'Elétrons que escapam reduzem O₂ a <b>superóxido</b>. A <b>superóxido-dismutase</b> forma <b>H₂O₂</b>; a <b>glutationa-peroxidase</b> transforma H₂O₂ em <b>H₂O</b>, oxidando <b>2 GSH → GSSG</b>. A <b>glutationa-redutase</b> regenera GSH usando <b>NADPH</b>, produzido pela <b>transidrogenase</b> (a partir de NADH). A GSH também reduz tióis de enzimas oxidadas, reativando-as.'}
],
/* =================================================================== IDENTIFICAÇÃO */
ids:[
{id:'a9i1',t:'match',s:3,view:[6,6,50,92],masks:[[11,43,13,9],[36,43,14,9],[24,59,10,6],[17,87,24,9]],pts:[{x:17.5,y:47.5,r:'Doador de e⁻ reduzido'},{x:43,y:47.5,r:'O₂ (aceptor de e⁻)'},{x:30,y:70,r:'ATP-sintase'}],e:'Esquema geral da fosforilação oxidativa.'},
{id:'a9i2',s:4,q:'Qual estrutura (escondida) é impermeável a H⁺ e contém os complexos I–IV?',view:[0,25,39,73],masks:[[19.5,36.5,10,8]],box:[19.5,36.5,10,8],r:'Membrana interna',alts:['Membrana externa','Matriz','Citosol'],ac:['membrana interna','membrana interior','membrana mitocondrial interna'],e:'As cristas são dobras dela.'},
{id:'a9i3',s:5,q:'Quantos NADH + H⁺ o ciclo do ácido cítrico produz por glicose (escondido)?',view:[46,0,54,100],masks:[[51,69.5,17,6]],box:[51,69.5,17,6],r:'6 NADH + H⁺',alts:['2 NADH + H⁺','3 NADH + H⁺','8 NADH + H⁺'],ac:['6','6 nadh'],e:'Duas voltas × 3 NADH.'},
{id:'a9i4',t:'match',s:6,view:[0,0,100,82],masks:[[12,22,4,6],[37,21,5,6],[48,21,5,6],[78,12,5,6],[52,8,6,5]],pts:[{x:25,y:52,r:'Complexo I'},{x:40,y:47,r:'Complexo II'},{x:58,y:41,r:'Complexo III'},{x:86,y:41,r:'Complexo IV'},{x:54.6,y:16,r:'Citocromo c'}],e:'Os complexos da cadeia respiratória.'},
{id:'a9i5',t:'match',s:7,view:[62,12,38,86],masks:[[82,22,16,9],[82,50,16,9],[82,79,16,9]],pts:[{x:69,y:22,r:'Ubiquinona (Q), oxidada'},{x:69,y:52,r:'Radical semiquinona (•QH)'},{x:69,y:84,r:'Ubiquinol (QH₂), reduzido'}],e:'Cada passo: 1 H⁺ + 1 e⁻.'},
{id:'a9i6',t:'match',s:8,view:[0,26,66,74],masks:[[19,55,16,6],[46,55,13,6],[22,90,15,7]],pts:[{x:23,y:45,r:'Heme b (ferro-protoporfirina IX)'},{x:51,y:45,r:'Heme c'},{x:28,y:82,r:'Heme a'}],e:'Grupos heme dos três tipos de citocromos.'},
{id:'a9i7',s:9,q:'Quantos átomos de ferro há no centro destacado?',view:[0,48,100,50],masks:[],box:[21,63,25,32],r:'2 Fe (centro 2Fe-2S)',alts:['1 Fe coordenado a 4 Cys','4 Fe','Nenhum: é um heme'],ac:['2','dois','2fe-2s'],e:'Centros Fe-S têm 1, 2 ou 4 átomos de Fe.'},
{id:'a9i8',s:10,q:'Qual o E′° do par ½O₂/H₂O (valor escondido)?',view:[5,5,90,72],masks:[[85,69.5,8,5]],box:[85,69.5,8,5],r:'+0,8166 V',alts:['−0,320 V','0,045 V','0,254 V'],ac:['0,8166','0,816','0,82'],e:'O maior da tabela: O₂ é o aceptor final.'},
{id:'a9i9',s:10,q:'Qual o E′° do par NAD⁺/NADH (valor escondido)?',view:[5,5,90,72],masks:[[85,26.5,8,5]],box:[85,26.5,8,5],r:'−0,320 V',alts:['+0,8166 V','0,045 V','−0,414 V'],ac:['-0,320','-0,32','0,32'],e:'Muito negativo: NADH doa elétrons facilmente.'},
{id:'a9i10',s:11,q:'Quantos prótons o complexo I bombeia (valor escondido)?',view:[0,35,100,65],masks:[[14,53,5,5]],box:[14,53,5,5],r:'4 H⁺',alts:['2 H⁺','10 H⁺','Nenhum'],ac:['4','4h+','quatro'],e:'Por par de elétrons do NADH.'},
{id:'a9i11',t:'match',s:11,view:[0,37,100,63],masks:[[10,63,5,6],[31,63,5,6],[47,63,5,6],[56,62,6,6],[78,58,7,7],[78,77,7,7]],pts:[{x:12.5,y:66,r:'Complexo I'},{x:33.5,y:66,r:'Complexo II'},{x:49.5,y:66,r:'Complexo III'},{x:59,y:65,r:'Complexo IV'},{x:81.5,y:61,r:'ATP-sintase (F₀F₁)'}],e:'Cadeia completa até a ATP-sintase.'},
{id:'a9i12',s:12,q:'Onde se acumulam os H⁺ bombeados pelo complexo I (escondido)?',view:[40,40,60,60],masks:[[77,46,22,18],[41,46,9,6]],box:[77,46,22,18],r:'No espaço intermembrana',alts:['Na matriz','No citosol','No núcleo'],ac:['espaco intermembrana','intermembrana'],e:'Lado P.'},
{id:'a9i13',s:13,q:'O complexo II é qual enzima do ciclo do ácido cítrico (nome escondido)?',view:[0,0,100,100],masks:[[47,0,33,6],[36,38,12,5],[34,23,25,5]],box:[0,25,33,68],r:'Succinato desidrogenase',alts:['Malato desidrogenase','Citocromo oxidase','NADH-desidrogenase'],ac:['succinato desidrogenase'],e:'Succinato → fumarato; FAD.'},
{id:'a9i14',s:13,q:'O complexo II bombeia prótons? (resposta escondida no quadro)',view:[33,15,67,85],masks:[[76,31,23,20]],box:[76,31,23,20],r:'Não: a transferência de elétrons não é acompanhada de bombeamento',alts:['Sim, 4 H⁺','Sim, 2 H⁺','Sim, 10 H⁺'],ac:['nao'],e:'Por isso o FADH₂ rende menos ATP.'},
{id:'a9i15',s:14,q:'No ciclo Q, para onde vão os dois elétrons de cada QH₂ (frase escondida)?',view:[0,12,100,88],masks:[[13,14,62,6]],box:[38,19,61,62],r:'Um para o citocromo c e um para Q',alts:['Os dois para o O₂','Os dois para o NAD⁺','Os dois para o FAD'],ac:['citocromo c e q'],e:'Complexo III (citocromo bc₁).'},
{id:'a9i16',t:'match',s:15,view:[0,10,42,86],masks:[[7,46,5,7],[14,75,8,9],[25,81,7,6],[21,12,6,5]],pts:[{x:9,y:49.5,r:'O₂'},{x:18,y:79,r:'4 H⁺ substrato (da matriz)'},{x:28.5,y:84,r:'2 H₂O'},{x:23.5,y:14.5,r:'4 citocromos c'}],e:'Complexo IV: citocromo oxidase.'},
{id:'a9i17',s:16,q:'Como se chama a energia estocada no gradiente de prótons (termo escondido)?',view:[0,0,100,100],masks:[[50,21,23,6]],box:[50,21,23,6],r:'Força próton-motriz',alts:['Potencial de redução','Energia de ativação','Calor de reação'],ac:['forca proton motriz','forca proton-motriz'],e:'Componentes químico e elétrico.'},
{id:'a9i18',s:17,q:'Qual parte da ATP-sintase (destacada) forma o poro de prótons na membrana?',view:[0,10,48,88],masks:[],box:[13,55,30,28],r:'F₀',alts:['F₁','Haste b₂','Subunidade β'],ac:['f0','fo'],e:'Anel de subunidades c.'},
{id:'a9i19',s:17,q:'Qual parte da ATP-sintase (destacada) sintetiza ATP a partir de ADP + Pi?',view:[0,10,48,88],masks:[],box:[15,15,20,34],r:'F₁',alts:['F₀','Haste b₂','Anel c'],ac:['f1'],e:'As subunidades β têm os sítios catalíticos.'},
{id:'a9i20',s:20,q:'Qual a produção total de ATP por glicose (valor escondido)?',view:[5,8,90,60],masks:[[78,55,10,5.5]],box:[78,55,10,5.5],r:'30 ou 32 ATP',alts:['36 ou 38 ATP','2 ATP','15 ATP'],ac:['30 ou 32','30','32'],e:'Depende da lançadeira.'},
{id:'a9i21',s:20,q:'Quantos ATP rendem os 6 NADH do ciclo (valor escondido)?',view:[5,8,90,60],masks:[[78,41,6,5]],box:[78,41,6,5],r:'15 ATP',alts:['18 ATP','9 ATP','6 ATP'],ac:['15'],e:'2,5 ATP por NADH.'},
{id:'a9i22',s:20,q:'Quantos ATP por NADH rende a lançadeira do malato-aspartato (escondido)?',view:[2,70,96,30],masks:[[25.5,81,12,4.5]],box:[25.5,81,12,4.5],r:'2,5 ATP',alts:['1,5 ATP','3,0 ATP','4 ATP'],ac:['2,5'],e:'Fígado, rins e coração.'},
{id:'a9i23',t:'match',s:21,view:[0,10,56,90],masks:[[11,17,19,13],[28,21,10,5],[43,17,12,13]],pts:[{x:19.5,y:44,r:'Adenina-nucleotídeo-translocase (antiportador)'},{x:34,y:58,r:'ATP-sintase'},{x:48,y:44,r:'Fosfato-translocase (simportador)'}],e:'Transporte de ADP, Pi e ATP.'},
{id:'a9i24',s:22,q:'Com a lançadeira do malato-aspartato, quantos ATP por glicose (escondido)?',view:[0,0,100,100],masks:[[80,29,14,7]],box:[80,29,14,7],r:'32 ATP',alts:['30 ATP','36 ATP','2 ATP'],ac:['32'],e:'Fígado, rins e coração.'},
{id:'a9i25',s:23,q:'Com a lançadeira do glicerol-3-fosfato, quantos ATP por glicose (escondido)?',view:[0,0,100,100],masks:[[69,53,14,8]],box:[69,53,14,8],r:'30 ATP',alts:['32 ATP','38 ATP','2 ATP'],ac:['30'],e:'Músculo esquelético e encéfalo.'},
{id:'a9i26',t:'match',s:25,view:[20,8,55,90],masks:[[53,44,9,7.5],[54.5,58.5,9,7],[37,58.5,7.5,7],[23.5,12,12.5,10]],pts:[{x:57.5,y:47.5,r:'Superóxido-dismutase'},{x:59,y:62,r:'Glutationa-peroxidase'},{x:40.75,y:62,r:'Glutationa-redutase'},{x:29.75,y:17,r:'Nicotinamida-nucleotídeo-transidrogenase'}],e:'Proteção contra ERO.'},
{id:'a9i27',s:26,q:'Qual proteína (nome escondido) deixa os H⁺ voltarem sem ATP-sintase, gerando calor?',view:[10,8,85,88],masks:[[19,25,25,13]],box:[19,50,7,12],r:'Termogenina (proteína desacopladora)',alts:['ATP-sintase','Citocromo c','Complexo II'],ac:['termogenina','proteina desacopladora'],e:'Tecido adiposo marrom.'}
],
/* =================================================================== FLASHCARDS */
flash:[
{id:'a9f1',v:'a9v1',f:'Fosforilação oxidativa: 4 passos',b:'1) Combustível doa e⁻; 2) carregadores bombeiam H⁺; 3) energia como potencial eletroquímico; 4) ATP-sintase faz ATP.'},
{id:'a9f2',v:'a9v1',f:'Membrana mitocondrial interna',b:'Impermeável a H⁺; complexos I–IV, ATP-sintase e transportadores.'},
{id:'a9f3',v:'a9v1',f:'NADH e FADH₂ por glicose',b:'Glicólise 2 NADH; PDH 2 NADH; ciclo 6 NADH + 2 FADH₂ (+ 2 GTP).'},
{id:'a9f4',v:'a9v2',f:'Ubiquinona (Q)',b:'Pequena, hidrofóbica, móvel na membrana; Q → •QH (semiquinona) → QH₂ (ubiquinol).'},
{id:'a9f5',v:'a9v2',f:'Citocromos',b:'Proteínas com heme contendo ferro; classes a, b e c.'},
{id:'a9f6',v:'a9v2',f:'Proteínas ferro-enxofre',b:'Fe com S inorgânico ou Cys; centros com 1, 2 ou 4 Fe.'},
{id:'a9f7',v:'a9v2',f:'Regra do E′°',b:'Elétrons fluem espontaneamente do menor para o maior E′°.'},
{id:'a9f8',v:'a9v2',f:'E′° dos extremos',b:'NAD⁺/NADH −0,320 V; ½O₂/H₂O +0,8166 V.'},
{id:'a9f9',v:'a9v3',f:'Complexo I',b:'NADH:ubiquinona oxidorredutase; 45 cadeias, FMN, ≥ 8 Fe-S; NADH → Q; bombeia 4 H⁺.'},
{id:'a9f10',v:'a9v3',f:'Complexo II',b:'Succinato desidrogenase; FAD, 3 centros 2Fe-2S; succinato → Q; NÃO bombeia H⁺.'},
{id:'a9f11',v:'a9v3',f:'Complexo III',b:'Citocromo bc₁ (dímero: cit b, cit c₁, Fe-S); QH₂ → cit c; ciclo Q; 4 H⁺.'},
{id:'a9f12',v:'a9v3',f:'Ciclo Q',b:'Cada QH₂ doa 1 e⁻ ao citocromo c e 1 e⁻ a Q.'},
{id:'a9f13',v:'a9v3',f:'Complexo IV',b:'Citocromo oxidase; cit c → O₂ → H₂O; 13 subunidades/monômero; 4 H⁺ da matriz por 4 e⁻ + bombeamento.'},
{id:'a9f14',v:'a9v3',f:'H⁺ bombeados por par de e⁻',b:'Pelo esquema: I = 4, III = 4, IV = 2 (NADH: 10; succinato: 6).'},
{id:'a9f15',v:'a9v4',f:'Força próton-motriz',b:'Energia potencial química (Δ[H⁺]) + energia potencial elétrica (separação de cargas).'},
{id:'a9f16',v:'a9v4',f:'F₀ × F₁',b:'F₀: na membrana, poro de prótons (anel c), haste b₂. F₁: síntese de ATP (ADP + Pi).'},
{id:'a9f17',v:'a9v4',f:'Catálise rotacional',b:'Entrada de H⁺ → rotação → β alterna β-ADP → β-ATP; cada β tem um sítio catalítico.'},
{id:'a9f18',v:'a9v5',f:'ATP por glicose',b:'30 ou 32 ATP (depende da lançadeira).'},
{id:'a9f19',v:'a9v5',f:'Malato-aspartato',b:'Fígado, rins, coração: 2,5 ATP/NADH → 32 ATP; malato entra, aspartato sai.'},
{id:'a9f20',v:'a9v5',f:'Glicerol-3-fosfato',b:'Músculo esquelético, encéfalo: FAD → QH₂; 1,5 ATP/NADH → 30 ATP.'},
{id:'a9f21',v:'a9v5',f:'Rendimento por coenzima',b:'NADH (matriz) = 2,5 ATP; FADH₂ = 1,5 ATP.'},
{id:'a9f22',v:'a9v5',f:'Translocases',b:'ANT: antiportador (ADP³⁻ entra, ATP⁴⁻ sai). Fosfato-translocase: simportador H₂PO₄⁻ + H⁺.'},
{id:'a9f23',v:'a9v6',f:'ERO e defesa',b:'O₂ → •O₂⁻ → (SOD) H₂O₂ → (glutationa-peroxidase, 2 GSH) H₂O; glutationa-redutase + NADPH regenera GSH.'},
{id:'a9f24',v:'a9v6',f:'Termogenina',b:'Proteína desacopladora do tecido adiposo marrom: H⁺ voltam sem ATP-sintase → calor.'}
],
/* =================================================================== PEGA-RATÃO */
pega:[
{t:'Complexo II não bombeia H⁺',d:'Por isso elétrons do FADH₂/succinato rendem menos ATP.'},
{t:'O₂ é o aceptor FINAL',d:'Tem o maior E′° (+0,816 V). O NADH é o doador, com o menor (−0,320 V).'},
{t:'Elétrons vão do menor para o maior E′°',d:'Não ao contrário.'},
{t:'F₀ é o poro; F₁ faz o ATP',d:'F₀ fica na membrana; F₁ na matriz.'},
{t:'30 ou 32 ATP, não 36–38',d:'A tabela da aula dá 30 ou 32 por glicose, conforme a lançadeira.'},
{t:'Malato-aspartato rende mais',d:'2,5 ATP/NADH (32 ATP). Glicerol-3-fosfato: 1,5 (30 ATP).'},
{t:'Q e citocromo c são MÓVEIS',d:'Q na bicamada; cit c é proteína solúvel no espaço intermembrana.'},
{t:'H⁺ voltam passivamente',d:'A volta pela ATP-sintase é a favor do gradiente; o bombeamento é que vai contra.'},
{t:'Termogenina ≠ ATP-sintase',d:'Ela desacopla: o gradiente vira calor, sem ATP.'},
{t:'NADH citosólico: valor da aula 7 × aula 9',d:'O slide da aula 7 diz 1,5 ou 3,0 ATP; a aula 9 usa 1,5 ou 2,5 (tabela: 3 ou 5 para os 2 NADH), que é o que fecha a conta de 30 ou 32 ATP.'}
],
chave:['CTE: oxida NADH e FADH₂, bombeia H⁺, gera força próton-motriz; ATP-sintase faz ATP.','Membrana interna: impermeável a H⁺; contém complexos I–IV e ATP-sintase.','Carreadores: Q (móvel), citocromos (heme; a, b, c), Fe-S (1, 2 ou 4 Fe).','Elétrons: do menor para o maior E′° (NADH −0,320 → O₂ +0,816 V).','I: NADH desidrogenase (FMN, Fe-S; 4 H⁺). II: succinato desidrogenase (FAD; não bombeia).','III: citocromo bc₁ (ciclo Q; 4 H⁺). IV: citocromo oxidase (O₂ → H₂O; 13 subunidades).','Força próton-motriz = química (Δ[H⁺]) + elétrica (cargas).','ATP-sintase: F₀ poro; F₁ síntese; catálise rotacional β-ADP → β-ATP.','NADH 2,5 ATP; FADH₂ 1,5 ATP; 30 ou 32 ATP por glicose.','Malato-aspartato (fígado, rins, coração: 32); glicerol-3-fosfato (músculo, encéfalo: 30).','ERO: SOD, glutationa-peroxidase, glutationa-redutase (NADPH).','Termogenina: desacopla, gera calor (tecido adiposo marrom).'],
resumo:'<h3>1. Visão geral</h3><ul><li>Energia da oxidação conservada em <b>NADH e FADH₂</b>; a CTE oxida essas coenzimas e acopla o fluxo de elétrons à <b>força próton-motriz</b> e à <b>síntese de ATP</b> (fosforilação oxidativa, nas mitocôndrias).</li><li>Passos: combustível doa e⁻ → carregadores bombeiam H⁺ → potencial eletroquímico → ATP-sintase.</li><li><b>Membrana interna</b>: impermeável a H⁺; complexos I–IV, ATP-sintase, transportadores.</li><li>Por glicose: glicólise 2 NADH + 2 ATP; PDH 2 NADH; ciclo 6 NADH + 2 FADH₂ + 2 GTP.</li></ul><h3>2. Carreadores</h3><ul><li><b>Ubiquinona</b>: pequena, hidrofóbica, móvel; Q → •QH → QH₂.</li><li><b>Citocromos</b>: heme com Fe; classes a, b, c.</li><li><b>Ferro-enxofre</b>: Fe com S inorgânico ou Cys; 1, 2 ou 4 Fe.</li><li>Elétrons fluem do <b>menor para o maior E′°</b>: NAD⁺/NADH −0,320 V … ½O₂/H₂O +0,8166 V.</li></ul><h3>3. Complexos</h3><ul><li><b>I – NADH:ubiquinona oxidorredutase</b>: 45 cadeias, FMN, ≥ 8 Fe-S; NADH → FMN → Fe-S → Q (QH₂); bombeia <b>4 H⁺</b>.</li><li><b>II – succinato desidrogenase</b>: 4 subunidades (C e D transmembrana), FAD, 3 centros 2Fe-2S; <b>não bombeia</b> prótons.</li><li><b>III – citocromo bc₁</b>: dímero (cit b, cit c₁, Fe-S); QH₂ → cit c; <b>ciclo Q</b> (1 e⁻ para cit c, 1 e⁻ para Q); 4 H⁺ para o lado P.</li><li><b>IV – citocromo oxidase</b>: 13 subunidades por monômero; cit c (solúvel) → O₂ → H₂O; 4 H⁺ da matriz por 4 e⁻ + bombeamento.</li></ul><h3>4. Síntese de ATP</h3><ul><li><b>Força próton-motriz</b>: energia potencial química (Δ[H⁺]) + elétrica (separação de cargas).</li><li>Prótons voltam <b>passivamente</b> pela ATP-sintase: <b>F₀</b> (membrana, poro, haste b₂) e <b>F₁</b> (síntese de ATP).</li><li><b>Catálise rotacional</b>: rotação → β alterna β-ADP → β-ATP; um sítio catalítico em cada β.</li></ul><h3>5. Rendimento e transporte</h3><ul><li>Tabela: 2 NADH glicólise (3 ou 5), 2 ATP, 2 NADH PDH (5), 6 NADH ciclo (15), 2 FADH₂ (3), 2 GTP (2): <b>30 ou 32 ATP</b>.</li><li><b>Malato-aspartato</b> (fígado, rins, coração): 2,5 ATP/NADH → 32. <b>Glicerol-3-fosfato</b> (músculo esquelético, encéfalo): FAD → QH₂; 1,5 → 30.</li><li><b>ANT</b> (antiportador ADP/ATP) e <b>fosfato-translocase</b> (simportador H₂PO₄⁻ + H⁺).</li></ul><h3>6. ERO e termogênese</h3><ul><li>O₂ → superóxido → <b>SOD</b> → H₂O₂ → <b>glutationa-peroxidase</b> (2 GSH → GSSG) → H₂O; <b>glutationa-redutase</b> + NADPH (da transidrogenase) regenera GSH; GSH reativa enzimas.</li><li><b>Tecido adiposo marrom</b>: <b>termogenina</b> (proteína desacopladora) deixa H⁺ voltarem sem ATP-sintase → calor.</li></ul>'
});
