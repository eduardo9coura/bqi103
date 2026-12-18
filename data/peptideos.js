/* =========================================================================
   Parte 2-D · LIGAÇÃO PEPTÍDICA (Aula 4, slides 41–47; base: s4–6, s31, s38)
   3 vídeos, Oficina "Monte o Peptídeo", "Ache o erro" e questões q.pep.
   ========================================================================= */
(function(){
var B=window.BQI;B.modulos=B.modulos||[];
function R(ref,o){o=o||{};o.r=ref;return o;}
function T(t,k){return [t,null,k==null?-1:k];}

/* ---------------- Oficina: aminoácidos disponíveis (Aula 4, s13–21) ---------------- */
B.pep={
aa:[
 {k:'G',c:'Gly',n:'glicina',il:'glicil',R:'H',cl:'apolar',ion:null},
 {k:'A',c:'Ala',n:'alanina',il:'alanil',R:'CH₃',cl:'apolar',ion:null},
 {k:'V',c:'Val',n:'valina',il:'valil',R:'CH(CH₃)₂',cl:'apolar',ion:null},
 {k:'L',c:'Leu',n:'leucina',il:'leucil',R:'CH₂–CH(CH₃)₂',cl:'apolar',ion:null},
 {k:'F',c:'Phe',n:'fenilalanina',il:'fenilalanil',R:'CH₂–C₆H₅',cl:'arom',ion:null},
 {k:'Y',c:'Tyr',n:'tirosina',il:'tirosil',R:'CH₂–C₆H₄–OH',cl:'arom',ion:'OH (pKR 10,07)',q:0},
 {k:'S',c:'Ser',n:'serina',il:'seril',R:'CH₂–OH',cl:'polar',ion:null},
 {k:'C',c:'Cys',n:'cisteína',il:'cisteinil',R:'CH₂–SH',cl:'polar',ion:'SH',q:0},
 {k:'D',c:'Asp',n:'aspartato',il:'aspartil',R:'CH₂–COO⁻',cl:'neg',ion:'COO⁻ do R',q:-1,side:'carboxila'},
 {k:'E',c:'Glu',n:'glutamato',il:'glutamil',R:'CH₂–CH₂–COO⁻',cl:'neg',ion:'COO⁻ do R',q:-1,side:'carboxila'},
 {k:'K',c:'Lys',n:'lisina',il:'lisil',R:'(CH₂)₄–NH₃⁺',cl:'pos',ion:'ε-NH₃⁺ do R',q:1,side:'amino'}
],
exemplos:[['S','G','Y','A','L','Ser–Gly–Tyr–Ala–Leu (slide 44: só cabem 4 na oficina, monte SGYA)'],['A','E','G','K','Ala–Glu–Gly–Lys (slide 42)']],
erros:[
 {id:'e1',t:'Asp–Gly',dese:'<span class="pgN">H₃N⁺</span>–CαH(<span class="pgBad">CH₂–CO–NH</span>–CαH₂–COO⁻)–COO⁻',txt:'A glicina foi ligada ao –COO⁻ da <b>cadeia lateral</b> do aspartato; a α-carboxila do Asp ficou livre.',r:0,
  ops:['A ligação foi feita pela cadeia lateral do Asp (deveria ser a α-carboxila)','Faltou liberar a água','N-terminal e C-terminal estão invertidos','Está correto'],
  e:'A ligação peptídica une a <b>α-carboxila</b> de um aminoácido ao <b>α-amino</b> do seguinte (slide 41). O COO⁻ do R do Asp continua livre e ionizável (slide 42).'},
 {id:'e2',t:'Gly–Lys',dese:'<span class="pgN">H₃N⁺</span>–CαH₂–<span class="pgBad">CO–NH–(CH₂)₄</span>–CαH(NH₃⁺)–COO⁻',txt:'A glicina foi ligada ao <b>ε-amino</b> da cadeia lateral da lisina; o α-amino da Lys ficou livre.',r:0,
  ops:['A ligação foi feita pelo ε-amino do R da Lys (deveria ser o α-amino)','A Gly deveria doar o grupo amino','Faltou liberar a água','Está correto'],
  e:'Em um peptídeo só o α-amino do primeiro resíduo fica livre (slide 44); o ε-NH₃⁺ da Lys é cadeia lateral e continua livre (slide 42).'},
 {id:'e3',t:'Ala + Gly',dese:'Ala + Gly → Ala–Gly &nbsp;&nbsp;<span class="pgBad">(nada mais é formado)</span>',txt:'A equação mostra a formação do dipeptídeo sem nenhum outro produto.',r:1,
  ops:['O nome deveria ser Gly–Ala','Faltou a H₂O liberada na condensação','A ligação deveria ser pelo R','Está correto'],
  e:'A ligação peptídica é uma condensação: sai <b>1 H₂O</b> por ligação (slide 41).'},
 {id:'e4',t:'Tripeptídeo',dese:'<span class="pgN">H₃N⁺</span>–Ser–Gly–Tyr–<span class="pgC">COO⁻</span> &nbsp; escrito como <span class="pgBad">Tyr–Gly–Ser</span>',txt:'O peptídeo foi desenhado com a serina no N-terminal, mas o nome foi lido a partir do C-terminal.',r:2,
  ops:['Faltou liberar a água','Há uma ligação pela cadeia lateral','Inverteu N/C: a sequência se escreve do N-terminal para o C-terminal (Ser–Gly–Tyr)','Está correto'],
  e:'Convenção: escreve-se da extremidade <b>aminoterminal</b> (à esquerda) para a <b>carboxiterminal</b> (slide 44: Ser–Gly–Tyr–Ala–Leu).'},
 {id:'e5',t:'Contagem',dese:'Pentapeptídeo Ser–Gly–Tyr–Ala–Leu: <span class="pgBad">5 ligações peptídicas e 5 H₂O</span>',txt:'Alguém contou uma ligação para cada aminoácido.',r:1,
  ops:['Está correto','São n − 1 = 4 ligações e 4 H₂O','São 6 ligações (uma em cada ponta)','São 4 ligações, mas 5 H₂O'],
  e:'n aminoácidos → <b>n − 1</b> ligações peptídicas e <b>n − 1</b> moléculas de água (slide 44: 4 ligações destacadas).'},
 {id:'e6',t:'Rotação',dese:'"A ligação C–N peptídica gira livremente; por isso a proteína pode assumir qualquer forma."',txt:'Afirmação de um colega.',r:2,
  ops:['Está correto','Quem não gira é o carbono α','A ligação C–N é rígida e planar (caráter de dupla); as rotações ocorrem no Cα (φ e ψ)','A ligação peptídica é uma ligação iônica'],
  e:'Ressonância → caráter de ligação dupla (slide 47); átomos no mesmo plano, rotações só em torno das ligações do Cα: φ e ψ (slide 43); ligações rígidas limitam as conformações (slide 46).'},
 {id:'e7',t:'Ala–Ser',dese:'<span class="pgN">H₃N⁺</span>–CαH(CH₃)–CO–NH–CαH(CH₂OH)–<span class="pgC">COO⁻</span> &nbsp;+&nbsp; H₂O',txt:'Dipeptídeo alanil-serina montado pela oficina.',r:3,
  ops:['A ligação foi feita pelo OH da serina','Faltou a água','N/C invertidos','Está correto'],
  e:'α-carboxila da Ala + α-amino da Ser → CO–NH + H₂O; N-terminal Ala, C-terminal Ser. Tudo certo!'}
]
};

/* ---------------- 3 vídeos ---------------- */
var V=[];
V.push({id:'pv1',provas:[1],titulo:'⛓️ Peptídeo 1 · As peças: Cα, α-amino, α-carboxila, H e R',slides:'Aula 4, slides 4–6, 31, 32 e 38',
liga:[['a4','Estrutura dos aminoácidos e zwitterion']],
resumo:'Todo aminoácido tem um <b>carbono α</b> ligado a quatro grupos: <b>α-amino</b> (H₃N⁺), <b>α-carboxila</b> (COO⁻), <b>H</b> e o <b>grupo R</b> (cadeia lateral) (slide 4). Em pH neutro, aminoácidos sem R ionizável estão na forma <b>zwitteriônica</b> (íon dipolar), que pode agir como ácido ou base (slide 31). O pI é o pH em que a carga líquida é zero (slide 38). Para a ligação peptídica só importam o α-amino e a α-carboxila; o R fica de fora e define as propriedades do peptídeo.',
mapa:{c:'Peças do aminoácido',r:[['Carbono α',['4 ligantes','Quiral (exceto Gly)']],['Grupos α',['α-amino (H₃N⁺)','α-carboxila (COO⁻)']],['R',['Cadeia lateral','Não participa da ligação']],['pH',['Zwitterion em pH neutro','pI: carga líquida zero']]]},
cenas:[
{card:{tag:'Peptídeo 1 · Aula 4',t:'Antes de ligar, conheça as peças',cols:[['Os quatro ligantes do Cα',[['α-amino: H₃N⁺',0],['α-carboxila: COO⁻',1],['H',2],['R: a cadeia lateral',3]]],['Na ligação peptídica',[['Participam: α-carboxila + α-amino',4],['O R fica de fora',5]]]],foot:'Guarde: a ligação é sempre feita pelos grupos α.'},
 pts:['α-amino','α-carboxila','H','R','Quem participa','R fica de fora'],
 f:[T('Para montar um peptídeo, primeiro conheça as peças de cada aminoácido.',-1),T('No carbono alfa estão: o grupo alfa-amino,',0),T('o grupo alfa-carboxila,',1),T('um hidrogênio,',2),T('e o grupo R, a cadeia lateral, que muda de aminoácido para aminoácido.',3),T('Na ligação peptídica, só participam a alfa-carboxila de um e o alfa-amino do outro.',4),T('O grupo R fica de fora: ele não forma a ligação, mas dá as propriedades ao peptídeo.',5)]},
R('a4v1#1'),R('a4v1#2'),R('a4v1#3'),R('a4v4#0'),R('a4v4#1'),R('a4v5#1'),
{card:{tag:'Pega-ratão',tone:'bad',t:'Qual amino e qual carboxila?',bul:[['Lisina tem dois grupos amino: α-amino e ε-amino (no R)',0],['Aspartato e glutamato têm duas carboxilas: α e a do R',1],['Na ligação peptídica: SEMPRE os grupos α',2],['Os grupos do R continuam livres e ionizáveis no peptídeo',3]]},
 pts:['Lys: α e ε','Asp/Glu: α e R','Sempre os α','R continua ionizável'],
 f:[T('O pega-ratão clássico.',-1),T('A lisina tem dois grupos amino: o alfa e o épsilon, que está no R.',0),T('Aspartato e glutamato têm duas carboxilas: a alfa e a do R.',1),T('Na ligação peptídica, use sempre os grupos alfa.',2),T('Os grupos do R continuam livres e ionizáveis dentro do peptídeo.',3)]},
{card:{tag:'Resumo · peptídeo 1',t:'As peças',bul:[['Cα: α-amino, α-carboxila, H e R — slide 4',0],['Cα quiral, exceto na glicina — slide 6',1],['pH neutro: zwitterion (íon dipolar) — slide 31',2],['pI: carga líquida zero — slide 38',3],['Ligação peptídica usa só os grupos α',4]]},
 pts:['Cα','Quiral','Zwitterion','pI','Grupos α'],
 f:[T('Resumo. O carbono alfa carrega o amino, a carboxila, o hidrogênio e o grupo R.',0),T('Ele é quiral em todos os aminoácidos, menos na glicina.',1),T('Em pH neutro, predomina o zwitterion.',2),T('O ponto isoelétrico é o pH de carga líquida zero.',3),T('E a ligação peptídica usa só os grupos alfa.',4)]}
]});

V.push({id:'pv2',provas:[1],titulo:'⛓️ Peptídeo 2 · A ligação: n − 1 ligações e n − 1 H₂O',slides:'Aula 4, slides 41, 42 e 44',
liga:[['a4','Ligação peptídica e peptídeos'],['a1','Condensação também na ligação glicosídica'],['a2','Condensação também na ligação éster do TAG']],
resumo:'A <b>α-carboxila</b> de um aminoácido reage com o <b>α-amino</b> do seguinte: forma-se a ligação <b>CO–NH</b> e sai <b>uma água</b> (condensação, slide 41). Com <b>n</b> aminoácidos há <b>n − 1</b> ligações e <b>n − 1</b> H₂O liberadas (ex.: Ser–Gly–Tyr–Ala–Leu, 5 resíduos → 4 ligações, slide 44). Oligopeptídeos, polipeptídeos (< 10.000 Da) e proteínas (slide 42). Em pH fisiológico os grupos livres estão ionizados (slide 41).',
mapa:{c:'A ligação',r:[['Reação',['α-COOH + α-NH₂ → CO–NH','Sai 1 H₂O']],['Contagem',['n − 1 ligações','n − 1 H₂O']],['Tamanho',['Oligo','Poli (< 10.000 Da)','Proteínas']]]},
cenas:[
{card:{tag:'Peptídeo 2 · Aula 4',t:'A ligação peptídica é uma condensação',flow:[['α-carboxila (–COOH)',0],['+ α-amino (H–N)',1],['–CO–NH– (ligação peptídica)',2],['+ H₂O',3]]},
 pts:['α-carboxila','α-amino','Ligação CO–NH','Sai água'],
 f:[T('Agora vamos ligar as peças.',-1),T('A alfa-carboxila do primeiro aminoácido perde o OH,',0),T('o alfa-amino do segundo perde um H,',1),T('carbono e nitrogênio se unem: essa é a ligação peptídica,',2),T('e o OH com o H saem juntos como uma molécula de água.',3)]},
R('a4v6#0'),
{card:{tag:'Passo a passo · dipeptídeo',t:'Glicina + alanina → glicil-alanina',flow:[['Gly: H₃N⁺–CH₂–CO–OH',0],['+ Ala: H–NH–CH(CH₃)–COO⁻',1],['Gly–Ala: H₃N⁺–CH₂–CO–NH–CH(CH₃)–COO⁻',2],['+ 1 H₂O',3]],foot:'N-terminal: Gly (α-amino livre) · C-terminal: Ala (α-carboxila livre).'},
 pts:['Glicina','Alanina','Glicil-alanina','1 H₂O'],
 f:[T('Vamos montar um dipeptídeo, passo a passo.',-1),T('A glicina entra com sua alfa-carboxila: o OH vai sair.',0),T('A alanina entra com seu alfa-amino: um H vai sair.',1),T('Carbono da glicina e nitrogênio da alanina se ligam: temos a glicil-alanina.',2),T('E sai uma molécula de água. A glicina fica como N-terminal e a alanina como C-terminal.',3)]},
{card:{tag:'Passo a passo · tripeptídeo',t:'Gly–Ala + serina → Gly–Ala–Ser',flow:[['Gly–Ala (α-carboxila livre na Ala)',0],['+ Ser (α-amino)',1],['Gly–Ala–Ser',2],['+ mais 1 H₂O (total: 2)',3]],foot:'Glicil-alanil-serina: 3 aminoácidos, 2 ligações peptídicas, 2 H₂O.'},
 pts:['Gly–Ala','Serina','Gly–Ala–Ser','2 H₂O no total'],
 f:[T('Agora um tripeptídeo. O dipeptídeo glicil-alanina ainda tem a alfa-carboxila livre na alanina.',0),T('Ela reage com o alfa-amino da serina.',1),T('Forma-se a glicil-alanil-serina.',2),T('Mais uma água sai: no total, duas ligações e duas águas para três aminoácidos.',3)]},
{card:{tag:'O caminho de volta',t:'Hidrólise: a água entra',cols:[['Condensação (síntese)',[['Sai H₂O',0],['Forma –CO–NH–',1]]],['Hidrólise (quebra)',[['Entra H₂O',2],['Volta α-carboxila + α-amino',3]]]],foot:'No slide 41, a seta dupla mostra a H₂O saindo (síntese) e entrando (hidrólise).'},
 pts:['Sai água','Forma a ligação','Entra água','Separa os aminoácidos'],
 f:[T('Repare na seta dupla do slide.',-1),T('Na síntese, a água sai,',0),T('e a ligação peptídica se forma.',1),T('Na hidrólise, a água entra,',2),T('e a ligação se desfaz, devolvendo a alfa-carboxila e o alfa-amino.',3)]},
{card:{tag:'Contagem',t:'Quantas ligações? Quantas águas?',cols:[['Aminoácidos (n)',[['2 → dipeptídeo',0],['3 → tripeptídeo',1],['5 → Ser–Gly–Tyr–Ala–Leu',2]]],['Ligações = H₂O = n − 1',[['1 ligação, 1 H₂O',3],['2 ligações, 2 H₂O',4],['4 ligações, 4 H₂O',5]]]],foot:'Truque: as ligações ficam "entre" os aminoácidos, como os espaços entre os dedos.'},
 pts:['Dipeptídeo','Tripeptídeo','Pentapeptídeo','1 e 1','2 e 2','4 e 4'],
 f:[T('Uma conta que cai muito: quantas ligações e quantas águas?',-1),T('Com dois aminoácidos, temos um dipeptídeo,',0),T('com três, um tripeptídeo,',1),T('e com cinco, como serina, glicina, tirosina, alanina e leucina, um pentapeptídeo.',2),T('O dipeptídeo tem uma ligação e libera uma água.',3),T('O tripeptídeo, duas ligações e duas águas.',4),T('O pentapeptídeo, quatro ligações e quatro águas. Regra: n menos um.',5)]},
R('a4v6#3',{pre:[T('Veja no slide: cinco resíduos, quatro ligações destacadas.',-1)]}),
R('a4v6#1',{pre:[T('Quanto mais ligações, maior a cadeia. O slide dá nome a cada tamanho.',-1)],add:[T('E repare: o comportamento ácido-básico do peptídeo depende das pontas livres e dos grupos R ionizáveis.',-1)]}),
{card:{tag:'Ache o erro',tone:'warn',t:'Três erros que tiram ponto',bul:[['Ligar pela cadeia lateral (COO⁻ do Asp, ε-NH₃⁺ da Lys)',0],['Esquecer a água na equação',1],['Escrever a sequência do C para o N',2]],foot:'Treine na Oficina "Monte o Peptídeo", modo Ache o erro.'},
 pts:['Cadeia lateral','Sem água','C → N'],
 f:[T('Três erros clássicos.',-1),T('Primeiro: ligar pela cadeia lateral, usando a carboxila do aspartato ou o épsilon-amino da lisina.',0),T('Segundo: esquecer a água na equação.',1),T('Terceiro: escrever a sequência do carbóxi para o amino-terminal.',2)]},
{card:{tag:'Resumo · peptídeo 2',t:'A ligação',bul:[['α-COOH + α-NH₂ → CO–NH + H₂O (condensação) — slide 41',0],['n aminoácidos → n − 1 ligações e n − 1 H₂O',1],['Oligopeptídeos, polipeptídeos (< 10.000 Da), proteínas — slide 42',2],['Grupos livres ionizados em pH fisiológico — slide 41',3]]},
 pts:['Condensação','n − 1','Tamanhos','Ionizados'],
 f:[T('Resumo. A ligação peptídica é uma condensação entre a alfa-carboxila e o alfa-amino, com saída de água.',0),T('Com n aminoácidos, n menos um ligações e n menos uma águas.',1),T('Os peptídeos vão de oligopeptídeos a polipeptídeos e proteínas.',2),T('E, em pH fisiológico, os grupos livres estão ionizados.',3)]}
]});

V.push({id:'pv3',provas:[1],titulo:'⛓️ Peptídeo 3 · Pontas, cadeias laterais e o plano da ligação',slides:'Aula 4, slides 42–48',
liga:[['a4','Ligação peptídica, φ e ψ, níveis estruturais']],
resumo:'Num peptídeo, só o <b>α-amino do primeiro</b> (N-terminal) e a <b>α-carboxila do último</b> (C-terminal) ficam livres; a sequência se escreve do N para o C (Ser–Gly–Tyr–Ala–Leu, slide 44). Os grupos ionizáveis são as pontas e os R ionizáveis (ex.: pK₂ Ser 9,15; pKR Tyr 10,07; pK₁ Leu 2,36 — slide 45; Ala–Glu–Gly–Lys, slide 42). A ligação C–N é mais curta que numa amina simples e tem <b>caráter de dupla</b> por ressonância (Pauling e Corey, slide 47): os átomos ficam no <b>mesmo plano</b>, em <b>trans</b>, e só giram as ligações do Cα (<b>φ</b> e <b>ψ</b>, slide 43), limitadas por impedimento estérico (slide 48). Ligações rígidas limitam as conformações (slide 46).',
mapa:{c:'Pontas e plano',r:[['Pontas',['N-terminal: α-amino livre','C-terminal: α-carboxila livre']],['Ionizáveis',['Pontas + R ionizáveis','pK do slide 45']],['Plano',['Ressonância → dupla parcial','Trans; φ e ψ no Cα']]]},
cenas:[
{card:{tag:'Peptídeo 3 · Aula 4',t:'O peptídeo pronto',cols:[['Pontas',[['N-terminal: α-amino livre',0],['C-terminal: α-carboxila livre',1]]],['Ligação',[['Plana e rígida',2],['Giram só as ligações do Cα (φ, ψ)',3]]]]},
 pts:['N-terminal','C-terminal','Plana','φ e ψ'],
 f:[T('O peptídeo está pronto. O que observar nele?',-1),T('Na ponta esquerda, o alfa-amino livre: o N-terminal.',0),T('Na ponta direita, a alfa-carboxila livre: o C-terminal.',1),T('Cada ligação peptídica é plana e rígida,',2),T('e as rotações acontecem só nas ligações do carbono alfa: os ângulos fi e psi.',3)]},
R('a4v6#3'),R('a4v6#4'),R('a4v6#1',{pre:[T('Repare no comportamento ácido-básico: as pontas e os R ionizáveis.',-1)]}),R('a4v6#5'),R('a4v6#2'),R('a4v6#6'),R('a4v6#7'),
{card:{tag:'Carga do peptídeo (slide 45)',t:'Ser–Gly–Tyr–Ala–Leu em pH 7',cols:[['Grupos ionizáveis',[['α-amino da Ser (pK₂ 9,15): NH₃⁺ → +1',0],['α-carboxila da Leu (pK₁ 2,36): COO⁻ → −1',1],['OH da Tyr (pKR 10,07): ainda protonado → 0',2]]],['Conclusão',[['Carga líquida ≈ 0 em pH 7',3],['Os grupos das ligações peptídicas não contam',4]]]],foot:'Estimativa: pH abaixo do pK → grupo protonado; acima → desprotonado.'},
 pts:['Ser: +1','Leu: −1','Tyr: 0','≈ 0','Ligações não contam'],
 f:[T('Uma aplicação dos valores de pK do slide.',-1),T('Em pH sete, o alfa-amino da serina, com pK nove vírgula quinze, está protonado: carga mais um.',0),T('A alfa-carboxila da leucina, com pK dois vírgula trinta e seis, está desprotonada: menos um.',1),T('A hidroxila da tirosina, com pK dez, ainda está protonada: carga zero.',2),T('Somando, a carga líquida fica perto de zero.',3),T('E os grupos das ligações peptídicas não entram na conta.',4)]},
{card:{tag:'Resumo · peptídeo 3',t:'Pontas, cadeias laterais e plano',bul:[['Só o α-amino do 1º e a α-carboxila do último ficam livres — slide 44',0],['Sequência: do N-terminal para o C-terminal',1],['Ionizáveis: pontas + R (Tyr pKR 10,07; Ser pK₂ 9,15; Leu pK₁ 2,36) — slide 45',2],['Ressonância: C–N com caráter de dupla, planar, trans — slides 43 e 47',3],['φ e ψ no Cα; ligações rígidas limitam conformações — slides 43, 46 e 48',4]]},
 pts:['Pontas livres','N → C','Ionizáveis','Ressonância','φ e ψ'],
 f:[T('Resumo. Só o amino do primeiro e a carboxila do último ficam livres.',0),T('A sequência é escrita do N-terminal para o C-terminal.',1),T('Os grupos ionizáveis são as pontas e os grupos R ionizáveis, como a hidroxila da tirosina.',2),T('A ressonância dá caráter de dupla à ligação C–N: ela é planar, com O e H em trans.',3),T('As rotações ficam no carbono alfa, fi e psi, e a rigidez limita as conformações.',4)]}
]});

/* ---------------- Questões (q.pep) ---------------- */
var Q=[
{id:'pq1',v:'pv1',t:'mc',q:'Quais grupos participam da formação da ligação peptídica?',a:['α-carboxila de um aminoácido e α-amino do seguinte','Grupo R de um e grupo R do outro','α-amino de um e grupo R do outro','Hidrogênio do Cα e α-carboxila'],r:0,e:'Aula 4, slide 41.'},
{id:'pq2',v:'pv1',t:'vf',q:'Na lisina, o grupo ε-amino da cadeia lateral é o que normalmente forma a ligação peptídica.',r:false,e:'A ligação usa o α-amino; o ε-NH₃⁺ continua livre na cadeia lateral (slides 41–42).'},
{id:'pq3',v:'pv1',t:'vf',q:'Em pH neutro, um aminoácido sem grupo R ionizável predomina na forma zwitteriônica (íon dipolar).',r:true,e:'Aula 4, slide 31.'},
{id:'pq4',v:'pv1',t:'mc',q:'O ponto isoelétrico (pI) é:',a:['O pH em que a carga líquida é zero','O pH em que todos os grupos estão protonados','O pKa da α-carboxila','O pH fisiológico'],r:0,e:'Aula 4, slide 38.'},
{id:'pq5',v:'pv2',t:'mc',q:'Na formação de uma ligação peptídica é liberada:',a:['Uma molécula de água','Uma molécula de CO₂','Uma molécula de NH₃','Um fosfato inorgânico'],r:0,e:'Condensação (slide 41).'},
{id:'pq6',v:'pv2',t:'calc',q:'Quantas ligações peptídicas e quantas moléculas de água são formadas na síntese do pentapeptídeo Ser–Gly–Tyr–Ala–Leu?',num:4,unid:'ligações (e 4 H₂O)',passos:['Conte os aminoácidos: n = 5.','Ligações peptídicas = n − 1 = 4.','Cada ligação libera 1 H₂O → 4 H₂O.'],e:'Aula 4, slide 44.'},
{id:'pq7',v:'pv2',t:'calc',q:'Um oligopeptídeo tem 9 aminoácidos. Quantas moléculas de água foram liberadas na sua formação?',num:8,unid:'H₂O',passos:['n = 9 aminoácidos.','Cada ligação libera 1 H₂O; há n − 1 ligações.','9 − 1 = 8 H₂O.'],e:'n − 1 (slides 41 e 44).'},
{id:'pq8',v:'pv2',t:'vf',q:'Um tripeptídeo tem 3 ligações peptídicas.',r:false,e:'n − 1 = 2 ligações.'},
{id:'pq9',v:'pv2',t:'mc',q:'Polipeptídeos, segundo o slide, têm massa:',a:['< 10.000 Da','> 100.000 Da','Exatamente 10 aminoácidos','Sempre mais de uma cadeia'],r:0,e:'Aula 4, slide 42.'},
{id:'pq10',v:'pv3',t:'mc',q:'No peptídeo Ser–Gly–Tyr–Ala–Leu, qual resíduo é o N-terminal?',a:['Serina','Leucina','Tirosina','Glicina'],r:0,e:'Escreve-se do N para o C (slide 44).'},
{id:'pq11',v:'pv3',t:'vf',q:'Em um peptídeo, somente o grupo amino do primeiro aminoácido e o carboxílico do último estão livres (entre os grupos α).',r:true,e:'Aula 4, slide 44.'},
{id:'pq12',v:'pv3',t:'mc',q:'No Ser–Gly–Tyr–Ala–Leu, qual grupo ionizável tem pK 10,07?',a:['OH da cadeia lateral da tirosina (pKR)','α-amino da serina','α-carboxila da leucina','Ligação peptídica Gly–Tyr'],r:0,e:'Aula 4, slide 45.'},
{id:'pq13',v:'pv3',t:'mc',q:'Por que a ligação peptídica não gira livremente?',a:['Ressonância: caráter parcial de ligação dupla C–N','Porque é uma ligação iônica','Porque o Cα é planar','Por causa das pontes dissulfeto'],r:0,e:'Pauling e Corey (slide 47).'},
{id:'pq14',v:'pv3',t:'vf',q:'As rotações da cadeia polipeptídica ocorrem em torno das ligações simples do carbono α, descritas pelos ângulos φ (phi) e ψ (psi).',r:true,e:'Aula 4, slide 43.'},
{id:'pq15',v:'pv3',t:'vf',q:'Na ligação peptídica, o oxigênio da carbonila e o hidrogênio da amida estão normalmente em conformação cis.',r:false,e:'Estão em trans (slide 43).'},
{id:'pq16',v:'pv3',t:'ab',q:'Explique por que as ligações peptídicas limitam o número de conformações possíveis de uma proteína.',g:'A ligação C–N tem <b>caráter de dupla</b> por ressonância (slide 47) → é <b>rígida e planar</b>, com O e H em trans (slide 43). Só giram as ligações do Cα (<b>φ e ψ</b>), ainda limitadas por impedimento estérico (slide 48). Por isso há menos conformações possíveis (slide 46).',e:'Aula 4, slides 43, 46–48.'},
{id:'pq17',v:'pv3',t:'mc',q:'No peptídeo Ala–Glu–Gly–Lys, quais grupos das cadeias laterais são ionizáveis?',a:['COO⁻ do Glu e NH₃⁺ (ε) da Lys','CH₃ da Ala e H da Gly','Os N das ligações peptídicas','Nenhum: só as pontas são ionizáveis'],r:0,e:'Aula 4, slide 42 (comportamento ácido-básico).'}
];
/* Identificação por imagem (slides da Aula 4) */
var IDS=[
{id:'pi1',img:'img/a4/s-41.jpg',s:41,q:'Que molécula sai (e entra, na hidrólise) nas setas destacadas?',view:[2,18,50,72],masks:[[17,50,8,6],[30,49,8,6]],box:[15,46,23,12],r:'Água (H₂O)',alts:['CO₂','NH₃','Fosfato inorgânico'],ac:['agua','h2o','h₂o'],e:'Condensação: sai 1 H₂O por ligação peptídica (slide 41).'},
{id:'pi2',img:'img/a4/s-41.jpg',s:41,q:'Em pH fisiológico, qual é a forma do aminoácido no círculo verde?',view:[52,30,46,48],masks:[[80,68.5,16,4],[57,68.5,13,4]],box:[78,48,19,28],r:'Forma zwitteriônica (íon dipolar)',alts:['Forma não iônica','Forma totalmente protonada (+1)','Forma totalmente desprotonada (−1)'],ac:['zwitterionica','zwitterion','ion dipolar'],e:'Em pH fisiológico: H₃N⁺ e COO⁻ (slides 31 e 41).'},
{id:'pi3',img:'img/a4/s-42.jpg',s:42,q:'O grupo circulado no resíduo de Glu é:',view:[54,10,46,88],masks:[],box:[80,35,9,9],r:'Carboxila da cadeia lateral (R), ionizável',alts:['α-carboxila livre do C-terminal','O N da ligação peptídica','α-amino livre do N-terminal'],ac:['carboxila do r','cadeia lateral','coo do r'],e:'Comportamento ácido-básico do peptídeo: os R ionizáveis contam (slide 42).'},
{id:'pi4',img:'img/a4/s-42.jpg',s:42,q:'O grupo circulado no topo (resíduo de Ala) é:',view:[54,10,46,88],masks:[],box:[64,12,8,8],r:'α-amino livre (N-terminal)',alts:['ε-amino da lisina','N de uma ligação peptídica','Grupo R da alanina'],ac:['alfa amino','n terminal','amino terminal'],e:'Alanil-glutamil-glicil-lisina: Ala é o N-terminal (slide 42).'},
{id:'pi5',img:'img/a4/s-44.jpg',s:44,q:'Quantas ligações peptídicas estão destacadas neste pentapeptídeo?',view:[40,10,60,90],masks:[],box:[50,46,33,20],r:'4 (n − 1)',alts:['5','3','6'],ac:['4','quatro'],e:'5 resíduos → 4 ligações peptídicas (slide 44).'},
{id:'pi6',img:'img/a4/s-46.jpg',s:46,q:'O que está circulado em vermelho na cadeia principal?',view:[2,10,96,82],masks:[[37,57,11,7],[61,57,16,4.5]],box:[34,39.5,28,8],r:'Ligações peptídicas',alts:['Pontes dissulfeto','Ligações de hidrogênio','Carbonos α'],ac:['ligacoes peptidicas','ligacao peptidica','peptidica'],e:'Cadeia principal: N–Cα–C repetidos, unidos por ligações peptídicas (slide 46).'},
{id:'pi7',img:'img/a4/s-46.jpg',s:46,q:'O que as regiões coloridas (azul, amarelo, verde) representam?',view:[2,10,96,82],masks:[[51,24.5,9,7],[36,72,13,5]],box:[37,10,34,21],r:'Cadeias laterais (grupos R)',alts:['Extremidades N- e C-terminal','Ligações peptídicas','Planos peptídicos'],ac:['cadeias laterais','grupos r','grupo r'],e:'Cadeias laterais saem do Cα; a interação entre elas também limita as conformações (slide 46).'}
];
Q.forEach(function(q){q.pep=true;});IDS.forEach(function(q){q.pep=true;q.v=q.v||'pv3';});

var F=[
{id:'pf1',v:'pv1',f:'Grupos que formam a ligação peptídica',b:'α-carboxila de um + α-amino do seguinte (o R fica de fora).'},
{id:'pf2',v:'pv2',f:'n aminoácidos → quantas ligações e quantas H₂O?',b:'n − 1 ligações e n − 1 H₂O.'},
{id:'pf3',v:'pv2',f:'Polipeptídeo: limite de massa no slide',b:'< 10.000 Da (slide 42).'},
{id:'pf4',v:'pv3',f:'Como se escreve a sequência?',b:'Do N-terminal (α-amino livre) para o C-terminal (α-carboxila livre).'},
{id:'pf5',v:'pv3',f:'Por que a ligação peptídica é rígida?',b:'Ressonância → caráter de dupla C–N; átomos no mesmo plano (Pauling e Corey).'},
{id:'pf6',v:'pv3',f:'φ e ψ',b:'Ângulos de torção em torno das ligações simples do Cα.'},
{id:'pf7',v:'pv3',f:'O e H da ligação peptídica: cis ou trans?',b:'Trans (slide 43).'}
];

B.modulos.push({id:'peptideos',titulo:'Ligação peptídica',icone:'⛓️',cor:'#0891b2',provas:[1],videos:V,questoes:Q,ids:IDS,flash:F});
})();
