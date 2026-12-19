/* =========================================================================
   Parte 2-A · CONEXÕES — "Como isso se conecta?", mapa do semestre,
   7 vídeos-ponte, 4 aulões e Questões de Conexão.
   Cenas {r:'aNvM#i'} reaproveitam cenas já verificadas das aulas
   (mesma imagem, mesmos pontos e destaques); {card} são quadros desenhados.
   ========================================================================= */
(function(){
var B=window.BQI;B.modulos=B.modulos||[];
function R(ref,o){o=o||{};o.r=ref;return o;}
function T(t,k){return [t,null,k==null?-1:k];}

/* ------------------------------------------------------------------ */
/* Vem de / Leva para — por aula                                        */
/* ------------------------------------------------------------------ */
B.conexoes={
nos:{a4:[120,82,'Aminoácidos e proteínas'],a1:[370,82,'Carboidratos'],a3:[620,82,'Nucleotídeos'],a2:[870,82,'Lipídeos'],
     a6:[120,302,'Enzimas'],a7:[370,302,'Glicólise e pentoses'],a8:[620,302,'Ciclo de Krebs'],a9:[870,302,'Cadeia e ATP-sintase'],
     a10:[245,522,'Aminoácidos e ureia'],a12:[495,522,'Gliconeogênese'],a11:[770,522,'Ácidos graxos']},
aulas:{
 a1:{vem:[['base','Primeira aula: as peças são os açúcares (aldoses, cetoses, ligações glicosídicas).']],
     leva:[['a7','Glicose → glicólise (Aula 7): 10 etapas até 2 piruvato.','a7v1'],
           ['a7','Glicogênio (α1→4 e α1→6) → glicogênio-fosforilase libera glicose-1-fosfato nas extremidades não redutoras.','a7v6'],
           ['a7','Lactose e sacarose são hidrolisadas (lactase, sacarase); galactose e frutose entram na glicólise.','a7v7'],
           ['a7','Ribose (aldopentose) → via das pentoses: glicose-6-P → ribose-5-fosfato + NADPH.','a7v9'],
           ['a12','A gliconeogênese refaz glicose a partir de lactato, glicerol e aminoácidos.','a12v1']]},
 a2:{vem:[['base','As peças são os lipídeos: ácidos graxos, TAG, fosfolipídeos, esteróis.']],
     leva:[['a11','Sais biliares (anfipáticos) emulsificam a gordura da dieta → micelas → quilomícrons.','a11v1'],
           ['a11','TAG (glicerol + 3 AG) é mobilizado pelas lipases → β-oxidação.','a11v2'],
           ['a11','Palmitato 16:0 é sintetizado pela ácido graxo sintase; dessaturases formam o oleato; LA e ALA continuam essenciais.','a11v9'],
           ['a11','Ácido fosfatídico → TAG e glicerofosfolipídeos.','a11v9'],
           ['a9','Bicamada: a membrana mitocondrial interna é impermeável a H⁺; ubiquinona é hidrofóbica e móvel na membrana.','a9v2'],
           ['a12','O glicerol do TAG vira glicose (gliconeogênese).','a12v4']]},
 a3:{vem:[['base','As peças são os nucleotídeos: base + pentose + fosfato; ATP, coenzimas e AMPc.']],
     leva:[['a6','NAD (niacina), FAD (B2) e CoA (pantotênico): coenzimas das enzimas.','a6v2'],
           ['a7','ATP gasto na fase preparatória e formado na fase de pagamento; NADH na etapa 6.','a7v5'],
           ['a8','CoA, NAD⁺ e FAD no complexo da piruvato-desidrogenase e no ciclo.','a8v2'],
           ['a9','NADH e FADH₂ doam elétrons à cadeia; a ATP-sintase forma ATP.','a9v1'],
           ['a11','AMPc como segundo mensageiro: glucagon → AMPc → PKA → mobilização de TAG.','a11v2']]},
 a4:{vem:[['base','As peças são os aminoácidos, a ligação peptídica e os níveis estruturais.']],
     leva:[['a6','Enzimas são proteínas: as cadeias laterais formam o sítio ativo (Ser195, Lys, Glu).','a6v2'],
           ['a6','Desnaturação explica o pH e a temperatura ótimos.','a6v8'],
           ['a6','Fosforilação de Ser, Thr e Tyr = modificação covalente que liga e desliga enzimas.','a6v9'],
           ['a10','Proteases hidrolisam a ligação peptídica; os aminoácidos perdem o grupo amino (transaminação).','a10v1'],
           ['a10','Essenciais da Aula 4 voltam: fenilalanina (PKU) e cadeia ramificada (músculo).','a10v7'],
           ['a12','Aminoácidos glicogênicos viram glicose.','a12v4']]},
 a6:{vem:[['a4','Enzimas são proteínas: sítio ativo, enovelamento, desnaturação.','a4v10'],
          ['a3','Coenzimas são nucleotídeos e vitaminas: NAD, FAD, CoA.','a3v9']],
     leva:[['a7','Hexocinase (Km baixo I × alto IV) e PFK-1 alostérica.','a7v3'],
           ['a8','PDH regulada por fosforilação (PDH-cinase e fosfatase).','a8v6'],
           ['a10','PLP: coenzima das aminotransferases; zimogênios na digestão.','a10v2'],
           ['a11','ACC: citrato (+), palmitoil-CoA (−), fosforilação pelo glucagon.','a11v10'],
           ['a12','PFK-2/FBPase-2, frutose-2,6-bifosfato e ciclos fúteis.','a12v6']]},
 a7:{vem:[['a1','Glicose, glicogênio, dissacarídeos e ribose.','a1v6'],
          ['a6','Cinases, isomerases, alosteria da PFK-1.','a6v9']],
     leva:[['a8','Piruvato → acetil-CoA (PDH) → ciclo do ácido cítrico.','a8v2'],
           ['a9','NADH da glicólise → cadeia pelas lançadeiras (30 ou 32 ATP).','a9v5'],
           ['a10','Piruvato + glutamato → alanina (ciclo glicose-alanina).','a10v3'],
           ['a11','Piruvato → acetil-CoA → citrato (síntese de AG); DHAP → glicerol-3-P; pentoses → NADPH.','a11v7'],
           ['a12','Gliconeogênese: 7 reações comuns, 3 contornos e regulação recíproca.','a12v1']]},
 a8:{vem:[['a7','Piruvato da glicólise.','a7v8'],
          ['a3','CoA, NAD⁺, FAD (nucleotídeos e vitaminas).','a3v9']],
     leva:[['a9','3 NADH + 1 FADH₂ por volta → cadeia respiratória.','a9v1'],
           ['a10','α-cetoglutarato recebe o grupo amino; fumarato do ciclo da ureia (bicicleta de Krebs).','a10v5'],
           ['a11','Acetil-CoA da β-oxidação entra no ciclo; citrato sai para a síntese de AG.','a11v7'],
           ['a12','Oxaloacetato → PEP; piruvato-carboxilase (anaplerótica).','a12v2']]},
 a9:{vem:[['a7','NADH citosólico da glicólise (lançadeiras).','a7v5'],
          ['a8','NADH e FADH₂ da PDH e do ciclo.','a8v5'],
          ['a2','Bicamada lipídica impermeável a íons.','a2v4']],
     leva:[['a10','NADH da glutamato-desidrogenase e da bicicleta de Krebs = 2,5 ATP.','a10v5'],
           ['a11','FADH₂ e NADH da β-oxidação → 108 ATP por palmitoil-CoA.','a11v4'],
           ['a12','Lançadeira do malato leva NADH ao citosol na gliconeogênese.','a12v2']]},
 a10:{vem:[['a4','Estrutura, grupos R, essenciais e ligação peptídica.','a4v3'],
           ['a6','PLP (coenzima) e zimogênios.','a6v9'],
           ['a8','α-cetoglutarato, oxaloacetato e fumarato.','a8v5']],
      leva:[['a12','Ciclo glicose-alanina e aminoácidos glicogênicos → glicose.','a12v4'],
            ['a11','Aminoácidos cetogênicos → acetil-CoA → corpos cetônicos (HMG-CoA).','a11v6'],
            ['a9','NADH → cadeia respiratória.','a9v1']]},
 a11:{vem:[['a2','Ácidos graxos, TAG, nomenclatura, sais biliares.','a2v3'],
           ['a7','Piruvato, DHAP e NADPH (pentoses).','a7v9'],
           ['a8','Acetil-CoA e citrato.','a8v3'],
           ['a9','FADH₂ e NADH → ATP.','a9v5']],
      leva:[['a12','β-oxidação dá energia e acetil-CoA (− PDH, + piruvato-carboxilase); glicerol → glicose; acetil-CoA não vira glicose.','a12v4']]},
 a12:{vem:[['a6','Alosteria, modificação covalente e transcrição.','a6v9'],
           ['a7','As 3 reações irreversíveis da glicólise.','a7v3'],
           ['a8','Oxaloacetato e piruvato-carboxilase.','a8v5'],
           ['a10','Alanina e aminoácidos glicogênicos.','a10v3'],
           ['a11','Glicerol, acetil-CoA e a energia da β-oxidação.','a11v6']],
      leva:[['conexoes','Aulão final do semestre: tudo ligado.','cxa4']]}
},
setas:[
 {de:'a1',para:'a7',t:'Glicose e glicogênio viram combustível',d:'A glicose (aldo-hexose da Aula 1) é quebrada na glicólise; o glicogênio, ramificado em α1→4 e α1→6, é degradado pela glicogênio-fosforilase nas extremidades não redutoras, liberando glicose-1-fosfato → glicose-6-fosfato. A ribose volta na via das pentoses.',v:['cxp2','a7v6','a7v9']},
 {de:'a3',para:'a8',t:'Nucleotídeos viram coenzimas',d:'NAD⁺, FAD e coenzima A (nucleotídeos da Aula 3, derivados de vitaminas) são coenzimas do complexo da piruvato-desidrogenase e do ciclo do ácido cítrico.',v:['cxp1','a8v2']},
 {de:'a3',para:'a9',t:'NADH, FADH₂ e ATP',d:'O NADH e o FADH₂ doam elétrons para a cadeia; a ATP-sintase forma ATP, o nucleotídeo cuja ligação anidrido libera cerca de 30 kJ/mol na hidrólise.',v:['cxp1','a9v1']},
 {de:'a2',para:'a11',c:[1150,300],t:'Lipídeos da dieta e da reserva',d:'Sais biliares emulsificam a gordura; o TAG é mobilizado pelas lipases; a β-oxidação quebra os ácidos graxos (16:0, 18:1…) e a ácido graxo sintase forma o palmitato.',v:['cxp6','a11v1']},
 {de:'a2',para:'a9',t:'A membrana que segura o gradiente',d:'A bicamada lipídica é barreira para íons; a membrana mitocondrial interna, impermeável a H⁺, acumula o gradiente que move a ATP-sintase. A ubiquinona é hidrofóbica e móvel na membrana.',v:['cxp1','a9v2']},
 {de:'a4',para:'a6',t:'Enzimas são proteínas',d:'As cadeias laterais dos aminoácidos formam o sítio ativo; a estrutura terciária e a desnaturação explicam a especificidade, o pH e a temperatura ótimos.',v:['cxp1','a6v2']},
 {de:'a4',para:'a10',c:[-130,302],t:'Da proteína ao aminoácido livre',d:'As proteases hidrolisam a ligação peptídica; cada aminoácido livre perde o grupo amino (transaminação) e o esqueleto carbônico vira energia ou glicose.',v:['cxp5','a10v1']},
 {de:'a6',para:'a7',t:'Regulação na glicólise',d:'Isoenzimas da hexocinase (Km baixo × alto) e a PFK-1 alostérica (ATP e citrato inibem; AMP, ADP e F2,6BP ativam).',v:['cxp4','a7v3']},
 {de:'a6',para:'a8',c:[370,205],t:'Modificação covalente da PDH',d:'A PDH-cinase fosforila e inativa a E1; a PDH-fosfatase remove o fosfato e reativa. ATP, NADH e acetil-CoA altos inibem.',v:['cxp4','a8v6']},
 {de:'a6',para:'a10',t:'PLP e zimogênios',d:'O piridoxal-fosfato (PLP) é a coenzima das aminotransferases; as proteases digestivas são produzidas como zimogênios.',v:['cxp5','a10v2']},
 {de:'a6',para:'a12',t:'Regulação recíproca',d:'PFK-2/FBPase-2 (mesma proteína) controlam a frutose-2,6-bifosfato, que ativa a PFK-1 e inibe a FBPase-1, evitando o ciclo fútil.',v:['cxp4','a12v6']},
 {de:'a7',para:'a8',t:'Piruvato → acetil-CoA',d:'Com O₂, o piruvato entra na mitocôndria e a PDH o converte em acetil-CoA + CO₂; o acetil entra no ciclo com o oxaloacetato.',v:['cxp2','a8v2']},
 {de:'a8',para:'a9',t:'NADH e FADH₂ → cadeia',d:'Cada volta gera 3 NADH, 1 FADH₂ e 1 GTP. A succinato-desidrogenase é ao mesmo tempo etapa 6 do ciclo e complexo II da cadeia.',v:['cxp3','a9v3']},
 {de:'a7',para:'a12',t:'Mesmo caminho? Não!',d:'A gliconeogênese usa 7 reações da glicólise ao contrário e contorna as 3 irreversíveis (hexocinase, PFK-1, piruvato-cinase).',v:['cxp7','a12v1']},
 {de:'a8',para:'a12',t:'Oxaloacetato → PEP',d:'A piruvato-carboxilase forma oxaloacetato na mitocôndria; a PEP-carboxicinase o transforma em PEP. O oxaloacetato é a porta de saída do ciclo para a glicose.',v:['cxp7','a12v2']},
 {de:'a8',para:'a10',t:'α-cetoglutarato, oxaloacetato e fumarato',d:'O α-cetoglutarato recebe o grupo amino na transaminação; o oxaloacetato vira aspartato (2º N da ureia); o fumarato do ciclo da ureia volta ao ciclo de Krebs (bicicleta).',v:['cxp5','a10v5']},
 {de:'a8',para:'a11',dupla:true,t:'Acetil-CoA e citrato',d:'O acetil-CoA da β-oxidação é oxidado no ciclo; no estado alimentado, o citrato leva o acetil-CoA para o citosol e ativa a acetil-CoA-carboxilase.',v:['cxp7','a11v7']},
 {de:'a9',para:'a11',t:'108 ATP',d:'Cada volta da β-oxidação gera 1 FADH₂ (1,5 ATP) e 1 NADH (2,5 ATP); com o ciclo, um palmitoil-CoA rende 108 ATP.',v:['cxp6','a11v4']},
 {de:'a10',para:'a12',t:'Aminoácidos viram glicose',d:'Ciclo glicose-alanina: o carbono vai à glicose e o nitrogênio à ureia. Aminoácidos glicogênicos são a principal fonte de carbono da gliconeogênese.',v:['cxp5','a12v4']},
 {de:'a11',para:'a12',t:'Glicerol sim, acetil-CoA não',d:'O glicerol do TAG vira DHAP e glicose; o acetil-CoA não vira glicose (PDH irreversível). A β-oxidação fornece a energia e o acetil-CoA que ativa a piruvato-carboxilase.',v:['cxp6','a12v4']},
 {de:'a10',para:'a11',c:[507,700],t:'Cetogênicos → corpos cetônicos',d:'Aminoácidos cetogênicos formam acetil-CoA ou acetoacetil-CoA, que no fígado seguem para HMG-CoA e corpos cetônicos.',v:['cxp6','a10v6']}
]};

/* ------------------------------------------------------------------ */
/* Vídeos                                                               */
/* ------------------------------------------------------------------ */
var V=[];
/* ---------- PONTE 1 ---------- */
V.push({id:'cxp1',grupo:'ponte',provas:[1,2],titulo:'🌉 Ponte 1 · Das moléculas às vias (P1 → P2)',slides:'Aulas 1–4 → 6–9',
liga:[['a1','Glicose e glicogênio'],['a3','ATP, NAD⁺, FAD, CoA'],['a4','Aminoácidos e estrutura'],['a2','Bicamada lipídica'],['a6','Enzimas'],['a7','Glicólise'],['a8','PDH e ciclo'],['a9','Cadeia']],
resumo:'Na P1 estudamos as peças; na P2 elas entram em movimento. A <b>glicose</b> e o <b>glicogênio</b> (Aula 1) são o combustível da glicólise e da glicogênio-fosforilase (Aula 7). O <b>ATP</b> (Aula 3) é a moeda gasta e recuperada na glicólise; <b>NAD⁺, FAD e coenzima A</b> (nucleotídeos derivados de vitaminas) são as coenzimas da glicólise, do complexo da piruvato-desidrogenase e do ciclo. Os <b>aminoácidos</b> (Aula 4) formam o sítio ativo das enzimas (Ser195 da quimotripsina) e a <b>desnaturação</b> explica o pH e a temperatura ótimos (Aula 6). A <b>bicamada lipídica</b> (Aula 2) é barreira para íons: a membrana mitocondrial interna impermeável a H⁺ guarda o gradiente da ATP-sintase (Aula 9).',
mapa:{c:'P1 → P2',r:[['Carboidratos (A1)',['Glicose → glicólise','Glicogênio → fosforilase']],['Nucleotídeos (A3)',['ATP: moeda de energia','NAD⁺, FAD, CoA: coenzimas']],['Proteínas (A4)',['Sítio ativo = cadeias laterais','Desnaturação → pH e T ótimos']],['Lipídeos (A2)',['Bicamada impermeável a H⁺','Gradiente → ATP-sintase']]]},
cenas:[
{card:{tag:'Ponte 1 · P1 → P2',t:'Das moléculas às vias',sub:'Na P1 você conheceu as peças. Na P2 elas entram em movimento.',cols:[['P1 · as peças',[['Carboidratos (Aula 1)',0],['Lipídeos (Aula 2)',1],['Nucleotídeos (Aula 3)',2],['Aminoácidos e proteínas (Aula 4)',3]]],['P2 · onde reaparecem',[['Glicólise e glicogênio (Aula 7)',0],['Membrana da mitocôndria (Aula 9)',1],['ATP e coenzimas (Aulas 7 a 9)',2],['Enzimas (Aula 6)',3]]]],foot:'O professor pode perguntar a P2 usando o vocabulário da P1.'},
 pts:['Carboidratos → glicólise','Lipídeos → membrana mitocondrial','Nucleotídeos → ATP e coenzimas','Proteínas → enzimas'],
 f:[T('Esta é a ponte entre a primeira e a segunda prova. Na P1 você conheceu as peças: carboidratos, lipídeos, nucleotídeos, aminoácidos e proteínas. Na P2 essas mesmas peças entram em movimento.'),
    T('Os carboidratos viram combustível da glicólise.',0),T('Os lipídeos formam a membrana que segura o gradiente de prótons.',1),T('Os nucleotídeos viram ATP e coenzimas.',2),T('E as proteínas viram as enzimas que fazem tudo acontecer.',3)]},
R('a1v6#5',{f:[T('Primeira peça: a glicose. Na Aula 1, ela aparece guardada como glicogênio, o polissacarídeo de reserva dos animais, ramificado: ligações alfa 1-4 na cadeia e alfa 1-6 nas ramificações.',0),
  T('Guarde dois lugares: o glicogênio fica no fígado e nos músculos. Na Aula 7, é exatamente aí que ele vai ser degradado para alimentar a glicólise.',-1)]}),
R('a1v6#7',{f:[T('E por que tantas ramificações? Cada molécula com n ramificações tem n mais 1 extremidades não redutoras. Isso é Aula 1.',0),
  T('Agora a ponte: na Aula 7, a glicogênio-fosforilase ataca justamente as extremidades não redutoras. Muitas pontas significam muitos pontos de ataque ao mesmo tempo.',1)]}),
R('a7v6#2'),
R('a3v9#1',{f:[T('Segunda peça: o ATP, um nucleotídeo da Aula 3, com adenina, ribose e três fosfatos.',-1),
  T('A hidrólise da ligação anidrido libera cerca de 30 quilojoules por mol. Essa é a moeda que a glicólise gasta na fase preparatória e recupera na fase de pagamento.',1)]}),
R('a7v5#3'),
R('a3v9#2',{f:[T('Terceira peça: as coenzimas. NAD⁺, FAD e coenzima A são nucleotídeos modificados, estudados na Aula 3.',0),
  T('Na P2, elas viram transportadoras: o NAD⁺ recebe hidreto na glicólise e no ciclo, o FAD recebe elétrons na succinato-desidrogenase e a coenzima A carrega o grupo acetil.',1)]}),
R('a6v2#4'),
R('a8v2#1',{f:[T('O melhor exemplo da ponte é o complexo da piruvato-desidrogenase: cinco coenzimas trabalhando juntas, TPP, lipoato, coenzima A, FAD e NAD⁺, quatro delas derivadas de vitaminas.',-1),
  T('Ou seja: nucleotídeos e vitaminas da P1 são peças da máquina que liga a glicólise ao ciclo de Krebs.',-1)]}),
R('a4v1#1',{f:[T('Quarta peça: os aminoácidos da Aula 4. Carbono alfa, grupo amino, carboxila, hidrogênio e a cadeia lateral R.',0),
  T('São as cadeias laterais que montam o sítio ativo das enzimas. Veja um exemplo real na próxima cena.',-1)]}),
R('a6v2#1'),
R('a4v10#3',{f:[T('E tudo o que você estudou sobre estrutura terciária e desnaturação explica a Aula 6.',-1),
  T('Desnaturação é a perda de estrutura tridimensional suficiente para causar perda de função. Por isso cada enzima tem um pH ótimo e uma temperatura ótima: fora deles, ela desnatura e para.',0)]}),
R('a6v8#1'),
R('a2v4#1',{f:[T('Quinta peça: os lipídeos da Aula 2. São anfipáticos e formam a bicamada, que é barreira para moléculas polares e íons.',1),
  T('Na Aula 9, essa barreira é decisiva: a membrana mitocondrial interna é impermeável a H⁺, e é isso que permite acumular o gradiente de prótons que move a ATP-sintase.',-1)]}),
R('a9v1#2'),
{card:{tag:'Resumo da ponte 1',t:'Peça da P1 → onde ela reaparece na P2',bul:[['Glicose e glicogênio (A1) → glicólise e glicogênio-fosforilase (A7)',0],['ATP (A3) → gasto e recuperado na glicólise; formado pela ATP-sintase (A7, A9)',1],['NAD⁺, FAD, CoA (A3) → coenzimas da glicólise, da PDH e do ciclo (A7, A8)',2],['Cadeias laterais (A4) → sítio ativo; desnaturação → pH e temperatura ótimos (A6)',3],['Bicamada lipídica (A2) → membrana interna impermeável a H⁺ (A9)',4]],foot:'Se cair "explique a importância do ATP / das coenzimas / da membrana", use a peça da P1 + a função na P2.'},
 pts:['Glicose → glicólise','ATP → moeda','Coenzimas → PDH e ciclo','Aminoácidos → enzimas','Bicamada → gradiente'],
 f:[T('Resumindo a ponte. Glicose e glicogênio da Aula 1 são o combustível da glicólise.',0),T('O ATP da Aula 3 é a moeda gasta e recuperada.',1),T('NAD⁺, FAD e coenzima A são as coenzimas da glicólise, da piruvato-desidrogenase e do ciclo.',2),T('As cadeias laterais da Aula 4 formam o sítio ativo, e a desnaturação explica o pH e a temperatura ótimos.',3),T('E a bicamada da Aula 2 é a barreira que segura o gradiente de prótons da Aula 9.',4)]}
]});

/* ---------- PONTE 2 ---------- */
V.push({id:'cxp2',grupo:'ponte',provas:[2],titulo:'🌉 Ponte 2 · Glicose → glicólise → ciclo de Krebs',slides:'Aulas 7 e 8',
liga:[['a1','Glicose'],['a7','Glicólise e destinos do piruvato'],['a8','PDH e ciclo do ácido cítrico']],
resumo:'A glicose (6 C) é quebrada no <b>citosol</b> em 2 piruvato (3 C), com saldo de 2 ATP e 2 NADH. Com O₂, o piruvato entra na mitocôndria e o <b>complexo da piruvato-desidrogenase</b> o transforma em <b>acetil-CoA</b> + CO₂ (irreversível). O acetil (2 C) se junta ao oxaloacetato (4 C) formando citrato (6 C); cada volta do ciclo libera 2 CO₂ e gera 3 NADH, 1 FADH₂ e 1 GTP. Por glicose: 6 CO₂ no total (2 na PDH + 4 no ciclo). Sem O₂, o NADH não é reoxidado pela cadeia: a <b>fermentação</b> (lactato ou etanol) regenera o NAD⁺ e a glicólise continua, mas o ciclo para. Regulação que liga as duas vias: ATP, NADH e acetil-CoA altos inibem a PDH; ATP e citrato inibem a PFK-1.',
mapa:{c:'Glicólise × Krebs',r:[['Glicólise (citosol)',['Glicose → 2 piruvato','2 ATP + 2 NADH']],['A ponte: PDH',['Piruvato → acetil-CoA + CO₂','Irreversível; 5 coenzimas']],['Ciclo (matriz)',['Acetil + OAA → citrato','3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ por volta']],['Sem O₂',['Fermentação regenera NAD⁺','Ciclo para']],['Regulação',['ATP/NADH/acetil-CoA ⊣ PDH','ATP e citrato ⊣ PFK-1']]]},
cenas:[
{card:{tag:'Ponte 2 · Aula 7 → Aula 8',t:'Qual a relação da glicólise com o ciclo de Krebs?',flow:[['Glicose (6C)',0],['2 piruvato (3C) · citosol',1],['PDH → 2 acetil-CoA + 2 CO₂',2],['Ciclo · matriz → 4 CO₂',3]],bul:[['A glicólise produz o piruvato; a PDH faz a ponte; o ciclo termina a oxidação.',4]],foot:'Uma frase para a prova: a glicólise é só a primeira etapa da oxidação completa da glicose.'},
 pts:['Glicose','Piruvato (citosol)','PDH: acetil-CoA','Ciclo: CO₂','Resposta curta'],
 f:[T('Uma das perguntas favoritas: qual a relação da glicólise com o ciclo de Krebs? Vamos seguir os carbonos da glicose.',0),T('A glicólise, no citosol, quebra a glicose em dois piruvatos.',1),T('A piruvato-desidrogenase transforma cada piruvato em acetil-CoA, soltando um CO₂.',2),T('E o ciclo oxida o acetil até CO₂ na matriz da mitocôndria.',3),T('Resposta curta: a glicólise fornece o piruvato, a PDH faz a ponte e o ciclo completa a oxidação.',4)]},
R('a7v1#3'),R('a7v5#3'),R('a7v8#1'),R('a8v1#0'),R('a8v2#0'),R('a8v3#0'),R('a8v3#1'),R('a7v8#2'),R('a8v1#3'),R('a8v6#0'),R('a7v3#4'),
{card:{tag:'Resumo da ponte 2',t:'Glicólise × ciclo de Krebs',cols:[['Ligam as vias',[['Piruvato → acetil-CoA (PDH)',0],['NAD⁺: as duas precisam dele',1],['Saldo: 2 ATP (glicólise) + 2 GTP (ciclo) + NADH e FADH₂ → 30–32 ATP',2]]],['Regulação em conjunto',[['ATP, NADH, acetil-CoA altos ⊣ PDH',3],['ATP e citrato ⊣ PFK-1',4],['Sem O₂: fermentação regenera NAD⁺; ciclo para',5]]]],foot:'Por glicose: 6 CO₂ = 2 na PDH + 4 no ciclo.'},
 pts:['PDH','NAD⁺','Rendimento','⊣ PDH','⊣ PFK-1','Sem O₂'],
 f:[T('Resumo da ponte. A molécula que liga as vias é o piruvato, transformado em acetil-CoA pela PDH.',0),T('As duas vias dependem do NAD⁺: a glicólise na etapa 6, o ciclo nas desidrogenases.',1),T('Juntas, com a fosforilação oxidativa, chegam a 30 a 32 ATP por glicose.',2),T('A regulação também as liga: ATP, NADH e acetil-CoA altos inibem a PDH,',3),T('e ATP e citrato inibem a PFK-1, freando a glicólise quando o ciclo já está cheio.',4),T('Sem oxigênio, a fermentação regenera o NAD⁺ e a glicólise continua, mas o ciclo para.',5)]}
]});

/* ---------- PONTE 3 ---------- */
V.push({id:'cxp3',grupo:'ponte',provas:[2],titulo:'🌉 Ponte 3 · Ciclo de Krebs → fosforilação oxidativa',slides:'Aulas 8 e 9',
liga:[['a8','Ciclo do ácido cítrico'],['a9','Cadeia de transporte de elétrons e ATP-sintase']],
resumo:'O ciclo não produz muito ATP diretamente (1 GTP por volta): sua energia sai como <b>3 NADH e 1 FADH₂</b>. A cadeia reoxida esses carreadores: o NADH entra no <b>complexo I</b> e o FADH₂ é gerado na <b>succinato-desidrogenase = complexo II</b> — a mesma enzima é a etapa 6 do ciclo e um complexo da cadeia (o complexo II não bombeia prótons). Os prótons bombeados pelos complexos I, III e IV formam a força próton-motriz que move a <b>ATP-sintase</b>. Com NADH = 2,5 e FADH₂ = 1,5 ATP, uma volta rende 10 ATP. A volta da relação: sem O₂ a cadeia para, o NADH se acumula e inibe a citrato-sintase, a isocitrato-desidrogenase e a α-cetoglutarato-desidrogenase — nenhuma etapa do ciclo usa O₂, mas ele depende do O₂ para ter NAD⁺.',
mapa:{c:'Krebs × cadeia',r:[['O ciclo entrega',['3 NADH + 1 FADH₂ por volta','1 GTP']],['Enzima nas duas',['Succinato-desidrogenase = complexo II','Não bombeia H⁺']],['A cadeia devolve',['NAD⁺ e FAD reoxidados','Gradiente → ATP-sintase']],['Sem O₂',['NADH acumula','Inibe 3 enzimas do ciclo']]]},
cenas:[
{card:{tag:'Ponte 3 · Aula 8 → Aula 9',t:'Qual a relação do ciclo de Krebs com a cadeia respiratória?',flow:[['Ciclo: 3 NADH + 1 FADH₂',0],['Cadeia: complexos I–IV',1],['Gradiente de H⁺',2],['ATP-sintase → ATP',3]],bul:[['A cadeia devolve NAD⁺ e FAD ao ciclo: uma via depende da outra.',4]]},
 pts:['O ciclo entrega','A cadeia recebe','Força próton-motriz','ATP','Dependência mútua'],
 f:[T('Próxima ponte: o ciclo de Krebs e a cadeia respiratória. O ciclo quase não faz ATP direto; a energia dele sai como NADH e FADH₂.',0),T('A cadeia recebe esses elétrons nos complexos,',1),T('bombeia prótons e forma um gradiente,',2),T('que a ATP-sintase usa para fazer ATP.',3),T('E a cadeia devolve NAD⁺ e FAD ao ciclo. Uma via depende da outra.',4)]},
R('a8v5#0'),R('a8v4#2'),R('a9v3#2'),R('a9v1#3'),R('a9v3#0'),R('a9v4#2'),R('a9v5#0'),
R('a8v6#2',{f:[T('Agora a volta da relação. Nenhuma das oito etapas do ciclo usa oxigênio. Então por que dizemos que ele depende do O₂?',-1),
  T('Porque, sem O₂, a cadeia para e o NADH não volta a NAD⁺. O NADH acumulado inibe a citrato-sintase e o complexo da alfa-cetoglutarato-desidrogenase.',0),
  T('E o ATP alto, quando sobra energia, inibe a citrato-sintase e a isocitrato-desidrogenase. A cadeia e o ciclo andam no mesmo ritmo.',1)]}),
{card:{tag:'Cálculo que cai',t:'Quanto rende uma volta do ciclo?',bul:[['3 NADH × 2,5 = 7,5 ATP',0],['1 FADH₂ × 1,5 = 1,5 ATP',1],['1 GTP = 1 ATP',2],['Total: 10 ATP por acetil-CoA',3]],foot:'É esse 10 que aparece de novo na Aula 11: 8 acetil-CoA × 10 = 80 ATP.'},
 pts:['NADH','FADH₂','GTP','Total'],
 f:[T('Cálculo que liga as duas aulas. Três NADH vezes 2,5 dão 7,5 ATP.',0),T('Um FADH₂ vezes 1,5 dá 1,5.',1),T('Mais um GTP.',2),T('Total: 10 ATP por acetil-CoA. Guarde esse número: ele volta na Aula 11, quando 8 acetil-CoA do palmitato rendem 80 ATP.',3)]}
]});

/* ---------- PONTE 4 ---------- */
V.push({id:'cxp4',grupo:'ponte',provas:[2,3],titulo:'🌉 Ponte 4 · Enzimas → regulação das vias',slides:'Aula 6 → Aulas 7, 8, 10, 11 e 12',
liga:[['a6','Alosteria, modificação covalente, Km'],['a7','Hexocinase e PFK-1'],['a8','PDH'],['a10','N-acetilglutamato'],['a11','Acetil-CoA-carboxilase'],['a12','PFK-2/FBPase-2 e PEP-carboxicinase']],
resumo:'A Aula 6 ensina <b>como</b> a célula liga e desliga enzimas; as Aulas 7 a 12 mostram <b>onde</b>. <b>Alosteria</b>: PFK-1 (ATP e citrato inibem; AMP, ADP e frutose-2,6-bifosfato ativam), ACC (citrato ativa; palmitoil-CoA inibe), CPS I (N-acetilglutamato ativa). <b>Modificação covalente</b> (fosforilação): glicogênio-fosforilase a/b, PDH (PDH-cinase inativa), ACC (glucagon → PKA/AMPK → inativa), PFK-2/FBPase-2, piruvato-cinase L. <b>Síntese da enzima</b>: PEP-carboxicinase (jejum/glucagon ↑), hexocinase IV, enzimas do ciclo da ureia. <b>Km e isoenzimas</b>: hexocinase I (Km baixo, músculo/cérebro) × IV (Km alto, fígado). <b>Zimogênios</b>: pepsinogênio, tripsinogênio. As enzimas reguladas catalisam reações irreversíveis — por isso os pontos de controle coincidem com os contornos da gliconeogênese e evitam ciclos fúteis.',
mapa:{c:'Regulação',r:[['Alosteria',['PFK-1: ATP, citrato ⊣; AMP, F2,6BP +','ACC: citrato +; palmitoil-CoA ⊣','CPS I: N-acetilglutamato +']],['Modificação covalente',['Fosforilase a/b','PDH-cinase ⊣ PDH','ACC, PFK-2/FBPase-2, PK L']],['Síntese de enzima',['PEP-carboxicinase','Hexocinase IV','Enzimas do ciclo da ureia']],['Km / isoenzimas',['HK I: Km baixo','HK IV: Km alto']]]},
cenas:[
{card:{tag:'Ponte 4 · Aula 6 → toda a P2 e a P3',t:'Os jeitos de regular uma enzima, aplicados às vias',cols:[['Aula 6 ensina',[['Alosteria (modulador + ou −)',0],['Modificação covalente (fosforilação)',1],['Quantidade de enzima (síntese)',2],['Km e isoenzimas',3]]],['Aulas 7–12 aplicam',[['PFK-1, ACC, CPS I',0],['Fosforilase, PDH, ACC, PFK-2',1],['PEP-carboxicinase, hexocinase IV',2],['Hexocinase I × IV',3]]]]},
 pts:['Alosteria','Modificação covalente','Síntese de enzima','Km e isoenzimas'],
 f:[T('Esta ponte liga a Aula 6, de enzimas, a todas as vias da P2 e da P3. A Aula 6 ensina como a célula liga e desliga uma enzima; as outras aulas mostram onde.',-1),T('Alosteria, com moduladores positivos e negativos.',0),T('Modificação covalente, principalmente fosforilação.',1),T('Mudança na quantidade da enzima, pela síntese.',2),T('E diferenças de Km entre isoenzimas.',3)]},
R('a6v9#1'),R('a6v9#3'),R('a7v3#4'),R('a6v9#4'),R('a8v6#1'),R('a11v10#1'),R('a12v6#3'),R('a12v7#1'),R('a6v6#6'),R('a7v2#5'),
{card:{tag:'Resumo da ponte 4',t:'Mecanismo → exemplo que cai',bul:[['Alosteria: PFK-1 (ATP, citrato ⊣; AMP, ADP, F2,6BP +) · ACC (citrato +, palmitoil-CoA ⊣) · CPS I (N-acetilglutamato +)',0],['Fosforilação: fosforilase a/b · PDH-cinase ⊣ PDH · glucagon → ACC inativa · PFK-2/FBPase-2 · piruvato-cinase L',1],['Síntese: PEP-carboxicinase (jejum ↑, insulina ↓) · hexocinase IV · enzimas do ciclo da ureia',2],['Km: hexocinase I (baixo, músculo e cérebro) × IV (alto, fígado)',3],['Regra: enzimas reguladas catalisam reações irreversíveis',4]]},
 pts:['Alosteria','Fosforilação','Síntese','Km','Irreversíveis'],
 f:[T('Resumo. Alosteria: a PFK-1, a acetil-CoA-carboxilase e a carbamoil-fosfato-sintetase I, ativada pelo N-acetilglutamato.',0),T('Fosforilação: a glicogênio-fosforilase, a PDH, a acetil-CoA-carboxilase, a PFK-2 e a piruvato-cinase do fígado.',1),T('Síntese da enzima: a PEP-carboxicinase, a hexocinase IV e as enzimas do ciclo da ureia.',2),T('Km: hexocinase I com alta afinidade, hexocinase IV com baixa.',3),T('E a regra geral: as enzimas reguladas catalisam reações irreversíveis. São justamente os pontos que a gliconeogênese precisa contornar.',4)]}
]});

/* ---------- PONTE 5 ---------- */
V.push({id:'cxp5',grupo:'ponte',provas:[1,3],titulo:'🌉 Ponte 5 · Proteína → aminoácido → ureia e glicose (P1 → P3)',slides:'Aula 4 → Aulas 10 e 12',
liga:[['a4','Ligação peptídica, Cα, essenciais'],['a6','Zimogênios, PLP'],['a10','Digestão, transaminação, ureia'],['a12','Glicose-alanina e glicogênicos']],
resumo:'A <b>ligação peptídica</b> (Aula 4) se forma liberando água; na digestão (Aula 10) ela é <b>hidrolisada</b> pela pepsina e pelas proteases pancreáticas, produzidas como <b>zimogênios</b> (Aula 6). Cada aminoácido livre tem as peças da Aula 4 — Cα, grupo amino, carboxila, H e R — e a Aula 10 as separa em dois destinos: o <b>grupo amino</b> sai por <b>transaminação</b> (aminotransferase + PLP; aceptor α-cetoglutarato → glutamato) e acaba na <b>ureia</b>; o <b>esqueleto carbônico</b> vira 6 produtos (piruvato, acetil-CoA, acetoacetil-CoA, α-cetoglutarato, succinil-CoA, fumarato, oxaloacetato) e segue para CO₂, glicose ou corpos cetônicos. Os essenciais da Aula 4 voltam: a <b>fenilalanina</b> se acumula na PKU; <b>valina, leucina e isoleucina</b> são degradadas no músculo, rins e cérebro. Na Aula 12, os aminoácidos glicogênicos e o <b>ciclo glicose-alanina</b> fornecem carbono para a glicose, enquanto o nitrogênio vai à ureia.',
mapa:{c:'Proteína → destinos',r:[['Digestão',['Ligação peptídica hidrolisada','Zimogênios (pepsinogênio, tripsinogênio)']],['Grupo amino',['Transaminação (PLP)','α-cetoglutarato → glutamato','→ NH₄⁺ → ureia']],['Esqueleto',['6 produtos','Glicogênicos → glicose','Cetogênicos → corpos cetônicos']],['Essenciais (A4)',['Phe → PKU','Val, Leu, Ile: músculo']]]},
cenas:[
{card:{tag:'Ponte 5 · P1 → P3',t:'Da proteína da Aula 4 à ureia e à glicose',flow:[['Proteína',0],['Aminoácidos livres',1],['Grupo amino → ureia',2],['Esqueleto → glicose ou energia',3]],sub:'O que você aprendeu sobre a estrutura do aminoácido decide o destino de cada parte.'},
 pts:['Proteína','Aminoácidos','Nitrogênio → ureia','Carbono → glicose/energia'],
 f:[T('Esta ponte liga a Aula 4, da P1, às Aulas 10 e 12, da P3. Partimos de uma proteína,',0),T('que é quebrada em aminoácidos livres.',1),T('Cada aminoácido é dividido: o grupo amino segue para a ureia,',2),T('e o esqueleto de carbono vira energia ou glicose.',3)]},
R('a4v6#0',{f:[T('Na Aula 4, a ligação peptídica se forma entre a carboxila de um aminoácido e o grupo amino do outro, com saída de uma molécula de água.',0),
  T('Na digestão, o caminho é o inverso: as proteases hidrolisam essa ligação, consumindo água, e liberam os aminoácidos.',-1)]}),
R('a10v1#2'),R('a10v1#4'),
R('a4v1#1',{f:[T('Cada aminoácido livre tem as peças da Aula 4: carbono alfa, grupo amino, carboxila, hidrogênio e cadeia lateral.',1),
  T('A Aula 10 separa essas peças em dois destinos: o grupo amino de um lado, o esqueleto carbônico do outro.',-1)]}),
R('a10v2#0'),R('a10v2#3'),R('a10v4#4'),
R('a4v3#9',{f:[T('As listas de essenciais da Aula 4 voltam aqui.',0),
  T('A fenilalanina é essencial. Quando falta a fenilalanina-hidroxilase, ela se acumula: é a fenilcetonúria.',0),
  T('E valina, leucina e isoleucina, de cadeia ramificada, são degradadas principalmente no músculo, nos rins e no cérebro, porque o fígado não tem as aminotransferases delas.',0)]}),
R('a10v7#0'),R('a10v6#0'),R('a12v4#0'),R('a12v4#2'),
{card:{tag:'Resumo da ponte 5',t:'Uma proteína, três destinos',bul:[['Ligação peptídica (A4) → hidrolisada por proteases/zimogênios (A6, A10)',0],['Grupo amino → transaminação (PLP) → glutamato → NH₄⁺ → ureia (A10)',1],['Esqueleto → 6 produtos → CO₂, glicose ou corpos cetônicos (A10, A12)',2],['Essenciais (A4): Phe → PKU; Val, Leu, Ile → músculo',3],['Glicose-alanina: carbono vira glicose, nitrogênio vira ureia (A12)',4]]},
 pts:['Hidrólise','Grupo amino','Esqueleto','Essenciais','Glicose-alanina'],
 f:[T('Resumo da ponte. A ligação peptídica da Aula 4 é hidrolisada na digestão, por proteases que nascem como zimogênios.',0),T('O grupo amino sai por transaminação, com PLP, e termina na ureia.',1),T('O esqueleto vira seis produtos, que seguem para CO₂, glicose ou corpos cetônicos.',2),T('Os essenciais voltam: fenilalanina na PKU; cadeia ramificada no músculo.',3),T('E no ciclo glicose-alanina, o carbono vira glicose e o nitrogênio vira ureia.',4)]}
]});

/* ---------- PONTE 6 ---------- */
V.push({id:'cxp6',grupo:'ponte',provas:[1,3],titulo:'🌉 Ponte 6 · Lipídeos → β-oxidação → corpos cetônicos (P1 → P3)',slides:'Aula 2 → Aulas 11 e 12',
liga:[['a2','TAG, nomenclatura, sais biliares'],['a11','Digestão, carnitina, β-oxidação, corpos cetônicos'],['a12','Glicerol sim, acetil-CoA não'],['a9','108 ATP']],
resumo:'O <b>triacilglicerol</b> da Aula 2 (glicerol + 3 AG; 9 kcal/g, armazenado sem água) é a grande reserva. Na Aula 11: os <b>sais biliares</b> emulsificam a gordura da dieta → micelas → lipases → quilomícrons; no jejum, o <b>glucagon</b> (AMPc → PKA) libera os AG do adipócito, que viajam com a albumina. AG de mais de 12 C entram na mitocôndria pelo <b>ciclo da carnitina</b>. A nomenclatura da Aula 2 dá a conta: <b>palmitato 16:0</b> → 7 voltas → 8 acetil-CoA → <b>108 ATP</b>; o <b>oleato 18:1 cis-Δ9</b> precisa da enoil-CoA-isomerase. No fígado em jejum, o oxaloacetato é desviado para a gliconeogênese e o acetil-CoA vira <b>corpos cetônicos</b> (via HMG-CoA). Na Aula 12: o <b>glicerol</b> vira glicose; o <b>acetil-CoA não</b> (PDH irreversível).',
mapa:{c:'Lipídeos → energia',r:[['Aula 2',['TAG: 9 kcal/g, sem água','16:0, 18:1 cis-Δ9','Sais biliares anfipáticos']],['Aula 11',['Micelas → quilomícrons','Glucagon → PKA → lipases','Carnitina','7 voltas → 108 ATP']],['Jejum (fígado)',['OAA → gliconeogênese','Acetil-CoA → corpos cetônicos']],['Aula 12',['Glicerol → glicose','Acetil-CoA não vira glicose']]]},
cenas:[
{card:{tag:'Ponte 6 · P1 → P3',t:'Do triacilglicerol da Aula 2 à energia da Aula 11',flow:[['TAG (Aula 2)',0],['Ácidos graxos + glicerol',1],['β-oxidação → acetil-CoA',2],['Ciclo → 108 ATP ou corpos cetônicos',3]]},
 pts:['TAG','Lipólise','β-oxidação','Destinos do acetil-CoA'],
 f:[T('Ponte 6: dos lipídeos da Aula 2 à beta-oxidação e aos corpos cetônicos da Aula 11. O ponto de partida é o triacilglicerol.',0),T('Ele é quebrado em ácidos graxos e glicerol.',1),T('Os ácidos graxos são cortados em acetil-CoA pela beta-oxidação,',2),T('que vai para o ciclo e a cadeia, ou, no fígado em jejum, vira corpos cetônicos.',3)]},
R('a2v3#0',{f:[T('Na Aula 2: o triacilglicerol é o glicerol esterificado com três ácidos graxos. A função principal é a reserva de energia, nos adipócitos e nas sementes.',0)]}),
R('a2v3#3'),
R('a11v1#1',{pre:[T('Os sais biliares da Aula 2 são anfipáticos: um lado hidrofóbico e um lado hidrofílico. É por isso que eles começam a Aula 11.',-1)]}),
R('a11v2#0'),R('a11v2#3'),
R('a11v3#3',{f:[T('Aqui a nomenclatura da Aula 2 vira conta. O palmitato é 16:0: 16 carbonos, nenhuma dupla.',0),
  T('Cada volta da beta-oxidação tira 2 carbonos na forma de acetil-CoA. São 7 voltas e 8 acetil-CoA.',1)]}),
R('a11v4#1'),
R('a11v5#1',{pre:[T('E o ácido oleico, 18:1 cis-delta 9, da Aula 2? A dupla cis exige uma enzima auxiliar.',-1)]}),
R('a11v6#0'),R('a11v6#1'),R('a11v6#2'),R('a12v4#4'),
{card:{tag:'Resumo da ponte 6',t:'O que a Aula 2 explica na Aula 11',bul:[['TAG: 9 kcal/g e armazenado sem água → a maior reserva',0],['Sais biliares anfipáticos → emulsificam → lipases → quilomícrons',1],['16:0 → 7 voltas → 8 acetil-CoA → 108 ATP',2],['18:1 cis-Δ9 → precisa da enoil-CoA-isomerase',3],['Jejum: OAA vai para a glicose → acetil-CoA vira corpos cetônicos',4],['Glicerol vira glicose; acetil-CoA não',5]]},
 pts:['Reserva','Emulsificação','Palmitato','Oleato','Corpos cetônicos','Glicose'],
 f:[T('Resumo. O triacilglicerol rende 9 quilocalorias por grama e fica guardado sem água.',0),T('Os sais biliares emulsificam a gordura para as lipases.',1),T('O palmitato, 16:0, dá 7 voltas, 8 acetil-CoA e 108 ATP.',2),T('O oleato, com dupla cis, precisa da isomerase.',3),T('No jejum, o fígado desvia o oxaloacetato para a glicose e transforma o acetil-CoA em corpos cetônicos.',4),T('E lembre: o glicerol vira glicose; o acetil-CoA, não.',5)]}
]});

/* ---------- PONTE 7 ---------- */
V.push({id:'cxp7',grupo:'ponte',provas:[2,3],titulo:'🌉 Ponte 7 · Alimentado × jejum: glicólise, síntese de ácidos graxos e gliconeogênese',slides:'Aulas 7, 11 e 12',
liga:[['a7','GLUT4, hexocinase, PFK-1'],['a11','Citrato, ACC, malonil-CoA, mobilização de TAG'],['a12','PFK-2/FBPase-2, PEP-carboxicinase, glicemia']],
resumo:'<b>Alimentado (insulina):</b> GLUT4 leva glicose ao músculo e ao tecido adiposo; no fígado, a PFK-2 ativa eleva a frutose-2,6-bifosfato → PFK-1 ativa → glicólise; o acetil-CoA sai da mitocôndria como <b>citrato</b> (citrato-liase no citosol; NADPH da enzima málica e das pentoses) e a <b>ACC</b> ativa forma malonil-CoA → síntese de ácidos graxos e TAG. O malonil-CoA inibe a carnitina-aciltransferase I. <b>Jejum (glucagon):</b> PKA ativa as lipases do adipócito → AG para a β-oxidação; no fígado, a FBPase-2 ativa baixa a F2,6BP → FBPase-1 ativa → <b>gliconeogênese</b>; a PEP-carboxicinase e a glicose-6-fosfatase aumentam (transcrição); a ACC é inativada (PKA/AMPK). O fígado mantém a glicemia para o cérebro e os eritrócitos.',
mapa:{c:'Alimentado × jejum',r:[['Alimentado (insulina)',['GLUT4','PFK-2 → F2,6BP ↑ → glicólise','Citrato → ACC → malonil-CoA → AG','Malonil-CoA ⊣ CAT I']],['Jejum (glucagon)',['PKA → lipases → β-oxidação','FBPase-2 → F2,6BP ↓ → gliconeogênese','↑ PEP-carboxicinase, glicose-6-fosfatase','ACC inativa']]]},
cenas:[
{card:{tag:'Ponte 7 · Aulas 7, 11 e 12',t:'Alimentado × jejum: quem liga e quem desliga',cols:[['🍝 Alimentado · insulina',[['Glicólise ligada (F2,6BP alta)',0],['Síntese de ácidos graxos (ACC ativa)',1],['β-oxidação travada (malonil-CoA)',2]]],['🌙 Jejum · glucagon',[['Gliconeogênese ligada (F2,6BP baixa)',3],['Lipases liberam ácidos graxos',4],['β-oxidação e corpos cetônicos',5]]]]},
 pts:['Glicólise','Síntese de AG','β-ox travada','Gliconeogênese','Lipólise','β-ox ativa'],
 f:[T('Última ponte, e talvez a mais cobrada na P3: o estado alimentado contra o jejum.',-1),T('Com insulina, a glicólise fica ligada,',0),T('o fígado fabrica ácidos graxos,',1),T('e a beta-oxidação fica travada.',2),T('No jejum, com glucagon, liga a gliconeogênese,',3),T('as lipases soltam os ácidos graxos do adipócito,',4),T('e a beta-oxidação e os corpos cetônicos assumem.',5)]},
R('a7v7#4'),R('a12v5#2'),R('a12v6#3'),R('a11v7#2'),R('a11v10#0'),R('a11v10#1'),R('a11v2#0'),R('a12v7#1'),R('a12v5#3'),R('a12v7#2'),
{card:{tag:'Resumo da ponte 7',t:'Uma tabela para levar para a prova',cols:[['Alimentado (insulina)',[['GLUT4 no músculo e no adiposo',0],['PFK-2 ativa → F2,6BP ↑ → PFK-1',1],['Citrato → ACC → malonil-CoA → palmitato → TAG',2],['Malonil-CoA ⊣ carnitina-aciltransferase I',3]]],['Jejum (glucagon)',[['PKA → lipases do adipócito',4],['FBPase-2 ativa → F2,6BP ↓ → FBPase-1',5],['↑ PEP-carboxicinase e glicose-6-fosfatase',6],['ACC inativa → β-oxidação',7]]]]},
 pts:['GLUT4','F2,6BP alta','Síntese de AG','Malonil-CoA','Lipases','F2,6BP baixa','Enzimas do jejum','ACC inativa'],
 f:[T('Resumo em tabela. Alimentado: insulina, GLUT4,',0),T('PFK-2 ativa e frutose-2,6-bifosfato alta,',1),T('citrato, acetil-CoA-carboxilase e malonil-CoA para fazer palmitato e triacilglicerol,',2),T('e o malonil-CoA bloqueando a entrada de ácidos graxos na mitocôndria.',3),T('Jejum: glucagon, PKA e lipases,',4),T('FBPase-2 ativa e frutose-2,6-bifosfato baixa,',5),T('mais PEP-carboxicinase e glicose-6-fosfatase,',6),T('e a acetil-CoA-carboxilase inativa, liberando a beta-oxidação.',7)]}
]});

/* ---------- AULÕES ---------- */
function aulaoCard(tag,t,itens,fala){return {card:{tag:tag,t:t,bul:itens.map(function(x,i){return [x,i];})},pts:itens.map(function(x){return x.replace(/<[^>]+>/g,'').slice(0,60);}),f:fala};}
V.push({id:'cxa1',grupo:'aulao',provas:[1],titulo:'🏟️ Aulão P1 · Carboidratos, lipídeos, nucleotídeos e proteínas',slides:'Resumões das Aulas 1 a 4',
liga:[['a1','Carboidratos'],['a2','Lipídeos'],['a3','Nucleotídeos'],['a4','Aminoácidos e proteínas']],
resumo:'Aulão da P1: os pontos-chave de cada aula, na ordem, com as ligações entre elas. <b>Carboidratos</b>: aldoses × cetoses, D/L, epímeros, anômeros, redutores, ligações glicosídicas, amido, glicogênio e celulose. <b>Lipídeos</b>: saturados × insaturados, cis × trans, Δ e ω, TAG, fosfolipídeos, esfingolipídeos, esteróis, vitaminas. <b>Nucleotídeos</b>: nucleosídeo × nucleotídeo, ribose × desoxirribose, ligação N-β-glicosídica, Chargaff, Watson e Crick, tm, ATP e coenzimas. <b>Proteínas</b>: Cα, grupos R, pI, ligação peptídica, níveis estruturais, desnaturação. Ligações internas: a ribose da Aula 1 está nos nucleotídeos; a ligação glicosídica (A1) × N-β-glicosídica (A3) × éster (A2) × peptídica (A4) — todas formadas por condensação, com saída de água.',
mapa:{c:'Aulão P1',r:[['Carboidratos',['Aldose/cetose, D/L','α/β, redutor','Glicosídica, polissacarídeos']],['Lipídeos',['Saturado/insaturado, cis/trans','TAG, fosfolipídeos, esteróis']],['Nucleotídeos',['Base + pentose + fosfato','A=T, G≡C, tm']],['Proteínas',['Cα, R, pI','Peptídica, níveis, desnaturação']],['Ligações que se repetem',['Condensação libera H₂O','Hidrólise consome H₂O']]]},
cenas:[
aulaoCard('Aulão · P1','Quatro aulas, um mesmo jeito de construir moléculas',['Aula 1 · carboidratos: ligação glicosídica','Aula 2 · lipídeos: ligação éster (TAG)','Aula 3 · nucleotídeos: N-β-glicosídica e fosfodiéster','Aula 4 · proteínas: ligação peptídica','Todas por condensação: sai uma água'],
 [T('Bem-vindo ao aulão da P1. Antes de revisar aula por aula, repare num padrão que liga as quatro.',-1),T('Na Aula 1, os monossacarídeos se unem pela ligação glicosídica.',0),T('Na Aula 2, o glicerol se une a três ácidos graxos por ligações éster.',1),T('Na Aula 3, a base se liga à pentose pela ligação N-beta-glicosídica, e os nucleotídeos se unem por fosfodiéster.',2),T('Na Aula 4, os aminoácidos se unem pela ligação peptídica.',3),T('E em todas há condensação, com saída de água; a quebra, a hidrólise, consome água.',4)]),
R('a1vR#0'),R('a1vR#1'),R('a1vR#2'),R('a1vR#4'),R('a1vR#5'),R('a1vR#6'),R('a1vR#8'),R('a1vR#9'),R('a1vR#10'),R('a1vR#11'),R('a1vR#12'),
aulaoCard('Aulão · P1','Da Aula 1 para a Aula 2',['Glicogênio e amido: reserva hidratada','TAG: reserva desidratada, 9 kcal/g','Por isso o corpo guarda muito mais energia em gordura'],
 [T('Passando da Aula 1 para a Aula 2: o glicogênio e o amido são reservas de glicose, mas ficam hidratados.',0),T('O triacilglicerol forma agregados desidratados e rende 9 quilocalorias por grama.',1),T('Por isso a maior reserva de energia do corpo é a gordura.',2)]),
R('a2vR#0'),R('a2vR#1'),R('a2vR#2'),R('a2vR#3'),R('a2vR#4'),R('a2vR#5'),R('a2vR#6'),R('a2vR#8'),R('a2vR#9'),R('a2vR#11'),R('a2vR#12'),R('a2vR#13'),
aulaoCard('Aulão · P1','Da Aula 2 para a Aula 3',['Ribose e desoxirribose: aldopentoses da Aula 1','Fosfato: o mesmo grupo dos fosfolipídeos','O ATP junta açúcar, base e fosfatos'],
 [T('Da Aula 2 para a Aula 3: os nucleotídeos reaproveitam peças já vistas. A ribose e a desoxirribose são aldopentoses da Aula 1.',0),T('O fosfato também aparece na cabeça polar dos fosfolipídeos.',1),T('E o ATP junta base, açúcar e três fosfatos.',2)]),
R('a3vR#0'),R('a3vR#1'),R('a3vR#2'),R('a3vR#3'),R('a3vR#5'),R('a3vR#6'),R('a3vR#7'),R('a3vR#8'),R('a3vR#10'),R('a3vR#11'),R('a3vR#13'),
aulaoCard('Aulão · P1','Da Aula 3 para a Aula 4',['DNA → RNA → proteína (dogma central)','A sequência de bases define a sequência de aminoácidos','A sequência define a estrutura, e a estrutura, a função'],
 [T('Da Aula 3 para a Aula 4: o dogma central liga as duas. O DNA é transcrito em RNA, e o RNA é traduzido em proteína.',0),T('A sequência de bases define a sequência de aminoácidos,',1),T('e a sequência define a estrutura tridimensional e a função.',2)]),
R('a4vR#0'),R('a4vR#1'),R('a4vR#2'),R('a4vR#4'),R('a4vR#5'),R('a4vR#6'),R('a4vR#7'),R('a4vR#8'),R('a4vR#9'),R('a4vR#10'),R('a4vR#12'),R('a4vR#13'),
aulaoCard('Fim do aulão P1','Para onde a P1 vai',['Glicose e glicogênio → glicólise (P2)','ATP, NAD⁺, FAD, CoA → energia (P2)','Proteínas → enzimas (P2) e ureia (P3)','TAG → β-oxidação (P3)'],
 [T('Fechando o aulão: tudo isso volta. A glicose e o glicogênio viram a glicólise da P2.',0),T('O ATP e as coenzimas viram a energia da P2.',1),T('As proteínas viram as enzimas da P2 e a ureia da P3.',2),T('E o triacilglicerol vira a beta-oxidação da P3. Boa prova!',3)])
]});

V.push({id:'cxa2',grupo:'aulao',provas:[2],titulo:'🏟️ Aulão P2 · Enzimas, glicólise, ciclo de Krebs e cadeia respiratória',slides:'Resumões das Aulas 6 a 9',
liga:[['a6','Enzimas'],['a7','Glicólise e pentoses'],['a8','Ciclo do ácido cítrico'],['a9','Cadeia e ATP-sintase']],
resumo:'Aulão da P2: a oxidação completa da glicose como uma linha só. <b>Enzimas</b> (A6) baixam a energia de ativação, seguem Michaelis-Menten e são reguladas por alosteria, modificação covalente e zimogênios. <b>Glicólise</b> (A7): 10 etapas no citosol, 3 irreversíveis (hexocinase, PFK-1, piruvato-cinase), saldo 2 ATP + 2 NADH; destinos do piruvato; via das pentoses (NADPH + ribose-5-P). <b>Ciclo</b> (A8): PDH (5 coenzimas) → acetil-CoA; por volta 2 CO₂, 3 NADH, 1 FADH₂, 1 GTP; anfibólico. <b>Cadeia</b> (A9): complexos I–IV, ubiquinona e citocromo c, força próton-motriz, ATP-sintase, lançadeiras → 30 ou 32 ATP por glicose; termogenina.',
mapa:{c:'Aulão P2',r:[['Enzimas',['ΔG‡ menor','Km, Vmáx, inibição','Alosteria, fosforilação']],['Glicólise',['10 etapas, 3 irreversíveis','2 ATP + 2 NADH','Fermentação, pentoses']],['Ciclo',['PDH: acetil-CoA','3 NADH, 1 FADH₂, 1 GTP']],['Cadeia',['I–IV, Q, cit c','ATP-sintase','30–32 ATP']]]},
cenas:[
aulaoCard('Aulão · P2','A P2 inteira em uma linha',['Enzimas fazem cada etapa acontecer (Aula 6)','Glicose → 2 piruvato no citosol (Aula 7)','Piruvato → acetil-CoA → ciclo na matriz (Aula 8)','NADH e FADH₂ → cadeia → ATP (Aula 9)'],
 [T('Aulão da P2. A prova inteira cabe numa linha: a oxidação completa da glicose.',-1),T('As enzimas da Aula 6 fazem cada etapa acontecer, e são elas que a célula regula.',0),T('A glicólise da Aula 7 quebra a glicose em dois piruvatos.',1),T('A Aula 8 transforma o piruvato em acetil-CoA e o oxida no ciclo.',2),T('E a Aula 9 transforma o NADH e o FADH₂ em ATP.',3)]),
R('a6vR#0'),R('a6vR#1'),R('a6vR#2'),R('a6vR#3'),R('a6vR#4'),R('a6vR#5'),R('a6vR#6'),R('a6vR#7'),R('a6vR#8'),R('a6vR#9'),R('a6vR#10'),R('a6vR#11'),
aulaoCard('Aulão · P2','Da Aula 6 para a Aula 7',['Hexocinase: cinase, Km baixo (I) × alto (IV)','PFK-1: enzima alostérica, principal controle','Fosforilações tornam as etapas irreversíveis'],
 [T('Da Aula 6 para a Aula 7: a hexocinase é uma transferase, uma cinase, com isoenzimas de Km diferente.',0),T('A PFK-1 é uma enzima alostérica, o principal ponto de controle da glicólise.',1),T('E as etapas com grande queda de energia livre são irreversíveis: são elas as reguladas.',2)]),
R('a7vR#0'),R('a7vR#1'),R('a7vR#2'),R('a7vR#3'),R('a7vR#4'),R('a7vR#5'),R('a7vR#6'),R('a7vR#7'),R('a7vR#8'),R('a7vR#9'),R('a7vR#10'),R('a7vR#11'),
R('a7v10#1'),
R('a8vR#0'),R('a8vR#1'),R('a8vR#2'),R('a8vR#3'),R('a8vR#4'),R('a8vR#5'),R('a8vR#6'),
R('a9v7#1'),
R('a9vR#0'),R('a9vR#1'),R('a9vR#2'),R('a9vR#3'),R('a9vR#4'),R('a9vR#5'),
aulaoCard('Fim do aulão P2','O que mais cai: as relações',['Glicólise × ciclo: piruvato e PDH','Ciclo × cadeia: NADH, FADH₂ e complexo II','Glicólise × cadeia: NADH citosólico e lançadeiras','Glicólise × pentoses: glicose-6-fosfato'],
 [T('Para fechar: o professor pergunta muito as relações. Glicólise e ciclo se ligam pelo piruvato e pela PDH.',0),T('Ciclo e cadeia, pelo NADH, pelo FADH₂ e pelo complexo II.',1),T('Glicólise e cadeia, pelo NADH citosólico e pelas lançadeiras.',2),T('E glicólise e pentoses, pela glicose-6-fosfato. Veja os vídeos-ponte para cada uma.',3)])
]});

V.push({id:'cxa3',grupo:'aulao',provas:[3],titulo:'🏟️ Aulão P3 · Aminoácidos e ureia, ácidos graxos e gliconeogênese',slides:'Resumões das Aulas 10 a 12',
liga:[['a10','Aminoácidos e ureia'],['a11','Ácidos graxos'],['a12','Gliconeogênese']],
resumo:'Aulão da P3: o que o fígado faz com cada combustível. <b>Aminoácidos</b> (A10): transaminação (PLP), glutamina e alanina transportam amônia, glutamato-desidrogenase, ciclo da ureia (carbamoil-fosfato, citrulina, argininossuccinato, arginina), bicicleta de Krebs, regulação por N-acetilglutamato, glicogênicos × cetogênicos, PKU, TGO/TGP. <b>Ácidos graxos</b> (A11): sais biliares e quilomícrons, glucagon → lipases, carnitina, β-oxidação (108 ATP), corpos cetônicos, síntese (ACC, malonil-CoA, AG sintase, citrato e NADPH) e regulação recíproca. <b>Gliconeogênese</b> (A12): fontes (lactato, piruvato, glicerol, aminoácidos), 3 contornos, custo 4 ATP + 2 GTP + 2 NADH, Cori e glicose-alanina, acetil-CoA não vira glicose, regulação (AMP, citrato, F2,6BP, insulina × glucagon).',
mapa:{c:'Aulão P3',r:[['Aminoácidos',['Transaminação, PLP','Ciclo da ureia','Glicogênicos × cetogênicos']],['Ácidos graxos',['Carnitina, β-ox, 108 ATP','Corpos cetônicos','ACC, malonil-CoA']],['Gliconeogênese',['3 contornos','4 ATP + 2 GTP + 2 NADH','Cori, glicose-alanina']],['Liga tudo',['Fígado','Jejum × alimentado']]]},
cenas:[
aulaoCard('Aulão · P3','A P3 inteira: o fígado no comando',['Aula 10: o nitrogênio vira ureia; o carbono vira energia ou glicose','Aula 11: ácidos graxos viram acetil-CoA, ATP e corpos cetônicos','Aula 12: lactato, glicerol e aminoácidos viram glicose','Os três se ligam no jejum'],
 [T('Aulão da P3. As três aulas contam a mesma história: o que o fígado faz com cada combustível.',-1),T('Na Aula 10, o nitrogênio dos aminoácidos vira ureia e o carbono vira energia ou glicose.',0),T('Na Aula 11, os ácidos graxos viram acetil-CoA, ATP e corpos cetônicos.',1),T('Na Aula 12, lactato, glicerol e aminoácidos viram glicose.',2),T('E as três se encontram no jejum.',3)]),
R('a10vR#0'),R('a10vR#1'),R('a10vR#2'),R('a10vR#3'),R('a10vR#4'),R('a10vR#5'),R('a10vR#6'),R('a10vR#7'),R('a10vR#8'),R('a10vR#9'),
R('a10v9#5'),
R('a11vR#0'),R('a11vR#1'),R('a11vR#2'),R('a11vR#3'),R('a11vR#4'),R('a11vR#5'),R('a11vR#6'),R('a11vR#7'),
R('a11v11#2'),
R('a12vR#0'),R('a12vR#1'),R('a12vR#2'),R('a12vR#3'),R('a12vR#4'),R('a12vR#5'),R('a12vR#6'),R('a12vR#7'),
R('a12v8#3'),
aulaoCard('Fim do aulão P3','Perguntas de relação que caem',['Ureia × Krebs: fumarato e aspartato (bicicleta)','Aminoácidos × gliconeogênese: alanina e glicogênicos','β-oxidação × gliconeogênese: energia e acetil-CoA ativando a piruvato-carboxilase','Corpos cetônicos × gliconeogênese: o oxaloacetato desviado'],
 [T('Para fechar, as relações mais cobradas. Ciclo da ureia e ciclo de Krebs: fumarato e aspartato, a bicicleta.',0),T('Aminoácidos e gliconeogênese: alanina e aminoácidos glicogênicos.',1),T('Beta-oxidação e gliconeogênese: energia e acetil-CoA ativando a piruvato-carboxilase.',2),T('Corpos cetônicos e gliconeogênese: o oxaloacetato desviado para a glicose deixa o acetil-CoA sobrar.',3)])
]});

V.push({id:'cxa4',grupo:'aulao',provas:[1,2,3],titulo:'🏟️ Aulão final · O semestre inteiro conectado',slides:'Aulas 1 a 12',
liga:[['a1','Carboidratos'],['a2','Lipídeos'],['a3','Nucleotídeos'],['a4','Proteínas'],['a6','Enzimas'],['a7','Glicólise'],['a8','Krebs'],['a9','Cadeia'],['a10','Aminoácidos'],['a11','Ácidos graxos'],['a12','Gliconeogênese']],
resumo:'O semestre em uma história: as <b>peças</b> da P1 (açúcares, lipídeos, nucleotídeos, aminoácidos) viram <b>máquinas e moedas</b> na P2 (enzimas, ATP, NADH) e <b>escolhas do fígado</b> na P3. Os três combustíveis convergem no <b>acetil-CoA</b>, oxidado no ciclo e na cadeia. As encruzilhadas: glicose-6-fosfato (glicólise, glicogênio, pentoses), piruvato (lactato, acetil-CoA, oxaloacetato, alanina), acetil-CoA (ciclo, ácidos graxos, corpos cetônicos — não volta a glicose), oxaloacetato (ciclo, gliconeogênese, aspartato/ureia), α-cetoglutarato (ciclo e transaminação). Alimentado × jejum decide o sentido: insulina liga glicólise e síntese de AG; glucagon liga lipólise, β-oxidação, gliconeogênese e cetogênese.',
mapa:{c:'Semestre',r:[['P1 · peças',['Açúcares, lipídeos, nucleotídeos, aminoácidos']],['P2 · máquinas e moedas',['Enzimas, glicólise, ciclo, cadeia']],['P3 · escolhas do fígado',['Ureia, ácidos graxos, gliconeogênese']],['Encruzilhadas',['G6P, piruvato, acetil-CoA','Oxaloacetato, α-cetoglutarato']],['Sentido',['Insulina × glucagon']]]},
cenas:[
{card:{tag:'Aulão final',t:'O semestre inteiro em uma história',flow:[['P1 · as peças',0],['P2 · máquinas e moedas',1],['P3 · as escolhas do fígado',2]],bul:[['Açúcares, lipídeos, nucleotídeos, aminoácidos',0],['Enzimas, ATP, NADH: glicólise → ciclo → cadeia',1],['Ureia, ácidos graxos, gliconeogênese: alimentado × jejum',2]]},
 pts:['P1','P2','P3'],
 f:[T('Este é o aulão final, com o semestre inteiro conectado. A história tem três capítulos.',-1),T('Na P1, as peças: açúcares, lipídeos, nucleotídeos e aminoácidos.',0),T('Na P2, as máquinas e as moedas: as enzimas, o ATP e o NADH, na glicólise, no ciclo e na cadeia.',1),T('Na P3, as escolhas do fígado: o que fazer com aminoácidos e ácidos graxos, e como fabricar glicose.',2)]},
R('a1vR#11'),R('a2vR#5'),R('a3vR#13'),R('a4vR#7'),
R('a6vR#2'),R('a6vR#10'),R('a7vR#7'),R('a7vR#10'),R('a7v10#1'),R('a8vR#3'),R('a9v7#3'),R('a9vR#4'),R('a10v9#0'),R('a11v11#0'),R('a12v8#2'),
R('a10vR#0'),R('a10vR#4'),R('a11vR#3'),R('a11vR#4'),R('a12vR#1'),R('a12vR#5'),R('a12vR#6'),
{card:{tag:'Aulão final',t:'As cinco encruzilhadas do metabolismo',bul:[['Glicose-6-fosfato: glicólise, glicogênio, via das pentoses',0],['Piruvato: lactato, acetil-CoA, oxaloacetato, alanina',1],['Acetil-CoA: ciclo, ácidos graxos, corpos cetônicos (não vira glicose)',2],['Oxaloacetato: ciclo, gliconeogênese, aspartato → ureia',3],['α-cetoglutarato: ciclo e transaminação',4]],foot:'Abra a aba "Relações entre vias" para ver cada encruzilhada no mapa.'},
 pts:['G6P','Piruvato','Acetil-CoA','Oxaloacetato','α-cetoglutarato'],
 f:[T('As vias se encontram em cinco moléculas. A glicose-6-fosfato decide entre glicólise, glicogênio e via das pentoses.',0),T('O piruvato pode virar lactato, acetil-CoA, oxaloacetato ou alanina.',1),T('O acetil-CoA vai para o ciclo, para os ácidos graxos ou para os corpos cetônicos, mas nunca volta a ser glicose.',2),T('O oxaloacetato serve ao ciclo, à gliconeogênese e, como aspartato, à ureia.',3),T('E o alfa-cetoglutarato é ao mesmo tempo intermediário do ciclo e aceptor de grupos amino.',4)]},
{card:{tag:'Aulão final',t:'Quem decide o sentido: insulina × glucagon',cols:[['Insulina (alimentado)',[['GLUT4, glicólise, glicogênio',0],['Síntese de ácidos graxos e TAG',1]]],['Glucagon (jejum)',[['Lipólise e β-oxidação',2],['Gliconeogênese e corpos cetônicos',3]]]],foot:'Bons estudos — e use as pontes para cada relação.'},
 pts:['Glicólise','Síntese de AG','β-oxidação','Gliconeogênese'],
 f:[T('E quem decide o sentido de tudo são os hormônios. Com insulina, glicólise e armazenamento,',0),T('incluindo a síntese de ácidos graxos.',1),T('Com glucagon, lipólise e beta-oxidação,',2),T('gliconeogênese e corpos cetônicos. Esse é o semestre inteiro conectado. Bons estudos!',3)]}
]});

/* ------------------------------------------------------------------ */
/* Questões de Conexão                                                  */
/* ------------------------------------------------------------------ */
var Q=[
{id:'cxq1',con:true,v:'cxp1',t:'mc',q:'O ATP gasto na fase preparatória da glicólise (Aula 7) é, quimicamente, qual molécula da P1?',a:['Um nucleotídeo (adenina + ribose + três fosfatos), da Aula 3','Um aminoácido aromático, da Aula 4','Um monossacarídeo fosforilado, da Aula 1','Um lipídeo anfipático, da Aula 2'],r:0,e:'ATP é nucleotídeo; a hidrólise da ligação anidrido libera ≈ 30 kJ/mol (Aula 3, slide 51) — é essa energia que a glicólise gasta e recupera (Aula 7).'},
{id:'cxq2',con:true,v:'cxp1',t:'vf',q:'NAD⁺, FAD e coenzima A, estudados como nucleotídeos na Aula 3, são coenzimas do complexo da piruvato-desidrogenase (Aula 8).',r:true,e:'Verdadeiro: a PDH usa 5 coenzimas (TPP, lipoato, CoA, FAD, NAD⁺), 4 derivadas de vitaminas (Aula 8, slide 6; Aula 3, slide 52).'},
{id:'cxq3',con:true,v:'cxp1',t:'mc',q:'Por que a velocidade de uma enzima cai bruscamente acima da temperatura ótima (Aula 6)? Qual conceito da Aula 4 explica?',a:['Desnaturação: perda da estrutura tridimensional e da função','Formação de novas ligações peptídicas','Mutarrotação dos anômeros','Hidrogenação parcial'],r:0,e:'Aula 6, slide 49 + Aula 4, slide 79: desnaturação = perda de estrutura 3D suficiente para perder a função.'},
{id:'cxq4',con:true,v:'cxp1',t:'vf',q:'A membrana mitocondrial interna consegue manter o gradiente de prótons porque a bicamada lipídica (Aula 2) é uma barreira para íons como o H⁺.',r:true,e:'Aula 2, slide 27 (barreira a moléculas polares e íons) + Aula 9, slide 4 (impermeável a H⁺).'},
{id:'cxq5',con:true,v:'cxp1',t:'ab',q:'Explique, com dois exemplos, como moléculas estudadas na P1 reaparecem com função nas vias da P2.',g:'Exemplos: <b>glicogênio</b> (A1, ramificado α1→6, muitas extremidades não redutoras) → degradado pela <b>glicogênio-fosforilase</b> para alimentar a glicólise (A7); <b>ATP</b> (A3, anidrido ≈ 30 kJ/mol) → gasto e formado na glicólise e na ATP-sintase; <b>NAD⁺/FAD/CoA</b> (A3) → coenzimas da PDH e do ciclo (A8); <b>cadeias laterais</b> (A4) → sítio ativo (Ser195 da quimotripsina, A6); <b>bicamada</b> (A2) → membrana interna impermeável a H⁺ (A9).'},
{id:'cxq6',con:true,v:'cxp2',t:'mc',q:'Qual molécula liga a glicólise ao ciclo de Krebs, e qual enzima faz essa ponte?',a:['Piruvato → acetil-CoA, pelo complexo da piruvato-desidrogenase','Glicose-6-fosfato, pela hexocinase','Lactato, pela lactato-desidrogenase','Oxaloacetato, pela PEP-carboxicinase'],r:0,e:'Aula 8, slide 6: PDH = piruvato → acetil-CoA + CO₂; o acetil entra no ciclo (slide 14).'},
{id:'cxq7',con:true,v:'cxp2',t:'vf',q:'A glicólise ocorre na matriz mitocondrial, junto com o ciclo do ácido cítrico.',r:false,e:'Falso: a glicólise é citosólica (o NADH dela é "citosólico", Aula 9, slide 20); o ciclo ocorre na mitocôndria (Aula 8, slide 14).'},
{id:'cxq8',con:true,v:'cxp2',t:'mc',q:'Sem O₂, por que o músculo continua fazendo glicólise, mas o ciclo de Krebs para?',a:['A fermentação lática regenera o NAD⁺ para a glicólise; o ciclo depende da cadeia para reoxidar o NADH','A glicólise usa O₂ diretamente e o ciclo não','O ciclo usa glicose e a glicólise usa acetil-CoA','Sem O₂ a PDH é ativada'],r:0,e:'Aula 7, slide 55 (lactato desidrogenase regenera NAD⁺) + Aula 8, slides 3–4.'},
{id:'cxq9',con:true,v:'cxp2',t:'vf',q:'ATP, NADH e acetil-CoA altos ativam o complexo da piruvato-desidrogenase.',r:false,e:'Falso: ATP, NADH e acetil-CoA altos inibem a piruvato-desidrogenase (Aula 8, slide 26).'},
{id:'cxq10',con:true,v:'cxp2',t:'calc',q:'Quantos CO₂ são liberados por 1 glicose na PDH + ciclo do ácido cítrico?',num:6,unid:'CO₂',passos:['1 glicose → <b>2 piruvato</b> (glicólise, sem CO₂).','PDH: 2 piruvato → 2 acetil-CoA + <b>2 CO₂</b>.','Ciclo: 2 voltas × 2 CO₂ = <b>4 CO₂</b>.','Total: 2 + 4 = <b>6 CO₂</b> (os 6 carbonos da glicose).']},
{id:'cxq11',con:true,v:'cxp3',t:'mc',q:'Que enzima pertence, ao mesmo tempo, ao ciclo de Krebs e à cadeia transportadora de elétrons?',a:['Succinato-desidrogenase (= complexo II)','Citrato-sintase','ATP-sintase','Malato-desidrogenase'],r:0,e:'Aula 9, slide 13: o complexo II é a succinato-desidrogenase, a etapa 6 do ciclo (Aula 8, slide 20).'},
{id:'cxq12',con:true,v:'cxp3',t:'vf',q:'O complexo II bombeia prótons, como os complexos I, III e IV.',r:false,e:'Falso: no complexo II a transferência de elétrons não é acompanhada de bombeamento de prótons (Aula 9, slide 13).'},
{id:'cxq13',con:true,v:'cxp3',t:'mc',q:'Nenhuma etapa do ciclo de Krebs usa O₂. Por que, então, ele desacelera quando falta O₂?',a:['A cadeia para, o NADH não volta a NAD⁺ e o NADH acumulado inibe enzimas do ciclo','O O₂ é substrato da citrato-sintase','O CO₂ inibe a aconitase','O GTP é consumido pela cadeia'],r:0,e:'Aula 8, slide 28 (NADH inibe citrato-sintase e α-KG desidrogenase) + Aula 9 (O₂ aceptor final).'},
{id:'cxq14',con:true,v:'cxp3',t:'calc',q:'Com NADH = 2,5 ATP e FADH₂ = 1,5 ATP, quantos ATP rende uma volta do ciclo (3 NADH, 1 FADH₂, 1 GTP)?',num:10,unid:'ATP',passos:['3 NADH × 2,5 = <b>7,5</b>.','1 FADH₂ × 1,5 = <b>1,5</b>.','1 GTP = <b>1</b>.','Total = <b>10 ATP</b> por acetil-CoA (é o "× 10" da Aula 11, slide 16).']},
{id:'cxq15',con:true,v:'cxp4',t:'mc',q:'Qual par "mecanismo da Aula 6 → exemplo nas vias" está correto?',a:['Modificação covalente → PDH inativada pela PDH-cinase (fosforilação)','Alosteria → pepsinogênio virando pepsina','Zimogênio → PFK-1 inibida pelo ATP','Síntese de enzima → citrato ativando a acetil-CoA-carboxilase'],r:0,e:'Aula 8, slide 27. Pepsinogênio é zimogênio; ATP na PFK-1 e citrato na ACC são alosteria.'},
{id:'cxq16',con:true,v:'cxp4',t:'vf',q:'A hexocinase I (músculo, cérebro) tem Km menor que a hexocinase IV (fígado); pela Aula 6, menor Km significa maior afinidade pela glicose.',r:true,e:'Aula 7, slide 14 + Aula 6, slide 42.'},
{id:'cxq17',con:true,v:'cxp4',t:'mc',q:'A frutose-2,6-bifosfato ativa a PFK-1 e inibe a FBPase-1. Isso é um exemplo de:',a:['Regulação alostérica recíproca entre glicólise e gliconeogênese','Inibição irreversível','Inibição competitiva da hexocinase','Ativação de zimogênio'],r:0,e:'Aula 12, slide 22: F2,6BP é regulador (não intermediário): + PFK-1, − FBPase-1.'},
{id:'cxq18',con:true,v:'cxp4',t:'vf',q:'A PEP-carboxicinase é regulada principalmente pela síntese da enzima: o jejum e o glucagon aumentam; a glicose e a insulina diminuem.',r:true,e:'Aula 12, slide 25.'},
{id:'cxq19',con:true,v:'cxp4',t:'mc',q:'Se PFK-1 e FBPase-1 funcionassem ao mesmo tempo (ciclo fútil), o resultado seria:',a:['ATP → ADP + calor, sem produto útil','Glicose extra sem gasto','Mais NADPH','Mais oxigênio'],r:0,e:'Aula 12, slide 16: o mesmo modulador ativa uma e inibe a outra para evitar o ciclo fútil.'},
{id:'cxq20',con:true,v:'cxp5',t:'mc',q:'Na digestão das proteínas (Aula 10), o que acontece com a ligação peptídica da Aula 4?',a:['É hidrolisada por proteases (pepsina, tripsina…), liberando aminoácidos','É oxidada a ureia','É transformada em ligação glicosídica','Permanece intacta até o ciclo da ureia'],r:0,e:'Aula 10, slides 4–6; Aula 4, slide 41.'},
{id:'cxq21',con:true,v:'cxp5',t:'vf',q:'Na transaminação, o grupo amino passa para o α-cetoglutarato, formando glutamato; a coenzima é o piridoxal-fosfato (PLP).',r:true,e:'Aula 10, slide 10.'},
{id:'cxq22',con:true,v:'cxp5',t:'mc',q:'Valina, leucina e isoleucina (essenciais da Aula 4) são degradadas principalmente:',a:['No músculo, nos rins e no cérebro: o fígado não tem as aminotransferases delas','Só no fígado','Só no intestino','No tecido adiposo, como triacilglicerol'],r:0,e:'Aula 10, slide 11.'},
{id:'cxq23',con:true,v:'cxp5',t:'mc',q:'Qual aminoácido essencial (Aula 4) se acumula na fenilcetonúria (Aula 10)?',a:['Fenilalanina','Glicina','Glutamato','Alanina'],r:0,e:'Aula 10, slide 31: falta a fenilalanina-hidroxilase.'},
{id:'cxq24',con:true,v:'cxp5',t:'vf',q:'O esqueleto carbônico de aminoácidos glicogênicos pode virar glicose, enquanto o nitrogênio segue para a ureia.',r:true,e:'Aula 10, slide 26 + Aula 12, slides 11 e 13.'},
{id:'cxq25',con:true,v:'cxp6',t:'mc',q:'Por que o triacilglicerol (Aula 2) é a principal reserva de energia?',a:['Rende 9 kcal/g (contra 4) e fica armazenado sem água','É solúvel no sangue','Vira glicose inteiramente','É oxidado sem enzimas'],r:0,e:'Aula 2, slide 22.'},
{id:'cxq26',con:true,v:'cxp6',t:'vf',q:'Os sais biliares, anfipáticos (Aula 2), emulsificam as gorduras e aumentam a superfície de ação das lipases (Aula 11).',r:true,e:'Aula 2, slide 45 + Aula 11, slide 3.'},
{id:'cxq27',con:true,v:'cxp6',t:'calc',q:'Quantos acetil-CoA saem do palmitoil-CoA (16:0) na β-oxidação?',num:8,unid:'acetil-CoA',passos:['16:0 = <b>16 carbonos</b>, sem duplas (nomenclatura da Aula 2).','Cada acetil-CoA leva 2 C: 16 ÷ 2 = <b>8 acetil-CoA</b>.','São <b>7 voltas</b>: a última volta já libera 2 acetil-CoA (Aula 11, slide 14).']},
{id:'cxq28',con:true,v:'cxp6',t:'mc',q:'No jejum, por que o fígado transforma acetil-CoA em corpos cetônicos?',a:['O oxaloacetato é desviado para a gliconeogênese, e o acetil-CoA da β-oxidação sobra','Porque a insulina está alta','Porque o acetil-CoA vira glicose','Porque falta ácido graxo'],r:0,e:'Aula 11, slide 22.'},
{id:'cxq29',con:true,v:'cxp6',t:'vf',q:'O acetil-CoA dos ácidos graxos não vira glicose nos mamíferos (PDH irreversível); já o glicerol do triacilglicerol pode virar glicose.',r:true,e:'Aula 12, slides 14–15.'},
{id:'cxq30',con:true,v:'cxp7',t:'mc',q:'Após uma refeição rica em carboidratos (insulina alta), o que acontece no fígado?',a:['PFK-2 ativa → frutose-2,6-bifosfato ↑ → glicólise; ACC ativa → síntese de ácidos graxos','FBPase-2 ativa → gliconeogênese','β-oxidação e corpos cetônicos aumentam','PEP-carboxicinase aumenta'],r:0,e:'Aula 12, slide 23 + Aula 11, slide 38.'},
{id:'cxq31',con:true,v:'cxp7',t:'mc',q:'No jejum (glucagon alto), qual sequência está correta?',a:['PKA → lipases liberam AG → β-oxidação; F2,6BP ↓ → gliconeogênese; ↑ PEP-carboxicinase','Insulina → GLUT4 → glicólise muscular','ACC ativa → malonil-CoA alto → β-oxidação','PFK-2 ativa → glicólise hepática'],r:0,e:'Aula 11, slide 7; Aula 12, slides 23 e 25.'},
{id:'cxq32',con:true,v:'cxp7',t:'vf',q:'O citrato liga a glicólise à síntese de ácidos graxos: leva o acetil-CoA da mitocôndria ao citosol e ainda ativa a acetil-CoA-carboxilase.',r:true,e:'Aula 11, slides 26 e 37.'},
{id:'cxq33',con:true,v:'cxp7',t:'vf',q:'O malonil-CoA formado no estado alimentado ativa a carnitina-aciltransferase I.',r:false,e:'Falso: o malonil-CoA inibe a carnitina-aciltransferase I (Aula 11, slide 38).'},
{id:'cxq34',con:true,v:'cxa1',t:'mc',q:'Qual conceito da P1 explica por que as enzimas distinguem enantiômeros (P2)?',a:['Carbono α quiral: aminoácidos L e sítio ativo assimétrico','Ponto de fusão dos ácidos graxos','Forma Z do DNA','Mutarrotação da glicose'],r:0,e:'Aula 4, slides 8–10.'},
{id:'cxq35',con:true,v:'cxa1',t:'vf',q:'As ligações glicosídica (Aula 1), éster do TAG (Aula 2) e peptídica (Aula 4) se formam por condensação, com saída de água.',r:true,e:'Aula 1, slide 28; Aula 2, slide 20; Aula 4, slide 41.'},
{id:'cxq36',con:true,v:'cxa2',t:'mc',q:'Qual a ordem da oxidação completa da glicose?',a:['Glicólise (citosol) → PDH → ciclo do ácido cítrico → cadeia + ATP-sintase','Ciclo → glicólise → PDH → cadeia','Cadeia → ciclo → glicólise → PDH','PDH → glicólise → cadeia → ciclo'],r:0,e:'Aula 8, slides 2–5; Aula 9, slide 24.'},
{id:'cxq37',con:true,v:'cxa3',t:'vf',q:'Na P3, os três temas se encontram no fígado em jejum: o nitrogênio vira ureia, o acetil-CoA vira corpos cetônicos e lactato, glicerol e aminoácidos viram glicose.',r:true,e:'Aulas 10, 11 e 12.'},
{id:'cxq38',con:true,v:'cxa4',t:'mc',q:'Qual molécula recebe carbono da glicose, dos ácidos graxos e dos aminoácidos cetogênicos, mas não volta a ser glicose nos mamíferos?',a:['Acetil-CoA','Oxaloacetato','Glicose-6-fosfato','Piruvato'],r:0,e:'Aula 12, slide 15; Aula 10, slide 26.'},
{id:'cxq39',con:true,v:'cxa4',t:'ab',q:'Escolha uma molécula-encruzilhada (glicose-6-fosfato, piruvato, acetil-CoA, oxaloacetato ou α-cetoglutarato) e explique pelo menos três vias que passam por ela, citando aulas de provas diferentes.',g:'Ex.: <b>oxaloacetato</b> — recebe o acetil para formar citrato (ciclo, A8); vira PEP na gliconeogênese (A12); é transaminado a aspartato, que doa o 2º N da ureia (A10). Ex.: <b>piruvato</b> — final da glicólise (A7), vira lactato sem O₂ (A7), acetil-CoA pela PDH (A8), oxaloacetato pela piruvato-carboxilase (A12) e alanina por transaminação (A10).'}
];

var F=[
{id:'cxf1',v:'cxp1',f:'Peça da P1 que forma o sítio ativo das enzimas?',b:'As cadeias laterais (R) dos aminoácidos (Aula 4 → Aula 6).'},
{id:'cxf2',v:'cxp1',f:'Por que a membrana mitocondrial interna segura o gradiente de H⁺?',b:'É uma bicamada lipídica impermeável a íons/H⁺ (Aula 2 → Aula 9).'},
{id:'cxf3',v:'cxp2',f:'Glicólise × ciclo de Krebs: qual a ponte?',b:'Piruvato → acetil-CoA + CO₂ pela PDH (irreversível).'},
{id:'cxf4',v:'cxp2',f:'CO₂ por glicose (PDH + ciclo)?',b:'6 = 2 (PDH) + 4 (2 voltas do ciclo).'},
{id:'cxf5',v:'cxp3',f:'Enzima do ciclo que também é complexo da cadeia?',b:'Succinato-desidrogenase = complexo II (não bombeia H⁺).'},
{id:'cxf6',v:'cxp3',f:'ATP por volta do ciclo?',b:'10 = 3 NADH (7,5) + 1 FADH₂ (1,5) + 1 GTP.'},
{id:'cxf7',v:'cxp4',f:'Três exemplos de fosforilação regulando vias',b:'PDH (PDH-cinase), glicogênio-fosforilase a/b, ACC (glucagon), PFK-2/FBPase-2, piruvato-cinase L.'},
{id:'cxf8',v:'cxp4',f:'Enzima regulada por transcrição na gliconeogênese',b:'PEP-carboxicinase (jejum/glucagon ↑; glicose/insulina ↓).'},
{id:'cxf9',v:'cxp5',f:'Destino do grupo amino × do esqueleto',b:'Amino → transaminação (PLP) → glutamato → NH₄⁺ → ureia. Esqueleto → 6 produtos → CO₂, glicose ou corpos cetônicos.'},
{id:'cxf10',v:'cxp6',f:'Palmitato 16:0 na β-oxidação',b:'7 voltas → 8 acetil-CoA, 7 FADH₂, 7 NADH → 108 ATP.'},
{id:'cxf11',v:'cxp6',f:'O que vira glicose: glicerol ou acetil-CoA?',b:'Glicerol (→ DHAP). Acetil-CoA não (PDH irreversível).'},
{id:'cxf12',v:'cxp7',f:'Alimentado × jejum no fígado (F2,6BP)',b:'Insulina → PFK-2 → F2,6BP ↑ → glicólise. Glucagon → FBPase-2 → F2,6BP ↓ → gliconeogênese.'},
{id:'cxf13',v:'cxp7',f:'Duas funções do citrato na síntese de AG',b:'Leva o acetil-CoA ao citosol (citrato-liase) e ativa a acetil-CoA-carboxilase.'},
{id:'cxf14',v:'cxa4',f:'Cinco encruzilhadas do metabolismo',b:'Glicose-6-P, piruvato, acetil-CoA, oxaloacetato, α-cetoglutarato.'}
];

B.modulos.push({id:'conexoes',titulo:'Conexões: pontes e aulões',icone:'🔗',cor:'#7c3aed',provas:[1,2,3],videos:V,questoes:Q,flash:F});
})();
