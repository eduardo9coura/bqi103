/* AULA 6 — ENZIMAS (slides 1–56; slides 4:3 centralizados; slide 33 = tarefa, ignorado) — PROVA 2 */
BQI.aulas.push({
id:'a6', n:6, prova:2, titulo:'Enzimas', icone:'🧪', cor:'#14b8a6',
videos:[
/* ------------------------------------------------------------------ 6.1 */
{id:'a6v1', titulo:'Enovelamento, dinâmica e efeito catalítico', slides:'2–8',
resumo:'A aula aborda estrutura e função de enzimas, termodinâmica enzimática, cinética enzimática e inibição de enzimas. Enzimas são, principalmente, proteínas, e por isso dependem do enovelamento: a cadeia polipeptídica desce por um funil de energia livre de Gibbs até as conformações de maior estabilidade. As proteínas adotam conformações de maior estabilidade em uma determinada condição física (solução, temperatura, pH, salinidade), e as conformações adotadas dependem do ambiente molecular no qual a proteína está inserida. O funil de enovelamento (Onuchic, Wolynes, Luthey-Schulten e Socci) relaciona energia e entropia: no fundo estão os estados com mais contatos nativos (Q) e ângulos nativos (A). Proteínas são biopolímeros flexíveis que exercem sua função através de sua dinâmica conformacional; exemplo: a hexoquinase muda de forma quando o substrato se liga (flexibilidade e função). Efeito catalítico: enzimas são proteínas que possuem microambientes químicos capazes de acelerar reações químicas; "acelerar reações químicas" = catálise; "microambientes químicos" = sítio catalítico. O substrato se liga de forma reversível ao sítio catalítico, forma o complexo enzima-substrato, e os produtos são liberados; a enzima adota mudanças de conformação na ligação do substrato e na liberação do produto.',
mapa:{c:'Enzimas: estrutura e catálise', r:[
 ['Enovelamento',['Funil de energia livre de Gibbs','Conformação de maior estabilidade','Depende do ambiente (pH, T, sal)']],
 ['Dinâmica',['Biopolímeros flexíveis','Função via dinâmica conformacional','Hexoquinase ± substrato']],
 ['Catálise',['Acelerar reações = catálise','Microambiente = sítio catalítico']],
 ['Ciclo catalítico',['Substrato liga-se de forma reversível','Complexo enzima-substrato','Liberação dos produtos','Mudanças de conformação']]]},
cenas:[
 {s:2, pts:['Estrutura e função de enzimas','Termodinâmica enzimática','Cinética enzimática','Inibição de enzimas'], f:[
  ['Bem-vindo à aula de enzimas, a primeira aula da segunda prova!'],
  ['Vamos estudar quatro blocos: estrutura e função das enzimas,',[15,19,45,9],0],
  ['termodinâmica enzimática,',[15,32,40,9],1],
  ['cinética enzimática',[15,45,40,9],2],
  ['e inibição de enzimas.',[15,58,40,9],3],
  ['Pense nas enzimas como os operários da célula: cada uma faz um trabalho específico, muito rápido, e sai do outro lado pronta para trabalhar de novo.']]},
 {s:3, pts:['Enovelamento: descida no funil de energia livre de Gibbs','Conformações de maior estabilidade em uma condição física','Dependem do ambiente molecular'], f:[
  ['Enzimas são, principalmente, proteínas. Então, antes de tudo, elas precisam se enovelar.'],
  ['Aqui, a cadeia polipeptídica se dobra. A cor muda conforme ela vai se organizando.',[16,12,26,48],0],
  ['O funil mostra a energia livre de Gibbs. A proteína desce o funil, para o estado de menor energia, como uma bolinha rolando para o fundo de uma tigela.',[46,15,38,40],0],
  ['As proteínas adotam conformações de maior estabilidade em uma determinada condição física: solução, temperatura, pH e salinidade.',[14,65,68,17],1],
  ['E as conformações adotadas dependem do ambiente molecular no qual a proteína está inserida.',[14,84,68,12],2]]},
 {s:4, pts:['Funil de enovelamento','Q = contatos nativos · A = ângulos nativos'], f:[
  ['Este artigo descreve a topografia do funil de enovelamento de uma proteína real.',[13,10,74,24],-1],
  ['No alto do funil há muita entropia, muitas conformações possíveis. Descendo, a energia cai e sobram poucas conformações.',[37,44,45,54],0],
  ['Q são os contatos nativos e A os ângulos nativos: quanto mais perto do fundo, mais parecida com a estrutura nativa.',[63,62,22,12],1]]},
 {s:6, pts:['Proteínas: biopolímeros flexíveis','Função através da dinâmica conformacional'], f:[
  ['Uma proteína não é uma estátua.',[13,15,74,10],0],
  ['Proteínas são biopolímeros flexíveis que exercem sua função através de sua dinâmica conformacional.',[13,15,74,10],1],
  ['Elas vibram, abrem e fecham regiões, o tempo todo. Essa mobilidade é essencial para a catálise.',[13,32,74,66],1]]},
 {s:7, pts:['Hexoquinase sem substrato','Hexoquinase + substrato: muda de conformação'], f:[
  ['Um exemplo: a hexoquinase, que fosforila a glicose.',[15,18,34,58],0],
  ['Quando o substrato se liga, em vermelho no centro, a enzima se fecha sobre ele.',[50,18,36,58],1],
  ['Compare as duas: à esquerda, a fenda está aberta; à direita, as duas metades se aproximam. Flexibilidade e função andam juntas.',[14,16,72,62],1]]},
 {s:8, pts:['Enzimas: microambientes químicos que aceleram reações','Acelerar reações = catálise','Microambientes químicos = sítio catalítico','Substrato → complexo ES → produtos'], f:[
  ['Chegamos ao efeito catalítico.',[13,12,76,9],0],
  ['Enzimas são proteínas que possuem microambientes químicos capazes de acelerar reações químicas.',[13,12,76,9],0],
  ['Acelerar reações químicas é o que chamamos de catálise.',[13,21,62,6],1],
  ['E o microambiente químico é o sítio catalítico.',[13,26,62,6],2],
  ['Veja o ciclo: o substrato, em laranja, chega ao sítio catalítico da enzima.',[13,40,28,42],3],
  ['Ele se liga de forma reversível e forma o complexo enzima-substrato.',[40,47,24,36],3],
  ['Depois, os produtos A e B são liberados, e a enzima volta ao início, pronta para outro ciclo.',[63,40,25,43],3],
  ['Repare na legenda de baixo: a enzima muda de conformação na ligação do substrato e na liberação do produto.',[15,83,70,6],3]]}
]},
/* ------------------------------------------------------------------ 6.2 */
{id:'a6v2', titulo:'Exemplos de reações, cofatores e coenzimas', slides:'9–13',
resumo:'Exemplos de reações enzimáticas: no sítio ativo, cadeias laterais de aminoácidos posicionam o substrato e participam da reação. Na quimotripsina, uma base (B:) retira o próton do OH da serina 195, que ataca o carbono carbonílico da ligação peptídica; a ligação é quebrada, a serina fica ligada ao fragmento acila (R¹) e sai o grupo amina (R²–NH₂). Na enolase, o 2-fosfoglicerato ligado à enzima (com dois Mg²⁺ no sítio ativo, Lys345 e Glu211) perde um próton e forma um intermediário enólico; depois sai uma molécula de água (HOH) e forma-se o fosfoenolpiruvato. Cofatores enzimáticos: algumas enzimas contêm ou necessitam de elementos inorgânicos como cofatores: Cu²⁺ (citocromo oxidase); Fe²⁺ ou Fe³⁺ (citocromo oxidase, catalase, peroxidase); K⁺ (piruvato quinase); Mg²⁺ (hexoquinase, glicose-6-fosfatase, piruvato quinase); Mn²⁺ (arginase, ribonucleotídeo redutase); Mo (dinitrogenase); Ni²⁺ (urease); Se (glutationa peroxidase); Zn²⁺ (anidrase carbônica, álcool desidrogenase). Coenzimas: alguns cofatores funcionam como transportadoras transientes de grupos funcionais ou de átomos específicos: tiamina pirofosfato (aldeídos; tiamina, vitamina B1); flavina adenina dinucleotídeo (elétrons; riboflavina, vitamina B2); nicotinamida adenina dinucleotídeo (íon hidreto :H⁻; ácido nicotínico, niacina); coenzima A (grupo acila; ácido pantotênico e outras moléculas); piridoxal fosfato (grupos amino; piridoxina, vitamina B6); 5′-desoxiadenosil-cobalamina, coenzima B12 (átomos de H e grupos alquila; vitamina B12); biocitina (CO₂; biotina); tetraidrofolato (unidades de 1C; folato); ácido lipoico (elétrons e grupos acila; não é necessário estar presente na dieta).',
mapa:{c:'Sítio ativo e cofatores', r:[
 ['Quimotripsina',['Base B: ativa a Ser195','Ser-OH ataca a carbonila','Quebra da ligação peptídica']],
 ['Enolase',['2-fosfoglicerato','Intermediário enólico','Fosfoenolpiruvato + H₂O','2 Mg²⁺, Lys345, Glu211']],
 ['Cofatores inorgânicos',['Mg²⁺: hexoquinase, PK','Zn²⁺: anidrase carbônica','Fe: catalase, peroxidase','Se: glutationa peroxidase','Ni²⁺: urease']],
 ['Coenzimas',['Transportam grupos','TPP (B1), FAD (B2), NAD (niacina)','CoA (pantotênico), PLP (B6)','Biocitina (biotina), THF (folato)','Lipoato: não precisa na dieta']]]},
cenas:[
 {s:9, pts:['Sítio ativo: cadeias laterais posicionam e atacam o substrato'], f:[
  ['Como uma enzima faz a reação? No sítio ativo, cadeias laterais de aminoácidos ficam em posições exatas ao redor do substrato.',[13,14,50,84],0],
  ['O substrato, no alto, encaixa; os resíduos embaixo, como peças de uma ferramenta, participam da reação.',[13,14,50,84],0]]},
 {s:10, pts:['Quimotripsina: Ser195','Base (B:) retira o H do OH da serina','Ser-O⁻ ataca a carbonila → quebra da ligação peptídica'], f:[
  ['Primeiro exemplo: a quimotripsina, uma protease, que quebra ligações peptídicas.',[24,25,20,9],-1],
  ['No sítio ativo está a serina 195, com seu grupo OH.',[30,51,18,14],0],
  ['Uma base, B, retira o hidrogênio desse OH. O oxigênio fica mais reativo.',[20,53,18,12],1],
  ['Ele ataca o carbono da carbonila da ligação peptídica do substrato.',[18,66,32,28],2],
  ['Resultado: a serina fica ligada ao pedaço com R1, e sai o pedaço R2 com o grupo amina. A ligação peptídica foi quebrada.',[58,50,30,46],2]]},
 {s:11, pts:['Enolase: 2-fosfoglicerato → intermediário enólico → fosfoenolpiruvato','Mg²⁺, Lys345 e Glu211 no sítio ativo'], f:[
  ['Segundo exemplo: a enolase, uma enzima da glicólise.',[13,58,8,6],0],
  ['O 2-fosfoglicerato fica ligado à enolase, coordenado por dois íons magnésio.',[13,31,26,45],0],
  ['A lisina 345 retira um próton e forma-se o intermediário enólico.',[44,31,25,45],0],
  ['Depois o glutamato 211 ajuda a liberar uma água, e forma-se o fosfoenolpiruvato.',[66,31,21,45],0],
  ['Repare nos dois magnésios: eles são cofatores. É o nosso próximo assunto.',[14,36,8,16],1]]},
 {s:12, pts:['Cofatores: elementos inorgânicos','Mg²⁺: hexoquinase, glicose-6-fosfatase, piruvato quinase','Zn²⁺: anidrase carbônica, álcool desidrogenase','Fe: catalase, peroxidase, citocromo oxidase'], f:[
  ['Algumas enzimas contêm ou necessitam de elementos inorgânicos como cofatores.',[24,16,56,12],0],
  ['Cobre: citocromo oxidase. Ferro: citocromo oxidase, catalase e peroxidase.',[24,30,56,11],0],
  ['Potássio: piruvato quinase. Magnésio: hexoquinase, glicose-6-fosfatase e piruvato quinase.',[24,41,56,15],1],
  ['Manganês: arginase e ribonucleotídeo redutase. Molibdênio: dinitrogenase. Níquel: urease.',[24,55,56,17],0],
  ['Selênio: glutationa peroxidase. E zinco: anidrase carbônica e álcool desidrogenase.',[24,71,56,12],2],
  ['Dica: o magnésio aparece junto de enzimas que usam ATP, como a hexoquinase.',[24,46,56,8],1]]},
 {s:13, pts:['Coenzimas: transportadoras transientes de grupos','TPP: aldeídos (B1) · FAD: elétrons (B2) · NAD: hidreto (niacina)','CoA: acila (pantotênico) · PLP: amino (B6) · B12: H e alquila','Biocitina: CO₂ (biotina) · THF: 1C (folato) · Lipoato: não vem da dieta'], f:[
  ['Coenzimas são cofatores orgânicos que funcionam como transportadoras transientes de grupos funcionais ou de átomos.',[15,11,72,10],0],
  ['Tiamina pirofosfato carrega aldeídos e vem da vitamina B1. Flavina adenina dinucleotídeo, o FAD, carrega elétrons e vem da riboflavina, B2.',[15,29,72,13],1],
  ['Nicotinamida adenina dinucleotídeo, o NAD, carrega o íon hidreto e vem da niacina.',[15,43,72,9],1],
  ['Coenzima A carrega grupos acila e vem do ácido pantotênico.',[15,52,72,9],2],
  ['Piridoxal fosfato carrega grupos amino e vem da vitamina B6. A coenzima B12 carrega hidrogênios e grupos alquila.',[15,61,72,15],2],
  ['Biocitina carrega CO2 e vem da biotina; tetraidrofolato carrega unidades de um carbono e vem do folato.',[15,78,72,12],3],
  ['E o ácido lipoico carrega elétrons e grupos acila, mas não precisa estar presente na dieta.',[15,89,72,9],3],
  ['Guarde o NAD e o FAD: eles serão personagens principais no metabolismo energético, nas próximas aulas.']]}
]},
/* ------------------------------------------------------------------ 6.3 */
{id:'a6v3', titulo:'Energia de ativação, catálise e estado de transição', slides:'14–20',
resumo:'Atributos de reações químicas: no diagrama de energia livre (G) versus coordenada de reação, S (substrato) e P (produto) estão em estados fundamentais (ground state), e entre eles há o estado de transição (‡). ΔG‡ é a energia de ativação: a barreira energética da reação (ΔG‡ S→P no sentido direto; ΔG‡ P→S no inverso). ΔG′° é a diferença de energia livre padrão entre P e S. ΔG′° > 0: reação endergônica (G′° dos P é maior que G′° de S). ΔG′° < 0: reação exergônica (G′° de S é maior que G′° de P). Velocidade de reação: V = k[S], com k = (KT/h)·e^(−ΔG‡/RT), em que K é a constante de Boltzmann e h a constante de Planck; k é uma constante que reflete a probabilidade de que a reação ocorra em determinado conjunto de condições (pH, temperatura, etc.). Quanto menor a ΔG‡, maior k e maior a velocidade; a enzima diminui a energia de ativação (ΔG‡cat < ΔG‡uncat), passando por ES e EP. Catálise enzimática: sem enzima, o substrato passa pelo estado de transição até os produtos. Uma enzima complementar ao substrato (modelo chave-fechadura) estabilizaria demais o complexo ES (ΔG_M), aumentando a barreira: não funciona. A enzima complementar ao estado de transição é a que catalisa: as interações são maximizadas no estado de transição. A organização estrutural do sítio ativo e as interações formadas entre substrato e enzima no estado de transição garantem às enzimas um alto grau de especificidade.',
mapa:{c:'Energia e catálise', r:[
 ['Diagrama',['S e P: estados fundamentais','Estado de transição (‡)','ΔG‡ = energia de ativação']],
 ['ΔG′°',['> 0: endergônica','< 0: exergônica','Diferença entre P e S']],
 ['Velocidade',['V = k[S]','k = (KT/h)·e^(−ΔG‡/RT)','↓ ΔG‡ → ↑ k']],
 ['Enzima',['Diminui ΔG‡','Não muda ΔG′°','ES e EP']],
 ['Complementaridade',['Ao substrato: chave-fechadura, não catalisa','Ao estado de transição: catalisa','Alta especificidade']]]},
cenas:[
 {s:14, pts:['S e P: estados fundamentais','Estado de transição (‡)','ΔG‡: energia de ativação (barreira)','ΔG′°: diferença entre P e S'], f:[
  ['Agora, termodinâmica. Este é o diagrama de energia livre de uma reação.',[15,39,48,54],-1],
  ['À esquerda, o substrato S, no estado fundamental. À direita, o produto P, também em um estado fundamental.',[15,70,34,22],0],
  ['No topo da montanha está o estado de transição, marcado com a cruz dupla.',[19,40,22,8],1],
  ['A altura da montanha, a partir de S, é o delta G dupla cruz: a energia de ativação.',[43,46,12,28],2],
  ['Ela é a barreira energética da reação. Pense numa bicicleta que precisa subir um morro antes de descer do outro lado.',[64,45,23,40],2],
  ['E o delta G zero linha é a diferença de energia entre P e S.',[55,69,11,10],3]]},
 {s:15, pts:['ΔG′° > 0: endergônica (P tem mais G que S)','ΔG′° < 0: exergônica (S tem mais G que P)'], f:[
  ['Se delta G zero linha é maior que zero, a reação é endergônica: os produtos têm mais energia livre que o substrato.',[14,14,70,7],0],
  ['Se delta G zero linha é menor que zero, a reação é exergônica: o substrato tem mais energia que os produtos.',[14,25,70,7],1],
  ['No diagrama, P está abaixo de S: é uma reação exergônica, favorável.',[18,40,46,55],1],
  ['Mas atenção: mesmo sendo favorável, ainda existe a barreira de ativação a vencer.',[63,47,24,36],1]]},
 {s:16, pts:['V = k[S]','k = (KT/h)·e^(−ΔG‡/RT)','K: Boltzmann · h: Planck','Enzima: ΔG‡cat < ΔG‡uncat'], f:[
  ['E a velocidade? A velocidade de reação é V igual a k vezes a concentração de S.',[60,17,25,16],0],
  ['A constante k depende exponencialmente da energia de ativação: k é igual a K T sobre h, vezes e elevado a menos delta G dupla cruz sobre R T.',[58,43,26,16],1],
  ['K maiúsculo é a constante de Boltzmann, e h, a constante de Planck.',[57,60,30,9],2],
  ['Quanto menor a energia de ativação, maior o k e maior a velocidade.',[58,43,26,16],1],
  ['É isso que a enzima faz: a curva azul, catalisada, tem uma barreira muito menor do que a preta, sem enzima.',[16,17,40,47],3],
  ['k reflete a probabilidade de que a reação ocorra em determinado conjunto de condições, como pH e temperatura.',[14,79,74,10],1]]},
 {s:17, pts:['Sem enzima: substrato → estado de transição → produtos'], f:[
  ['Vamos visualizar a catálise. Imagine o substrato como um bastão.',[16,12,47,18],0],
  ['Sem enzima, para se quebrar, o bastão precisa se dobrar até o estado de transição. Isso custa muita energia.',[16,12,47,18],0],
  ['No gráfico, a montanha é alta.',[64,8,23,22],0]]},
 {s:18, pts:['Enzima complementar ao substrato','Modelo chave-fechadura'], f:[
  ['E se a enzima fosse perfeitamente complementar ao substrato, como uma chave na fechadura?',[16,36,40,22],0],
  ['O substrato ficaria preso, muito estável no complexo ES.',[17,41,20,17],0],
  ['Veja no gráfico: o complexo ES cai num poço de energia, e a barreira até o estado de transição fica ainda maior!',[63,38,24,24],0],
  ['Esse é o modelo chave-fechadura. Ele explica a ligação, mas não explica a catálise.',[19,59,55,40],1]]},
 {s:19, pts:['Complementar ao substrato: não catalisa (X)','Complementar ao estado de transição: catalisa','Interações máximas no estado de transição'], f:[
  ['Por isso a opção do meio está riscada.',[17,33,70,26],0],
  ['A enzima eficiente é complementar ao estado de transição.',[17,62,46,6],1],
  ['Os ímãs da enzima puxam o bastão para a forma dobrada. O estado de transição é estabilizado e a quebra fica fácil.',[18,67,46,31],1],
  ['No quadro verde, a barreira catalisada é menor que a não catalisada. Isso é catálise!',[64,63,23,30],2]]},
 {s:20, pts:['Interações maximizadas no estado de transição','Sítio ativo + interações → alta especificidade'], f:[
  ['Resumindo o estado de transição.',[14,16,42,46],-1],
  ['As interações entre enzima e substrato são maximizadas no estado de transição.',[57,12,24,17],0],
  ['A enzima abraça melhor o substrato justamente quando ele está na forma dobrada.',[57,28,30,21],0],
  ['A organização do sítio ativo e essas interações garantem às enzimas um alto grau de especificidade.',[19,71,65,14],1]]}
]},
/* ------------------------------------------------------------------ 6.4 */
{id:'a6v4', titulo:'Nomenclatura e classificação das enzimas', slides:'21–23',
resumo:'Nomenclatura enzimática: a hexoquinase catalisa a reação glicose + Mg·ATP → glicose-6-fosfato + Mg·ADP (ATP + D-glicose → ADP + D-glicose-6-fosfato). Nome sistemático: ATP: D-hexose-6-fosfotransferase; nome comum: hexoquinase. Número E.C. (Enzyme Commission, Comissão de Enzimas) 2.7.1.1: 2, o primeiro dígito, denota o nome da classe (transferase); 7, o segundo dígito, a subclasse (fosfotransferase); 1, o terceiro dígito, o grupo receptor (hidroxila); 1, o quarto dígito, o receptor do grupo fosfato (D-glicose). Classificação internacional das enzimas: 1 Oxirredutases (transferência de elétrons: íons hidreto ou átomos de H); 2 Transferases (reações de transferência de grupos); 3 Hidrolases (reações de hidrólise: transferência de grupos funcionais para a água); 4 Liases (adição de grupos às duplas ligações ou formação de duplas ligações por meio de remoção de grupos); 5 Isomerases (transferência de grupos dentro da mesma molécula para formar isômeros); 6 Ligases (formação de ligações C–C, C–S, C–O e C–N por meio de reações de condensação acopladas à quebra do ATP).',
mapa:{c:'Nomenclatura', r:[
 ['Hexoquinase',['Glicose + ATP → G6P + ADP','Mg·ATP']],
 ['Nomes',['Sistemático: ATP: D-hexose-6-fosfotransferase','Comum: hexoquinase']],
 ['E.C. 2.7.1.1',['2: transferase','7: fosfotransferase','1: hidroxila receptora','1: D-glicose']],
 ['6 classes',['1 Oxirredutases','2 Transferases','3 Hidrolases','4 Liases','5 Isomerases','6 Ligases']]]},
cenas:[
 {s:21, pts:['Hexoquinase: glicose + Mg·ATP → glicose-6-fosfato + Mg·ADP'], f:[
  ['Como se dá nome a uma enzima? Vamos usar a hexoquinase como exemplo.',[44,49,17,7],0],
  ['Ela transfere um fosfato do ATP, complexado com magnésio, para a glicose.',[42,25,16,18],0],
  ['A glicose vira glicose-6-fosfato: o fosfato entra no carbono 6.',[60,26,27,46],0]]},
 {s:22, pts:['Nome sistemático: ATP: D-hexose-6-fosfotransferase','Nome comum: hexoquinase','E.C. 2.7.1.1'], f:[
  ['A reação: ATP mais D-glicose dá ADP mais D-glicose-6-fosfato.',[25,11,51,9],-1],
  ['O nome sistemático diz quem doa, quem recebe e o que é transferido: ATP, dois pontos, D-hexose-6-fosfotransferase.',[18,23,66,7],0],
  ['O nome comum, que usamos no dia a dia, é hexoquinase.',[30,33,40,7],1],
  ['Cada enzima também recebe um número E.C., da Comissão de Enzimas.',[15,46,62,12],2],
  ['A hexoquinase é 2.7.1.1.',[15,62,10,6],2],
  ['O 2 é a classe: transferase. O 7 é a subclasse: fosfotransferase.',[15,68,72,13],2],
  ['O terceiro dígito, 1, indica a hidroxila como grupo receptor; e o quarto, 1, a D-glicose como receptora do fosfato.',[15,81,72,14],2]]},
 {s:23, pts:['1 Oxirredutases · 2 Transferases · 3 Hidrolases','4 Liases · 5 Isomerases · 6 Ligases'], f:[
  ['São seis classes. Uma frase para lembrar a ordem: Os Tigres Habitam Lugares Isolados e Ligeiros. O, T, H, L, I, L.',[18,25,68,73],-1],
  ['Classe 1, oxirredutases: transferem elétrons, como íons hidreto ou átomos de hidrogênio.',[18,30,68,9],0],
  ['Classe 2, transferases: transferem grupos, como a hexoquinase transfere fosfato.',[18,40,68,6],0],
  ['Classe 3, hidrolases: transferem grupos para a água, ou seja, fazem hidrólise.',[18,46,68,9],0],
  ['Classe 4, liases: adicionam grupos a duplas ligações, ou formam duplas removendo grupos.',[18,56,68,14],1],
  ['Classe 5, isomerases: rearranjam grupos dentro da mesma molécula, formando isômeros.',[18,71,68,9],1],
  ['E classe 6, ligases: formam ligações C–C, C–S, C–O e C–N, por condensação acoplada à quebra do ATP.',[18,81,68,17],1]]}
]},
/* ------------------------------------------------------------------ 6.5 */
{id:'a6v5', titulo:'Catálise e equilíbrio: K′eq, ΔG′° e aplicações', slides:'24–32',
resumo:'Catálise e equilíbrio: em uma reação S ⇌ P, partindo só de substrato (tempo = 0), com o tempo forma-se produto até atingir o equilíbrio (tempo = ∞), quando as proporções de S e P não mudam mais. O equilíbrio é descrito por uma constante de equilíbrio: K′eq = [P]/[S]. Relação entre K′eq e ΔG′°: ΔG′° = −RT ln K′eq, em que R é a constante dos gases (8,315 J/mol·K) e T é a temperatura absoluta (298 K). A constante de equilíbrio é diretamente relacionada com o total da energia livre padrão da reação. Um grande valor negativo de ΔG′° reflete um equilíbrio de reação favorável, mas não significa que a reação ocorrerá com velocidade alta. Tabela 6-4: K′eq 10⁻⁶ → ΔG′° 34,2 kJ/mol; 10⁻⁵ → 28,5; 10⁻⁴ → 22,8; 10⁻³ → 17,1; 10⁻² → 11,4; 10⁻¹ → 5,7; 1 → 0; 10 → −5,7; 10² → −11,4; 10³ → −17,1 (cada fator de 10 vale cerca de 5,7 kJ/mol). Aplicações biotecnológicas de enzimas: detergentes (proteases, amilases, celulases: remoção de manchas, clarificação de cores); álcool combustível (amilase, amiloglucosidase, glicose isomerase: liquefação do amido, sacarificação, conversão de glicose a frutose); alimentos (proteases, amilases, lactases, transglutaminase, lipoxigenase: coagulação do leite, queijo, remoção da lactose, pão); bebidas (amilase, β-glucanase, acetolactato descarboxilase, lacase: sucos, maturação de cervejas); têxtil (celulase, amilase, catalase, oxidases: amolecimento do algodão, remoção de tintas); higiene pessoal e beleza (amiloglicosidase, glicose oxidase, peroxidase: atividade antimicrobiana). Enzimas vs catalisadores químicos: enzimas usam água como solvente, têm baixa toxicidade, requerem condições amenas, são produzidas de forma renovável, produzem rejeitos amenos e têm alta especificidade; catalisadores químicos usam solventes orgânicos, podem ter toxicidade alta, operam em altas temperaturas ou pH extremos, têm produção não renovável, rejeitos tóxicos e especificidade baixa. Conceitos gerais: enzimas são, principalmente, proteínas com atividade catalítica; praticamente todas as reações do metabolismo celular são catalisadas por enzimas; aceleram a velocidade de uma reação sem participar dela como reagente ou produto; oferecem um ambiente específico (sítio ativo); não afetam o equilíbrio, e sim a velocidade da reação.',
mapa:{c:'Catálise e equilíbrio', r:[
 ['Equilíbrio',['S ⇌ P','t = 0: só S','t = ∞: proporção constante']],
 ['K′eq',['K′eq = [P]/[S]','ΔG′° = −RT ln K′eq','R = 8,315 J/mol·K; T = 298 K']],
 ['Tabela 6-4',['K′eq = 1 → ΔG′° = 0','×10 → −5,7 kJ/mol','K′eq < 1 → ΔG′° > 0']],
 ['Cuidado',['ΔG′° muito negativo ≠ reação rápida','Enzima não altera o equilíbrio']],
 ['Aplicações',['Detergentes, alimentos, bebidas','Álcool combustível, têxtil, beleza']],
 ['Enzima × catalisador',['Água, baixa toxicidade','Condições amenas, renovável','Alta especificidade']]]},
cenas:[
 {s:25, pts:['Tempo = 0: só substrato (S)'], f:[
  ['Agora, catálise e equilíbrio. Imagine um recipiente com moléculas de substrato, todas verdes.',[13,11,74,76],0],
  ['No tempo zero, só existe S.',[75,0,12,5],0]]},
 {s:26, pts:['Tempo = ∞: equilíbrio S ⇌ P','Proporção de S e P não muda mais'], f:[
  ['Depois de muito tempo, parte delas virou produto, em rosa.',[13,11,74,76],0],
  ['A reação vai e volta, S vira P e P vira S, mas as proporções param de mudar: chegamos ao equilíbrio.',[13,11,74,76],1],
  ['Com ou sem enzima, o ponto final é o mesmo. A enzima só faz chegar lá mais rápido.']]},
 {s:28, pts:['K′eq = [P]/[S]','ΔG′° = −RT ln K′eq','R = 8,315 J/mol·K; T = 298 K','ΔG′° muito negativo ≠ velocidade alta'], f:[
  ['O equilíbrio é descrito pela constante de equilíbrio: K linha eq é igual à concentração de P sobre a concentração de S.',[13,14,74,15],0],
  ['E ela se relaciona com a energia livre: delta G zero linha é igual a menos R T vezes o logaritmo natural de K linha eq.',[13,32,62,8],1],
  ['R é a constante dos gases, 8,315 joules por mol por kelvin, e T é a temperatura absoluta, 298 kelvin.',[13,40,75,8],2],
  ['A constante de equilíbrio é diretamente relacionada com a energia livre padrão da reação.',[13,55,75,11],1],
  ['Agora, um ponto clássico de prova: um delta G muito negativo indica um equilíbrio favorável, mas não significa que a reação será rápida!',[13,68,75,16],3],
  ['Quem define a velocidade é a energia de ativação, não o delta G zero linha.',[13,68,75,16],3]]},
 {s:29, pts:['K′eq = 1 → ΔG′° = 0','K′eq > 1 → ΔG′° < 0 (favorável)','Cada ×10 em K′eq ≈ −5,7 kJ/mol'], f:[
  ['A tabela 6-4 mostra a relação entre K linha eq e delta G zero linha.',[14,21,46,70],-1],
  ['Quando K linha eq é 1, delta G zero linha é zero: nem S nem P é favorecido.',[14,63,46,6],0],
  ['Quando K linha eq é maior que 1, por exemplo 10, delta G é negativo: menos 5,7 quilojoules por mol. A reação favorece o produto.',[14,68,46,6],1],
  ['Quando K linha eq é menor que 1, delta G é positivo. Repare: cada fator de 10 muda o delta G em cerca de 5,7 quilojoules por mol.',[14,36,46,26],2],
  ['As duas equações ao lado resumem tudo.',[64,20,24,32],1]]},
 {s:30, pts:['Detergentes, álcool combustível, alimentos','Bebidas, têxtil, higiene e beleza'], f:[
  ['As enzimas também são muito usadas na indústria.',[14,15,73,77],-1],
  ['Em detergentes, proteases, amilases e celulases removem manchas. No álcool combustível, amilases liquefazem e sacarificam o amido.',[14,19,73,17],0],
  ['Nos alimentos, há coagulação do leite para queijo, remoção da lactose e melhora do pão.',[14,37,73,13],0],
  ['Em bebidas, tratam sucos e maturam cervejas; no setor têxtil, amolecem o algodão; e em higiene e beleza, têm atividade antimicrobiana.',[14,50,73,40],1]]},
 {s:31, pts:['Enzimas: água, baixa toxicidade, condições amenas','Renováveis, rejeitos amenos, alta especificidade','Catalisadores químicos: o oposto'], f:[
  ['Por que usar enzimas e não catalisadores químicos?',[13,15,72,58],-1],
  ['Enzimas usam água como solvente e têm baixa toxicidade; catalisadores químicos usam solventes orgânicos e podem ser tóxicos.',[13,21,72,17],0],
  ['Enzimas requerem condições amenas. Catalisadores químicos costumam exigir altas temperaturas ou pH extremos.',[13,38,72,10],0],
  ['Enzimas são produzidas de forma renovável e geram rejeitos amenos.',[13,48,72,17],1],
  ['E, o mais importante: enzimas têm alta especificidade.',[13,65,72,8],1]]},
 {s:32, pts:['Principalmente proteínas com atividade catalítica','Aceleram a reação sem ser reagente nem produto','Sítio ativo: ambiente específico','Não afetam o equilíbrio, só a velocidade'], f:[
  ['Conceitos gerais para fechar este bloco.',[15,15,78,75],-1],
  ['Enzimas são, principalmente, proteínas com atividade catalítica, e praticamente todas as reações do metabolismo são catalisadas por enzimas.',[15,16,78,28],0],
  ['Elas aceleram a velocidade de uma reação, sem participar dela como reagente ou produto.',[15,46,78,12],1],
  ['Oferecem um ambiente específico, o sítio ativo, onde a reação ocorre rapidamente.',[15,61,78,12],2],
  ['E, de novo: enzimas não afetam o equilíbrio, e sim a velocidade da reação.',[15,76,78,12],3]]}
]},
/* ------------------------------------------------------------------ 6.6 */
{id:'a6v6', titulo:'Cinética enzimática e modelo de Michaelis-Menten', slides:'34–42',
resumo:'Cinética enzimática é o ramo da enzimologia que estuda os fatores que afetam a velocidade das reações catalisadas por enzimas. Na reação E + S ⇌ ES → E + P, ao longo do tempo há um estado pré-estacionário (forma-se ES), um estado estacionário (steady state: [ES] constante, [S] caindo e [P] subindo) e o equilíbrio. Efeito da [S] na velocidade: com sítios ativos não ocupados pelo substrato, V₀ aumenta linearmente com [S]; em [S] alta a enzima fica saturada com S e V₀ se aproxima da velocidade máxima (Vmáx), formando uma hipérbole. Estado estacionário: [ES] é constante com o tempo. V = Δ[P] ou Δ[S] por unidade de tempo; V₀ é a velocidade inicial, medida no início das reações; [S] = concentração do substrato; [E] = concentração de enzima; T e pH fixos. Modelo de Michaelis-Menten (Leonor Michaelis e Maud Menten, teoria geral de ação de enzimas, 1913): a reação enzimática ocorre em duas etapas. Etapa 1: ligação de S à E, formando um complexo intermediário (ES), com constantes k₁ (formação) e k₋₁ (dissociação). Etapa 2: formação de P a partir do complexo ES, com recuperação da forma livre da E (k₂); a concentração de produto é desprezível no início da reação. Km = constante de Michaelis-Menten = (k₂ + k₋₁)/k₁, em mol/L (M); Vmáx = velocidade máxima. Equação: V₀ = Vmáx[S]/(Km + [S]). Se V₀ = Vmáx/2 → Km = [S] (Km costuma ser próximo da [S] intracelular). Se k₂ ≪ k₋₁, Km representa uma medida da afinidade da enzima pelo substrato: quanto menor o Km, maior a afinidade. Valores de Km: catalase (H₂O₂) 25 mM; hexoquinase do cérebro: ATP 0,4 mM e D-glicose 0,05 mM.',
mapa:{c:'Cinética enzimática', r:[
 ['Definição',['Fatores que afetam a velocidade','E + S ⇌ ES → E + P']],
 ['Curva no tempo',['Pré-estacionário','Estacionário: [ES] constante','Equilíbrio']],
 ['V₀ × [S]',['[S] baixa: aumento linear','[S] alta: saturação → Vmáx','V₀ = velocidade inicial']],
 ['Michaelis-Menten',['Etapa 1: E + S ⇌ ES (k₁, k₋₁)','Etapa 2: ES → E + P (k₂)','V₀ = Vmáx[S]/(Km + [S])']],
 ['Km',['(k₂ + k₋₁)/k₁','V₀ = Vmáx/2 → Km = [S]','k₂ ≪ k₋₁: afinidade','↓ Km = ↑ afinidade']]]},
cenas:[
 {s:34, pts:['Cinética: fatores que afetam a velocidade das reações enzimáticas'], f:[
  ['Começa agora o bloco de cinética enzimática.'],
  ['Cinética enzimática é o ramo da enzimologia que estuda os fatores que afetam a velocidade das reações catalisadas por enzimas.',[14,31,72,18],0]]},
 {s:36, pts:['E + S ⇌ ES → E + P','Pré-estacionário → estado estacionário → equilíbrio','Estado estacionário: [ES] constante'], f:[
  ['A reação geral é: E mais S, em equilíbrio com ES, que forma E mais P.',[49,8,28,7],0],
  ['Veja as curvas no tempo. O substrato, em vermelho, vai sendo consumido; o produto, em azul, vai aumentando.',[16,22,52,76],0],
  ['Logo no começo, no estado pré-estacionário, o complexo ES se forma rapidamente.',[20,22,15,76],1],
  ['Depois vem o estado estacionário: a curva verde, de ES, fica praticamente constante.',[35,22,22,76],2],
  ['E no final, o sistema chega ao equilíbrio.',[55,22,14,76],1]]},
 {s:37, pts:['[S] baixa: V₀ sobe quase linearmente','[S] alta: V₀ se aproxima de Vmáx','Km: [S] em que V₀ = ½ Vmáx'], f:[
  ['Este é o gráfico mais importante da cinética: a velocidade inicial, V zero, em função da concentração de substrato.',[22,24,54,70],-1],
  ['Com pouco substrato, a velocidade sobe quase em linha reta.',[27,60,14,30],0],
  ['Com muito substrato, a curva achata e se aproxima de um teto: a velocidade máxima, V máx.',[28,32,48,12],1],
  ['A concentração de substrato que dá metade da velocidade máxima é o Km.',[29,57,14,36],2],
  ['Pense num caixa de supermercado: com poucos clientes, cada cliente novo aumenta o atendimento; com a fila cheia, o caixa já está no limite.']]},
 {s:38, pts:['Sítios ativos livres: aumento linear de V₀','Enzima saturada com S: V₀ ≈ Vmáx','V₀: velocidade inicial, medida no início da reação'], f:[
  ['Por que a curva tem essa forma?',[16,18,66,74],-1],
  ['No começo, os sítios ativos não estão ocupados pelo substrato. Cada substrato a mais encontra enzima livre: aumento linear de V zero.',[15,20,32,12],0],
  ['Com muito substrato, a enzima fica saturada: há muito mais substrato do que ela consegue processar.',[60,35,24,8],1],
  ['No estado estacionário, a concentração de ES é constante com o tempo.',[60,46,29,11],1],
  ['V zero é a velocidade inicial, medida no início das reações, com a concentração de enzima, a temperatura e o pH fixos.',[60,73,26,23],2]]},
 {s:40, pts:['Etapa 1: E + S ⇌ ES (k₁ e k₋₁)','Etapa 2: ES → E + P (k₂)','No início, [P] é desprezível'], f:[
  ['Em 1913, Leonor Michaelis e Maud Menten propuseram a teoria geral de ação das enzimas.',[60,29,27,31],-1],
  ['O modelo considera que a reação enzimática ocorre em duas etapas.',[13,14,74,8],-1],
  ['Etapa 1: ligação de S à enzima, formando o complexo intermediário ES. Essa etapa é reversível, com as constantes k1 e k menos 1.',[13,37,48,28],0],
  ['Etapa 2: formação de P a partir do complexo ES, com recuperação da enzima livre. Constante k2.',[13,76,75,15],1],
  ['No início da reação, a concentração de produto é desprezível, por isso não há a volta de P para ES.',[47,64,38,7],2]]},
 {s:41, pts:['Km = (k₂ + k₋₁)/k₁ (mol/L)','V₀ = Vmáx[S]/(Km + [S])','V₀ = Vmáx/2 → Km = [S]'], f:[
  ['Km é a constante de Michaelis-Menten, e V máx é a velocidade máxima.',[15,19,46,13],0],
  ['Km é igual a k2 mais k menos 1, dividido por k1. A unidade é de concentração: mol por litro.',[59,15,27,14],0],
  ['Esta é a equação de Michaelis-Menten: V zero igual a V máx vezes S, sobre Km mais S.',[36,36,29,22],1],
  ['Se V zero for metade de V máx, a equação dá Km igual à concentração de S. Teste: troque Km por S e veja sobrar V máx sobre 2.',[20,64,60,10],2],
  ['E o Km costuma ser parecido com a concentração de substrato dentro da célula.',[56,64,24,10],2]]},
 {s:42, pts:['Se k₂ ≪ k₋₁: Km mede a afinidade','↓ Km = ↑ afinidade','Hexoquinase: glicose 0,05 mM; ATP 0,4 mM'], f:[
  ['Quando k2 é muito menor que k menos 1, o complexo ES se desfaz muito mais do que forma produto.',[39,14,46,16],0],
  ['Nesse caso, o Km representa uma medida da afinidade da enzima pelo substrato.',[16,40,66,17],0],
  ['Quanto menor o Km, maior a afinidade: a enzima atinge metade da velocidade máxima com pouco substrato.',[16,40,66,17],1],
  ['Na tabela: a catalase tem Km de 25 milimolar para o peróxido de hidrogênio.',[20,57,58,17],1],
  ['A hexoquinase do cérebro tem Km de 0,4 milimolar para o ATP e de apenas 0,05 para a glicose: altíssima afinidade pela glicose.',[20,72,58,17],2]]}
]},
/* ------------------------------------------------------------------ 6.7 */
{id:'a6v7', titulo:'Inibição enzimática', slides:'43–47',
resumo:'Inibição enzimática: os inibidores podem ser reversíveis (competitiva e incompetitiva) ou irreversíveis. Inibição competitiva: E + S ⇌ ES → E + P, e E + I ⇌ EI (constante K_I); o inibidor compete com o substrato pelo sítio ativo da enzima livre; a enzima liga S ou I, nunca os dois. Efeito: Vmáx não se altera e Km aumenta (com muito substrato, o substrato vence a competição). Inibição incompetitiva: o inibidor liga-se apenas ao complexo ES, formando ESI (constante K′_I), em um sítio diferente do sítio ativo. Efeito: Vmáx diminui e Km diminui. Inibições irreversíveis: o inibidor se liga covalentemente ou destrói um grupo essencial da enzima. Exemplo 1: diisopropilfluorofosfato (DIFP), um organofosforado com ação no sistema nervoso dos insetos; reage com a serina (Ser195) do sítio ativo, ligando-se covalentemente e liberando F⁻ + H⁺; inativa a acetilcolinesterase (enzima inativada). Exemplo 2: o ácido acetilsalicílico (aspirina) transfere seu grupo acetil para a ciclooxigenase, numa reação irreversível: a ciclooxigenase ativa vira inativa, e sobra salicilato.',
mapa:{c:'Inibição enzimática', r:[
 ['Reversíveis',['Competitiva','Incompetitiva']],
 ['Competitiva',['I compete pelo sítio ativo','E + I ⇌ EI','Vmáx não altera; Km aumenta']],
 ['Incompetitiva',['I liga-se só ao ES','ESI','Vmáx diminui; Km diminui']],
 ['Irreversíveis',['Ligação covalente','DIFP → acetilcolinesterase (Ser)','Aspirina → ciclooxigenase']]]},
cenas:[
 {s:43, pts:['Reversíveis: competitiva e incompetitiva','Irreversíveis'], f:[
  ['Agora, inibição enzimática.',[30,8,40,9],-1],
  ['Os inibidores reversíveis se ligam e se soltam. Vamos estudar dois tipos: competitiva e incompetitiva.',[27,27,36,20],0],
  ['E os inibidores irreversíveis inativam a enzima de forma permanente.',[27,50,18,8],1]]},
 {s:44, pts:['Inibidor compete com S pelo sítio ativo','E + I ⇌ EI','Vmáx não altera · Km aumenta'], f:[
  ['Inibição competitiva.',[35,15,35,7],0],
  ['O inibidor tem forma parecida com o substrato e compete pelo mesmo sítio ativo da enzima livre, formando EI.',[19,24,68,57],0],
  ['A enzima liga o substrato, em cima, ou o inibidor, embaixo. Nunca os dois ao mesmo tempo.',[55,28,32,52],0],
  ['Resultado: V máx não se altera, porque com muito substrato ele vence a competição. Mas o Km aumenta: precisa de mais substrato para chegar à metade de V máx.',[39,80,24,15],2],
  ['É como duas pessoas disputando a mesma cadeira: se você trouxer muita gente do seu time, acaba sentando.']]},
 {s:45, pts:['Inibidor liga-se apenas ao complexo ES','ES + I ⇌ ESI','Vmáx diminui · Km diminui'], f:[
  ['Inibição incompetitiva.',[37,11,30,7],0],
  ['Aqui o inibidor não liga na enzima livre. Ele só se liga ao complexo ES, em outro sítio, formando ESI.',[18,21,68,48],0],
  ['Veja: primeiro o substrato entra; depois, o inibidor se encaixa no complexo.',[67,25,18,70],1],
  ['Resultado: V máx diminui e o Km também diminui.',[39,72,22,18],2],
  ['Como o ESI sai de circulação, o equilíbrio é puxado para formar mais ES. Por isso parece que a afinidade aumentou.']]},
 {s:46, pts:['DIFP: organofosforado','Liga-se covalentemente à Ser do sítio ativo','Inativa a acetilcolinesterase'], f:[
  ['Inibição irreversível. Exemplo: o diisopropilfluorofosfato, o DIFP.',[30,72,57,22],0],
  ['Ele reage com a serina do sítio ativo e fica preso por ligação covalente, liberando flúor e H mais.',[19,22,28,49],1],
  ['A acetilcolinesterase, que atua no sistema nervoso, fica inativada.',[45,22,43,46],2],
  ['Por isso organofosforados atuam no sistema nervoso dos insetos.',[30,72,57,22],0]]},
 {s:47, pts:['Aspirina (ácido acetilsalicílico)','Acetila a ciclooxigenase: ativa → inativa','Reação irreversível'], f:[
  ['Outro exemplo de inibição irreversível, bem do dia a dia: a aspirina.',[21,31,15,24],0],
  ['O ácido acetilsalicílico transfere seu grupo acetil para a ciclooxigenase.',[20,28,66,30],1],
  ['A ciclooxigenase ativa vira inativa, e sobra o salicilato. A reação é irreversível.',[20,28,66,36],2]]}
]},
/* ------------------------------------------------------------------ 6.8 */
{id:'a6v8', titulo:'Efeito do pH e da temperatura', slides:'48–49',
resumo:'Efeito do pH na velocidade das reações enzimáticas: V = Δ[P] ou Δ[S] por unidade de tempo; V₀ é a velocidade inicial, medida no início das reações, com [S], [E] e T fixos. Cada enzima tem um pH ótimo, no qual a atividade (log V₀) é máxima: a pepsina (enzima do estômago) tem atividade máxima em pH ácido, perto de 1,5–2, e cai até pH ~6; a glicose-6-fosfatase tem pH ótimo perto de 7,5–8, com a atividade caindo para os dois lados (de ~5 a ~10). O pH altera o estado de ionização de grupos da enzima e do substrato (como os do sítio ativo) e, em pH extremo, pode desnaturar a proteína. Efeito da temperatura: com [S], [E] e pH fixos, a velocidade aumenta com a temperatura até um ponto ótimo e depois cai bruscamente, porque a enzima se desnatura. Enzima A: ótimo perto de 35–40 °C, inativa perto de 50 °C; enzima B: ótimo perto de 75 °C, inativa perto de 90 °C.',
mapa:{c:'pH e temperatura', r:[
 ['pH',['Cada enzima tem um pH ótimo','Pepsina: ácido (~1,6)','Glicose-6-fosfatase: ~7,8']],
 ['Por quê?',['Ionização de grupos do sítio ativo','pH extremo desnatura']],
 ['Temperatura',['↑ T → ↑ V até o ótimo','Acima do ótimo: desnaturação','Enzima A ~37 °C; B ~75 °C']],
 ['Condições',['V₀ medida no início','Outros fatores fixos']]]},
cenas:[
 {s:48, pts:['Cada enzima tem um pH ótimo','Pepsina: pH ótimo ácido (~1,6)','Glicose-6-fosfatase: pH ótimo ~7,8'], f:[
  ['Efeito do pH na velocidade das reações enzimáticas.',[24,2,58,12],-1],
  ['A velocidade é medida no início da reação, a V zero, com concentração de substrato, de enzima e temperatura fixas.',[17,26,58,9],-1],
  ['A pepsina, enzima do estômago, tem atividade máxima em pH bem ácido, perto de 1,6. Acima disso, a atividade cai.',[20,43,32,55],0],
  ['Já a glicose-6-fosfatase tem pH ótimo perto de 7,8, e a atividade cai para os dois lados, formando um sino.',[54,43,32,55],1],
  ['Por quê? O pH muda a carga de grupos do sítio ativo e do substrato. Em pH extremo, a enzima pode até desnaturar.'],
  ['Lembre do estômago: muito ácido. Faz sentido que a pepsina goste de pH baixo.',[20,43,32,55],0]]},
 {s:49, pts:['↑ temperatura → ↑ velocidade até o ótimo','Acima do ótimo: desnaturação → queda brusca','Enzima A ~37 °C · Enzima B ~75 °C'], f:[
  ['Efeito da temperatura, com substrato, enzima e pH fixos.',[19,9,66,24],-1],
  ['Aquecendo, as moléculas se movem mais rápido e a velocidade sobe.',[30,52,18,32],0],
  ['Mas, passando do ótimo, a curva despenca: o calor desnatura a enzima, que perde a forma do sítio ativo.',[42,52,10,40],1],
  ['A enzima A tem ótimo perto de 37 graus. A enzima B, perto de 75 graus, típica de um organismo que vive em água quente.',[33,50,40,40],2]]}
]},
/* ------------------------------------------------------------------ 6.9 */
{id:'a6v9', titulo:'Regulação: alosteria, modificação covalente e zimogênios', slides:'50–56',
resumo:'Regulação da atividade enzimática. Regulação alostérica: enzimas alostéricas alteram sua atividade em resposta a sinais metabólicos; em geral catalisam reações irreversíveis; são controladas alostericamente pelo produto da reação, por compostos provenientes de outras vias e pelo produto final da própria via (feedback ou retrocontrole); são normalmente proteínas oligoméricas, com duas ou mais subunidades proteicas; apresentam sítio catalítico (C) e sítio(s) alostérico(s), ou regulatório(s) (R). Um modulador positivo (M) ligado ao sítio R converte a enzima inativa em ativa, que então liga o substrato (S) e forma o complexo enzima-substrato ativo. A curva de V₀ versus [S] das enzimas alostéricas é sigmoide; moduladores positivos diminuem o K₀,₅ (curva desloca para a esquerda) e moduladores negativos aumentam o K₀,₅. Exemplo de inibição por retroalimentação: na via L-treonina → … → L-isoleucina, a L-isoleucina (produto final) inibe a treonina desidratase (E1, primeira enzima da via). Regulação por modificação covalente: a glicogênio fosforilase b (menos ativa) é fosforilada nos resíduos Ser14 pela fosforilase quinase (2 ATP → 2 ADP), virando fosforilase a (ativa); a fosforilase fosfatase remove os fosfatos (2 H₂O → 2 Pi), voltando à forma b. Regulação por clivagem proteolítica (zimogênios): enzimas sintetizadas como precursores inativos e ativadas por corte de ligações peptídicas: pepsinogênio → pepsina (agente: H⁺/pepsina); tripsinogênio → tripsina (enteropeptidase, que remove o hexapeptídeo Val–(Asp)₄–Lys; o resíduo 7, Ile, vira o novo N-terminal); quimotripsinogênio → quimotripsina (tripsina, cortando entre Arg15 e Ile16, formando a π-quimotripsina ativa; depois a própria quimotripsina remove Ser14–Arg15 e Thr147–Asn148, formando a α-quimotripsina, com três cadeias A, B e C); os peptídeos removidos são fragmentos inativos.',
mapa:{c:'Regulação enzimática', r:[
 ['Alostérica',['Responde a sinais metabólicos','Oligomérica; sítio C + sítio R','Moduladores + e −','Curva sigmoide (K₀,₅)']],
 ['Feedback',['Produto final inibe a 1ª enzima','L-isoleucina ⊣ treonina desidratase']],
 ['Modificação covalente',['Fosforilase b (menos ativa)','Quinase: + P (ATP) → fosforilase a','Fosfatase: − P']],
 ['Zimogênios',['Precursores inativos','Pepsinogênio → pepsina (H⁺)','Tripsinogênio → tripsina (enteropeptidase)','Quimotripsinogênio → quimotripsina (tripsina)']]]},
cenas:[
 {s:50, pts:['Como a célula liga e desliga enzimas?'], f:[
  ['Último bloco: regulação da atividade enzimática.',[20,10,60,10],-1],
  ['A célula não deixa todas as enzimas trabalhando no máximo o tempo todo. Ela regula, como um termostato que liga e desliga o ar-condicionado.']]},
 {s:51, pts:['Respondem a sinais metabólicos','Em geral catalisam reações irreversíveis','Controle: produto, outras vias, feedback','Oligoméricas: sítio catalítico + sítio alostérico'], f:[
  ['Regulação alostérica. Enzimas alostéricas alteram sua atividade em resposta a sinais metabólicos.',[20,23,66,12],0],
  ['Em geral, catalisam reações irreversíveis, que são pontos estratégicos de controle.',[20,35,66,7],1],
  ['São controladas pelo produto da reação, por compostos de outras vias e pelo produto final da própria via, no chamado feedback, ou retrocontrole.',[20,42,66,31],2],
  ['São normalmente oligoméricas, com duas ou mais subunidades.',[20,74,66,10],3],
  ['E apresentam sítio catalítico e sítio alostérico. Alostérico quer dizer outro lugar: o regulador se liga longe do sítio ativo.',[20,85,66,10],3]]},
 {s:52, pts:['C: sítio catalítico · R: sítio regulatório','Modulador positivo (M) ativa a enzima','Enzima ativa liga o substrato (S)'], f:[
  ['Veja o esquema: C é a subunidade catalítica, e R, a regulatória.',[30,18,38,19],0],
  ['Sem o modulador, a enzima está inativa: o sítio catalítico não tem a forma certa.',[30,18,48,19],0],
  ['Quando o modulador positivo, M, se liga em R, a enzima muda de forma e fica ativa.',[29,40,52,26],1],
  ['Agora o substrato encaixa, e forma-se o complexo enzima-substrato ativo.',[28,74,62,22],2]]},
 {s:53, pts:['Curvas sigmoides; K₀,₅','Modulador + ↓ K₀,₅ · modulador − ↑ K₀,₅','L-isoleucina inibe a treonina desidratase (feedback)'], f:[
  ['Enzimas alostéricas costumam ter curva sigmoide, em forma de S, e não a hipérbole de Michaelis-Menten.',[17,21,49,75],0],
  ['Com um modulador positivo, a curva vai para a esquerda e o K zero vírgula cinco diminui. Com um negativo, vai para a direita e ele aumenta.',[24,83,30,10],1],
  ['À direita, um exemplo clássico. A via começa na L-treonina.',[66,9,20,14],2],
  ['A treonina desidratase é a primeira enzima.',[69,24,17,10],2],
  ['Depois de cinco etapas, forma-se a L-isoleucina. Ela volta e inibe a primeira enzima. É a inibição por retroalimentação.',[66,74,20,25],2],
  ['É como uma fábrica: quando o estoque do produto final está cheio, ela para a linha de produção já na primeira máquina.']]},
 {s:54, pts:['Fosforilase b: menos ativa','Fosforilase quinase: + P (ATP → ADP)','Fosforilase a: ativa · Fosfatase remove P'], f:[
  ['Regulação por modificação covalente. Exemplo: a glicogênio fosforilase.',[24,4,58,14],-1],
  ['Na forma b, sem fosfato nas serinas 14, ela é menos ativa.',[34,20,46,22],0],
  ['A fosforilase quinase gasta dois ATP e coloca fosfato nas serinas.',[48,48,22,17],1],
  ['Agora ela é a fosforilase a, ativa.',[34,78,46,20],2],
  ['E a fosforilase fosfatase faz o caminho de volta: retira os fosfatos, liberando fosfato inorgânico.',[30,50,20,17],2]]},
 {s:55, pts:['Zimogênios: precursores inativos','Pepsinogênio → pepsina (H⁺/pepsina)','Tripsinogênio → tripsina (enteropeptidase)','Quimotripsinogênio → quimotripsina (tripsina)'], f:[
  ['Regulação por clivagem proteolítica: os zimogênios.',[22,0,57,16],-1],
  ['Zimogênios são precursores inativos. Eles só ficam ativos quando um pedaço da cadeia é cortado.',[20,17,64,24],0],
  ['O pepsinogênio vira pepsina pela ação do ácido e da própria pepsina.',[20,22,64,6],1],
  ['O tripsinogênio vira tripsina, e o quimotripsinogênio vira quimotripsina pela ação da tripsina.',[20,28,64,12],2],
  ['A enteropeptidase corta o tripsinogênio e remove o pedaço Val, quatro Asp, Lys.',[30,42,44,30],2],
  ['A isoleucina 7 vira o novo início da cadeia: nasce a tripsina ativa.',[34,78,32,20],2],
  ['Por que isso existe? Para a protease não digerir o próprio pâncreas antes de chegar ao intestino.']]},
 {s:56, pts:['Tripsina corta entre Arg15 e Ile16','Quimotripsina remove Ser14–Arg15 e Thr147–Asn148','α-Quimotripsina: três cadeias'], f:[
  ['A ativação do quimotripsinogênio, com 245 resíduos.',[32,0,52,15],-1],
  ['A tripsina corta entre a arginina 15 e a isoleucina 16, formando uma quimotripsina já ativa.',[32,18,52,38],0],
  ['Depois, a própria quimotripsina remove dois dipeptídeos.',[32,56,52,18],1],
  ['Resultado: a alfa-quimotripsina, ativa, com três cadeias, A, B e C, unidas por pontes dissulfeto.',[32,74,52,25],2],
  ['Fim da aula de enzimas! Agora faça o quiz e a identificação.']]}
]},
/* ------------------------------------------------------------------ RESUMÃO */
{id:'a6vR', titulo:'Resumão: Enzimas', slides:'2–56', resumao:true,
resumo:'Revisão da Aula 6: enzimas são principalmente proteínas (enovelamento e dinâmica); aceleram reações (catálise) no sítio catalítico; cofatores inorgânicos (Mg²⁺, Zn²⁺, Fe…) e coenzimas (TPP, FAD, NAD, CoA, PLP…); ΔG‡ = energia de ativação; ΔG′° < 0 exergônica; V = k[S]; enzima diminui ΔG‡ sem mudar o equilíbrio; complementar ao estado de transição; nomenclatura e E.C. (2.7.1.1); 6 classes; K′eq = [P]/[S]; ΔG′° = −RT ln K′eq; ΔG′° negativo ≠ reação rápida; Michaelis-Menten (V₀ = Vmáx[S]/(Km + [S]); Km = [S] quando V₀ = Vmáx/2; ↓ Km = ↑ afinidade); inibição competitiva (Vmáx igual, Km ↑), incompetitiva (Vmáx ↓, Km ↓), irreversível (DIFP, aspirina); pH e temperatura ótimos; regulação alostérica, feedback, modificação covalente e zimogênios.',
mapa:{c:'Resumão: Enzimas', r:[
 ['Catálise',['Sítio catalítico','Cofatores e coenzimas','Complementar ao estado de transição']],
 ['Energia',['ΔG‡: barreira','ΔG′° = −RT ln K′eq','Não muda o equilíbrio']],
 ['Classes',['E.C. 2.7.1.1','Oxirredutases … Ligases']],
 ['Cinética',['V₀ = Vmáx[S]/(Km + [S])','Km = [S] em Vmáx/2','↓ Km = ↑ afinidade']],
 ['Inibição',['Competitiva: Km ↑','Incompetitiva: Vmáx ↓, Km ↓','Irreversível: DIFP, aspirina']],
 ['Regulação',['Alostérica e feedback','Fosforilação','Zimogênios']]]},
cenas:[
 {s:8, pts:['Catálise no sítio catalítico'], f:[
  ['Bem-vindo ao resumão de enzimas!'],
  ['Enzimas são, principalmente, proteínas com microambientes químicos, os sítios catalíticos, que aceleram reações. Isso é catálise.',[13,12,76,78]]]},
 {s:13, pts:['Cofatores e coenzimas'], f:[
  ['Muitas precisam de cofatores inorgânicos, como magnésio e zinco, ou de coenzimas, que carregam grupos: NAD carrega hidreto, FAD carrega elétrons, coenzima A carrega acila.',[15,10,72,88]]]},
 {s:16, pts:['Enzima diminui ΔG‡'], f:[
  ['A enzima diminui a energia de ativação e, por isso, aumenta o k e a velocidade. V igual a k vezes S.',[15,16,72,55]]]},
 {s:19, pts:['Complementar ao estado de transição'], f:[
  ['A enzima eficiente é complementar ao estado de transição, não ao substrato. Daí a alta especificidade.',[16,60,72,38]]]},
 {s:23, pts:['Seis classes'], f:[
  ['As seis classes: oxirredutases, transferases, hidrolases, liases, isomerases e ligases. A hexoquinase é 2.7.1.1, uma transferase.',[18,25,68,73]]]},
 {s:28, pts:['ΔG′° = −RT ln K′eq'], f:[
  ['K linha eq é P sobre S, e delta G zero linha é menos R T ln K linha eq. Um delta G muito negativo é favorável, mas não quer dizer reação rápida. A enzima não muda o equilíbrio.',[13,12,75,74]]]},
 {s:41, pts:['Michaelis-Menten'], f:[
  ['Michaelis-Menten: V zero igual a V máx vezes S, sobre Km mais S. Quando V zero é metade de V máx, Km é igual a S. Km baixo, afinidade alta.',[15,15,72,60]]]},
 {s:44, pts:['Competitiva: Vmáx igual, Km ↑'], f:[
  ['Competitiva: o inibidor disputa o sítio ativo. V máx não altera e Km aumenta.',[19,15,68,80]]]},
 {s:45, pts:['Incompetitiva: Vmáx ↓, Km ↓'], f:[
  ['Incompetitiva: o inibidor só se liga ao ES. V máx e Km diminuem. Irreversíveis: DIFP e aspirina.',[18,10,68,86]]]},
 {s:48, pts:['pH ótimo; temperatura ótima'], f:[
  ['Cada enzima tem pH ótimo, como a pepsina, ácida, e a glicose-6-fosfatase, perto de 7,8. Com a temperatura, a velocidade sobe até o ótimo e cai pela desnaturação.',[18,40,70,58]]]},
 {s:53, pts:['Alosteria e feedback'], f:[
  ['Regulação: enzimas alostéricas, com curva sigmoide e moduladores, e o feedback, como a isoleucina inibindo a treonina desidratase.',[16,8,72,90]]]},
 {s:55, pts:['Modificação covalente e zimogênios'], f:[
  ['Também há modificação covalente, como a fosforilação da glicogênio fosforilase, e os zimogênios, ativados por corte, como tripsinogênio em tripsina.',[20,14,64,84]],
  ['Fim do resumão! Agora, quiz e identificação. Boa prova!']]}
]}
],
/* =================================================================== QUESTÕES */
questoes:[
/* a6v1 */
{id:'a6q1',t:'mc',v:'a6v1',s:8,fix:1,q:'"Acelerar reações químicas" e "microambientes químicos" correspondem, respectivamente, a:',a:['Catálise e sítio catalítico','Equilíbrio e sítio alostérico','Desnaturação e cofator','Inibição e zimogênio'],r:0,e:'Slide 8: enzimas possuem microambientes químicos (sítio catalítico) capazes de acelerar reações (catálise).'},
{id:'a6q2',t:'vf',v:'a6v1',s:3,fix:1,q:'As conformações adotadas por uma proteína dependem do ambiente molecular no qual ela está inserida (solução, temperatura, pH, salinidade).',r:true,e:'Slide 3.'},
{id:'a6q3',t:'mc',v:'a6v1',s:3,q:'No funil de enovelamento, a proteína tende a:',a:['Descer para conformações de menor energia livre de Gibbs (maior estabilidade)','Subir para conformações de maior energia','Manter todas as conformações possíveis','Perder a estrutura primária'],r:0,e:'Conformações de maior estabilidade em uma dada condição física.'},
{id:'a6q4',t:'vf',v:'a6v1',s:6,fix:1,q:'Proteínas são estruturas rígidas: sua função não depende de mudanças de conformação.',r:false,e:'Proteínas são biopolímeros <b>flexíveis</b> que exercem sua função através de sua dinâmica conformacional (ex.: hexoquinase).'},
{id:'a6q5',t:'mc',v:'a6v1',s:7,q:'O que acontece com a hexoquinase quando o substrato se liga?',a:['Muda de conformação, fechando-se sobre o substrato','É hidrolisada','Perde o sítio ativo','Vira um zimogênio'],r:0,e:'Slide 7: flexibilidade e função.'},
{id:'a6q6',t:'mc',v:'a6v1',s:8,q:'No ciclo catalítico, a ligação do substrato ao sítio catalítico é:',a:['Reversível, formando o complexo enzima-substrato','Sempre covalente e permanente','Feita apenas por cofatores','Desnecessária para a catálise'],r:0,e:'Reversible binding → enzyme-substrate complex → produtos.'},
{id:'a6q7',t:'ab',v:'a6v1',s:8,q:'Descreva o ciclo catalítico de uma enzima mostrado no slide 8.',g:'O <b>substrato</b> liga-se de forma <b>reversível</b> ao <b>sítio catalítico</b>, formando o <b>complexo enzima-substrato</b>; a reação ocorre e os <b>produtos</b> (A e B) são liberados. A enzima <b>muda de conformação</b> na ligação do substrato e na liberação do produto, e volta à forma inicial, pronta para outro ciclo (não é consumida).'},
/* a6v2 */
{id:'a6q8',t:'mc',v:'a6v2',s:10,fix:1,q:'Na quimotripsina, qual resíduo do sítio ativo ataca a carbonila da ligação peptídica?',a:['Serina 195','Lisina 345','Glutamato 211','Cisteína 25'],r:0,e:'Uma base (B:) retira o H do OH da Ser195, que ataca o carbono carbonílico.'},
{id:'a6q9',t:'mc',v:'a6v2',s:11,fix:1,q:'A enolase converte:',a:['2-fosfoglicerato em fosfoenolpiruvato (com saída de água)','Glicose em glicose-6-fosfato','Piruvato em lactato','Tripsinogênio em tripsina'],r:0,e:'Passa por um intermediário enólico; Mg²⁺ no sítio ativo.'},
{id:'a6q10',t:'mc',v:'a6v2',s:12,fix:1,q:'Qual íon é cofator da hexoquinase, da glicose-6-fosfatase e da piruvato quinase?',a:['Mg²⁺','Zn²⁺','Cu²⁺','Ni²⁺'],r:0,e:'A piruvato quinase também usa K⁺.'},
{id:'a6q11',t:'mc',v:'a6v2',s:12,q:'Zn²⁺ é cofator de:',a:['Anidrase carbônica e álcool desidrogenase','Urease','Glutationa peroxidase','Dinitrogenase'],r:0,e:'Ni²⁺: urease; Se: glutationa peroxidase; Mo: dinitrogenase.'},
{id:'a6q12',t:'mc',v:'a6v2',s:12,q:'A urease necessita de qual elemento como cofator?',a:['Ni²⁺','Mo','Se','Mn²⁺'],r:0,e:'Tabela do slide 12.'},
{id:'a6q13',t:'mc',v:'a6v2',s:13,fix:1,q:'O NAD (nicotinamida adenina dinucleotídeo) transfere ___ e é derivado da ___.',a:['Íon hidreto (:H⁻); niacina','Grupos acila; vitamina B1','Grupos amino; vitamina B6','CO₂; biotina'],r:0,e:'Tabela de coenzimas (slide 13).'},
{id:'a6q14',t:'mc',v:'a6v2',s:13,fix:1,q:'Qual coenzima transporta grupos acila e deriva do ácido pantotênico?',a:['Coenzima A','FAD','Tiamina pirofosfato','Tetraidrofolato'],r:0,e:'CoA: grupos acila.'},
{id:'a6q15',t:'mc',v:'a6v2',s:13,q:'O piridoxal fosfato (PLP), derivado da vitamina B6, transfere:',a:['Grupos amino','Elétrons','Unidades de 1 carbono','Aldeídos'],r:0,e:'PLP: grupos amino.'},
{id:'a6q16',t:'vf',v:'a6v2',s:13,q:'O ácido lipoico precisa obrigatoriamente estar presente na dieta.',r:false,e:'A tabela indica: "não é necessário estar presente na dieta". Transfere elétrons e grupos acila.'},
{id:'a6q17',t:'mc',v:'a6v2',s:13,q:'Associe corretamente: FAD — biocitina — tetraidrofolato.',a:['Elétrons (B2) — CO₂ (biotina) — unidades de 1C (folato)','Aldeídos — elétrons — CO₂','Grupos amino — acila — hidreto','CO₂ — unidades de 1C — elétrons'],r:0,e:'Slide 13.'},
/* a6v3 */
{id:'a6q18',t:'mc',v:'a6v3',s:14,fix:1,q:'ΔG‡ representa:',a:['A energia de ativação (barreira energética da reação)','A diferença de energia entre P e S','A constante de equilíbrio','A velocidade máxima'],r:0,e:'Diferença entre o estado de transição e o estado fundamental.'},
{id:'a6q19',t:'mc',v:'a6v3',s:15,fix:1,q:'Uma reação com ΔG′° < 0 é:',a:['Exergônica: S tem mais energia livre que P','Endergônica: P tem mais energia livre que S','Sempre instantânea','Impossível sem enzima'],r:0,e:'Slide 15.'},
{id:'a6q20',t:'vf',v:'a6v3',s:15,q:'Em uma reação endergônica, a energia livre padrão dos produtos é menor que a do substrato.',r:false,e:'Falso: na reação endergônica a energia livre dos produtos é maior que a do substrato (ΔG′° > 0).'},
{id:'a6q21',t:'mc',v:'a6v3',s:16,fix:1,q:'Pela equação k = (KT/h)·e^(−ΔG‡/RT), ao diminuir ΔG‡:',a:['k aumenta e a velocidade aumenta','k diminui','O equilíbrio se desloca para os produtos','ΔG′° fica mais negativo'],r:0,e:'Relação exponencial: barreira menor → k maior → V = k[S] maior.'},
{id:'a6q22',t:'mc',v:'a6v3',s:16,q:'Na equação de k, K e h são, respectivamente:',a:['Constante de Boltzmann e constante de Planck','Constante dos gases e de equilíbrio','Km e Vmáx','Constantes de associação e dissociação'],r:0,e:'Slide 16.'},
{id:'a6q23',t:'vf',v:'a6v3',s:16,fix:1,q:'A enzima diminui a energia de ativação e torna o ΔG′° da reação mais negativo.',r:false,e:'Falso: a enzima diminui só a energia de ativação; o ΔG′° não muda — S e P continuam nos mesmos níveis de energia.'},
{id:'a6q24',t:'mc',v:'a6v3',s:18,q:'Por que uma enzima perfeitamente complementar ao SUBSTRATO (chave-fechadura) não seria um bom catalisador?',a:['Estabilizaria demais o complexo ES, aumentando a barreira até o estado de transição','Porque não se ligaria ao substrato','Porque alteraria o equilíbrio','Porque seria desnaturada'],r:0,e:'O ES cai num "poço" de energia (ΔG_M), e ΔG‡ fica maior.'},
{id:'a6q25',t:'mc',v:'a6v3',s:19,fix:1,q:'A enzima eficiente é complementar:',a:['Ao estado de transição','Ao substrato','Ao produto','Ao inibidor'],r:0,e:'As interações são maximizadas no estado de transição (slides 19–20).'},
{id:'a6q26',t:'mc',v:'a6v3',s:20,q:'O que garante às enzimas um alto grau de especificidade?',a:['A organização do sítio ativo e as interações com o substrato no estado de transição','A presença de cofatores metálicos','O tamanho grande das enzimas','A temperatura do meio'],r:0,e:'Slide 20.'},
{id:'a6q27',t:'ab',v:'a6v3',s:16,q:'Explique, usando o diagrama de energia, como uma enzima aumenta a velocidade de uma reação.',g:'A enzima oferece um caminho alternativo em que o <b>estado de transição é estabilizado</b> (é complementar a ele): a <b>energia de ativação (ΔG‡) diminui</b> (ΔG‡cat < ΔG‡uncat). Como <b>k = (KT/h)·e^(−ΔG‡/RT)</b>, uma barreira menor aumenta exponencialmente k e, portanto, <b>V = k[S]</b>. Os níveis de S e P não mudam: o <b>ΔG′° e o equilíbrio não se alteram</b>.'},
{id:'a6q28',t:'vf',v:'a6v3',s:14,q:'O estado de transição é o ponto de menor energia livre no caminho da reação.',r:false,e:'Falso: o estado de transição é o ponto de maior energia livre, o topo da barreira (‡).'},
/* a6v4 */
{id:'a6q29',t:'mc',v:'a6v4',s:22,fix:1,q:'No número E.C. 2.7.1.1 da hexoquinase, o primeiro dígito (2) indica:',a:['A classe: transferase','A subclasse: fosfotransferase','O grupo receptor: hidroxila','O receptor do fosfato: D-glicose'],r:0,e:'2: classe; 7: subclasse; 1: grupo receptor; 1: D-glicose.'},
{id:'a6q30',t:'mc',v:'a6v4',s:22,q:'O nome sistemático da hexoquinase é:',a:['ATP: D-hexose-6-fosfotransferase','Glicose-6-fosfatase','D-glicose isomerase','ATP sintase'],r:0,e:'Nome comum: hexoquinase.'},
{id:'a6q31',t:'mc',v:'a6v4',s:23,fix:1,q:'Enzimas que transferem elétrons (íons hidreto ou átomos de H) pertencem à classe:',a:['1 – Oxirredutases','2 – Transferases','3 – Hidrolases','5 – Isomerases (rearranjo)'],r:0,e:'Slide 23.'},
{id:'a6q32',t:'mc',v:'a6v4',s:23,fix:1,q:'Reações de hidrólise (transferência de grupos funcionais para a água) são catalisadas por:',a:['Hidrolases (classe 3)','Liases (classe 4)','Ligases (classe 6)','Transferases (classe 2)'],r:0,e:'Ex.: proteases como a quimotripsina.'},
{id:'a6q33',t:'mc',v:'a6v4',s:23,q:'Formação de ligações C–C, C–S, C–O e C–N por condensação acoplada à quebra do ATP é feita por:',a:['Ligases','Liases','Isomerases','Oxirredutases'],r:0,e:'Classe 6.'},
{id:'a6q34',t:'mc',v:'a6v4',s:23,q:'Transferência de grupos dentro da mesma molécula para formar isômeros é função das:',a:['Isomerases','Transferases','Liases','Hidrolases'],r:0,e:'Classe 5.'},
{id:'a6q35',t:'vf',v:'a6v4',s:23,q:'Liases adicionam grupos a duplas ligações ou formam duplas ligações por remoção de grupos.',r:true,e:'Classe 4.'},
{id:'a6q36',t:'mc',v:'a6v4',s:21,q:'A hexoquinase transfere um grupo fosfato do ATP para a glicose. Ela é, portanto, uma:',a:['Transferase','Hidrolase (quebra com água)','Isomerase','Ligase'],r:0,e:'E.C. 2 (transferase), subclasse 7 (fosfotransferase).'},
{id:'a6q37',t:'ab',v:'a6v4',s:23,q:'Cite as seis classes de enzimas, com o tipo de reação de cada uma.',g:'1 <b>Oxirredutases</b>: transferência de elétrons (hidreto ou H). 2 <b>Transferases</b>: transferência de grupos. 3 <b>Hidrolases</b>: hidrólise (grupos transferidos para a água). 4 <b>Liases</b>: adição de grupos a duplas ou formação de duplas por remoção de grupos. 5 <b>Isomerases</b>: rearranjo dentro da mesma molécula (isômeros). 6 <b>Ligases</b>: formação de C–C, C–S, C–O e C–N por condensação acoplada à quebra do ATP.'},
/* a6v5 */
{id:'a6q38',t:'mc',v:'a6v5',s:28,fix:1,q:'A relação entre a constante de equilíbrio e a energia livre padrão é:',a:['ΔG′° = −RT ln K′eq','ΔG′° = RT ln K′eq','K′eq = −RT ln ΔG′°','ΔG′° = K′eq/RT'],r:0,e:'R = 8,315 J/mol·K; T = 298 K.'},
{id:'a6q39',t:'vf',v:'a6v5',s:28,fix:1,q:'Um ΔG′° muito negativo garante que a reação ocorrerá com velocidade alta.',r:false,e:'Indica equilíbrio favorável, mas <b>não</b> significa velocidade alta: a velocidade depende da energia de ativação (ΔG‡).'},
{id:'a6q40',t:'mc',v:'a6v5',s:29,fix:1,q:'Se K′eq = 1, o ΔG′° é:',a:['0 kJ/mol','−5,7 kJ/mol','+5,7 kJ/mol','−17,1 kJ/mol'],r:0,e:'ln 1 = 0.'},
{id:'a6q41',t:'calc',v:'a6v5',s:29,q:'Calcule o ΔG′° (kJ/mol) de uma reação com K′eq = 10, a 298 K (R = 8,315 J/mol·K).',num:-5.7,unid:'kJ/mol',tol:0.1,passos:['ΔG′° = −RT ln K′eq.','RT = 8,315 × 298 = 2.478 J/mol ≈ 2,478 kJ/mol; ln 10 = 2,303.','ΔG′° = −2,478 × 2,303 = <b>−5,7 kJ/mol</b> (confere com a Tabela 6-4).']},
{id:'a6q42',t:'calc',v:'a6v5',s:29,q:'Uma reação tem K′eq = 10⁻³. Qual o ΔG′° (kJ/mol) a 298 K? A reação é favorável no sentido S → P?',num:17.1,unid:'kJ/mol',tol:0.2,passos:['ΔG′° = −RT ln K′eq = −2,478 × ln(10⁻³).','ln(10⁻³) = −3 × 2,303 = −6,908.','ΔG′° = −2,478 × (−6,908) = <b>+17,1 kJ/mol</b>: positivo → <b>não favorável</b> (endergônica; o equilíbrio favorece S).']},
{id:'a6q43',t:'calc',v:'a6v5',s:28,q:'No equilíbrio de S ⇌ P, [P] = 0,5 mM e [S] = 0,005 mM. Qual é o K′eq e o ΔG′° (kJ/mol)?',num:-11.4,unid:'kJ/mol',tol:0.2,passos:['K′eq = [P]/[S] = 0,5/0,005 = <b>100</b> (10²).','ΔG′° = −RT ln 100 = −2,478 × 4,605.','ΔG′° = <b>−11,4 kJ/mol</b> (Tabela 6-4).']},
{id:'a6q44',t:'mc',v:'a6v5',s:26,q:'O que a enzima faz em relação ao equilíbrio de uma reação?',a:['Faz o sistema atingir o equilíbrio mais rápido, sem alterá-lo','Desloca o equilíbrio para os produtos','Desloca o equilíbrio para o substrato','Torna a reação irreversível'],r:0,e:'Enzimas não afetam o equilíbrio, e sim a velocidade (slide 32).'},
{id:'a6q45',t:'mc',v:'a6v5',s:31,fix:1,q:'Qual característica é das ENZIMAS (e não dos catalisadores químicos)?',a:['Alta especificidade e condições amenas de reação','Uso de solventes orgânicos','Altas temperaturas ou pH extremos','Rejeitos tóxicos'],r:0,e:'Slide 31.'},
{id:'a6q46',t:'mc',v:'a6v5',s:30,q:'Na indústria de detergentes, as enzimas usadas (proteases, amilases, celulases) servem para:',a:['Remoção de manchas, lavagem e clarificação de cores','Maturação de cervejas','Coagulação do leite','Amolecimento do algodão'],r:0,e:'Tabela de aplicações (slide 30).'},
{id:'a6q47',t:'vf',v:'a6v5',s:32,fix:1,q:'Enzimas aceleram a velocidade de uma reação sem participar dela como reagente ou produto.',r:true,e:'Slide 32.'},
{id:'a6q48',t:'ab',v:'a6v5',s:28,q:'Uma reação tem ΔG′° = −30 kJ/mol, mas praticamente não ocorre em minutos sem enzima. Isso é contraditório? Explique.',g:'Não. O <b>ΔG′°</b> negativo indica que o <b>equilíbrio</b> é favorável aos produtos (termodinâmica), mas não diz nada sobre a <b>velocidade</b>. A velocidade depende da <b>energia de ativação (ΔG‡)</b>: se a barreira for alta, a reação é lenta. A enzima diminui ΔG‡ e acelera a reação, sem alterar o ΔG′°.'},
/* a6v6 */
{id:'a6q49',t:'mc',v:'a6v6',s:34,q:'Cinética enzimática é:',a:['O ramo que estuda os fatores que afetam a velocidade das reações catalisadas por enzimas','O estudo do equilíbrio das reações','A classificação das enzimas','O estudo da estrutura 3D das enzimas'],r:0,e:'Slide 34.'},
{id:'a6q50',t:'mc',v:'a6v6',s:36,fix:1,q:'No estado estacionário:',a:['A concentração de ES permanece praticamente constante','Não há produto','A enzima está desnaturada','[S] = [P]'],r:0,e:'Slides 36 e 38.'},
{id:'a6q51',t:'mc',v:'a6v6',s:38,fix:1,q:'Em concentrações muito altas de substrato, V₀ se aproxima de Vmáx porque:',a:['A enzima está saturada com substrato','O substrato inibe a enzima','A enzima é consumida','O equilíbrio é atingido'],r:0,e:'Todos os sítios ativos ocupados.'},
{id:'a6q52',t:'mc',v:'a6v6',s:38,q:'V₀ é:',a:['A velocidade inicial, medida no início da reação','A velocidade no equilíbrio','A velocidade máxima','A velocidade sem enzima'],r:0,e:'Medida com [E], T e pH fixos.'},
{id:'a6q53',t:'mc',v:'a6v6',s:40,fix:1,q:'No modelo de Michaelis-Menten, a etapa 1 é:',a:['Ligação de S à E, formando o complexo ES (reversível, k₁ e k₋₁)','Formação de P a partir de ES (k₂)','Desnaturação da enzima','Ligação do inibidor'],r:0,e:'Etapa 2: ES → E + P, com recuperação da enzima livre.'},
{id:'a6q54',t:'mc',v:'a6v6',s:41,fix:1,q:'A equação de Michaelis-Menten é:',a:['V₀ = Vmáx[S]/(Km + [S])','V₀ = Km[S]/(Vmáx + [S])','V₀ = Vmáx/(Km + [S])','V₀ = k[S]²'],r:0,e:'Slide 41.'},
{id:'a6q55',t:'mc',v:'a6v6',s:41,fix:1,q:'Quando V₀ = Vmáx/2:',a:['Km = [S]','Km = Vmáx','Km = 0','[S] = 2Km'],r:0,e:'Substitua Km por [S]: V₀ = Vmáx[S]/2[S] = Vmáx/2.'},
{id:'a6q56',t:'mc',v:'a6v6',s:41,q:'Km é definido como:',a:['(k₂ + k₋₁)/k₁','k₁/(k₂ + k₋₁)','k₂·k₁','Vmáx/2'],r:0,e:'Unidade de concentração (mol/L ou M).'},
{id:'a6q57',t:'mc',v:'a6v6',s:42,fix:1,q:'A hexoquinase do cérebro tem Km = 0,05 mM para glicose e 0,4 mM para ATP. Isso indica que:',a:['Ela tem maior afinidade pela glicose (menor Km)','Ela tem maior afinidade pelo ATP','A afinidade é igual','Km não tem relação com afinidade'],r:0,e:'Se k₂ ≪ k₋₁, Km mede afinidade: ↓ Km = ↑ afinidade.'},
{id:'a6q58',t:'calc',v:'a6v6',s:41,q:'Uma enzima tem Vmáx = 100 µM/min e Km = 2 mM. Qual é V₀ (µM/min) quando [S] = 2 mM?',num:50,unid:'µM/min',passos:['V₀ = Vmáx[S]/(Km + [S]).','V₀ = 100 × 2/(2 + 2) = 200/4.','V₀ = <b>50 µM/min</b> (= Vmáx/2, pois [S] = Km).']},
{id:'a6q59',t:'calc',v:'a6v6',s:41,q:'Para a mesma enzima (Vmáx = 100 µM/min; Km = 2 mM), qual é V₀ (µM/min) quando [S] = 18 mM?',num:90,unid:'µM/min',passos:['V₀ = 100 × 18/(2 + 18).','V₀ = 1800/20.','V₀ = <b>90 µM/min</b>: com [S] = 9 × Km, a enzima está perto da saturação.']},
{id:'a6q60',t:'calc',v:'a6v6',s:41,q:'Uma enzima atinge V₀ = 30 µM/min com [S] = 0,5 mM, e sua Vmáx é 60 µM/min. Qual é o Km (mM)?',num:0.5,unid:'mM',passos:['V₀ = 30 = Vmáx/2.','Quando V₀ = Vmáx/2, Km = [S].','Km = <b>0,5 mM</b>.']},
{id:'a6q61',t:'ab',v:'a6v6',s:37,q:'Explique a forma da curva de V₀ versus [S] para uma enzima de Michaelis-Menten.',g:'Em [S] baixa, há <b>sítios ativos livres</b>: cada aumento de [S] aumenta V₀ quase <b>linearmente</b>. À medida que [S] cresce, mais enzimas ficam ocupadas, até a <b>saturação</b>: V₀ se aproxima de <b>Vmáx</b> e a curva fica achatada (hipérbole). <b>Km</b> é a [S] que dá V₀ = Vmáx/2.'},
/* a6v7 */
{id:'a6q62',t:'mc',v:'a6v7',s:44,fix:1,q:'Na inibição competitiva:',a:['Vmáx não altera e Km aumenta','Vmáx diminui e Km diminui','Vmáx e Km aumentam','Vmáx diminui e Km não altera'],r:0,e:'Slide 44.'},
{id:'a6q63',t:'mc',v:'a6v7',s:45,fix:1,q:'Na inibição incompetitiva:',a:['Vmáx diminui e Km diminui','Vmáx não altera e Km aumenta','Vmáx aumenta e Km diminui','Nada muda'],r:0,e:'Slide 45.'},
{id:'a6q64',t:'mc',v:'a6v7',s:44,q:'O inibidor competitivo liga-se:',a:['À enzima livre, no sítio ativo, competindo com o substrato (forma EI)','Somente ao complexo ES (forma ESI)','Covalentemente à serina','Ao produto'],r:0,e:'E + I ⇌ EI (K_I).'},
{id:'a6q65',t:'mc',v:'a6v7',s:45,q:'O inibidor incompetitivo liga-se:',a:['Somente ao complexo ES, formando ESI','À enzima livre, no sítio ativo','Ao substrato livre','Ao zimogênio'],r:0,e:'Constante K′_I.'},
{id:'a6q66',t:'vf',v:'a6v7',s:44,fix:1,q:'Na inibição competitiva, aumentar muito a concentração de substrato não pode superar o efeito do inibidor.',r:false,e:'Falso: excesso de substrato supera a inibição competitiva; por isso a Vmáx não se altera.'},
{id:'a6q67',t:'mc',v:'a6v7',s:46,fix:1,q:'O DIFP (diisopropilfluorofosfato) é um inibidor:',a:['Irreversível, que se liga covalentemente à serina do sítio ativo da acetilcolinesterase','Competitivo da hexoquinase','Incompetitivo da tripsina','Alostérico positivo'],r:0,e:'Organofosforado com ação no sistema nervoso dos insetos.'},
{id:'a6q68',t:'mc',v:'a6v7',s:47,q:'A aspirina (ácido acetilsalicílico) inativa a ciclooxigenase porque:',a:['Transfere seu grupo acetil para a enzima, em reação irreversível','Compete com o substrato de forma reversível','Liga-se só ao complexo ES','Desnatura a enzima pelo calor'],r:0,e:'Slide 47.'},
{id:'a6q69',t:'mc',v:'a6v7',s:43,q:'São tipos de inibição reversível apresentados na aula:',a:['Competitiva e incompetitiva','Competitiva e irreversível','Alostérica e covalente','Zimogênica e incompetitiva'],r:0,e:'Slide 43.'},
{id:'a6q70',t:'ab',v:'a6v7',s:44,q:'Compare inibição competitiva e incompetitiva quanto ao local de ligação do inibidor e aos efeitos em Vmáx e Km.',g:'<b>Competitiva</b>: o inibidor liga-se à <b>enzima livre</b>, no <b>sítio ativo</b>, competindo com o substrato (EI); <b>Vmáx não altera</b> (muito S vence) e <b>Km aumenta</b>. <b>Incompetitiva</b>: o inibidor liga-se <b>apenas ao complexo ES</b> (ESI); <b>Vmáx diminui</b> e <b>Km diminui</b>.'},
/* a6v8 */
{id:'a6q71',t:'mc',v:'a6v8',s:48,fix:1,q:'A pepsina, enzima do estômago, tem pH ótimo:',a:['Ácido (cerca de 1,6)','Neutro (7,0)','Básico (cerca de 10)','Igual ao da glicose-6-fosfatase'],r:0,e:'A glicose-6-fosfatase tem pH ótimo perto de 7,8.'},
{id:'a6q72',t:'mc',v:'a6v8',s:49,fix:1,q:'Por que a velocidade de uma reação enzimática cai bruscamente acima da temperatura ótima?',a:['A enzima é desnaturada','O substrato acaba','O equilíbrio é atingido','A energia de ativação aumenta'],r:0,e:'Perda da estrutura (e do sítio ativo).'},
{id:'a6q73',t:'vf',v:'a6v8',s:49,q:'Abaixo da temperatura ótima, aumentar a temperatura aumenta a velocidade da reação enzimática.',r:true,e:'Maior energia cinética das moléculas.'},
{id:'a6q74',t:'mc',v:'a6v8',s:48,q:'Por que mudanças de pH afetam a atividade enzimática?',a:['Alteram a ionização de grupos do sítio ativo e do substrato e, no extremo, desnaturam a enzima','Mudam a sequência de aminoácidos','Alteram o ΔG′° da reação','Transformam a enzima em zimogênio'],r:0,e:'Ligação à desnaturação por pH (aula de proteínas).'},
{id:'a6q75',t:'vf',v:'a6v8',s:48,q:'Todas as enzimas têm o mesmo pH ótimo, próximo de 7.',r:false,e:'Pepsina ~1,6; glicose-6-fosfatase ~7,8.'},
{id:'a6q76',t:'mc',v:'a6v8',s:49,q:'No gráfico, a enzima B tem temperatura ótima perto de 75 °C. Isso sugere que ela vem de:',a:['Um organismo que vive em altas temperaturas','Um organismo que vive no gelo','O estômago humano','Qualquer organismo, pois todas são iguais'],r:0,e:'Enzima A: ótimo ~37 °C; enzima B: ~75 °C.'},
/* a6v9 */
{id:'a6q77',t:'mc',v:'a6v9',s:51,fix:1,q:'Enzimas alostéricas:',a:['São oligoméricas e têm sítio catalítico e sítio(s) alostérico(s)','São sempre monoméricas','Não respondem a sinais metabólicos','Só catalisam reações reversíveis'],r:0,e:'Slide 51.'},
{id:'a6q78',t:'mc',v:'a6v9',s:53,fix:1,q:'A L-isoleucina inibe a treonina desidratase, primeira enzima da sua via de síntese. Isso é:',a:['Inibição por retroalimentação (feedback)','Inibição competitiva pelo substrato','Modificação covalente','Ativação de zimogênio'],r:0,e:'Produto final inibe a primeira enzima.'},
{id:'a6q79',t:'mc',v:'a6v9',s:52,q:'Um modulador positivo:',a:['Liga-se ao sítio regulatório e converte a enzima à forma ativa','Liga-se ao sítio ativo e bloqueia o substrato','Corta a cadeia polipeptídica','Remove fosfatos'],r:0,e:'Slide 52.'},
{id:'a6q80',t:'mc',v:'a6v9',s:53,q:'As enzimas alostéricas costumam ter curva de V₀ × [S]:',a:['Sigmoide','Hiperbólica de Michaelis-Menten','Linear','Em forma de sino'],r:0,e:'Usa-se K₀,₅; modulador + diminui K₀,₅ e modulador − aumenta.'},
{id:'a6q81',t:'mc',v:'a6v9',s:54,fix:1,q:'Na regulação por modificação covalente, a glicogênio fosforilase:',a:['Fica ativa (forma a) quando é fosforilada pela fosforilase quinase','Fica ativa quando perde fosfato','É ativada por clivagem','Não muda de atividade'],r:0,e:'Fosforilase b (menos ativa) + 2 ATP → fosforilase a (ativa); a fosfatase remove os fosfatos.'},
{id:'a6q82',t:'mc',v:'a6v9',s:55,fix:1,q:'O tripsinogênio é ativado em tripsina por:',a:['Enteropeptidase','Pepsina','H⁺','Fosforilase quinase'],r:0,e:'Remove o hexapeptídeo Val–(Asp)₄–Lys.'},
{id:'a6q83',t:'mc',v:'a6v9',s:55,q:'O quimotripsinogênio é ativado por:',a:['Tripsina','Enteropeptidase','Pepsina','Quinase'],r:0,e:'Slides 55–56.'},
{id:'a6q84',t:'vf',v:'a6v9',s:55,q:'Zimogênios são precursores já ativos que se tornam inativos pela clivagem de ligações peptídicas.',r:false,e:'Falso: zimogênios são precursores inativos, ativados pela clivagem de ligações peptídicas (regulação irreversível).'},
{id:'a6q85',t:'mc',v:'a6v9',s:55,q:'O pepsinogênio é convertido em pepsina pela ação de:',a:['H⁺ / pepsina','Tripsina','Enteropeptidase','Mg²⁺'],r:0,e:'Tabela do slide 55.'},
{id:'a6q86',t:'vf',v:'a6v9',s:51,q:'Enzimas alostéricas em geral catalisam reações irreversíveis da via.',r:true,e:'Slide 51.'},
{id:'a6q87',t:'ab',v:'a6v9',s:54,q:'Cite e explique três formas de regulação da atividade enzimática vistas na aula.',g:'<b>Alostérica</b>: moduladores (positivos ou negativos) ligam-se a sítios alostéricos de enzimas oligoméricas e alteram a atividade; inclui o <b>feedback</b> (ex.: L-isoleucina inibe a treonina desidratase). <b>Modificação covalente</b>: adição/remoção de grupos, como a fosforilação da glicogênio fosforilase (b → a ativa pela quinase; a fosfatase reverte). <b>Clivagem proteolítica</b>: zimogênios inativos são cortados e ativados (tripsinogênio → tripsina pela enteropeptidase; quimotripsinogênio → quimotripsina pela tripsina).'}
],
/* =================================================================== IDENTIFICAÇÃO */
ids:[
{id:'a6i1',t:'match',s:7,view:[12,14,76,64],masks:[[18,67,20,8],[50,67,34,8]],pts:[{x:31,y:40,r:'Hexoquinase sem substrato (aberta)'},{x:66,y:40,r:'Hexoquinase + substrato (fechada)'}],e:'A ligação do substrato muda a conformação: flexibilidade e função.'},
{id:'a6i2',t:'match',s:8,view:[12,38,76,52],masks:[[13,40,9,5],[24,48,12,5],[42,48,20,5],[57,39,30,6],[32,68,10,7]],pts:[{x:20,y:51,r:'Substrato'},{x:24,y:64,r:'Sítio catalítico'},{x:50,y:64,r:'Complexo enzima-substrato'},{x:73,y:49,r:'Produtos'}],e:'Substrato → ligação reversível → complexo ES → produtos.'},
{id:'a6i3',s:10,q:'Qual resíduo do sítio ativo, com o grupo OH, ataca a ligação peptídica?',view:[12,22,76,76],masks:[[37,51,12,7],[73,51,12,7]],box:[31,51,18,14],r:'Serina 195',alts:['Histidina 57','Lisina 345','Glutamato 211'],ac:['serina','ser195','serina 195'],e:'Uma base (B:) ativa o OH da serina, que ataca a carbonila (quimotripsina).'},
{id:'a6i4',s:11,q:'Qual enzima da glicólise catalisa esta reação, com dois Mg²⁺ no sítio ativo?',view:[12,28,76,50],masks:[[13,58,9,6]],box:[13,31,26,37],r:'Enolase',alts:['Hexoquinase','Piruvato quinase','Aldolase'],ac:['enolase'],e:'2-fosfoglicerato → intermediário enólico → fosfoenolpiruvato.'},
{id:'a6i5',t:'match',s:11,view:[12,28,76,50],masks:[[14,69,25,6],[46,69,18,6],[71,68,17,6]],pts:[{x:26,y:45,r:'2-Fosfoglicerato (ligado à enolase)'},{x:55,y:45,r:'Intermediário enólico'},{x:81,y:52,r:'Fosfoenolpiruvato'}],e:'Reação da enolase em duas etapas.'},
{id:'a6i6',t:'match',s:12,view:[22,14,60,76],masks:[[23,30,10,5],[23,48,10,6],[23,58,10,6],[23,69,10,5],[23,78,10,8]],pts:[{"x":29,"y":32.5,"r":"Cu²⁺"},{"x":29,"y":51,"r":"Mg²⁺"},{"x":29,"y":61,"r":"Mn²⁺"},{"x":29,"y":72,"r":"Ni²⁺"},{"x":29,"y":82,"r":"Zn²⁺"}],e:'Leia a enzima de cada linha: citocromo oxidase (Cu²⁺), hexoquinase (Mg²⁺), arginase (Mn²⁺), urease (Ni²⁺), anidrase carbônica (Zn²⁺).'},
{id:'a6i7',t:'match',s:13,view:[14,10,74,90],masks:[[62,29,25,6],[62,36,25,6],[62,44,25,7],[62,53,25,8],[62,61,25,6],[62,79,25,6]],pts:[{x:72,y:32,r:'Tiamina (vitamina B1)'},{x:72,y:39,r:'Riboflavina (vitamina B2)'},{x:72,y:48,r:'Ácido nicotínico (niacina)'},{x:72,y:57,r:'Ácido pantotênico'},{x:72,y:64,r:'Piridoxina (vitamina B6)'},{x:72,y:82,r:'Biotina'}],e:'Precursor dietético de cada coenzima.'},
{id:'a6i8',t:'match',s:14,view:[13,38,75,60],masks:[[65,44,22,15],[43,51,10,7],[55,59,10,8],[57,71,8,7],[20,41,21,6]],pts:[{x:28,y:45,r:'Estado de transição (‡)'},{x:48,y:60,r:'ΔG‡: energia de ativação'},{x:62,y:74,r:'ΔG′°: diferença entre P e S'},{x:19,y:77,r:'S: estado fundamental'}],e:'Diagrama de energia livre × coordenada de reação.'},
{id:'a6i9',s:16,q:'Qual curva representa a reação CATALISADA pela enzima?',view:[14,15,44,52],masks:[[47,36,10,10],[37,25,9,12]],box:[19,35,16,10],r:'A azul (ES → EP), com ΔG‡ menor',alts:['A preta, com ΔG‡ maior','As duas têm a mesma ΔG‡','Nenhuma das duas'],ac:['azul','a azul'],e:'ΔG‡cat < ΔG‡uncat: a enzima diminui a barreira.'},
{id:'a6i10',s:16,q:'Pela equação destacada, o que acontece com k quando ΔG‡ aumenta?',view:[55,15,32,55],masks:[],box:[58,44,26,15],r:'k diminui exponencialmente',alts:['k aumenta linearmente','k não muda','k fica negativo'],ac:['diminui','diminui exponencialmente'],e:'k = (KT/h)·e^(−ΔG‡/RT); V = k[S].'},
{id:'a6i11',s:18,q:'Que modelo de complementaridade está representado pela imagem?',view:[14,32,62,68],masks:[[46,66,28,7],[16,36,39,6]],box:[20,60,26,38],r:'Chave-fechadura (enzima complementar ao substrato)',alts:['Enzima complementar ao estado de transição','Inibição competitiva','Modificação covalente'],ac:['chave fechadura','chave-fechadura'],e:'Explica a ligação, mas não a catálise: estabiliza demais o ES.'},
{id:'a6i12',s:19,q:'Qual forma de complementaridade está na linha de baixo (quadro verde), a que explica a catálise?',view:[14,4,74,94],masks:[[16,64,47,5]],box:[18,69,46,29],r:'Enzima complementar ao estado de transição',alts:['Enzima complementar ao substrato','Sem enzima','Enzima complementar ao produto'],ac:['estado de transicao','complementar ao estado de transicao'],e:'As interações são maximizadas no estado de transição.'},
{id:'a6i13',t:'match',s:21,view:[15,20,74,56],masks:[[26,67,12,6],[64,67,22,6],[44,50,17,7]],pts:[{x:28,y:47,r:'Glicose'},{x:74,y:47,r:'Glicose-6-fosfato'},{x:52,y:56,r:'Hexoquinase'}],e:'Glicose + Mg·ATP → glicose-6-fosfato + Mg·ADP.'},
{id:'a6i14',t:'match',s:22,view:[14,58,72,40],masks:[[67,71,16,6],[53,78,23,6],[56,84,13,6],[67,91,15,6]],pts:[{x:17,y:72,r:'Classe: transferase'},{x:17,y:79,r:'Subclasse: fosfotransferase'},{x:17,y:85,r:'Grupo receptor: hidroxila'},{x:17,y:92,r:'Receptor do fosfato: D-glicose'}],e:'E.C. 2.7.1.1 (hexoquinase).'},
{id:'a6i15',t:'match',s:23,view:[17,22,70,78],masks:[[21,31,15,5],[21,41,15,5],[21,47,15,5],[21,57,15,5],[21,72,15,5],[21,82,15,5]],pts:[{x:28,y:34,r:'Oxirredutases'},{x:28,y:44,r:'Transferases'},{x:28,y:50,r:'Hidrolases'},{x:28,y:60,r:'Liases'},{x:28,y:75,r:'Isomerases'},{x:28,y:85,r:'Ligases'}],e:'Leia o tipo de reação de cada linha.'},
{id:'a6i16',s:28,q:'Qual equação foi escondida (relação entre K′eq e ΔG′°)?',view:[12,10,76,40],masks:[[58,32,22,8]],box:[58,32,22,8],r:'ΔG′° = −RT ln K′eq',alts:['ΔG′° = RT ln K′eq','K′eq = [S]/[P]','V₀ = Vmáx[S]/(Km + [S])'],ac:['dg = -rt ln keq','-rt ln keq'],e:'R = 8,315 J/mol·K; T = 298 K.'},
{id:'a6i17',s:29,box:[44,64,10,5],q:'Na tabela, qual é o ΔG′° quando K′eq = 1?',view:[14,20,48,72],masks:[[44,64,10,5]],r:'0 kJ/mol',alts:['−5,7 kJ/mol','+5,7 kJ/mol','−17,1 kJ/mol'],ac:['0','zero'],e:'ln 1 = 0: nem S nem P é favorecido.'},
{id:'a6i18',s:29,box:[44,79,10,5],q:'Na tabela, qual é o ΔG′° quando K′eq = 10³?',view:[14,20,48,72],masks:[[44,79,10,5]],r:'−17,1 kJ/mol',alts:['+17,1 kJ/mol','−5,7 kJ/mol','−11,4 kJ/mol'],ac:['-17,1','-17.1'],e:'3 × (−5,7) = −17,1 kJ/mol.'},
{id:'a6i19',t:'match',s:36,view:[14,20,58,78],masks:[[27,49,6,6],[27,68,6,6],[42,74,8,6],[50,81,6,6]],pts:[{"x":22,"y":40,"r":"[S]"},{"x":62,"y":53,"r":"[P]"},{"x":56,"y":81.5,"r":"[ES]"},{"x":21,"y":75,"r":"[E]"}],e:'[S] cai, [P] sobe, [ES] fica constante no estado estacionário.'},
{id:'a6i20',t:'match',s:37,view:[20,22,58,72],masks:[[48,33,8,6],[34,59,8,6],[30,86,6,6]],pts:[{x:52,y:37,r:'Vmáx'},{x:30,y:62,r:'½ Vmáx'},{x:31,y:86,r:'Km'}],e:'Km é a [S] que dá metade da velocidade máxima.'},
{id:'a6i21',t:'match',s:38,view:[14,18,74,74],masks:[[16,21,31,9],[62,36,25,6]],pts:[{x:23,y:72,r:'Sítios ativos livres: V₀ cresce linearmente'},{x:52,y:55,r:'Enzima saturada com S: V₀ ≈ Vmáx'}],e:'Efeito da [S] na velocidade.'},
{id:'a6i22',t:'match',s:40,view:[12,49,48,22],masks:[[23,53,6,6],[23,61,7,6],[39,53,6,6]],pts:[{x:26,y:56,r:'k₁: formação de ES'},{x:26,y:64,r:'k₋₁: dissociação de ES'},{x:42,y:56,r:'k₂: formação de P'}],e:'Etapa 1 reversível (k₁, k₋₁); etapa 2 (k₂).'},
{id:'a6i23',s:41,q:'Se V₀ = Vmáx/2, a que o Km é igual (parte escondida)?',view:[14,14,72,64],masks:[[50,65,10,8]],box:[50,65,10,8],r:'Km = [S]',alts:['Km = Vmáx','Km = 2[S]','Km = k₁'],ac:['[s]','s','km = [s]','concentracao de substrato'],e:'Substituindo Km por [S] na equação, V₀ = Vmáx/2.'},
{id:'a6i24',s:42,q:'Qual substrato da hexoquinase (cérebro) tem Km = 0,05 mM, a maior afinidade?',view:[18,36,64,56],masks:[[46,79,12,5]],box:[46,79,12,5],r:'D-glicose',alts:['ATP','H₂O₂','Glicose-6-fosfato'],ac:['glicose','d glicose'],e:'↓ Km = ↑ afinidade (se k₂ ≪ k₋₁).'},
{id:'a6i25',s:44,q:'Que tipo de inibição está representado?',view:[17,14,72,84],masks:[[37,16,28,6]],box:[48,30,38,50],r:'Competitiva',alts:['Incompetitiva','Irreversível','Alostérica positiva'],ac:['competitiva'],e:'O inibidor ocupa o sítio ativo da enzima livre (EI): Vmáx igual, Km ↑.'},
{id:'a6i26',s:45,q:'Que tipo de inibição está representado (formação de ESI)?',view:[17,9,70,89],masks:[[36,10,31,8]],box:[36,56,8,7],r:'Incompetitiva',alts:['Competitiva','Irreversível','Feedback'],ac:['incompetitiva'],e:'O inibidor liga-se só ao ES: Vmáx ↓ e Km ↓.'},
{id:'a6i27',s:46,q:'Qual enzima é inativada irreversivelmente pelo DIFP?',view:[18,18,70,78],masks:[[47,56,10,7]],box:[46,23,13,42],r:'Acetilcolinesterase',alts:['Ciclooxigenase','Tripsina','Hexoquinase'],ac:['acetilcolinesterase'],e:'O DIFP liga-se covalentemente à serina do sítio ativo.'},
{id:'a6i28',s:47,q:'Que fármaco inativa irreversivelmente a ciclooxigenase, transferindo um acetil?',view:[16,24,72,42],masks:[[21,52,10,5],[24,56,62,5]],box:[22,32,14,20],r:'Ácido acetilsalicílico (aspirina)',alts:['Paracetamol','DIFP','Penicilina'],ac:['aspirina','acido acetilsalicilico','aas'],e:'Cicloxigenase ativa → inativa; sobra salicilato.'},
{id:'a6i29',t:'match',s:48,view:[17,40,72,60],masks:[[27,92,15,7],[56,92,26,7]],pts:[{x:24,y:47,r:'Pepsina: pH ótimo ácido (~1,6)'},{x:70,y:53,r:'Glicose-6-fosfatase: pH ótimo ~7,8'}],e:'Cada enzima tem seu pH ótimo.'},
{id:'a6i30',s:49,q:'Por que a velocidade cai no trecho marcado, logo após o pico?',view:[27,40,52,58],masks:[],mk:[45.2,72.5],r:'A enzima é desnaturada pelo calor',alts:['Aumentam as colisões','O substrato acabou','Atingiu-se o equilíbrio'],ac:['desnaturacao','desnaturada'],e:'Acima da temperatura ótima, a enzima perde a estrutura.'},
{id:'a6i31',t:'match',s:52,view:[26,6,50,90],masks:[[52,10,21,14]],pts:[{x:36,y:28,r:'Sítio catalítico (C)'},{x:45,y:28,r:'Sítio regulatório (R)'},{x:30,y:57,r:'Substrato (S)'},{x:49,y:57,r:'Modulador positivo (M)'}],e:'O modulador no sítio R ativa a enzima, que então liga S.'},
{id:'a6i32',s:53,q:'Que tipo de regulação ocorre quando a L-isoleucina inibe a treonina desidratase?',view:[60,4,32,96],masks:[[68,90,17,9]],box:[66,8,19,82],r:'Inibição por retroalimentação (feedback)',alts:['Inibição competitiva pelo substrato','Modificação covalente','Ativação de zimogênio'],ac:['retroalimentacao','feedback','retrocontrole'],e:'O produto final da via inibe a primeira enzima.'},
{id:'a6i33',t:'match',s:54,view:[30,14,58,86],masks:[[56,32,13,7],[58,53,10,7],[31,54,11,7],[56,87,12,9]],pts:[{x:50,y:35,r:'Fosforilase b (menos ativa)'},{x:49,y:90,r:'Fosforilase a (ativa, fosforilada)'},{x:57,y:60,r:'Fosforilase quinase (+ P)'},{x:43,y:60,r:'Fosforilase fosfatase (− P)'}],e:'Regulação por modificação covalente (fosforilação).'},
{id:'a6i34',s:55,q:'Qual protease ativa o tripsinogênio, removendo Val–(Asp)₄–Lys?',view:[20,40,60,60],masks:[[48,62,17,6]],box:[47,61,18,8],r:'Enteropeptidase',alts:['Pepsina','Quimotripsina','Fosforilase quinase'],ac:['enteropeptidase'],e:'A Ile7 vira o novo N-terminal da tripsina ativa.'},
{id:'a6i35',s:56,q:'Qual enzima ativa o quimotripsinogênio (seta de cima)?',view:[30,0,56,100],masks:[[48,22,10,5]],box:[46,20,14,9],r:'Tripsina',alts:['Enteropeptidase','Pepsina','Quimotripsina'],ac:['tripsina'],e:'Corta entre Arg15 e Ile16.'}
],
/* =================================================================== FLASHCARDS */
flash:[
{id:'a6f1',v:'a6v1',f:'Catálise',b:'Acelerar reações químicas; ocorre no sítio catalítico (microambiente químico).'},
{id:'a6f2',v:'a6v1',f:'Enovelamento',b:'Descida no funil de energia livre de Gibbs até conformações de maior estabilidade; depende do ambiente.'},
{id:'a6f3',v:'a6v1',f:'Dinâmica conformacional',b:'Proteínas são flexíveis; ex.: a hexoquinase se fecha ao ligar o substrato.'},
{id:'a6f4',v:'a6v1',f:'Ciclo catalítico',b:'S liga-se reversivelmente → complexo ES → produtos liberados; enzima volta ao início.'},
{id:'a6f5',v:'a6v2',f:'Quimotripsina',b:'Ser195 (OH ativado por uma base) ataca a carbonila da ligação peptídica.'},
{id:'a6f6',v:'a6v2',f:'Enolase',b:'2-fosfoglicerato → intermediário enólico → fosfoenolpiruvato + H₂O; 2 Mg²⁺.'},
{id:'a6f7',v:'a6v2',f:'Mg²⁺ como cofator',b:'Hexoquinase, glicose-6-fosfatase, piruvato quinase (esta também usa K⁺).'},
{id:'a6f8',v:'a6v2',f:'Zn²⁺, Ni²⁺, Se, Mo',b:'Zn²⁺: anidrase carbônica e álcool desidrogenase; Ni²⁺: urease; Se: glutationa peroxidase; Mo: dinitrogenase.'},
{id:'a6f9',v:'a6v2',f:'Fe e Cu como cofatores',b:'Cu²⁺: citocromo oxidase. Fe²⁺/Fe³⁺: citocromo oxidase, catalase, peroxidase.'},
{id:'a6f10',v:'a6v2',f:'TPP, FAD, NAD',b:'TPP: aldeídos (B1). FAD: elétrons (B2). NAD: íon hidreto (niacina).'},
{id:'a6f11',v:'a6v2',f:'CoA, PLP, B12',b:'CoA: acila (pantotênico). PLP: amino (B6). Coenzima B12: H e alquila.'},
{id:'a6f12',v:'a6v2',f:'Biocitina, THF, lipoato',b:'Biocitina: CO₂ (biotina). THF: 1C (folato). Ácido lipoico: elétrons e acila; não precisa na dieta.'},
{id:'a6f13',v:'a6v3',f:'ΔG‡',b:'Energia de ativação: barreira entre o estado fundamental e o estado de transição.'},
{id:'a6f14',v:'a6v3',f:'ΔG′° > 0 e < 0',b:'> 0: endergônica (P com mais G). < 0: exergônica (S com mais G).'},
{id:'a6f15',v:'a6v3',f:'V = k[S]',b:'k = (KT/h)·e^(−ΔG‡/RT); K: Boltzmann; h: Planck. ↓ ΔG‡ → ↑ k.'},
{id:'a6f16',v:'a6v3',f:'Complementaridade',b:'Ao substrato (chave-fechadura): não catalisa. Ao estado de transição: catalisa.'},
{id:'a6f17',v:'a6v3',f:'Especificidade',b:'Organização do sítio ativo + interações no estado de transição.'},
{id:'a6f18',v:'a6v4',f:'Hexoquinase: nomes',b:'Sistemático: ATP: D-hexose-6-fosfotransferase. Comum: hexoquinase. E.C. 2.7.1.1.'},
{id:'a6f19',v:'a6v4',f:'E.C. 2.7.1.1',b:'2 transferase · 7 fosfotransferase · 1 hidroxila receptora · 1 D-glicose.'},
{id:'a6f20',v:'a6v4',f:'Classes 1, 2, 3',b:'1 Oxirredutases (elétrons). 2 Transferases (grupos). 3 Hidrolases (hidrólise).'},
{id:'a6f21',v:'a6v4',f:'Classes 4, 5, 6',b:'4 Liases (duplas ligações). 5 Isomerases (isômeros). 6 Ligases (C–C, C–S, C–O, C–N + ATP).'},
{id:'a6f22',v:'a6v5',f:'K′eq',b:'K′eq = [P]/[S] no equilíbrio.'},
{id:'a6f23',v:'a6v5',f:'ΔG′° e K′eq',b:'ΔG′° = −RT ln K′eq (R = 8,315 J/mol·K; T = 298 K).'},
{id:'a6f24',v:'a6v5',f:'Tabela 6-4',b:'K′eq 1 → 0; 10 → −5,7; 10² → −11,4; 10³ → −17,1; 10⁻¹ → +5,7 kJ/mol.'},
{id:'a6f25',v:'a6v5',f:'ΔG′° negativo × velocidade',b:'Equilíbrio favorável não significa reação rápida.'},
{id:'a6f26',v:'a6v5',f:'Enzimas × catalisadores químicos',b:'Enzimas: água, baixa toxicidade, condições amenas, renováveis, rejeitos amenos, alta especificidade.'},
{id:'a6f27',v:'a6v5',f:'Enzima e equilíbrio',b:'Não afeta o equilíbrio; só a velocidade.'},
{id:'a6f28',v:'a6v6',f:'Estado estacionário',b:'[ES] constante com o tempo.'},
{id:'a6f29',v:'a6v6',f:'V₀ × [S]',b:'[S] baixa: aumento linear. [S] alta: saturação, V₀ → Vmáx.'},
{id:'a6f30',v:'a6v6',f:'Michaelis-Menten: etapas',b:'1: E + S ⇌ ES (k₁, k₋₁). 2: ES → E + P (k₂).'},
{id:'a6f31',v:'a6v6',f:'Equação de Michaelis-Menten',b:'V₀ = Vmáx[S]/(Km + [S]).'},
{id:'a6f32',v:'a6v6',f:'Km',b:'(k₂ + k₋₁)/k₁; = [S] quando V₀ = Vmáx/2; se k₂ ≪ k₋₁, mede afinidade (↓ Km = ↑ afinidade).'},
{id:'a6f33',v:'a6v6',f:'Valores de Km',b:'Catalase (H₂O₂) 25 mM; hexoquinase do cérebro: ATP 0,4 mM, D-glicose 0,05 mM.'},
{id:'a6f34',v:'a6v7',f:'Inibição competitiva',b:'I compete pelo sítio ativo (EI). Vmáx não altera; Km aumenta.'},
{id:'a6f35',v:'a6v7',f:'Inibição incompetitiva',b:'I liga-se só ao ES (ESI). Vmáx diminui; Km diminui.'},
{id:'a6f36',v:'a6v7',f:'DIFP',b:'Organofosforado; liga-se covalentemente à Ser da acetilcolinesterase (irreversível).'},
{id:'a6f37',v:'a6v7',f:'Aspirina',b:'Acetila a ciclooxigenase de forma irreversível.'},
{id:'a6f38',v:'a6v8',f:'pH ótimo',b:'Pepsina ~1,6 (ácido); glicose-6-fosfatase ~7,8.'},
{id:'a6f39',v:'a6v8',f:'Temperatura',b:'↑ T → ↑ V até o ótimo; acima disso, desnaturação e queda brusca.'},
{id:'a6f40',v:'a6v9',f:'Enzimas alostéricas',b:'Respondem a sinais metabólicos; oligoméricas; sítio catalítico + alostérico; curva sigmoide.'},
{id:'a6f41',v:'a6v9',f:'Feedback',b:'Produto final inibe a 1ª enzima: L-isoleucina ⊣ treonina desidratase.'},
{id:'a6f42',v:'a6v9',f:'Glicogênio fosforilase',b:'b (menos ativa) + P pela quinase (ATP) → a (ativa); a fosfatase remove P.'},
{id:'a6f43',v:'a6v9',f:'Zimogênios',b:'Pepsinogênio → pepsina (H⁺); tripsinogênio → tripsina (enteropeptidase); quimotripsinogênio → quimotripsina (tripsina).'}
],
/* =================================================================== PEGA-RATÃO */
pega:[
{t:'Enzima não altera o equilíbrio',d:'Só faz chegar ao equilíbrio mais rápido. K′eq e ΔG′° continuam iguais.'},
{t:'ΔG′° negativo ≠ reação rápida',d:'ΔG′° é termodinâmica (equilíbrio). Velocidade depende de ΔG‡.'},
{t:'Complementar ao estado de transição, não ao substrato',d:'Chave-fechadura perfeita estabilizaria demais o ES e aumentaria a barreira.'},
{t:'Km baixo = afinidade ALTA',d:'Precisa de pouco substrato para chegar a Vmáx/2 (vale quando k₂ ≪ k₋₁).'},
{t:'Km = [S] só quando V₀ = Vmáx/2',d:'Km é uma concentração (mol/L), não uma velocidade.'},
{t:'Competitiva: Vmáx NÃO muda',d:'Km aumenta. Muito substrato supera o inibidor.'},
{t:'Incompetitiva: os dois diminuem',d:'Vmáx ↓ e Km ↓; o inibidor liga-se só ao ES.'},
{t:'Hidrolase × Liase × Ligase',d:'Hidrolase usa água; liase mexe em duplas ligações; ligase une moléculas gastando ATP.'},
{t:'E.C.: o 1º dígito é a classe',d:'Hexoquinase 2.7.1.1: 2 = transferase (não é hidrolase!).'},
{t:'Fosforilase a é a fosforilada e ativa',d:'A forma b (sem P) é a menos ativa.'},
{t:'Quem ativa o tripsinogênio é a enteropeptidase',d:'E a tripsina é quem ativa o quimotripsinogênio.'},
{t:'Lipoato não precisa vir da dieta',d:'As outras coenzimas da tabela têm precursor dietético (vitaminas).'}
],
chave:['Enzimas: principalmente proteínas; catálise no sítio catalítico; ciclo S → ES → P.','Cofatores: Mg²⁺ (hexoquinase, PK), Zn²⁺ (anidrase carbônica), Fe (catalase), Ni²⁺ (urease), Se (glutationa peroxidase).','Coenzimas: TPP (B1), FAD (B2, elétrons), NAD (niacina, hidreto), CoA (acila), PLP (B6, amino), biocitina (CO₂), THF (1C).','ΔG‡ = barreira; enzima diminui ΔG‡ e não muda ΔG′° nem o equilíbrio.','V = k[S]; k = (KT/h)·e^(−ΔG‡/RT).','Enzima complementar ao estado de transição → catálise e especificidade.','E.C. 2.7.1.1 (hexoquinase); 6 classes: oxirredutases, transferases, hidrolases, liases, isomerases, ligases.','K′eq = [P]/[S]; ΔG′° = −RT ln K′eq; ΔG′° negativo ≠ rápido.','V₀ = Vmáx[S]/(Km + [S]); Km = [S] em Vmáx/2; ↓ Km = ↑ afinidade.','Competitiva: Vmáx =, Km ↑. Incompetitiva: Vmáx ↓, Km ↓. Irreversíveis: DIFP, aspirina.','pH ótimo (pepsina ácido; G6Pase ~7,8); temperatura ótima, depois desnaturação.','Regulação: alostérica (sigmoide, feedback), modificação covalente (fosforilase), zimogênios.'],
resumo:'<h3>1. Estrutura e catálise</h3><ul><li>Enzimas são principalmente proteínas: enovelamento no funil de energia (conformação mais estável, depende do ambiente) e <b>dinâmica conformacional</b> (hexoquinase fecha ao ligar o substrato).</li><li><b>Catálise</b> = acelerar reações; <b>sítio catalítico</b> = microambiente químico. Ciclo: S liga-se reversivelmente → complexo ES → produtos.</li><li>Exemplos: quimotripsina (Ser195 ataca a ligação peptídica); enolase (2-fosfoglicerato → fosfoenolpiruvato, com Mg²⁺).</li></ul><h3>2. Cofatores e coenzimas</h3><ul><li>Inorgânicos: Cu²⁺ (citocromo oxidase); Fe (citocromo oxidase, catalase, peroxidase); K⁺ (piruvato quinase); <b>Mg²⁺</b> (hexoquinase, G6Pase, piruvato quinase); Mn²⁺ (arginase); Mo (dinitrogenase); Ni²⁺ (urease); Se (glutationa peroxidase); Zn²⁺ (anidrase carbônica, álcool desidrogenase).</li><li>Coenzimas: TPP (aldeídos, B1); <b>FAD</b> (elétrons, B2); <b>NAD</b> (hidreto, niacina); <b>CoA</b> (acila, pantotênico); PLP (amino, B6); B12 (H e alquila); biocitina (CO₂, biotina); THF (1C, folato); lipoato (não precisa na dieta).</li></ul><h3>3. Termodinâmica</h3><ul><li><b>ΔG‡</b> = energia de ativação (barreira até o estado de transição ‡). ΔG′° > 0 endergônica; < 0 exergônica.</li><li><b>V = k[S]</b>; k = (KT/h)·e^(−ΔG‡/RT). A enzima <b>diminui ΔG‡</b>, não muda ΔG′°.</li><li>Enzima complementar ao <b>estado de transição</b> (não ao substrato): interações máximas no ‡ → catálise e <b>especificidade</b>.</li><li><b>K′eq = [P]/[S]</b>; <b>ΔG′° = −RT ln K′eq</b> (R = 8,315 J/mol·K; T = 298 K). K′eq = 1 → 0; cada ×10 ≈ −5,7 kJ/mol. ΔG′° negativo ≠ reação rápida.</li></ul><h3>4. Nomenclatura</h3><ul><li>Hexoquinase = ATP: D-hexose-6-fosfotransferase; <b>E.C. 2.7.1.1</b> (transferase, fosfotransferase, hidroxila, D-glicose).</li><li>Classes: 1 oxirredutases, 2 transferases, 3 hidrolases, 4 liases, 5 isomerases, 6 ligases.</li><li>Enzimas × catalisadores químicos: água, baixa toxicidade, condições amenas, renováveis, alta especificidade.</li></ul><h3>5. Cinética</h3><ul><li>E + S ⇌ ES → E + P; estado estacionário: [ES] constante. V₀ = velocidade inicial.</li><li>[S] baixa: aumento linear; [S] alta: saturação → Vmáx.</li><li><b>V₀ = Vmáx[S]/(Km + [S])</b>; Km = (k₂ + k₋₁)/k₁; <b>V₀ = Vmáx/2 → Km = [S]</b>; se k₂ ≪ k₋₁, ↓ Km = ↑ afinidade (hexoquinase: glicose 0,05 mM; ATP 0,4 mM).</li></ul><h3>6. Inibição</h3><ul><li><b>Competitiva</b>: I no sítio ativo da E livre (EI); Vmáx não altera, <b>Km ↑</b>.</li><li><b>Incompetitiva</b>: I só no ES (ESI); <b>Vmáx ↓ e Km ↓</b>.</li><li><b>Irreversíveis</b>: DIFP (Ser da acetilcolinesterase; organofosforado); aspirina (acetila a ciclooxigenase).</li></ul><h3>7. pH, temperatura e regulação</h3><ul><li>pH ótimo: pepsina ~1,6; glicose-6-fosfatase ~7,8. Temperatura: sobe até o ótimo; depois desnaturação.</li><li><b>Alostéricas</b>: sinais metabólicos, reações irreversíveis, oligoméricas, sítio C + R, moduladores ±, curva sigmoide (K₀,₅). <b>Feedback</b>: L-isoleucina ⊣ treonina desidratase.</li><li><b>Modificação covalente</b>: fosforilase b + P (quinase, ATP) → a (ativa); fosfatase reverte.</li><li><b>Zimogênios</b>: pepsinogênio → pepsina (H⁺/pepsina); tripsinogênio → tripsina (enteropeptidase); quimotripsinogênio → quimotripsina (tripsina).</li></ul>'
});
