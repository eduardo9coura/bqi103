/* 🔗 Relações entre vias (destaque do professor: "qual a relação da glicólise com o ciclo de Krebs...")
   1) Vídeos e questões de relação da P2 (aulas 7, 8 e 9), inseridos antes do resumão de cada aula.
   2) Dados da seção "🔗 Relações entre vias" (#/relacoes). */
(function(){
var A={};BQI.aulas.forEach(function(a){A[a.id]=a;});
function add(id,video,qs,fl,pg,res){var a=A[id];if(!a)return;var i=a.videos.findIndex(function(v){return v.resumao;});if(i<0)i=a.videos.length;a.videos.splice(i,0,video);
  a.questoes=a.questoes.concat(qs);a.flash=a.flash.concat(fl||[]);a.pega=a.pega.concat(pg||[]);if(res)a.resumo+=res;}

/* ---------------------------- AULA 7 ---------------------------- */
add('a7',{id:'a7v10',rel:true,titulo:'🔗 Relações: glicólise × ciclo de Krebs, cadeia respiratória, fermentação e via das pentoses',slides:'6–67',
resumo:'Como a glicólise se liga às outras vias (o que mais cai em prova). (1) Glicólise × ciclo do ácido cítrico: glicose (6 C) → 2 piruvato (3 C); em condições aeróbias, o piruvato é oxidado a acetato (acetil-CoA, pelo complexo da piruvato-desidrogenase, na mitocôndria), que entra no ciclo e é oxidado até CO₂ e H₂O. (2) Glicólise × cadeia respiratória: o NADH formado pela gliceraldeído-3-fosfato-desidrogenase é reoxidado a NAD⁺ passando seus elétrons ao O₂ na respiração mitocondrial (entra por lançadeiras; Aula 9). (3) Glicólise × fermentação: sem O₂, o piruvato vira lactato (lactato-desidrogenase) ou acetaldeído → etanol; nos dois casos o NADH volta a NAD⁺, que a gliceraldeído-3-fosfato-desidrogenase precisa para a glicólise continuar; rende só os 2 ATP da glicólise. (4) Glicólise × via das pentoses-fosfato: as duas partem da glicose-6-fosfato; a via das pentoses produz ribose-5-fosfato (DNA, RNA, coenzimas) e NADPH (biossíntese redutora, glutationa), e na fase não oxidativa as pentoses-fosfato são recicladas em glicose-6-fosfato. Encruzilhadas: glicose-6-fosfato e piruvato.',
mapa:{c:'Glicólise e as outras vias',r:[['Ciclo de Krebs',['Piruvato → acetil-CoA (PDH)','Oxidação até CO₂ + H₂O']],['Cadeia respiratória',['NADH da G3P-desidrogenase → O₂','Lançadeiras (Aula 9)']],['Fermentação',['Sem O₂: lactato ou etanol','Regenera NAD⁺','Só 2 ATP']],['Via das pentoses',['Parte da glicose-6-fosfato','NADPH + ribose-5-P','Pentoses → glicose-6-P']]]},
cenas:[
{s:6,pts:['Glicose → 2 piruvato','Energia em ATP e NADH'],f:[
 ['O professor adora perguntar como as vias se ligam. Vamos começar pela glicólise e ver para onde vão os seus produtos.'],
 ['A glicólise quebra a glicose, de seis carbonos, em duas moléculas de piruvato, de três carbonos.',[5,21,64,14],0],
 ['E guarda parte da energia em ATP e NADH. Cada um desses produtos tem um destino em outra via.',[5,40,64,14],1]]},
{s:53,pts:['Com O₂: piruvato → acetato → ciclo do ácido cítrico','NADH → O₂ na respiração mitocondrial'],f:[
 ['Com oxigênio, o piruvato é oxidado a acetato, que entra no ciclo do ácido cítrico e é oxidado até CO₂ e água. Essa é a ligação entre a glicólise e o ciclo de Krebs.',[3,18,95,15],0],
 ['E o NADH formado pela gliceraldeído-3-fosfato-desidrogenase é reoxidado a NAD⁺, passando seus elétrons ao oxigênio na respiração mitocondrial. Essa é a ligação entre a glicólise e a cadeia respiratória.',[3,40,95,25],1]]},
{s:54,pts:['Acetil-CoA: oxidação completa','Sem O₂: lactato ou etanol'],f:[
 ['Este esquema resume os destinos do piruvato. À direita, o acetil-CoA segue para a oxidação completa, no ciclo do ácido cítrico.',[61,28,20,62],0],
 ['No centro e à esquerda, sem oxigênio, o piruvato vira lactato, ou acetaldeído e depois etanol. Repare: nesses caminhos o NADH volta a NAD⁺.',[14,30,45,62],1]]},
{s:55,pts:['A fermentação regenera o NAD⁺','Sem NAD⁺, a glicólise para'],f:[
 ['Por que fermentar? A lactato-desidrogenase usa o NADH e devolve o NAD⁺.',[2,33,57,38],0],
 ['Esse NAD⁺ volta para a glicólise: os 2 NAD⁺ que viram 2 NADH são regenerados ao formar 2 lactatos.',[3,72,50,26],0],
 ['Quem precisa dele é a gliceraldeído-3-fosfato-desidrogenase. Sem regenerar o NAD⁺, a glicólise pararia. Por isso a fermentação rende só os 2 ATP da glicólise.',[58,49,40,48],1]]},
{s:61,pts:['Pentoses partem da glicose-6-fosfato','Produz NADPH e ribose-5-fosfato'],f:[
 ['Outra ligação: a via das pentoses-fosfato é uma via alternativa de oxidação da glicose-6-fosfato, o mesmo ponto de partida da glicólise.',[0,20,97,8],0],
 ['Ela produz ribose-5-fosfato, para DNA, RNA e coenzimas, e NADPH, para a biossíntese redutora.',[3,33,80,47],1],
 ['Pega-ratão: o NADPH serve à biossíntese; o NADH da glicólise serve à produção de ATP na fosforilação oxidativa.',[3,73,80,7],1]]},
{s:67,pts:['Pentoses recicladas em glicose-6-fosfato','Glicose-6-P e piruvato: encruzilhadas'],f:[
 ['Na fase não oxidativa, as pentoses-fosfato são recicladas em glicose-6-fosfato.',[3,18,95,12],0],
 ['Assim, quando a célula precisa mais de NADPH do que de ribose, os carbonos voltam ao ponto de partida da glicólise. Guarde as duas encruzilhadas: glicose-6-fosfato e piruvato.',null,1]]}
]},
[
{id:'a7q82',t:'mc',v:'a7v10',s:53,rel:1,fix:1,q:'🔗 Qual a relação entre a glicólise e o ciclo do ácido cítrico?',a:['Em condições aeróbias, o piruvato da glicólise é oxidado a acetil-CoA, que entra no ciclo e é oxidado até CO₂ e H₂O','O ciclo produz a glicose usada na glicólise','A glicólise ocorre na matriz mitocondrial, junto com o ciclo','Não há relação: são vias independentes'],r:0,e:'Slide 53 (e Aula 8, slide 6: complexo da piruvato-desidrogenase).'},
{id:'a7q83',t:'mc',v:'a7v10',s:53,rel:1,fix:1,q:'🔗 Em condições aeróbias, qual o destino do NADH formado na glicólise?',a:['É reoxidado a NAD⁺, passando os elétrons ao O₂ na respiração mitocondrial','É usado na síntese de ácidos graxos','Vira NADPH na via das pentoses','É excretado pela célula'],r:0,e:'Slide 53: NADH da gliceraldeído-3-fosfato-desidrogenase → cadeia respiratória.'},
{id:'a7q84',t:'mc',v:'a7v10',s:55,rel:1,fix:1,q:'🔗 Por que a fermentação lática é necessária para manter a glicólise sem O₂?',a:['Regenera o NAD⁺ consumido pela gliceraldeído-3-fosfato-desidrogenase','Produz mais ATP que a respiração','Fornece acetil-CoA ao ciclo do ácido cítrico','Produz NADPH para a biossíntese'],r:0,e:'Slide 55: lactato-desidrogenase: piruvato + NADH → lactato + NAD⁺.'},
{id:'a7q85',t:'vf',v:'a7v10',s:54,rel:1,fix:1,q:'🔗 Na fermentação lática, o piruvato é reduzido a lactato e o NADH é reoxidado a NAD⁺, sem passar pelo ciclo do ácido cítrico nem pela cadeia respiratória.',r:true,e:'Slide 54: sem O₂, o piruvato não vai para o acetil-CoA.'},
{id:'a7q86',t:'mc',v:'a7v10',s:61,rel:1,fix:1,q:'🔗 Qual intermediário é o ponto de partida comum da glicólise e da via das pentoses-fosfato?',a:['Glicose-6-fosfato','Piruvato','Frutose-1,6-bifosfato','Acetil-CoA'],r:0,e:'Slide 61.'},
{id:'a7q87',t:'vf',v:'a7v10',s:61,rel:1,fix:1,q:'🔗 O NADPH da via das pentoses-fosfato é usado principalmente para gerar ATP na cadeia respiratória.',r:false,e:'Falso: NADPH → biossíntese redutora e glutationa; NADH → fosforilação oxidativa (slide 62).'},
{id:'a7q88',t:'mc',v:'a7v10',s:67,rel:1,fix:1,q:'🔗 O que acontece com as pentoses-fosfato quando a célula não precisa de ribose-5-fosfato?',a:['São recicladas em glicose-6-fosfato (fase não oxidativa)','São excretadas','Viram acetil-CoA diretamente','Acumulam no citosol'],r:0,e:'Slides 66–68.'},
{id:'a7q89',t:'ab',v:'a7v10',s:53,rel:1,q:'🔗 Explique o que acontece com o piruvato e com o NADH da glicólise (a) com O₂ e (b) sem O₂. Quantos ATP por glicose em cada caso?',g:'<b>(a) Com O₂:</b> o piruvato é oxidado a acetil-CoA (complexo da piruvato-desidrogenase) e oxidado até CO₂ + H₂O no <b>ciclo do ácido cítrico</b>; o NADH é reoxidado na <b>cadeia respiratória</b> (elétrons → O₂). Rende <b>30–32 ATP</b> por glicose. <b>(b) Sem O₂:</b> o piruvato é reduzido a <b>lactato</b> (lactato-desidrogenase) ou a acetaldeído → <b>etanol</b>; o NADH volta a <b>NAD⁺</b>, que a gliceraldeído-3-fosfato-desidrogenase precisa. Rende só os <b>2 ATP</b> da glicólise.'}
],
[
{id:'a7f91',v:'a7v10',f:'🔗 Glicólise × ciclo de Krebs',b:'Com O₂: piruvato → acetil-CoA (PDH, mitocôndria) → ciclo → CO₂ + H₂O.'},
{id:'a7f92',v:'a7v10',f:'🔗 Glicólise × fermentação',b:'Sem O₂: piruvato → lactato ou etanol, regenerando o NAD⁺ da gliceraldeído-3-fosfato-desidrogenase. Só 2 ATP.'},
{id:'a7f93',v:'a7v10',f:'🔗 Glicólise × via das pentoses',b:'Ambas partem da glicose-6-fosfato. Pentoses: NADPH + ribose-5-P; as pentoses são recicladas em glicose-6-P.'}
],
[{t:'🔗 NADH ≠ NADPH',d:'NADH (glicólise, ciclo) → ATP na cadeia respiratória. NADPH (via das pentoses) → biossíntese redutora e glutationa.'},
 {t:'🔗 Fermentação não é para fazer ATP extra',d:'Ela serve para regenerar o NAD⁺; o ATP continua sendo só o da glicólise (2 por glicose).'}],
'<h3>🔗 Relações com outras vias</h3><ul><li><b>Glicólise × ciclo do ácido cítrico:</b> com O₂, piruvato → acetil-CoA (PDH) → ciclo → CO₂ + H₂O.</li><li><b>Glicólise × cadeia respiratória:</b> o NADH da gliceraldeído-3-fosfato-desidrogenase é reoxidado com elétrons indo ao O₂.</li><li><b>Glicólise × fermentação:</b> sem O₂, lactato ou etanol regeneram o NAD⁺; só 2 ATP.</li><li><b>Glicólise × via das pentoses:</b> partem da glicose-6-fosfato; NADPH + ribose-5-P; pentoses recicladas em glicose-6-P.</li></ul>'
);

/* ---------------------------- AULA 8 ---------------------------- */
add('a8',{id:'a8v7',rel:true,titulo:'🔗 Relações: ciclo de Krebs × glicólise, cadeia respiratória, ácidos graxos e aminoácidos',slides:'2–26',
resumo:'Como o ciclo do ácido cítrico se liga às outras vias (o que mais cai em prova). (1) Glicólise × ciclo: a glicólise é só a primeira etapa da oxidação completa da glicose; o piruvato (produto final da glicólise e de alguns aminoácidos: alanina, cisteína, glicina, serina, treonina e triptofano) é convertido pelo complexo da piruvato-desidrogenase, na mitocôndria, em acetil-CoA + CO₂ + NADH (ΔG′° = −33,4 kJ/mol, irreversível). (2) Estágio 1: açúcares, ácidos graxos e alguns aminoácidos convergem no acetil-CoA. (3) Ciclo × cadeia respiratória: por acetil-CoA, o ciclo gera 2 CO₂, 3 NADH, 1 FADH₂ e 1 GTP; a cadeia reoxida NADH e FADH₂ e passa os elétrons ao O₂; se o NADH se acumula, inibe a citrato-sintase e a α-cetoglutarato-desidrogenase. (4) Balanço: glicólise = 2 ATP; com o ciclo e a fosforilação oxidativa, 30–32 ATP por glicose. (5) Via anfibólica: participa do catabolismo de carboidratos, ácidos graxos e aminoácidos e fornece precursores (glicose via oxaloacetato/PEP, ácidos graxos e esteróis via citrato, glutamato via α-cetoglutarato, aspartato via oxaloacetato, porfirinas via succinil-CoA); as reações anapleróticas repõem os intermediários (piruvato-carboxilase: piruvato + HCO₃⁻ + ATP → oxaloacetato, no fígado e rins). (6) Regulação: a PDH é inibida por ATP, NADH e acetil-CoA elevados (energia suficiente) e, no esquema, por ácidos graxos.',
mapa:{c:'Ciclo de Krebs e as outras vias',r:[['Glicólise',['Piruvato → acetil-CoA (PDH)','Glicólise = 1ª etapa']],['Convergência',['Açúcares, ácidos graxos e aminoácidos → acetil-CoA']],['Cadeia respiratória',['3 NADH + 1 FADH₂ por acetil-CoA','NADH acumulado inibe o ciclo']],['Via anfibólica',['Precursores de biossíntese','Anapleróticas: piruvato-carboxilase']],['Regulação',['ATP, NADH, acetil-CoA ⊣ PDH']]]},
cenas:[
{s:2,pts:['Glicólise: 1ª etapa','Açúcar, ácido graxo e aminoácidos → acetil-CoA'],f:[
 ['O ciclo do ácido cítrico é o centro do metabolismo. Vamos ver como ele se liga às outras vias, que é o que o professor mais pergunta.'],
 ['Primeiro: a glicólise é apenas a primeira etapa da oxidação completa da glicose a CO₂ e água.',[30,9,68,24],0],
 ['No estágio 1, açúcares, ácidos graxos e alguns aminoácidos são oxidados ao mesmo composto de dois carbonos: o grupo acetil do acetil-CoA.',[30,64,68,30],1],
 ['Veja no esquema: as três setas de cima convergem no acetil-CoA.',[0,1,30,36],1]]},
{s:6,pts:['Piruvato: final da glicólise e de alguns aminoácidos','PDH: piruvato → acetil-CoA + CO₂'],f:[
 ['A ponte entre a glicólise e o ciclo é o complexo da piruvato-desidrogenase. O piruvato é o produto final da glicólise.',[2,9,96,6],0],
 ['Ele também vem da oxidação de alguns aminoácidos: alanina, cisteína, glicina, serina, treonina e triptofano.',[2,15,96,10],0],
 ['Na mitocôndria, a PDH converte o piruvato em acetil-CoA e CO₂, gerando NADH.',[2,26,96,15],1],
 ['O delta G é muito negativo, menos 33,4 quilojoules por mol: a reação é irreversível.',[20,52,52,46],1]]},
{s:3,pts:['Acetil-CoA oxidado a CO₂ no ciclo','Energia guardada em NADH e FADH₂'],f:[
 ['No estágio 2, o acetil entra no ciclo do ácido cítrico e é oxidado a CO₂.',[32,5,67,21],0],
 ['A energia fica nos transportadores NADH e FADH₂. Por acetil-CoA: três NADH, um FADH₂ e um GTP.',[32,73,67,21],1]]},
{s:4,pts:['A cadeia reoxida NADH e FADH₂','O₂: aceptor final'],f:[
 ['No estágio 3, a cadeia transportadora reoxida esses NADH e FADH₂, e os elétrons chegam ao oxigênio. Essa é a ligação entre o ciclo e a cadeia respiratória.',[30,10,68,30],0],
 ['Se o NADH não é reoxidado, ele se acumula e inibe etapas do ciclo, como a citrato-sintase. Por isso o ciclo depende da cadeia e do oxigênio.',[0,70,30,30],1]]},
{s:5,pts:['Glicólise: 2 ATP','Com o ciclo e a fosforilação oxidativa: 30–32 ATP'],f:[
 ['O balanço mostra o peso dessa ligação: a glicólise, no citoplasma, rende 2 ATP.',[23,17,19,30],0],
 ['Com o ciclo de Krebs e a fosforilação oxidativa, na mitocôndria, chegam a 30 a 32 ATP por glicose, contando os 2 da glicólise.',[50,15,49,37],1]]},
{s:23,pts:['Via anfibólica: catabolismo e anabolismo','Anapleróticas repõem intermediários'],f:[
 ['O ciclo é uma via anfibólica: participa do catabolismo de carboidratos, ácidos graxos e aminoácidos.',[62,10,37,25],0],
 ['E fornece precursores para biossínteses: glicose, pelo oxaloacetato e fosfoenolpiruvato; ácidos graxos, pelo citrato; glutamato, pelo alfa-cetoglutarato; aspartato, pelo oxaloacetato; e porfirinas, pelo succinil-CoA.',[1,13,61,85],0],
 ['Quando esses intermediários saem, as reações anapleróticas os repõem. A piruvato-carboxilase transforma piruvato em oxaloacetato.',[62,51,37,47],1]]},
{s:26,pts:['ATP, NADH e acetil-CoA altos inibem a PDH','Energia suficiente: o piruvato é poupado'],f:[
 ['A regulação amarra tudo: a PDH é inibida quando ATP, NADH e acetil-CoA estão altos, ou seja, com energia suficiente.',[40,10,58,40],0],
 ['No esquema, até os ácidos graxos aparecem inibindo a PDH: quando há gordura sendo oxidada, o piruvato da glicólise é poupado.',[0,1,32,26],1]]}
]},
[
{id:'a8q85',t:'mc',v:'a8v7',s:2,rel:1,fix:1,q:'🔗 Qual composto é o ponto de convergência do catabolismo de açúcares, ácidos graxos e aminoácidos antes do ciclo do ácido cítrico?',a:['Acetil-CoA','Oxaloacetato','Glicose-6-fosfato','Lactato'],r:0,e:'Slide 2: estágio 1 da respiração.'},
{id:'a8q86',t:'mc',v:'a8v7',s:6,rel:1,fix:1,q:'🔗 Qual complexo enzimático liga a glicólise ao ciclo do ácido cítrico?',a:['Complexo da piruvato-desidrogenase (piruvato → acetil-CoA + CO₂)','Piruvato-cinase','Citrato-sintase','Lactato-desidrogenase'],r:0,e:'Slide 6.'},
{id:'a8q87',t:'mc',v:'a8v7',s:3,rel:1,fix:1,q:'🔗 Como o ciclo do ácido cítrico se liga à cadeia respiratória?',a:['Fornece NADH e FADH₂, que a cadeia reoxida, passando os elétrons ao O₂','Fornece O₂ à cadeia','Consome todo o ATP produzido pela cadeia','Produz glicose para a cadeia'],r:0,e:'Slides 3 e 4.'},
{id:'a8q88',t:'vf',v:'a8v7',s:4,rel:1,fix:1,q:'🔗 Se a cadeia respiratória para e o NADH se acumula, o ciclo do ácido cítrico também desacelera, pois o NADH inibe a citrato-sintase e o complexo da α-cetoglutarato-desidrogenase.',r:true,e:'Slide 28: acúmulo de produto inibe as etapas limitantes.'},
{id:'a8q89',t:'mc',v:'a8v7',s:23,rel:1,fix:1,q:'🔗 Qual par de exemplos mostra o ciclo do ácido cítrico ligando catabolismo e biossíntese (via anfibólica)?',a:['Citrato retirado para a síntese de ácidos graxos, enquanto o acetil-CoA é oxidado a CO₂ no ciclo','Succinato retirado para a síntese de glicose no músculo, enquanto o acetil-CoA é reduzido a lactato no ciclo','Fumarato retirado para a síntese de ureia no fígado, enquanto o NADH é oxidado a NAD⁺ no ciclo','Malato retirado para a síntese de corpos cetônicos no cérebro, enquanto o FADH₂ é convertido em ATP no ciclo'],r:0,e:'Slide 23: o ciclo oxida acetil-CoA (catabolismo) e fornece intermediários para biossínteses — ex.: citrato para a síntese de ácidos graxos.'},
{id:'a8q90',t:'mc',v:'a8v7',s:23,rel:1,fix:1,q:'🔗 Qual reação anaplerótica repõe oxaloacetato a partir de um produto da glicólise?',a:['Piruvato + HCO₃⁻ + ATP → oxaloacetato (piruvato-carboxilase)','Citrato → isocitrato','Succinato → fumarato','Acetil-CoA → piruvato'],r:0,e:'Slides 23 e 24 (fígado e rins).'},
{id:'a8q91',t:'mc',v:'a8v7',s:26,rel:1,fix:1,q:'🔗 Com muito ATP, NADH e acetil-CoA (por exemplo, oxidando ácidos graxos), o que acontece com o complexo da PDH?',a:['É inibido, poupando o piruvato da glicólise','É ativado','Converte acetil-CoA em piruvato','Não é regulado'],r:0,e:'Slide 26.'},
{id:'a8q92',t:'calc',v:'a8v7',s:5,rel:1,q:'🔗 Em anaerobiose a glicólise rende 2 ATP por glicose; com o ciclo e a fosforilação oxidativa, até 32. Quantas vezes mais ATP a oxidação completa rende?',num:16,unid:'vezes',passos:['Anaerobiose: <b>2 ATP</b> (só glicólise).','Aerobiose: <b>32 ATP</b> (lançadeira do malato-aspartato).','32 ÷ 2 = <b>16 vezes</b> (com 30 ATP: 15 vezes).']},
{id:'a8q93',t:'ab',v:'a8v7',s:2,rel:1,q:'🔗 Explique a relação entre a glicólise, o ciclo do ácido cítrico e a cadeia respiratória (os três estágios da respiração celular).',g:'<b>Glicólise</b> (citosol): glicose → 2 piruvato + 2 ATP + 2 NADH; é só a 1ª etapa. <b>Estágio 1</b>: o piruvato entra na mitocôndria e o <b>complexo da PDH</b> forma acetil-CoA + CO₂ + NADH (ácidos graxos e aminoácidos também geram acetil-CoA). <b>Estágio 2</b>: o acetil-CoA entra no <b>ciclo do ácido cítrico</b> (com oxaloacetato → citrato) e é oxidado a 2 CO₂, gerando 3 NADH, 1 FADH₂ e 1 GTP. <b>Estágio 3</b>: a <b>cadeia respiratória</b> reoxida NADH e FADH₂, os elétrons vão ao <b>O₂</b> e a força próton-motriz gera ATP. Total: <b>30–32 ATP</b> por glicose. Sem a cadeia, o NADH acumula e inibe o ciclo.'}
],
[
{id:'a8f91',v:'a8v7',f:'🔗 Ponte glicólise → ciclo',b:'Complexo da piruvato-desidrogenase (mitocôndria): piruvato + CoA + NAD⁺ → acetil-CoA + CO₂ + NADH. Irreversível.'},
{id:'a8f92',v:'a8v7',f:'🔗 Ciclo → cadeia respiratória',b:'Por acetil-CoA: 3 NADH + 1 FADH₂ (+ 1 GTP, 2 CO₂). A cadeia reoxida e passa os elétrons ao O₂.'},
{id:'a8f93',v:'a8v7',f:'🔗 Via anfibólica',b:'Catabolismo de carboidratos, ácidos graxos e aminoácidos + precursores de biossíntese. Anapleróticas repõem (piruvato-carboxilase).'}
],
[{t:'🔗 Acetil-CoA não "vem só da glicose"',d:'Açúcares, ácidos graxos e alguns aminoácidos convergem no acetil-CoA (slide 2).'},
 {t:'🔗 O ciclo não usa O₂ diretamente',d:'Mas depende dele: sem a cadeia respiratória, o NADH acumula e inibe o ciclo.'}],
'<h3>🔗 Relações com outras vias</h3><ul><li><b>Glicólise × ciclo:</b> piruvato → acetil-CoA pelo complexo da PDH (mitocôndria, irreversível).</li><li><b>Convergência:</b> açúcares, ácidos graxos e aminoácidos → acetil-CoA.</li><li><b>Ciclo × cadeia respiratória:</b> 3 NADH + 1 FADH₂ por acetil-CoA → elétrons ao O₂; NADH acumulado inibe o ciclo.</li><li><b>Via anfibólica:</b> fornece precursores; anapleróticas repõem.</li><li><b>Regulação:</b> ATP, NADH e acetil-CoA altos inibem a PDH.</li></ul>'
);

/* ---------------------------- AULA 9 ---------------------------- */
add('a9',{id:'a9v7',rel:true,titulo:'🔗 Relações: cadeia respiratória × glicólise, piruvato-desidrogenase e ciclo de Krebs',slides:'2–24',
resumo:'Como a cadeia respiratória se liga às outras vias (o que mais cai em prova). (1) Depois da glicólise, a energia da oxidação dos compostos orgânicos fica no NADH e no FADH₂; a cadeia é a última etapa: reoxida as coenzimas e acopla o fluxo de elétrons à força próton-motriz e à síntese de ATP. (2) Por glicose: glicólise = 2 NADH + 2 ATP + 2 piruvato; complexo da piruvato-desidrogenase = 2 NADH; ciclo do ácido cítrico = 6 NADH + 2 FADH₂ + 2 GTP. (3) O ciclo ocorre na matriz; os complexos I–IV e a ATP-sintase ficam na membrana interna, impermeável à maioria das moléculas: o NADH citosólico da glicólise entra por lançadeiras — malato-aspartato (fígado, rins e coração; 2,5 ATP por NADH; 32 ATP por glicose) ou glicerol-3-fosfato (músculo esquelético e encéfalo; 1,5 ATP; 30 ATP). (4) Rendimento total: 30–32 ATP por glicose. (5) A cadeia regenera NAD⁺ e FAD para a glicólise e o ciclo continuarem; sem O₂ resta só a glicólise com fermentação (2 ATP).',
mapa:{c:'Cadeia respiratória e as outras vias',r:[['De onde vêm os elétrons',['Glicólise: 2 NADH','PDH: 2 NADH','Ciclo: 6 NADH + 2 FADH₂']],['Onde',['Ciclo na matriz','Complexos na membrana interna']],['Lançadeiras',['Malato-aspartato: 2,5 ATP','Glicerol-3-P: 1,5 ATP']],['Total',['30–32 ATP por glicose','Sem O₂: só 2 ATP']]]},
cenas:[
{s:2,pts:['Energia guardada em NADH e FADH₂','A cadeia é a última etapa'],f:[
 ['A cadeia respiratória é o destino final dos elétrons das outras vias. Vamos ver de onde eles vêm.'],
 ['Depois da glicólise, a energia da oxidação dos compostos orgânicos fica guardada no NADH e no FADH₂.',[33,17,65,27],0],
 ['A cadeia transportadora é a última etapa: reoxida essas coenzimas e acopla o fluxo de elétrons à força próton-motriz e à síntese de ATP.',[33,53,65,35],1]]},
{s:5,pts:['Glicólise: 2 NADH + 2 ATP','PDH: 2 NADH','Ciclo: 6 NADH + 2 FADH₂ + 2 GTP'],f:[
 ['Por glicose, a glicólise entrega 2 NADH, além de 2 ATP e 2 piruvatos.',[50,4,25,26],0],
 ['O complexo da piruvato-desidrogenase entrega mais 2 NADH.',[50,38,48,20],1],
 ['E o ciclo do ácido cítrico, 6 NADH, 2 FADH₂ e 2 GTP. Todo esse NADH e FADH₂ vai para a cadeia respiratória.',[50,65,40,33],2]]},
{s:4,pts:['Ciclo na matriz; complexos na membrana interna','Membrana interna impermeável'],f:[
 ['Onde isso acontece: o ciclo do ácido cítrico ocorre na matriz, e os complexos I a IV e a ATP-sintase ficam na membrana interna.',[3,25,35,72],0],
 ['A membrana interna é impermeável à maioria das moléculas pequenas. Então o NADH da glicólise, que está no citosol, não entra direto.',[42,8,57,10],1]]},
{s:20,pts:['NADH citosólico: 3 ou 5 ATP','Malato-aspartato 2,5; glicerol-3-fosfato 1,5'],f:[
 ['A tabela soma tudo: os 2 NADH citosólicos da glicólise valem 3 ou 5 ATP.',[3,27,95,8],0],
 ['Depende da lançadeira: malato-aspartato no fígado, rins e coração, 2,5 ATP por NADH; glicerol-3-fosfato no músculo esquelético e no encéfalo, 1,5.',[2,74,96,25],1],
 ['Total por glicose: 30 ou 32 ATP.',[3,56,95,6],1]]},
{s:22,pts:['Malato leva os elétrons para a matriz','Intermediários do ciclo na lançadeira'],f:[
 ['Repare que a lançadeira do malato-aspartato usa intermediários do ciclo de Krebs: o oxaloacetato recebe os elétrons do NADH no citosol e vira malato.',[0,26,20,8],0],
 ['O malato entra na matriz e devolve o NADH lá dentro. É mais uma ligação entre as vias.',[55,26,25,8],0]]},
{s:24,pts:['Glicólise → oxidação do piruvato → ciclo → fosforilação oxidativa','Total: 30–32 ATP'],f:[
 ['O esquema final liga as quatro etapas: glicólise no citosol; oxidação do piruvato, ciclo de Krebs e fosforilação oxidativa na mitocôndria.',[32,12,67,86],0],
 ['As setas de NADH e FADH₂ de cada etapa convergem para a fosforilação oxidativa, que produz a maior parte do ATP.',[36,36,52,10],1],
 ['E tudo depende do oxigênio, que recebe os elétrons e vira água. Sem oxigênio, restam só os 2 ATP da glicólise, com a fermentação.',[84,25,12,65],1]]}
]},
[
{id:'a9q65',t:'mc',v:'a9v7',s:5,rel:1,fix:1,q:'🔗 Por glicose, quantos NADH chegam à cadeia vindos da glicólise, da PDH e do ciclo do ácido cítrico, respectivamente?',a:['2, 2 e 6','2, 2 e 3','1, 1 e 3','4, 2 e 6'],r:0,e:'Slide 5.'},
{id:'a9q66',t:'mc',v:'a9v7',s:20,rel:1,fix:1,q:'🔗 Por que o NADH da glicólise rende menos ATP no músculo esquelético do que no fígado?',a:['No músculo usa a lançadeira do glicerol-3-fosfato (1,5 ATP); no fígado, a do malato-aspartato (2,5 ATP)','O músculo não tem cadeia respiratória','O NADH do músculo sempre vira lactato','O fígado não faz glicólise'],r:0,e:'Slide 20.'},
{id:'a9q67',t:'vf',v:'a9v7',s:4,rel:1,fix:1,q:'🔗 O NADH citosólico da glicólise não atravessa a membrana mitocondrial interna; seus elétrons entram por lançadeiras.',r:true,e:'Slides 4 e 20–23.'},
{id:'a9q68',t:'mc',v:'a9v7',s:2,rel:1,fix:1,q:'🔗 Qual a relação entre a cadeia respiratória e o ciclo do ácido cítrico?',a:['A cadeia reoxida o NADH e o FADH₂ do ciclo, regenerando NAD⁺ e FAD e produzindo ATP','O ciclo produz o O₂ usado pela cadeia','A cadeia fornece acetil-CoA ao ciclo','Ocorrem em organelas diferentes'],r:0,e:'Slides 2 e 5.'},
{id:'a9q69',t:'calc',v:'a9v7',s:20,rel:1,q:'🔗 Pela tabela, quantos ATP vêm só do NADH e do FADH₂ do ciclo do ácido cítrico por glicose (6 NADH + 2 FADH₂)?',num:18,unid:'ATP',passos:['6 NADH × 2,5 = <b>15 ATP</b>.','2 FADH₂ × 1,5 = <b>3 ATP</b>.','Total: 15 + 3 = <b>18 ATP</b> (mais 2 GTP do próprio ciclo).']},
{id:'a9q70',t:'vf',v:'a9v7',s:24,rel:1,fix:1,q:'🔗 Sem O₂, a célula continua rendendo 30–32 ATP por glicose, pois o ciclo do ácido cítrico independe da cadeia respiratória.',r:false,e:'Falso: sem O₂ restam só os 2 ATP da glicólise (com fermentação).'},
{id:'a9q71',t:'mc',v:'a9v7',s:22,rel:1,fix:1,q:'🔗 Na lançadeira do malato-aspartato, qual molécula leva os elétrons do NADH citosólico para a matriz?',a:['Malato (formado do oxaloacetato)','Citrato','Succinato','Acetil-CoA'],r:0,e:'Slide 22.'},
{id:'a9q72',t:'ab',v:'a9v7',s:5,rel:1,q:'🔗 Monte o caminho dos elétrons de uma glicose até o O₂, citando os NADH e FADH₂ de cada via e o rendimento total.',g:'<b>Glicólise</b> (citosol): 2 NADH (+ 2 ATP) → entram por <b>lançadeira</b> (malato-aspartato 2,5 ATP/NADH ou glicerol-3-fosfato 1,5). <b>PDH</b> (matriz): 2 NADH. <b>Ciclo do ácido cítrico</b> (matriz): 6 NADH + 2 FADH₂ (+ 2 GTP). Todos os NADH e FADH₂ são reoxidados na <b>cadeia</b> (complexos I–IV, membrana interna); os elétrons chegam ao <b>O₂</b> (→ H₂O) e a força próton-motriz move a ATP-sintase. Total: <b>30–32 ATP</b> por glicose.'}
],
[
{id:'a9f91',v:'a9v7',f:'🔗 NADH por glicose',b:'Glicólise 2 + PDH 2 + ciclo 6 = 10 NADH; + 2 FADH₂ do ciclo.'},
{id:'a9f92',v:'a9v7',f:'🔗 NADH da glicólise entra como?',b:'Por lançadeiras: malato-aspartato (fígado, rins, coração: 2,5 ATP) ou glicerol-3-fosfato (músculo, encéfalo: 1,5 ATP).'}
],
[{t:'🔗 30 ou 32 ATP?',d:'Depende da lançadeira do NADH da glicólise: glicerol-3-fosfato (30) ou malato-aspartato (32).'}],
'<h3>🔗 Relações com outras vias</h3><ul><li><b>De onde vêm os elétrons:</b> glicólise 2 NADH; PDH 2 NADH; ciclo 6 NADH + 2 FADH₂.</li><li><b>Lançadeiras:</b> o NADH citosólico entra pelo malato-aspartato (2,5 ATP) ou glicerol-3-fosfato (1,5 ATP).</li><li><b>Total:</b> 30–32 ATP por glicose; sem O₂, só 2.</li></ul>'
);

/* ------------------- dados da seção 🔗 Relações entre vias ------------------- */
BQI.relacoes={
hubs:[
 {id:'g6p',nome:'Glicose-6-fosfato',ic:'🍬',l:[
  [2,'Início da glicólise (hexocinase) e da via das pentoses-fosfato (Aula 7).'],
  [2,'Ponto de chegada das pentoses recicladas na fase não oxidativa (Aula 7).'],
  [2,'Liga o glicogênio à glicólise (vias alimentadoras, Aula 7).'],
  [3,'Último passo da gliconeogênese: glicose-6-fosfatase → glicose (contorno da hexocinase, Aula 12).']]},
 {id:'pir',nome:'Piruvato',ic:'⚗️',l:[
  [2,'Produto final da glicólise (Aula 7).'],
  [2,'Com O₂: complexo da PDH → acetil-CoA → ciclo do ácido cítrico (Aula 8).'],
  [2,'Sem O₂: lactato ou etanol, regenerando o NAD⁺ (Aula 7).'],
  [2,'Anaplerose: piruvato-carboxilase → oxaloacetato (Aula 8).'],
  [3,'Gliconeogênese: piruvato → oxaloacetato → PEP (1º contorno, Aula 12).'],
  [3,'Transaminação: piruvato ⇄ alanina (ciclo da glicose-alanina, Aulas 10 e 12).']]},
 {id:'acoa',nome:'Acetil-CoA',ic:'🔥',l:[
  [2,'Vem de açúcares (PDH), ácidos graxos e alguns aminoácidos (Aula 8).'],
  [2,'Entra no ciclo do ácido cítrico unindo-se ao oxaloacetato → citrato (Aula 8).'],
  [2,'Alto, inibe a PDH (Aula 8).'],
  [3,'Produto da β-oxidação (Aula 11) e dos aminoácidos cetogênicos (Aula 10).'],
  [3,'Sem oxaloacetato (jejum, diabetes): vira corpos cetônicos no fígado (Aula 11).'],
  [3,'Precursor da síntese de ácidos graxos no citosol, levado como citrato (Aula 11).'],
  [3,'Ativa a piruvato-carboxilase e não vira glicose em mamíferos (Aula 12).']]},
 {id:'oaa',nome:'Oxaloacetato',ic:'🔄',l:[
  [2,'Recebe o acetil-CoA no ciclo; reposto pela piruvato-carboxilase (Aula 8).'],
  [2,'Na lançadeira do malato-aspartato, leva os elétrons do NADH citosólico (como malato, Aula 9).'],
  [3,'Porta de saída do ciclo para a gliconeogênese: oxaloacetato → PEP (Aula 12).'],
  [3,'Vira aspartato, que leva o 2º N ao ciclo da ureia (bicicleta de Krebs, Aula 10).']]},
 {id:'akg',nome:'α-Cetoglutarato / glutamato',ic:'🧪',l:[
  [2,'Intermediário do ciclo; precursor do glutamato (via anfibólica, Aula 8).'],
  [3,'Recebe os grupos amino na transaminação e vira glutamato (Aula 10).'],
  [3,'A glutamato-desidrogenase devolve α-cetoglutarato e libera NH₄⁺ (Aula 10).'],
  [3,'Aminoácidos glicogênicos entram no ciclo como α-cetoglutarato, succinil-CoA e fumarato (Aulas 10 e 12).']]},
 {id:'nadh',nome:'NADH e FADH₂',ic:'⚡',l:[
  [2,'Gerados na glicólise (2 NADH), PDH (2 NADH) e ciclo (6 NADH + 2 FADH₂) por glicose (Aula 9).'],
  [2,'Reoxidados na cadeia respiratória: elétrons → O₂; 2,5 e 1,5 ATP (Aula 9).'],
  [2,'NADH acumulado inibe PDH e ciclo; sem O₂, a fermentação regenera o NAD⁺ (Aulas 7 e 8).'],
  [3,'A β-oxidação gera NADH e FADH₂ a cada volta (108 ATP por palmitoil-CoA, Aula 11).'],
  [3,'A gliconeogênese gasta 2 NADH por glicose (Aula 12).']]},
 {id:'nadph',nome:'NADPH',ic:'🛠️',l:[
  [2,'Produzido na via das pentoses-fosfato; biossíntese redutora e glutationa (Aula 7).'],
  [3,'Usado na síntese de ácidos graxos (via das pentoses e enzima málica, Aula 11).']]},
 {id:'dhap',nome:'Di-hidroxiacetona-fosfato / glicerol',ic:'🧈',l:[
  [2,'Intermediário da glicólise (aldolase / triose-fosfato-isomerase, Aula 7).'],
  [3,'O glicerol dos triacilgliceróis entra como glicerol-3-P → DHAP na gliconeogênese (Aula 12).'],
  [3,'A DHAP da glicólise vira glicerol-3-fosfato para formar triacilgliceróis (Aula 11).']]}
],
pares:[
 {p:2,a:'Glicólise',b:'Ciclo de Krebs',elo:'Piruvato → acetil-CoA (complexo da PDH)',v:'a8v7',t:'A glicólise é só a 1ª etapa da oxidação da glicose. Com O₂, o piruvato entra na mitocôndria e a PDH forma acetil-CoA + CO₂ + NADH (irreversível). O acetil-CoA se une ao oxaloacetato → citrato. ATP, NADH e acetil-CoA altos inibem a PDH (energia suficiente).'},
 {p:2,a:'Glicólise',b:'Cadeia respiratória',elo:'NADH citosólico → lançadeiras',v:'a9v7',t:'O NADH da gliceraldeído-3-fosfato-desidrogenase é reoxidado passando elétrons ao O₂. Como a membrana interna é impermeável, entra pelas lançadeiras: malato-aspartato (fígado, rins, coração; 2,5 ATP) ou glicerol-3-fosfato (músculo esquelético, encéfalo; 1,5 ATP). Glicólise sozinha: 2 ATP; com respiração: 30–32.'},
 {p:2,a:'Glicólise',b:'Fermentação',elo:'Regenerar o NAD⁺',v:'a7v10',t:'Sem O₂, o NADH não vai para a cadeia. O piruvato é reduzido a lactato (lactato-desidrogenase) ou a acetaldeído → etanol, devolvendo o NAD⁺ que a gliceraldeído-3-fosfato-desidrogenase exige. Rende só os 2 ATP da glicólise.'},
 {p:2,a:'Glicólise',b:'Via das pentoses',elo:'Glicose-6-fosfato',v:'a7v10',t:'As duas partem da glicose-6-fosfato. A via das pentoses produz NADPH (biossíntese redutora, glutationa) e ribose-5-fosfato (DNA, RNA, coenzimas). Na fase não oxidativa, as pentoses são recicladas em glicose-6-fosfato. NADPH ≠ NADH.'},
 {p:2,a:'Ciclo de Krebs',b:'Cadeia respiratória',elo:'NADH e FADH₂ → O₂',v:'a8v7',t:'Por acetil-CoA, o ciclo gera 3 NADH + 1 FADH₂ (+ 1 GTP, 2 CO₂). A cadeia (membrana interna) reoxida-os e regenera NAD⁺ e FAD para o ciclo (matriz) continuar. Se o NADH acumula, inibe a citrato-sintase e a α-cetoglutarato-desidrogenase.'},
 {p:2,a:'Ciclo de Krebs',b:'Biossínteses',elo:'Via anfibólica + anaplerose',v:'a8v7',t:'O ciclo catabolisa carboidratos, ácidos graxos e aminoácidos e fornece precursores: glicose (oxaloacetato/PEP), ácidos graxos (citrato), glutamato (α-cetoglutarato), aspartato (oxaloacetato), porfirinas (succinil-CoA). As reações anapleróticas repõem, como a piruvato-carboxilase.'},
 {p:3,a:'Aminoácidos',b:'Ciclo de Krebs e ureia',elo:'α-cetoglutarato, oxaloacetato, fumarato',v:'a10v9',t:'O α-cetoglutarato recebe os grupos amino (→ glutamato); a glutamato-desidrogenase o devolve. O oxaloacetato vira aspartato, que leva o 2º N à ureia; o fumarato do ciclo da ureia volta como malato (bicicleta de Krebs). Esqueletos entram como α-cetoglutarato, succinil-CoA, fumarato e oxaloacetato.'},
 {p:3,a:'Aminoácidos',b:'Glicólise e gliconeogênese',elo:'Alanina ⇄ piruvato',v:'a10v9',t:'No músculo, o piruvato da glicólise recebe o grupo amino e vira alanina; no fígado, a alanina volta a piruvato → glicose (gliconeogênese) e o N vai à ureia (ciclo da glicose-alanina). Glicogênicos → glicose; cetogênicos → acetil-CoA/acetoacetil-CoA → corpos cetônicos.'},
 {p:3,a:'β-oxidação',b:'Ciclo de Krebs e cadeia',elo:'Acetil-CoA + NADH + FADH₂',v:'a11v11',t:'A β-oxidação gera acetil-CoA (→ ciclo) e NADH + FADH₂ (→ cadeia). Juntas, rendem 108 ATP por palmitoil-CoA. O acetil-CoA só é oxidado no ciclo se houver oxaloacetato.'},
 {p:3,a:'Glicólise',b:'Síntese de ácidos graxos',elo:'Citrato leva o acetil-CoA ao citosol',v:'a11v11',t:'Excesso de carboidrato: glicose → piruvato → acetil-CoA (mitocôndria) → citrato → citosol → acetil-CoA → ACC → malonil-CoA → ácido graxo sintase → palmitato. NADPH da via das pentoses e enzima málica; DHAP → glicerol-3-P → triacilgliceróis. Insulina ativa a ACC; malonil-CoA inibe a carnitina-aciltransferase I.'},
 {p:3,a:'Gliconeogênese',b:'Corpos cetônicos',elo:'Oxaloacetato desviado',v:'a11v11',t:'No jejum e no diabetes não tratado, a gliconeogênese consome o oxaloacetato; o acetil-CoA da β-oxidação não entra no ciclo e vira corpos cetônicos, exportados como combustível.'},
 {p:3,a:'Glicólise',b:'Gliconeogênese',elo:'7 reações comuns, 3 contornos',v:'a12v8',t:'Compartilham as reações reversíveis; diferem nos 3 pontos irreversíveis (hexocinase × glicose-6-fosfatase; PFK-1 × FBPase-1; piruvato-cinase × piruvato-carboxilase + PEP-carboxicinase). Regulação recíproca (AMP, ATP, citrato, frutose-2,6-bifosfato; insulina × glucagon) evita ciclos fúteis. Glicólise rende 2 ATP; gliconeogênese gasta 4 ATP + 2 GTP + 2 NADH.'},
 {p:3,a:'Gliconeogênese',b:'Ciclo de Krebs',elo:'Oxaloacetato: porta de saída',v:'a12v8',t:'Os intermediários do ciclo (e os aminoácidos glicogênicos) chegam ao oxaloacetato → PEP → glicose. A lançadeira do malato leva o oxaloacetato e o NADH ao citosol. O citrato inibe a PFK-1.'},
 {p:3,a:'β-oxidação',b:'Gliconeogênese',elo:'Acetil-CoA ⊣ PDH; + piruvato-carboxilase',v:'a12v8',t:'No fígado em jejum, a β-oxidação eleva o nível energético e acumula acetil-CoA, que inibe a PDH e ativa a piruvato-carboxilase: o piruvato vai para a gliconeogênese. Mas o acetil-CoA não vira glicose (mamíferos não convertem acetil-CoA em piruvato); o glicerol sim.'},
 {p:3,a:'Glicólise do músculo',b:'Gliconeogênese do fígado',elo:'Ciclo de Cori (lactato)',v:'a12v8',t:'Na contração vigorosa, o músculo faz glicólise anaeróbia → lactato → sangue → fígado → glicose (gasta ATP) → sangue → músculo (glicogênio).'}
]
};
})();
