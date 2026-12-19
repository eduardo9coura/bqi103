/* =========================================================================
   BQI 103 · Bioquímica I (UFV) · P1 e P2 — Motor do site de estudo
   Tudo roda offline. Conteúdo das aulas fica em data/aulaN.js.
   ========================================================================= */
(function(){
'use strict';
var D = window.BQI || {aulas:[],gds:[],extras:{}};
D.aulas.sort(function(a,b){return a.n-b.n;});
var STORE_KEY = 'estudoSite::BQI103-UFV::P1';
var CPS = 14; // caracteres por segundo da narração em 1x (estimativa da linha do tempo)

/* ----------------------------- utilidades ----------------------------- */
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function strip(s){return String(s||'').replace(/<[^>]+>/g,'');}
function norm(s){return strip(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9α-ω ]+/g,' ').replace(/\s+/g,' ').trim();}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function fmt(t){t=Math.max(0,Math.round(t));var m=Math.floor(t/60),s=t%60;return m+':'+(s<10?'0':'')+s;}
function pct(a,b){return b?Math.round(100*a/b):0;}
function dayStr(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function toast(msg,ms){var t=$('#toast');t.innerHTML=msg;t.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove('show');},ms||2600);}
function lev(a,b){var m=a.length,n=b.length;if(!m)return n;if(!n)return m;var p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var prev=p[0];p[0]=i;for(j=1;j<=n;j++){var tmp=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=tmp;}}return p[n];}
function el(html){var d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild;}
function beep(){try{var C=window.AudioContext||window.webkitAudioContext;var c=new C();var o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=.12;o.start();setTimeout(function(){o.frequency.value=1320;},180);setTimeout(function(){o.stop();c.close();},420);}catch(e){}}

/* ----------------------------- armazenamento ----------------------------- */
var DEF = {v:1,theme:null,modo:'normal',watched:{},phase:{},notes:{},q:{},errs:{},flash:{},streak:{last:'',n:0},pomo:{phase:'foco',endAt:0,remaining:1500,running:false,count:0},sim:null,simF:'tudo',idModo:'mc',voice:'',vpos:{},prova:'all'};
var S, storageOK = true;
function isObj(x){return !!x&&typeof x==='object'&&!Array.isArray(x);}
function isNum(x){return typeof x==='number'&&isFinite(x);}
function isInt(x){return isNum(x)&&Math.floor(x)===x;}
function cloneDef(){return JSON.parse(JSON.stringify(DEF));}
/* Valida/limpa um estado de progresso. strict=true (importação): qualquer campo
   presente com tipo errado invalida o arquivo inteiro (retorna null) e nada é salvo.
   strict=false (carga): campo inválido volta ao padrão e entradas inválidas de
   mapas são descartadas, para estado corrompido não quebrar a abertura do site. */
function cleanState(d,strict){
  if(!isObj(d))return null;
  var out=cloneDef(),bad=false;
  function fail(){bad=true;}
  function badKey(k){return k==='__proto__'||k==='constructor'||k==='prototype';}
  function mapOf(val,entryOk){
    if(!isObj(val)){fail();return null;}
    var m={};
    for(var k in val){
      if(badKey(k)||!entryOk(val[k])){if(strict)fail();continue;}
      m[k]=val[k];
    }
    return m;
  }
  function oneOf(val,list){return list.indexOf(val)>=0;}
  for(var key in d){
    if(!(key in DEF)&&key!=='mmScale'){if(strict)fail();continue;}
    var v=d[key];
    switch(key){
      case 'v': if(v!==1)fail(); else out.v=1; break;
      case 'theme': if(v===null||oneOf(v,['light','dark']))out.theme=v; else fail(); break;
      case 'modo': if(oneOf(v,['normal','jogo']))out.modo=v; else fail(); break;
      case 'watched': case 'errs': {
        var mw=mapOf(v,function(x){return x===1||x===true;});
        if(mw)out[key]=mw; break; }
      case 'phase': {
        var mp=mapOf(v,function(x){return isNum(x)&&x>=0&&x<=100;});
        if(mp)out.phase=mp; break; }
      case 'notes': {
        var mn=mapOf(v,function(x){return typeof x==='string';});
        if(mn)out.notes=mn; break; }
      case 'vpos': {
        var mv=mapOf(v,function(x){return isInt(x)&&x>=0;});
        if(mv)out.vpos=mv; break; }
      case 'q': {
        var mq=mapOf(v,function(x){
          if(!isObj(x)||!isNum(x.n)||!isNum(x.ok)||x.n<0||x.ok<0||x.ok>x.n)return false;
          if(x.last!==undefined&&x.last!==0&&x.last!==1)return false;
          if(x.ts!==undefined&&(!isNum(x.ts)||x.ts<0))return false;
          return true;});
        if(mq)out.q=mq; break; }
      case 'flash': {
        var mf=mapOf(v,function(x){
          return isObj(x)&&isNum(x.due)&&x.due>=0&&isNum(x.ivl)&&x.ivl>=0&&
            isNum(x.ef)&&x.ef>0&&isInt(x.reps)&&x.reps>=0&&
            (x.isNew===undefined||typeof x.isNew==='boolean');});
        if(mf)out.flash=mf; break; }
      case 'streak': {
        if(!isObj(v)){fail();break;}
        var st={last:'',n:0},stOk=true;
        if(v.last!==undefined){if(typeof v.last==='string')st.last=v.last;else stOk=false;}
        if(v.n!==undefined){if(isInt(v.n)&&v.n>=0)st.n=v.n;else stOk=false;}
        if(stOk)out.streak=st;else fail();
        break; }
      case 'pomo': {
        if(!isObj(v)){fail();break;}
        var po=JSON.parse(JSON.stringify(DEF.pomo)),poOk=true;
        if(v.phase!==undefined){if(oneOf(v.phase,['foco','pausa']))po.phase=v.phase;else poOk=false;}
        if(v.endAt!==undefined){if(isNum(v.endAt)&&v.endAt>=0)po.endAt=v.endAt;else poOk=false;}
        if(v.remaining!==undefined){if(isNum(v.remaining)&&v.remaining>=0&&v.remaining<=86400)po.remaining=v.remaining;else poOk=false;}
        if(v.running!==undefined){if(typeof v.running==='boolean')po.running=v.running;else poOk=false;}
        if(v.count!==undefined){if(isInt(v.count)&&v.count>=0)po.count=v.count;else poOk=false;}
        if(poOk)out.pomo=po;else fail();
        break; }
      case 'sim': {
        if(v===null){out.sim=null;break;}
        var simOk=isObj(v)&&isNum(v.start)&&v.start>0&&isNum(v.dur)&&v.dur>0&&
          Array.isArray(v.qids)&&v.qids.length>0&&
          v.qids.every(function(id){return typeof id==='string'&&id.length>0;})&&
          isInt(v.idx)&&v.idx>=0&&v.idx<v.qids.length&&
          typeof v.done==='boolean'&&
          (v.recorded===undefined||typeof v.recorded==='boolean');
        var ans=null,chosen=null;
        if(simOk){
          ans=mapOf(v.ans,function(x){return x===0||x===1;});
          if(!ans)simOk=false;
          if(v.chosen!==undefined){
            chosen=mapOf(v.chosen,function(x){return typeof x==='string';});
            if(!chosen)simOk=false;
          }
        }
        if(simOk){
          out.sim={start:v.start,dur:v.dur,qids:v.qids.slice(),ans:ans,idx:v.idx,done:v.done};
          if(chosen)out.sim.chosen=chosen;
          if(v.recorded!==undefined)out.sim.recorded=v.recorded;
        }else fail();
        break; }
      case 'simF': if(oneOf(v,['tudo','con','vida','mol','pep']))out.simF=v; else fail(); break;
      case 'idModo': if(oneOf(v,['mc','digitar']))out.idModo=v; else fail(); break;
      case 'voice': if(typeof v==='string')out.voice=v; else fail(); break;
      case 'prova': {
        var pv=(v===1||v===2||v===3)?String(v):v;
        if(oneOf(pv,['all','1','2','3']))out.prova=pv; else fail();
        break; }
      case 'mmScale': if(isNum(v)&&v>=70&&v<=170)out.mmScale=v; else if(strict)fail(); break;
    }
    if(strict&&bad)return null;
  }
  return out;
}
function load(){
  var raw=null;
  try{raw=localStorage.getItem(STORE_KEY);localStorage.setItem(STORE_KEY+'::t','1');localStorage.removeItem(STORE_KEY+'::t');}catch(e){storageOK=false;}
  S = cloneDef();
  if(raw){try{var o=JSON.parse(raw);var c=cleanState(o,false);if(c)S=c;}catch(e){}}
}
var saveT;
function save(now){clearTimeout(saveT);var f=function(){try{localStorage.setItem(STORE_KEY,JSON.stringify(S));}catch(e){storageOK=false;$('#storageWarn').classList.remove('hidden');}};if(now)f();else saveT=setTimeout(f,250);}
window.addEventListener('pagehide',function(){save(true);});
document.addEventListener('visibilitychange',function(){if(document.hidden)save(true);});

/* ----------------------------- índice de conteúdo ----------------------------- */
var VIDEOS=[], VID={}, QS=[], QID={}, FL=[], AULA={}, MOD={};
function sentDur(t){return Math.max(1.6, strip(t).length/CPS);}
function prepVideo(v,aula,kind){
  v.aula=aula?aula.id:(kind||'gd'); v.kind=kind||'aula';
  v.sents=[];var t=0;
  (v.cenas||[]).forEach(function(c,ci){ c.t0=t; (c.f||[]).forEach(function(f){var d=sentDur(f[0]);v.sents.push({text:f[0],box:f[1]||null,pt:(f[2]==null?-1:f[2]),scene:ci,t0:t,d:d});t+=d;}); c.t1=t; });
  v.total=t; VID[v.id]=v;
  // áudio gravado (data/audio.js): os tempos reais de cada frase substituem a estimativa
  var A=(window.BQI.audio||{})[v.id];
  v.audioFallback=null;
  if(A&&Array.isArray(A.t)&&A.t.length===v.sents.length&&A.t.every(function(x){return Array.isArray(x)&&isNum(x[0]);})&&typeof A.src==='string'&&A.src&&isNum(A.dur)&&A.dur>0){var N=v.sents.length;
    v.sents.forEach(function(s,i){s.t0=i?A.t[i][0]:0;s.d=(i<N-1?A.t[i+1][0]:A.dur)-s.t0;});
    (v.cenas||[]).forEach(function(c,ci){var f=v.sents.filter(function(s){return s.scene===ci;});if(f.length){c.t0=f[0].t0;c.t1=f[f.length-1].t0+f[f.length-1].d;}});
    v.total=A.dur;v.audio=A.src;}
  else if(A){
    /* áudio gravado existe mas não bate com as frases: o player avisa na tela
       (badge) em vez de cair para a voz do navegador em silêncio */
    v.audioFallback={tempos:(A.t&&A.t.length!=null?A.t.length:0),frases:v.sents.length};
    try{console.warn('áudio ignorado (nº de frases diferente):',v.id,A.t&&A.t.length,v.sents.length);}catch(e){}}
}
/* cenas de módulos: {r:'a7v2#3'} reaproveita uma cena verificada (imagem, pontos e fala); {sa,s} usa um slide; {card} é um quadro desenhado */
function resolveScene(c){
  if(c.r){var p=c.r.split('#'),src=VID[p[0]],o=src&&(src.cenas||[])[+p[1]];
    if(!o){try{console.warn('cena não encontrada',c.r);}catch(e){}return {card:{t:'Cena indisponível'},pts:[],f:[['Esta cena não está disponível.',null,-1]]};}
    var aid=src.aula;return {img:o.img||imgSrc(aid,o.s),s:o.s,sa:(src.kind==='aula'?aid:null),pts:(c.pts||o.pts||[]).slice(),f:c.f||(c.pre||[]).concat(JSON.parse(JSON.stringify(o.f||[]))).concat(c.add||[])};}
  if(c.sa&&c.s&&!c.img)c.img=imgSrc(c.sa,c.s);
  return c;
}
function provasOf(x){var m=x&&x.mod&&MOD[x.mod];var v=x&&x.v&&VID[x.v];return (x&&x.provas)||(v&&v.provas)||(m&&m.provas)||[1,2,3];}
function modName(id){var m=MOD[id];return m?(m.icone+' '+m.titulo):'';}
function buildIndex(){
  D.aulas.forEach(function(a){
    AULA[a.id]=a;
    (a.videos||[]).forEach(function(v){prepVideo(v,a);VIDEOS.push(v);});
    function sceneOf(s){ // acha a cena (de vídeo normal) que mostra esse slide
      var vs=(a.videos||[]);
      for(var pass=0;pass<2;pass++) for(var i=0;i<vs.length;i++){ if(pass===0&&vs[i].resumao)continue; var cs=vs[i].cenas||[]; for(var j=0;j<cs.length;j++) if(cs[j].s===s) return {v:vs[i].id,c:j}; }
      return null;
    }
    function nearest(s){var best=null,bd=1e9;(a.videos||[]).forEach(function(v){if(v.resumao)return;(v.cenas||[]).forEach(function(c,j){var d=Math.abs(c.s-s);if(d<bd){bd=d;best={v:v.id,c:j};}});});return best;}
    function link(q){
      if(q.s!=null){var sc=sceneOf(q.s)||(q.v?null:nearest(q.s)); if(sc){ if(!q.v||q.v===sc.v){q.v=sc.v;q.c=sc.c;} } }
      if(q.v&&q.c==null){q.c=0; if(q.s!=null&&VID[q.v]){(VID[q.v].cenas||[]).forEach(function(c,j){if(c.s===q.s)q.c=j;});}}
      q.aula=a.id;
    }
    (a.questoes||[]).forEach(function(q){link(q);QS.push(q);QID[q.id]=q;});
    (a.ids||[]).forEach(function(q){q.t=q.t||'id';q.isId=true;link(q);QS.push(q);QID[q.id]=q;});
    (a.flash||[]).forEach(function(f){f.aula=a.id;FL.push(f);});
  });
  (D.gds||[]).forEach(function(g){(g.questoes||[]).forEach(function(gq){ if(gq.video){gq.video.id=gq.video.id||(gq.id+'v');gq.video.titulo=gq.video.titulo||('GD – Questão '+gq.n);prepVideo(gq.video,null,'gd');}
    (gq.partes||[]).forEach(function(p){p.aula='gd';p.gd=g.id;p.v=gq.video?gq.video.id:null;p.c=0;QID[p.id]=p;}); });});
  (D.modulos||[]).forEach(function(m){MOD[m.id]=m;
    (m.videos||[]).forEach(function(v){v.cenas=(v.cenas||[]).map(resolveScene);prepVideo(v,null,'mod');v.aula=m.id;v.mod=m.id;VIDEOS.push(v);});
    (m.questoes||[]).forEach(function(q){q.aula=m.id;q.mod=m.id;if(q.v&&q.c==null)q.c=0;QS.push(q);QID[q.id]=q;});
    (m.ids||[]).forEach(function(q){q.t=q.t||'id';q.isId=true;q.aula=m.id;q.mod=m.id;if(q.v&&q.c==null)q.c=0;QS.push(q);QID[q.id]=q;});
    (m.flash||[]).forEach(function(f){f.aula=m.id;f.mod=m.id;FL.push(f);});
  });
}
var ALL=null;
function provaOf(x){return String((x&&x.prova)||1);}
function applyProva(){
  if(!ALL)ALL={aulas:D.aulas.slice(),gds:(D.gds||[]).slice(),VIDEOS:VIDEOS.slice(),QS:QS.slice(),FL:FL.slice(),cr:((D.extras&&D.extras.cronograma)||[]).slice()};
  var p=S.prova||'all';if(p!=='all'&&!ALL.aulas.some(function(a){return provaOf(a)===p;}))p='all';
  var ok=function(x){return p==='all'||provaOf(x)===p;};
  D.aulas=ALL.aulas.filter(ok);D.gds=ALL.gds.filter(ok);
  var ids={};D.aulas.forEach(function(a){ids[a.id]=1;});
  var okM=function(x){return p==='all'||provasOf(x).indexOf(+p)>=0;};
  VIDEOS=ALL.VIDEOS.filter(function(v){return ids[v.aula]||(v.mod&&okM(v));});
  QS=ALL.QS.filter(function(q){return ids[q.aula]||(q.mod&&okM(q));});
  FL=ALL.FL.filter(function(f){return ids[f.aula]||(f.mod&&okM(f));});
  if(D.extras)D.extras.cronograma=ALL.cr.filter(function(r){return p==='all'||String(r.prova||1)===p;});
  var sel=$('#provaSel');if(sel)sel.value=S.prova||'all';
}
function provaLabel(){var p=S.prova||'all';return p==='1'?'Prova 1 (P1): Carboidratos a Proteínas':p==='2'?'Prova 2 (P2): Enzimas e metabolismo energético':p==='3'?'Prova 3 (P3): Aminoácidos, ácidos graxos e gliconeogênese':'Provas 1, 2 e 3 · todo o conteúdo';}
function provaTag(){var p=S.prova||'all';return p==='all'?'':'P'+p;}
function temaOf(q){var v=VID[q.v];return v?v.titulo:'Geral';}
function aulaName(id){return AULA[id]?('Aula '+AULA[id].n+' – '+AULA[id].titulo):(id==='gd'?'GDs':modName(id));}

/* ----------------------------- gamificação ----------------------------- */
function unlocked(vid){
  if(S.modo!=='jogo')return true;
  if(VID[vid]&&VID[vid].kind!=='aula')return true;
  var i=VIDEOS.findIndex(function(v){return v.id===vid;}); if(i<=0)return true;
  var j=i-1; while(j>0&&VIDEOS[j].rel)j--; var p=VIDEOS[j]; if(AULA[p.aula]&&AULA[VIDEOS[i].aula]&&provaOf(AULA[p.aula])!==provaOf(AULA[VIDEOS[i].aula]))return true; return !!S.watched[p.id] && (S.phase[p.id]||0)>=70;
}
function watchedCount(){return VIDEOS.filter(function(v){return S.watched[v.id];}).length;}
function aulaStats(a){var vs=a.videos||[],w=vs.filter(function(v){return S.watched[v.id];}).length;var sc=vs.map(function(v){return S.phase[v.id]||0;});var avg=sc.length?sc.reduce(function(x,y){return x+y;},0)/sc.length:0;return {total:vs.length,w:w,avg:avg,closed:vs.length>0&&w===vs.length&&avg>=80};}
function forca(){return watchedCount()*10+(S.pomo.count||0)*4;}
function muscle(){var tot=Math.max(1,VIDEOS.length*10);return Math.min(1.15,forca()/tot);}
function accessories(){
  var closed=D.aulas.filter(function(a){return aulaStats(a).closed;}).length;
  return {jaleco:closed>=1,oculos:closed>=2,aura:closed>=3,trofeu:closed>=4,halter:(S.pomo.count||0)>=4,closed:closed};
}
var LEVELS=['Calouro(a) curioso(a)','Aprendiz de laboratório','Monitor(a) de BQI','Bioquímico(a) em ação','Mestre das biomoléculas','Lenda da Bioquímica'];
function levelName(){var m=muscle();return LEVELS[Math.min(LEVELS.length-1,Math.floor(m*5))];}
function avatarSVG(){
  var m=Math.min(1.15,muscle()),A=accessories();
  var cx=100,sw=24+20*m,bic=5.5+10*m,fore=4.5+5*m,neck=9+5*m,skin='#f3c49b',shirt='#0d9488';
  var lx=cx-sw,rx=cx+sw;
  var s='<svg viewBox="0 0 200 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bonequinho evolutivo"><style>.bob{animation:avb 2.4s ease-in-out infinite}@keyframes avb{50%{transform:translateY(-3px)}}</style>';
  s+='<defs><radialGradient id="aurG"><stop offset="0" stop-color="#fde68a" stop-opacity=".95"/><stop offset=".6" stop-color="#f0abfc" stop-opacity=".45"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient><linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#facc15"/><stop offset="1" stop-color="#d97706"/></linearGradient></defs>';
  if(A.aura) s+='<circle cx="100" cy="118" r="100" fill="url(#aurG)"><animate attributeName="r" values="92;108;92" dur="2.2s" repeatCount="indefinite"/></circle>';
  s+='<ellipse cx="100" cy="222" rx="52" ry="7" fill="rgba(0,0,0,.18)"/><g class="bob">';
  // pernas
  s+='<rect x="'+(cx-21)+'" y="164" width="17" height="52" rx="8" fill="#1e3a8a"/><rect x="'+(cx+4)+'" y="164" width="17" height="52" rx="8" fill="#1e3a8a"/>';
  s+='<ellipse cx="'+(cx-13)+'" cy="216" rx="14" ry="6" fill="#111827"/><ellipse cx="'+(cx+13)+'" cy="216" rx="14" ry="6" fill="#111827"/>';
  // braços (pose de força)
  function arm(sx,dir){var ex=sx+dir*36, ux=sx+dir*17;
    return '<ellipse cx="'+ux+'" cy="101" rx="20" ry="'+bic+'" fill="'+skin+'"/>'+
      (m>.35?'<ellipse cx="'+(ux+dir*3)+'" cy="'+(98-bic*.35)+'" rx="9" ry="'+(bic*.55)+'" fill="#f8d4b2" opacity=".8"/>':'')+
      '<rect x="'+(ex-fore)+'" y="62" width="'+(fore*2)+'" height="42" rx="'+fore+'" fill="'+skin+'"/>'+
      '<circle cx="'+ex+'" cy="60" r="'+(8+2*m)+'" fill="'+skin+'"/>';}
  s+=arm(lx,-1)+arm(rx,1);
  if(A.halter){var hx=rx+36;s+='<rect x="'+(hx-22)+'" y="56" width="44" height="6" rx="3" fill="#475569"/><rect x="'+(hx-28)+'" y="47" width="9" height="24" rx="3" fill="#1f2937"/><rect x="'+(hx+19)+'" y="47" width="9" height="24" rx="3" fill="#1f2937"/>';}
  // tronco
  s+='<path d="M'+lx+',92 Q'+cx+',82 '+rx+',92 L'+(cx+19)+',170 L'+(cx-19)+',170 Z" fill="'+shirt+'"/>';
  if(m>.45) s+='<path d="M'+(cx-12)+',112 q12,8 24,0" stroke="#0f5e57" stroke-width="2.5" fill="none"/><path d="M'+cx+',100 v18" stroke="#0f5e57" stroke-width="2" />';
  if(m>.75) s+='<path d="M'+(cx-9)+',132 h18 M'+(cx-8)+',142 h16" stroke="#0f5e57" stroke-width="2"/>';
  s+='<text x="'+cx+'" y="152" text-anchor="middle" font-size="13" font-weight="900" fill="#ccfbf1" font-family="Arial">BQI</text>';
  if(A.jaleco) s+='<path d="M'+(lx-3)+',92 Q'+cx+',84 '+(rx+3)+',92 L'+(cx+27)+',182 L'+(cx+7)+',182 L'+(cx+6)+',104 L'+(cx-6)+',104 L'+(cx-7)+',182 L'+(cx-27)+',182 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><circle cx="'+(cx+16)+'" cy="128" r="2" fill="#94a3b8"/><circle cx="'+(cx+16)+'" cy="146" r="2" fill="#94a3b8"/><rect x="'+(cx-24)+'" y="118" width="11" height="13" rx="2" fill="none" stroke="#94a3b8"/><path d="M'+(cx-21)+',118 v-5" stroke="#2563eb" stroke-width="2"/>';
  // pescoço e cabeça
  s+='<rect x="'+(cx-neck/2)+'" y="68" width="'+neck+'" height="20" rx="4" fill="'+skin+'"/>';
  s+='<circle cx="100" cy="48" r="26" fill="'+skin+'"/>';
  s+='<path d="M74,46 Q76,18 100,20 Q126,18 127,44 Q118,30 104,32 Q90,26 74,46Z" fill="#3b2314"/>';
  var brow=1.5+2.5*m;
  s+='<path d="M86,'+(41-m)+' l9,'+(m*2)+'" stroke="#3b2314" stroke-width="'+brow+'" stroke-linecap="round"/><path d="M114,'+(41-m)+' l-9,'+(m*2)+'" stroke="#3b2314" stroke-width="'+brow+'" stroke-linecap="round"/>';
  s+='<circle cx="91" cy="49" r="3.2" fill="#1f2937"/><circle cx="109" cy="49" r="3.2" fill="#1f2937"/>';
  s+='<path d="M90,60 Q100,'+(66+m*3)+' 110,60" stroke="#7c2d12" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  s+='<circle cx="84" cy="57" r="3.5" fill="#fca5a5" opacity=".6"/><circle cx="116" cy="57" r="3.5" fill="#fca5a5" opacity=".6"/>';
  if(A.oculos) s+='<g fill="rgba(125,211,252,.35)" stroke="#0f172a" stroke-width="2.5"><rect x="81" y="42" width="16" height="13" rx="5"/><rect x="103" y="42" width="16" height="13" rx="5"/></g><path d="M97,48 h6 M81,47 l-7,-3 M119,47 l7,-3" stroke="#0f172a" stroke-width="2.5"/>';
  s+='</g>';
  if(A.trofeu) s+='<g transform="translate(160,170)"><path d="M-12,0 h24 v6 q0,16 -12,18 q-12,-2 -12,-18z" fill="url(#gold)"/><path d="M-12,4 q-9,0 -8,8 q1,6 9,6 M12,4 q9,0 8,8 q-1,6 -9,6" stroke="#d97706" stroke-width="2.5" fill="none"/><rect x="-3" y="24" width="6" height="10" fill="#d97706"/><rect x="-11" y="34" width="22" height="7" rx="2" fill="#92400e"/><text x="0" y="16" text-anchor="middle" font-size="10" font-weight="900" fill="#fff" font-family="Arial">P1</text></g>';
  s+='</svg>';
  return s;
}

/* ----------------------------- ofensiva e pomodoro ----------------------------- */
function touchStreak(){var d=dayStr();if(S.streak.last===d)return;var y=new Date();y.setDate(y.getDate()-1);S.streak.n=(S.streak.last===dayStr(y))?(S.streak.n||0)+1:1;S.streak.last=d;save();}
function streakNow(){var d=dayStr(),y=new Date();y.setDate(y.getDate()-1);return (S.streak.last===d||S.streak.last===dayStr(y))?S.streak.n:0;}
var POMO={foco:25*60,pausa:5*60};
function pomoRemaining(){var p=S.pomo;if(p.running)return Math.max(0,Math.round((p.endAt-Date.now())/1000));return p.remaining;}
function pomoToggle(){var p=S.pomo;if(p.running){p.remaining=pomoRemaining();p.running=false;}else{p.endAt=Date.now()+p.remaining*1000;p.running=true;touchStreak();}save();pomoPaint();}
function pomoReset(){S.pomo.running=false;S.pomo.phase='foco';S.pomo.remaining=POMO.foco;save();pomoPaint();}
function pomoTick(){var p=S.pomo;if(p.running&&pomoRemaining()<=0){beep();if(p.phase==='foco'){p.count=(p.count||0)+1;p.phase='pausa';p.remaining=POMO.pausa;p.endAt=Date.now()+POMO.pausa*1000;toast('🍅 Ciclo de foco completo! +4 de força para o bonequinho 💪 Pausa de 5 min.',4000);}else{p.phase='foco';p.running=false;p.remaining=POMO.foco;toast('⏰ Pausa encerrada. Bora para mais um ciclo de foco!',3500);}save();if(curRoute==='inicio')render();}pomoPaint();}
function pomoPaint(){$$('.pomoTime').forEach(function(e){e.textContent=fmt(pomoRemaining());});$$('.pomoPhase').forEach(function(e){e.textContent=S.pomo.phase==='foco'?'🎯 Foco (25 min)':'☕ Pausa (5 min)';});$$('.pomoBtn').forEach(function(e){e.textContent=S.pomo.running?'⏸ Pausar':'▶ Iniciar';});$$('.pomoCount').forEach(function(e){e.textContent=S.pomo.count||0;});}

/* ----------------------------- registro de respostas ----------------------------- */
function record(q,ok){
  var r=S.q[q.id]||{n:0,ok:0};r.n++;if(ok)r.ok++;r.last=ok?1:0;r.ts=Date.now();S.q[q.id]=r;
  if(ok)delete S.errs[q.id];else S.errs[q.id]=1;
  touchStreak();save();paintNav();
}
function errCount(){return Object.keys(S.errs).filter(function(k){return QID[k];}).length;}

/* ----------------------------- narração (Web Speech API) ----------------------------- */
var TTS={ok:('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window),voices:[],voice:null,tok:0,wd:null};
TTS.load=function(){if(!TTS.ok)return;var vs=speechSynthesis.getVoices()||[];TTS.voices=vs.filter(function(v){return /^pt/i.test(v.lang);});
  var pick=null;if(S.voice)pick=TTS.voices.find(function(v){return v.name===S.voice;});
  // 1º: voz do Antonio (Microsoft), percorrendo toda a lista de getVoices; pt-BR tem preferência
  if(!pick){var ant=vs.filter(function(v){return /antonio|antônio/i.test(v.name);});
    pick=ant.find(function(v){return /pt[-_]BR/i.test(v.lang)&&/online|natural/i.test(v.name);})||ant.find(function(v){return /pt[-_]BR/i.test(v.lang);})||ant[0]||null;
    if(pick&&TTS.voices.indexOf(pick)<0)TTS.voices.unshift(pick);}
  // sem Antonio no aparelho: padrão anterior (qualquer voz pt-BR)
  if(!pick){var br=TTS.voices.filter(function(v){return /pt[-_]BR/i.test(v.lang);});var pref=['Google','Luciana','Francisca','Thalita','Felipe','Microsoft'];for(var i=0;i<pref.length&&!pick;i++)pick=br.find(function(v){return v.name.indexOf(pref[i])>=0;});pick=pick||br[0]||TTS.voices[0]||null;}
  TTS.voice=pick;};
function speakable(t){
  var map={'α':' alfa ','β':' beta ','γ':' gama ','δ':' delta ','ε':' épsilon ','ω':' ômega ','Δ':' delta ','φ':' fi ','ψ':' psi ','→':' para ','↔':' e ','⇌':' em equilíbrio com ','≡':' ','Å':' angstrons ','≈':' aproximadamente ','≅':' aproximadamente ','×':' vezes ','±':' mais ou menos ','°C':' graus Celsius','₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','⁺':' mais','⁻':' menos','′':' linha'};
  t=strip(t);
  t=t.replace(/pKa/g,'pê cá á').replace(/pKR/g,'pê cá erre').replace(/pK/g,'pê cá').replace(/\bpI\b/g,'pê í').replace(/\bpH\b/g,'pê agá').replace(/kJ\/mol/g,'quilojoules por mol').replace(/kcal/g,'quilocalorias').replace(/NAD\+/g,'NAD mais').replace(/([0-9])'/g,'$1 linha');
  for(var k in map)t=t.split(k).join(map[k]);
  return t.replace(/\s+/g,' ').trim();
}
TTS.cancel=function(){TTS.tok++;clearTimeout(TTS.wd);if(TTS.ok){try{speechSynthesis.cancel();}catch(e){}}};
TTS.speak=function(text,rate,onend){
  TTS.cancel();var my=TTS.tok;var done=false;var t0=Date.now();
  var est=sentDur(text)*1000/rate;
  function fin0(){if(done||my!==TTS.tok)return;done=true;clearTimeout(TTS.wd);onend&&onend();}
  function fin(){if(done||my!==TTS.tok)return;var el=Date.now()-t0;
    // navegador sem voz: a fala "termina" na hora. Segura o texto na tela no ritmo da aula.
    if(TTS.ok&&el<est*0.3&&est>1500){TTS.fast=(TTS.fast||0)+1;if(TTS.fast>=3){TTS.ok=false;TTS.mute=true;toast('🔇 Não há voz sintetizada disponível neste navegador: a aula segue com a fala em legenda, no ritmo normal.',5000);}clearTimeout(TTS.wd);TTS.wd=setTimeout(fin0,est-el);return;}
    if(el>=est*0.3)TTS.fast=0;fin0();}
  if(!TTS.ok){TTS.wd=setTimeout(fin0,est);return 'timer';}
  try{
    var u=new SpeechSynthesisUtterance(speakable(text));u.lang='pt-BR';if(TTS.voice)u.voice=TTS.voice;u.rate=rate;u.pitch=1;
    u.onend=fin;u.onerror=function(ev){if(ev&&(ev.error==='interrupted'||ev.error==='canceled'))return;fin();};
    try{speechSynthesis.resume();}catch(e){}
    speechSynthesis.speak(u);
    TTS.wd=setTimeout(fin,est*2.4+4000); // vigia: se o navegador "engolir" o fim, segue em frente
  }catch(e){TTS.wd=setTimeout(fin0,est);}
  return 'tts';
};

/* ----------------------------- figura (zoom/recorte) ----------------------------- */
function imgSrc(aula,s){return 'img/'+aula+'/s-'+(s<10?'0':'')+s+'.jpg';}
var IMG_PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="#e2e8f0"/><text x="400" y="215" font-family="sans-serif" font-size="34" font-weight="bold" fill="#475569" text-anchor="middle">Imagem indisponível</text><text x="400" y="260" font-family="sans-serif" font-size="22" fill="#64748b" text-anchor="middle">o slide não carregou; a narração continua</text></svg>');
var IMG_ONERR=' onerror="this.onerror=null;this.src=\''+IMG_PH+'\'"';
function zoomTransform(box){if(!box)return 'none';var x=box[0],y=box[1],w=box[2],h=box[3];var s=Math.min(100/w,100/h)*0.8;s=Math.max(1,Math.min(s,2.2));var cx=x+w/2,cy=y+h/2,tx=50-s*cx,ty=50-s*cy;tx=Math.min(0,Math.max(100-100*s,tx));ty=Math.min(0,Math.max(100-100*s,ty));return 'translate('+tx+'%,'+ty+'%) scale('+s+')';}
function figHTML(q,opt){
  opt=opt||{};var full=opt.reveal;var vw=full?[0,0,100,100]:(q.view||[0,0,100,100]);
  var src=q.img||imgSrc(q.aula,q.s);
  var ratio=(vw[2]*16)/(vw[3]*9);
  var h='<div class="fig" style="aspect-ratio:'+ratio.toFixed(4)+';max-width:calc(68vh * '+ratio.toFixed(4)+');margin:0 auto"><div class="figInner" style="width:'+(10000/vw[2])+'%;height:'+(10000/vw[3])+'%;left:'+(-vw[0]*100/vw[2])+'%;top:'+(-vw[1]*100/vw[3])+'%"><img src="'+src+'" alt="Figura do slide" draggable="false"'+IMG_ONERR+'>';
  if(!full)(q.masks||[]).forEach(function(m){h+='<div class="mask" style="left:'+m[0]+'%;top:'+m[1]+'%;width:'+m[2]+'%;height:'+m[3]+'%">?</div>';});
  if(q.t==='match'){(q.pts||[]).forEach(function(p,i){h+='<div class="mk target" data-i="'+i+'" style="left:'+p.x+'%;top:'+p.y+'%"><div class="dot">'+(i+1)+'</div>'+(full?'<div class="lab">'+p.r+'</div>':'<div class="lab hidden"></div>')+'</div>';});}
  else if(q.box){var b=q.box;h+='<div class="tbox" style="left:'+b[0]+'%;top:'+b[1]+'%;width:'+b[2]+'%;height:'+b[3]+'%"><div class="dot">'+(full?'✓':'?')+'</div>'+(full?'<div class="lab">'+q.r+'</div>':'')+'</div>';}
  else if(q.mk){h+='<div class="mk" style="left:'+q.mk[0]+'%;top:'+q.mk[1]+'%"><div class="ring"></div><div class="dot">'+(full?'✓':'?')+'</div>'+(full?'<div class="lab">'+q.r+'</div>':'')+'</div>';}
  h+='</div></div>';
  return h;
}

/* ----------------------------- renderização de questões ----------------------------- */
var LT='ABCD';
function videoBtnHTML(q){var v=VID[q.v];if(!v)return '';return '<button class="btn acc sm" data-act="reforco">▶ Assistir o trecho da videoaula sobre este ponto</button>';}
function refInfo(q){var v=VID[q.v];var s=[];if(q.aula&&AULA[q.aula])s.push('Aula '+AULA[q.aula].n+' – '+AULA[q.aula].titulo);else if(q.mod)s.push(modName(q.mod));if(q.s)s.push('slide '+q.s);if(v)s.push('vídeo: '+v.titulo);return s.length?'<div class="small mute" style="margin-top:8px">📍 '+s.join(' · ')+'</div>':'';}
/* opts: {sim:bool (sem correção), onAnswered(ok), idModo} */
function renderQ(box,q,opts){
  opts=opts||{};
  var tag={vf:'Verdadeiro ou falso',mc:'Múltipla escolha',ab:'Questão aberta',calc:'Cálculo / raciocínio',id:'Identificação por imagem',match:'Associação na figura',ord:'Ordenação'}[q.t]||'';
  var h='<div class="qhead"><span class="pill">'+tag+'</span>'+(q.aula&&AULA[q.aula]?'<span class="pill pri">Aula '+AULA[q.aula].n+'</span>':'')+(q.confirmar?'<span class="confirmar">confirmar com o professor ou com o slide</span>':'')+'</div>';
  var answered=false,fbEl=null;
  function finish(ok,fbHTML,neutral,choice){
    if(answered&&!opts.sim)return;
    var trocar=answered;answered=true;
    if(!opts.sim){record(q,ok);}
    if(opts.sim){
      if(!fbEl){fbEl=document.createElement('div');fbEl.className='fb neu';box.appendChild(fbEl);}
      fbEl.innerHTML='<b>Resposta '+(trocar?'atualizada':'registrada')+'.</b> Você pode trocar a alternativa até entregar; a correção aparece no fim do simulado.';
    }else{
      var fb=document.createElement('div');
      fb.className='fb '+(neutral?'neu':(ok?'ok':'bad'));fb.innerHTML='<h4>'+(ok?'✅ Correto!':'❌ Não foi dessa vez')+'</h4>'+(fbHTML||'')+refInfo(q)+(!ok?'<div class="row" style="margin-top:10px">'+videoBtnHTML(q)+'<button class="btn sec sm" data-act="redo">↻ Refazer a questão</button></div>':'');
      box.appendChild(fb);
      var rb=fb.querySelector('[data-act=reforco]');if(rb)rb.onclick=function(){openPlayer(q.v,{scene:q.c||0,reforco:true,onClose:function(){toast('Agora refaça a questão como reforço 💪');}, afterReforco:function(){renderQ(box,q,opts);}});};
      var rd=fb.querySelector('[data-act=redo]');if(rd)rd.onclick=function(){renderQ(box,q,opts);};
    }
    opts.onAnswered&&opts.onAnswered(ok,choice);
  }
  var expl=function(){return '<div>'+(q.e||'')+'</div>';};
  if(q.t==='vf'){
    h+='<div class="qtext">'+q.q+'</div><div class="vfRow"><button class="opt" data-v="1"><span class="lt">V</span>Verdadeiro</button><button class="opt" data-v="0"><span class="lt">F</span>Falso</button></div>';
    box.innerHTML=h;
    if(opts.sim&&(opts.choice==='Verdadeiro'||opts.choice==='Falso')){var prev=$('.opt[data-v="'+(opts.choice==='Verdadeiro'?1:0)+'"]',box);if(prev)prev.classList.add('sel');answered=true;}
    $$('.opt',box).forEach(function(b){b.onclick=function(){if(answered&&!opts.sim)return;var v=b.dataset.v==='1';var ok=(v===!!q.r);if(!opts.sim){$$('.opt',box).forEach(function(x){x.disabled=true;});b.classList.add(ok?'right':'wrong');if(!ok)$('.opt[data-v="'+(q.r?1:0)+'"]',box).classList.add('right');}else{$$('.opt',box).forEach(function(x){x.classList.remove('sel');});b.classList.add('sel');}finish(ok,'<b>Gabarito: '+(q.r?'Verdadeiro':'Falso')+'.</b> '+expl(),false,v?'Verdadeiro':'Falso');};});
  }
  else if(q.t==='mc'||(q.t==='id'&&(opts.idModo||S.idModo)!=='digitar')){
    var alts;
    if(q.t==='id'){alts=shuffle([q.r].concat(shuffle(q.alts||[]).slice(0,3)));}
    else{alts=q._ord&&opts.keepOrder?q._ord:shuffle(q.a.map(function(t,i){return i;})).map(function(i){return q.a[i];});}
    var right=q.t==='id'?q.r:q.a[q.r];
    h+=(q.t==='id'?'<div class="qtext">'+(q.q||'Identifique a estrutura indicada pelo marcador <b style="color:#e11d48">?</b>')+'</div><div class="figWrap">'+figHTML(q)+'</div><div style="height:12px"></div>':'<div class="qtext">'+q.q+'</div>');
    h+='<div class="opts">'+alts.map(function(t,i){return '<button class="opt" data-i="'+i+'"><span class="lt">'+LT[i]+'</span><span>'+t+'</span></button>';}).join('')+'</div>';
    box.innerHTML=h;
    if(opts.sim&&opts.choice!=null){$$('.opt',box).forEach(function(x){if(alts[+x.dataset.i]===opts.choice)x.classList.add('sel');});answered=true;}
    $$('.opt',box).forEach(function(b){b.onclick=function(){if(answered&&!opts.sim)return;var t=alts[+b.dataset.i];var ok=t===right;
      if(!opts.sim){$$('.opt',box).forEach(function(x){x.disabled=true;});b.classList.add(ok?'right':'wrong');$$('.opt',box).forEach(function(x){if(alts[+x.dataset.i]===right)x.classList.add('right');});if(q.t==='id'){$('.figWrap',box).innerHTML=figHTML(q,{reveal:true});}}else{$$('.opt',box).forEach(function(x){x.classList.remove('sel');});b.classList.add('sel');}
      finish(ok,'<b>Resposta: '+right+'.</b> '+expl(),false,t);};});
  }
  else if(q.t==='id'){ // digitar
    h+='<div class="qtext">'+(q.q||'Digite o nome da estrutura indicada pelo marcador <b style="color:#e11d48">?</b>')+'</div><div class="figWrap">'+figHTML(q)+'</div><div class="row" style="margin-top:12px"><input class="sp" id="idIn" placeholder="Digite o nome…" autocomplete="off" autocapitalize="off"><button class="btn" id="idGo">Responder</button></div><div class="small mute">Pequenos erros de grafia e acentos são tolerados.</div>';
    box.innerHTML=h;var inp=$('#idIn',box);
    function go(){if(answered)return;var v=norm(inp.value);if(!v){inp.focus();return;}var cands=[q.r].concat(q.ac||[]).map(norm);var ok=cands.some(function(c){return c===v||lev(c,v)<=Math.max(1,Math.floor(c.length*0.18));});inp.disabled=true;$('#idGo',box).disabled=true;if(!opts.sim)$('.figWrap',box).innerHTML=figHTML(q,{reveal:true});finish(ok,'<b>Resposta: '+q.r+'.</b> '+expl());}
    $('#idGo',box).onclick=go;inp.onkeydown=function(e){if(e.key==='Enter')go();};
  }
  else if(q.t==='match'){
    var labels=shuffle(q.pts.map(function(p){return p.r;}));var assign={};var sel=null;
    h+='<div class="qtext">'+(q.q||'Associe cada rótulo ao número correto na figura. Toque no rótulo e depois no número (ou arraste o rótulo até o número).')+'</div><div class="figWrap">'+figHTML(q)+'</div><div class="chips">'+labels.map(function(l,i){return '<button class="chip" data-l="'+i+'">'+l+'</button>';}).join('')+'</div><div class="row"><button class="btn" id="mGo" disabled>Conferir</button><button class="btn sec sm" id="mClr">Limpar</button></div>';
    box.innerHTML=h;
    function paint(){$$('.mk.target',box).forEach(function(mk){var i=mk.dataset.i,lab=mk.querySelector('.lab');if(assign[i]!=null){lab.textContent=labels[assign[i]];lab.classList.remove('hidden');}else lab.classList.add('hidden');});
      var used={};for(var k in assign)used[assign[k]]=1;$$('.chip',box).forEach(function(c){c.classList.toggle('used',!!used[c.dataset.l]);c.classList.toggle('sel',sel===+c.dataset.l);});$('#mGo',box).disabled=Object.keys(assign).length<q.pts.length;}
    function place(li,mi){for(var k in assign)if(assign[k]===li)delete assign[k];assign[mi]=li;sel=null;paint();}
    $$('.chip',box).forEach(function(c){
      c.addEventListener('pointerdown',function(e){if(answered)return;var li=+c.dataset.l;var sx=e.clientX,sy=e.clientY,ghost=null,moved=false;try{c.setPointerCapture(e.pointerId);}catch(_){}
        function mv(ev){if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>8){moved=true;ghost=c.cloneNode(true);ghost.classList.add('dragGhost');document.body.appendChild(ghost);}if(ghost){ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';}ev.preventDefault();}
        function up(ev){c.removeEventListener('pointermove',mv);c.removeEventListener('pointerup',up);c.removeEventListener('pointercancel',up);if(ghost){ghost.remove();var t=document.elementFromPoint(ev.clientX,ev.clientY);var mk=t&&t.closest&&t.closest('.mk.target');if(mk&&box.contains(mk))place(li,mk.dataset.i);}else{sel=(sel===li)?null:li;paint();}}
        c.addEventListener('pointermove',mv);c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);e.preventDefault();});
    });
    $$('.mk.target',box).forEach(function(mk){mk.addEventListener('click',function(){if(answered)return;if(sel!=null)place(sel,mk.dataset.i);else if(assign[mk.dataset.i]!=null){delete assign[mk.dataset.i];paint();}});});
    $('#mClr',box).onclick=function(){if(!answered){assign={};sel=null;paint();}};
    $('#mGo',box).onclick=function(){if(answered)return;var nOk=0;$$('.mk.target',box).forEach(function(mk){var i=mk.dataset.i;var good=labels[assign[i]]===q.pts[i].r;if(good)nOk++;if(!opts.sim){mk.classList.add(good?'good':'badm');if(!good)mk.querySelector('.lab').innerHTML='<s>'+labels[assign[i]]+'</s> → '+q.pts[i].r;}});$('#mGo',box).disabled=true;$$('.mask',box).forEach(function(m){m.remove();});
      finish(nOk===q.pts.length,'<b>'+nOk+' de '+q.pts.length+' corretos.</b><ol>'+q.pts.map(function(p){return '<li>'+p.r+'</li>';}).join('')+'</ol>'+expl());};
  }
  else if(q.t==='ord'){
    var items=shuffle(q.itens.map(function(t,i){return i;}));var seq=[];
    h+='<div class="qtext">'+q.q+'</div><div class="small mute">Toque nos itens na ordem pedida.</div><div class="chips" id="oSrc">'+items.map(function(i){return '<button class="chip" data-i="'+i+'">'+q.itens[i]+'</button>';}).join('')+'</div><div class="card" style="min-height:60px" id="oSeq"></div><div class="row" style="margin-top:10px"><button class="btn" id="oGo" disabled>Conferir</button><button class="btn sec sm" id="oClr">Limpar</button></div>';
    box.innerHTML=h;
    function pnt(){$('#oSeq',box).innerHTML=seq.length?seq.map(function(i,k){return '<span class="pill pri" style="font-size:15px;margin:3px">'+(k+1)+'º '+q.itens[i]+'</span>';}).join(' '):'<span class="mute">Sua ordem aparece aqui…</span>';$$('#oSrc .chip',box).forEach(function(c){c.classList.toggle('used',seq.indexOf(+c.dataset.i)>=0);});$('#oGo',box).disabled=seq.length<q.itens.length;}
    $$('#oSrc .chip',box).forEach(function(c){c.onclick=function(){if(answered)return;var i=+c.dataset.i;if(seq.indexOf(i)<0)seq.push(i);pnt();};});
    $('#oClr',box).onclick=function(){if(!answered){seq=[];pnt();}};
    $('#oGo',box).onclick=function(){var ok=seq.every(function(v,k){return v===k;});$('#oGo',box).disabled=true;finish(ok,'<b>Ordem correta:</b> '+q.itens.join(' &gt; ')+'<div style="margin-top:6px">'+expl()+'</div>');};
    pnt();
  }
  else if(q.t==='ab'||q.t==='calc'){
    h+='<div class="qtext">'+q.q+'</div>';
    if(q.num!=null) h+='<div class="row"><input id="numIn" inputmode="decimal" placeholder="Sua resposta'+(q.unid?' ('+q.unid+')':'')+'" style="max-width:220px"><span class="mute small">Resolva no papel e digite o resultado final.</span></div>';
    h+='<textarea id="abIn" placeholder="Escreva sua resposta / seu raciocínio passo a passo antes de ver o gabarito…"></textarea><div class="row" style="margin-top:10px"><button class="btn" id="abGo">Ver gabarito comentado</button></div><div id="abOut"></div>';
    box.innerHTML=h;
    $('#abGo',box).onclick=function(){
      var numOk=null;if(q.num!=null){var v=parseFloat(String($('#numIn',box).value).replace(',','.'));if(!isNaN(v))numOk=Math.abs(v-q.num)<=(q.tol!=null?q.tol:Math.abs(q.num)*0.02+0.01);}
      $('#abGo',box).disabled=true;
      var g='<div class="fb neu"><h4>📘 Gabarito comentado</h4>'+(q.passos?'<ol class="steps">'+q.passos.map(function(p,i){return '<li class="'+(i>0?'hidden':'')+'">'+p+'</li>';}).join('')+'</ol>'+(q.passos.length>1?'<button class="btn sec sm" id="nxStep">Mostrar próximo passo</button> <button class="btn sec sm" id="allStep">Mostrar tudo</button>':''):'')+(q.g?'<div style="margin-top:8px">'+q.g+'</div>':'')+(q.e?'<div style="margin-top:8px">'+q.e+'</div>':'')+(numOk!=null?'<p><b>'+(numOk?'✅ Seu resultado numérico confere!':'⚠️ Seu resultado numérico não confere com o gabarito ('+String(q.num).replace('.',',')+(q.unid?' '+q.unid:'')+').')+'</b></p>':'')+'</div>'+
        (opts.sim?'':'<div class="row" style="margin-top:10px"><span class="mute">Compare com sua resposta:</span><button class="btn ok sm" data-self="1">✔ Acertei</button><button class="btn bad sm" data-self="0">✘ Errei / incompleto</button></div>');
      $('#abOut',box).innerHTML=g;
      var nx=$('#nxStep',box);if(nx){nx.onclick=function(){var hid=$('.steps li.hidden',box);if(hid)hid.classList.remove('hidden');if(!$('.steps li.hidden',box)){nx.remove();var al=$('#allStep',box);al&&al.remove();}};$('#allStep',box).onclick=function(){$$('.steps li',box).forEach(function(l){l.classList.remove('hidden');});nx.remove();$('#allStep',box).remove();};}
      $$('[data-self]',box).forEach(function(b){b.onclick=function(){var ok=b.dataset.self==='1';if(numOk===false)ok=false;$$('[data-self]',box).forEach(function(x){x.disabled=true;});
        answered=false;finish(ok,ok?'Ótimo! Continue assim.':'Revise o gabarito acima e o trecho do vídeo.',false);};});
      if(opts.sim){finish(numOk!==false,'',true);}
    };
  }
}

/* ----------------------------- sessão de questões ----------------------------- */
function runSession(box,list,o){
  o=o||{};var i=0,score=0,wrong=[],answers=[];
  if(!list.length){box.innerHTML='<div class="empty">Nenhuma questão disponível aqui ainda'+(S.modo==='jogo'?' (no Modo Jogo, só aparecem questões das fases já liberadas)':'')+'.</div>';return;}
  function show(){
    if(i>=list.length)return end();
    box.innerHTML='<div class="qbox"><div class="row small mute" style="margin-bottom:6px"><b>'+(o.title||'Treino')+'</b><span class="sp"></span>Questão '+(i+1)+' de '+list.length+'</div><div class="qprog"><i style="width:'+pct(i,list.length)+'%"></i></div><div class="card" id="qc"></div><div class="row" style="margin-top:12px"><button class="btn sec sm" id="qSkip">Pular</button><span class="sp"></span><button class="btn" id="qNext" disabled>Próxima ▶</button></div></div>';
    var q=list[i];
    renderQ($('#qc',box),q,{sim:o.sim,onAnswered:function(ok){if(answers[i]==null){answers[i]=ok;if(ok)score++;else wrong.push(q);}$('#qNext',box).disabled=false;}});
    $('#qNext',box).onclick=function(){i++;show();window.scrollTo({top:box.getBoundingClientRect().top+window.scrollY-120,behavior:'smooth'});};
    $('#qSkip',box).onclick=function(){i++;show();};
  }
  function end(){
    /* questão pulada conta no denominador: pular não infla a % (Modo Jogo) */
    var n=list.length,resp=answers.filter(function(x){return x!=null;}).length,puladas=n-resp;var p=pct(score,n);
    o.onDone&&o.onDone(p,score,n);
    box.innerHTML='<div class="qbox card" style="text-align:center"><h2>'+(p>=70?'🎉':'💪')+' Resultado: '+score+' de '+n+' ('+p+'%)</h2><p class="mute">'+(puladas?puladas+' pulada(s) contaram no total. ':'')+(p>=70?'Mandou bem!':'As erradas foram para a área "Revisar erros".')+'</p>'+(o.endExtra||'')+'<div class="row" style="justify-content:center"><button class="btn" id="again">↻ Refazer</button>'+(wrong.length?'<button class="btn sec" id="redoWrong">Refazer só as erradas ('+wrong.length+')</button>':'')+'</div></div>';
    $('#again',box).onclick=function(){runSession(box,o.reshuffle===false?list:shuffle(list),o);};
    var rw=$('#redoWrong',box);if(rw)rw.onclick=function(){runSession(box,wrong,o);};
    o.afterEnd&&o.afterEnd(box,p);
  }
  show();
}

/* ----------------------------- player de videoaula ----------------------------- */
var P=null;
function fixQuestions(v){
  var base=QS.filter(function(q){return q.v===v.id&&(q.t==='vf'||q.t==='mc');});
  var f=base.filter(function(q){return q.fix;});
  if(v.resumao){var a=AULA[v.aula];var pool=QS.filter(function(q){return q.aula===v.aula&&(q.t==='vf'||q.t==='mc')&&q.fix;});return shuffle(pool).slice(0,6);}
  return (f.length?f:base.slice(0,4));
}
function openPlayer(vid,o){
  o=o||{};var v=VID[vid];if(!v){toast('Vídeo ainda não disponível.');return;}
  if(!o.reforco&&v.kind==='aula'&&!unlocked(vid)){toast('⛓️ Fase bloqueada no Modo Jogo: assista ao vídeo anterior e faça ≥70% no quiz dele.');return;}
  closePlayer(true);
  var startIdx=0;if(o.scene!=null){var si=v.sents.findIndex(function(s){return s.scene===o.scene;});startIdx=Math.max(0,si);}else if(S.vpos[vid]&&!S.watched[vid])startIdx=Math.min(S.vpos[vid],v.sents.length-1);
  P={v:v,idx:startIdx,playing:false,rate:1,o:o,sceneShown:-1,t0:0,elapsedBase:0};
  if(v.audio){var au=new Audio();au.preload='auto';au.src=v.audio;P.au=au;
    au.addEventListener('ended',function(){if(P&&P.au===au&&P.playing)finishVideo();});
    au.addEventListener('error',function(){if(!P||P.au!==au)return;var was=P.playing;P.au=null;toast('🔇 Não consegui tocar o áudio gravado: usando a voz do navegador.',4000);if(was){P.playing=true;speakCur();}});}
  var root=el('<div id="player" role="dialog" aria-label="Videoaula">'+
    '<div class="phead"><button class="iconbtn" data-a="close" title="Fechar (Esc)">✕</button><h3>'+(o.reforco?'🔁 Reforço · ':'')+v.titulo+'</h3><button class="btn sm '+(S.watched[vid]?'ok':'sec')+'" data-a="mark" title="Marcar/desmarcar como assistida">'+(S.watched[vid]?'✔ Assistida':'☐ Marcar como assistida')+'</button><span class="pill pri">'+(v.aula&&AULA[v.aula]?'Aula '+AULA[v.aula].n:(v.mod?modName(v.mod):'GD'))+'</span></div>'+
    '<div class="pbody"><div><div class="stageBox"><div class="stage"><div class="stageInner"><img alt="Slide"><div class="hl hidden"></div></div><div class="caption"></div><button class="bigPlay" data-a="play" aria-label="Reproduzir">▶</button></div>'+
    '<div class="ctrls"><button data-a="play" title="Play/Pausa (espaço)" class="pp">▶</button><button data-a="back" title="Voltar 10 s (←)">−10s</button><button data-a="fwd" title="Avançar 10 s (→)">+10s</button><span class="time">0:00 / '+fmt(v.total)+'</span><div class="seek" title="Clique para ir a um ponto" role="slider" tabindex="0" aria-label="Posição no vídeo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><b></b></div><span class="cbrk"></span><button data-a="rate" data-r="1" class="on">1x</button><button data-a="rate" data-r="1.2">1,2x</button><button data-a="rate" data-r="1.5">1,5x</button><button data-a="rate" data-r="2">2x</button><button data-a="focus" title="Tela cheia / Modo foco (F)">⛶</button></div></div>'+
    (v.audioFallback?'<div class="lockBanner" role="status">⚠️ Áudio gravado em revisão neste vídeo (tempos: '+v.audioFallback.tempos+' · frases: '+v.audioFallback.frases+'): usando a voz do navegador/legenda até os tempos serem atualizados.</div>':'')+
    (o.reforco?'<div class="lockBanner">🔁 Trecho de reforço: assista à explicação e depois refaça a questão.</div>':'')+
    '<div class="sceneNav"></div>'+conBlockHTML(v,true)+'</div>'+
    '<div class="side"><div class="card"><h4 style="margin-top:0">📌 Pontos do slide</h4><ul class="points"></ul><div class="small mute" style="margin-top:8px">Atalhos: <span class="kbd">espaço</span> ou toque na tela: play/pausa ·<span class="kbd">←</span>/<span class="kbd">→</span> ±10 s · <span class="kbd">F</span> tela cheia</div>'+(TTS.ok||v.audio?'':'<div class="lockBanner">🔇 Este navegador não tem voz sintetizada: a fala aparece como texto na tela, no ritmo da aula.</div>')+'</div></div></div>'+
    '<div class="ptabs"><div class="tabs"><button class="on" data-t="tr">📝 Transcrição</button><button data-t="rs">📄 Resumo</button><button data-t="nt">✍️ Minhas anotações</button><button data-t="mm">🧠 Mapa mental</button><button data-t="qz">❓ Quiz de fixação</button></div><div class="card" id="ptab"></div></div></div>');
  document.body.appendChild(root);document.body.style.overflow='hidden';
  P.root=root;
  var stageImg=$('.stageInner img',root);
  stageImg.onerror=function(){if(stageImg.src!==IMG_PH)stageImg.src=IMG_PH;};
  root.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
    if(a==='mark'){var w=!!S.watched[vid];if(confirm(w?'Desmarcar esta videoaula como assistida?':'Marcar esta videoaula como assistida?')){if(w)delete S.watched[vid];else{S.watched[vid]=1;touchStreak();toast('✔ Videoaula marcada como vista!'+(v.kind==='aula'?' 💪 O bonequinho ficou mais forte.':''),3000);}save(true);b.className='btn sm '+(S.watched[vid]?'ok':'sec');b.textContent=S.watched[vid]?'✔ Assistida':'☐ Marcar como assistida';var wc=$('#wConf',root);if(wc&&S.watched[vid])wc.innerHTML='<span>✔ Marcado como assistido.</span>';}return;}
    if(a==='close')closePlayer();else if(a==='play')togglePlay();else if(a==='back')seekTo(curTime()-10);else if(a==='fwd')seekTo(curTime()+10);
    else if(a==='rate')setRate(+b.dataset.r);else if(a==='focus')toggleFocus();});
  // clicar/tocar na tela do vídeo = play/pausa (sem precisar do botão)
  $('.stage',root).addEventListener('click',function(e){if(e.target.closest('[data-a]'))return;togglePlay();});
  var seek=$('.seek',root);seek.addEventListener('click',function(e){var r=seek.getBoundingClientRect();seekTo((e.clientX-r.left)/r.width*v.total);});
  // navegação por cenas
  $('.sceneNav',root).innerHTML=(v.cenas||[]).map(function(c,i){return '<button data-sc="'+i+'">'+(c.s?(c.sa&&c.sa!==v.aula&&AULA[c.sa]?'A'+AULA[c.sa].n+' · s'+c.s:'Slide '+c.s):'Parte '+(i+1))+'</button>';}).join('');
  $$('.sceneNav button',root).forEach(function(b){b.onclick=function(){seekTo(v.cenas[+b.dataset.sc].t0+0.01);};});
  bindCon(root,true);
  $$('.ptabs .tabs button',root).forEach(function(b){b.onclick=function(){$$('.ptabs .tabs button',root).forEach(function(x){x.classList.remove('on');});b.classList.add('on');ptab(b.dataset.t);};});
  ptab('tr');
  showSent(P.idx);
  P.tick=setInterval(paintTime,250);
  if(o.autoplay)togglePlay();
}
function ptab(t){if(!P)return;var v=P.v,box=$('#ptab',P.root);
  if(t==='tr'){box.innerHTML='<div class="transcript">'+v.sents.map(function(s,i){return '<p data-i="'+i+'">'+s.text+'</p>';}).join('')+'</div>';$$('.transcript p',box).forEach(function(p){p.onclick=function(){seekTo(v.sents[+p.dataset.i].t0+0.01);};});markTranscript(true);}
  else if(t==='rs'){box.innerHTML='<h3 style="margin-top:0">Resumo em texto corrido</h3><div style="font-size:16px">'+(v.resumo||'<span class="mute">Sem resumo.</span>')+'</div>';}
  else if(t==='nt'){box.innerHTML='<h3 style="margin-top:0">✍️ Meus macetes desta aula</h3><textarea id="noteIn" placeholder="Digite seus macetes… (salvo automaticamente no navegador)">'+esc(S.notes[v.id]||'')+'</textarea><div class="small mute" id="noteSt">Salvo automaticamente.</div>';var ta=$('#noteIn',box);ta.oninput=function(){S.notes[v.id]=ta.value;save();$('#noteSt',box).textContent='✔ Salvo agora';};}
  else if(t==='mm'){box.innerHTML=v.mapa?mapHTML(v.mapa):'<div class="empty">Sem mapa mental para este vídeo.</div>';}
  else if(t==='qz'){var fq=fixQuestions(v);box.innerHTML='<div id="fixq"></div>';runSession($('#fixq',box),fq,{title:'Quiz de fixação',onDone:function(p){if(v.kind==='aula'){S.phase[v.id]=Math.max(S.phase[v.id]||0,p);save();}}});}
}
function showSent(i){
  var v=P.v,s=v.sents[i];if(!s)return;P.idx=i;
  var c=v.cenas[s.scene],root=P.root,img=$('.stageInner img',root);
  if(P.sceneShown!==s.scene){P.sceneShown=s.scene;var sh=$('.stageHtml',root);
    if(c.card||c.html){img.classList.add('hidden');if(!sh){sh=document.createElement('div');sh.className='stageHtml';$('.stageInner',root).appendChild(sh);}sh.innerHTML=c.card?cardHTML(c.card):c.html;sh.classList.remove('hidden');}
    else{img.classList.remove('hidden');if(sh)sh.classList.add('hidden');img.src=c.img||imgSrc(v.aula==='gd'?'gd':v.aula,c.s);}
    $('.points',root).innerHTML=(c.pts||[]).map(function(p,k){return '<li data-k="'+k+'">'+p+'</li>';}).join('');
    $$('.sceneNav button',root).forEach(function(b){b.classList.toggle('on',+b.dataset.sc===s.scene);});}
  var box=s.box||c.box||null;var inner=$('.stageInner',root);inner.style.transform=zoomTransform(box);
  var hl=$('.hl',root);if(s.box){hl.classList.remove('hidden');hl.style.left=s.box[0]+'%';hl.style.top=s.box[1]+'%';hl.style.width=s.box[2]+'%';hl.style.height=s.box[3]+'%';}else hl.classList.add('hidden');
  $('.caption',root).innerHTML=s.text;
  $$('.points li',root).forEach(function(li){li.classList.toggle('on',+li.dataset.k===s.pt);});
  $$('.stageHtml [data-k]',root).forEach(function(e){e.classList.toggle('on',+e.dataset.k===s.pt);});
  markTranscript();
  S.vpos[v.id]=i;save();
}
function markTranscript(fromTab){if(!P)return;var cur=null;$$('.transcript p',P.root).forEach(function(p){var on=+p.dataset.i===P.idx;p.classList.toggle('on',on);if(on)cur=p;});
  /* rola até a frase atual só se a transcrição já está (em parte) na vista:
     não puxa a tela ao abrir o player nem tira o palco da vista de quem assiste */
  if(cur&&(P.playing||fromTab)&&P._trIdx!==P.idx){P._trIdx=P.idx;var r=cur.getBoundingClientRect(),pr=P.root.getBoundingClientRect(),br=cur.parentNode.getBoundingClientRect();
    var trVisivel=br.bottom>pr.top+70&&br.top<pr.bottom-20;
    if(trVisivel&&(r.top<pr.top+70||r.bottom>pr.bottom-20)){var suave=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
      try{cur.scrollIntoView({block:'nearest',behavior:suave?'smooth':'auto'});}catch(e){cur.scrollIntoView();}}}}
function curTime(){if(!P)return 0;if(P.au)return Math.min(P.v.total,P.au.currentTime||0);var s=P.v.sents[P.idx];if(!s)return P.v.total;var e=P.playing?Math.min(s.d,(performance.now()-P.t0)/1000*P.rate):0;return s.t0+e;}
function paintTime(){if(!P)return;var t=curTime(),v=P.v;$('.time',P.root).textContent=fmt(t)+' / '+fmt(v.total);var p=Math.min(100,100*t/v.total);$('.seek i',P.root).style.width=p+'%';$('.seek b',P.root).style.left=p+'%';$('.seek',P.root).setAttribute('aria-valuenow',Math.round(p));}
function voxStop(){TTS.cancel();if(P&&P.au){try{P.au.pause();}catch(e){}}if(P&&P.sync){clearInterval(P.sync);P.sync=null;}}
function auSync(){if(!P||!P.au||!P.playing)return;var v=P.v,t=P.au.currentTime,nx=v.sents[P.idx+1];
  if(nx&&t>=nx.t0){if(P.o.reforco&&nx.scene!==v.sents[P.idx].scene){endReforco();return;}
    var i=P.idx+1;while(v.sents[i+1]&&t>=v.sents[i+1].t0)i++;showSent(i);}}
function speakCur(){
  var v=P.v,s=v.sents[P.idx];P.t0=performance.now();
  if(P.au){var au=P.au;au.playbackRate=P.rate;var t=au.currentTime||0;if(t<s.t0-0.05||t>=s.t0+s.d)au.currentTime=s.t0;
    var pr=au.play();if(pr&&pr.catch)pr.catch(function(){if(P&&P.au===au&&P.playing){P.playing=false;$('.bigPlay',P.root).classList.remove('hidden');$('.pp',P.root).textContent='▶';}});
    if(P.sync)clearInterval(P.sync);P.sync=setInterval(auSync,80);return;}
  TTS.speak(s.text,P.rate,function(){if(!P||!P.playing)return;nextSent();});
}
function nextSent(){var v=P.v;var cur=v.sents[P.idx];
  if(P.o.reforco){var nx=v.sents[P.idx+1];if(!nx||nx.scene!==cur.scene)return endReforco();}
  if(P.idx+1>=v.sents.length)return finishVideo();
  showSent(P.idx+1);speakCur();}
function togglePlay(){if(!P)return;if(P.playing){P.playing=false;voxStop();}else{if(P.done){P.done=false;showSent(0);if(P.au)P.au.currentTime=0;}P.playing=true;var ov=$('.endOverlay',P.root);ov&&ov.remove();speakCur();}
  $('.bigPlay',P.root).classList.toggle('hidden',P.playing);$('.pp',P.root).textContent=P.playing?'⏸':'▶';}
function seekTo(t){if(!P)return;var v=P.v;t=Math.max(0,Math.min(v.total-0.01,t));var cur=curTime();var i=v.sents.findIndex(function(s){return t>=s.t0&&t<s.t0+s.d;});if(i<0)i=v.sents.length-1;
  if(P.au){} // com áudio gravado o salto é exato
  else if(i===P.idx&&t>cur+0.5)i=Math.min(i+1,v.sents.length-1); // avanço sempre muda de frase
  else if(i===P.idx&&t<cur-0.5&&t<v.sents[i].t0+0.01&&i>0)i=i-1;
  voxStop();showSent(i);if(P.au){var si=v.sents[i];P.au.currentTime=(t>=si.t0&&t<si.t0+si.d)?t:si.t0;}if(P.playing)speakCur();paintTime();}
function setRate(r){if(!P)return;P.rate=r;$$('.ctrls [data-a=rate]',P.root).forEach(function(b){b.classList.toggle('on',+b.dataset.r===r);});if(P.au){P.au.playbackRate=r;return;}if(P.playing){TTS.cancel();speakCur();}}
function toggleFocus(){if(!P)return;var r=P.root;var fsEl=document.fullscreenElement||document.webkitFullscreenElement;
  if(fsEl){(document.exitFullscreen||document.webkitExitFullscreen).call(document);r.classList.remove('focus');return;}
  r.classList.toggle('focus');var st=$('.stageBox',r);var req=st.requestFullscreen||st.webkitRequestFullscreen;if(r.classList.contains('focus')&&req){try{var pr=req.call(st);if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}}
function endReforco(){P.playing=false;voxStop();$('.pp',P.root).textContent='▶';var o=P.o;
  var ov=el('<div class="endOverlay"><div class="card" style="max-width:560px;margin:40px auto;text-align:center"><h3>✔ Trecho de reforço concluído</h3><p>Agora refaça a questão para fixar.</p><div class="row" style="justify-content:center"><button class="btn" data-x="redo">↻ Refazer a questão</button><button class="btn sec" data-x="again">Ver o trecho de novo</button></div></div></div>');
  $('.stageBox',P.root).appendChild(ov);
  ov.querySelector('[data-x=redo]').onclick=function(){var cb=o.afterReforco;closePlayer();cb&&cb();};
  ov.querySelector('[data-x=again]').onclick=function(){ov.remove();seekTo(P.v.cenas[P.v.sents[P.idx].scene].t0+0.01);togglePlay();};
}
function finishVideo(){
  var v=P.v;P.playing=false;P.done=true;voxStop();$('.pp',P.root).textContent='▶';
  S.vpos[v.id]=0;save(true);
  var i=VIDEOS.findIndex(function(x){return x.id===v.id;});var nxt=v.kind==='aula'?VIDEOS[i+1]:null;
  var already=!!S.watched[v.id];
  var ov=el('<div class="endOverlay"><div style="max-width:760px;margin:0 auto"><h3 style="margin-top:0">🏁 Fim do vídeo: '+v.titulo+'</h3>'+(already?'<p class="small" style="opacity:.85">✔ Este vídeo já está marcado como assistido.</p>':'<div class="row" id="wConf" style="margin-bottom:10px"><span>Você assistiu à videoaula inteira?</span><button class="btn ok sm" data-x="yes">✔ Sim, marcar como assistida</button><button class="btn sec sm" data-x="no">Ainda não</button></div>')+'<p class="small" style="opacity:.85">Responda o quiz de fixação agora'+(S.modo==='jogo'?' — no Modo Jogo, para liberar a próxima fase, o vídeo precisa estar marcado como assistido e o quiz com pelo menos 70%':'')+'.</p><div class="card" id="endQ"></div><div class="row" style="margin-top:12px"><button class="btn sec" data-x="rev">↺ Rever o vídeo</button><span class="sp"></span>'+(nxt?'<button class="btn" data-x="next">Próximo vídeo ▶ '+nxt.titulo+'</button>':'<button class="btn" data-x="close">Fechar</button>')+'</div></div></div>');
  $('.stageBox',P.root).appendChild(ov);
  var fq=fixQuestions(v);
  runSession($('#endQ',ov),fq,{title:'Quiz de fixação',onDone:function(p){if(v.kind==='aula'){S.phase[v.id]=Math.max(S.phase[v.id]||0,p);save(true);}var nb=ov.querySelector('[data-x=next]');if(nb&&S.modo==='jogo'){nb.disabled=!unlocked(nxt.id);}}});
  var nb=ov.querySelector('[data-x=next]');
  if(nb){if(S.modo==='jogo'&&!unlocked(nxt.id))nb.disabled=true;nb.onclick=function(){if(!unlocked(nxt.id)){toast('⛓️ Faça pelo menos 70% no quiz para liberar.');return;}openPlayer(nxt.id,{autoplay:false});};}
  var cb=ov.querySelector('[data-x=close]');if(cb)cb.onclick=function(){closePlayer();};
  var yb=ov.querySelector('[data-x=yes]');if(yb){yb.onclick=function(){S.watched[v.id]=1;touchStreak();save(true);$('#wConf',ov).innerHTML='<span>✔ Marcado como assistido.</span>';var mb=$('[data-a=mark]',P.root);if(mb){mb.className='btn sm ok';mb.textContent='✔ Assistida';}toast('✔ Videoaula marcada como vista!'+(v.kind==='aula'?' 💪 O bonequinho ficou mais forte.':''),3500);if(nb&&S.modo==='jogo')nb.disabled=!unlocked(nxt.id);};
    ov.querySelector('[data-x=no]').onclick=function(){$('#wConf',ov).innerHTML='<span class="small">Tudo bem: use “Rever o vídeo” ou os botões de slide para voltar ao trecho. A marcação também pode ser feita depois pelo botão “Marcar como assistida”, no topo do player.</span>';};}
  ov.querySelector('[data-x=rev]').onclick=function(){ov.remove();P.done=false;showSent(0);if(P.au)P.au.currentTime=0;};
}
function closePlayer(silent){if(!P)return;voxStop();if(P.au){try{P.au.removeAttribute('src');P.au.load();}catch(e){}}clearInterval(P.tick);var o=P.o;var fsEl=document.fullscreenElement||document.webkitFullscreenElement;if(fsEl){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document);}catch(e){}}
  P.root.remove();P=null;document.body.style.overflow='';if(!silent){o.onClose&&o.onClose();render();}}
document.addEventListener('keydown',function(e){if(!P)return;var tg=e.target.tagName;if(tg==='TEXTAREA'||tg==='INPUT')return;
  if(e.key===' '||e.code==='Space'){e.preventDefault();togglePlay();}else if(e.key==='ArrowLeft'){seekTo(curTime()-10);}else if(e.key==='ArrowRight'){seekTo(curTime()+10);}else if(e.key==='f'||e.key==='F'){toggleFocus();}else if(e.key==='Escape'){if(!(document.fullscreenElement||document.webkitFullscreenElement))closePlayer();}
  else if(e.key==='1')setRate(1);else if(e.key==='2')setRate(1.2);else if(e.key==='3')setRate(1.5);else if(e.key==='4')setRate(2);});
document.addEventListener('fullscreenchange',function(){if(P&&!document.fullscreenElement)P.root.classList.remove('focus');});

/* ----------------------------- mapa mental ----------------------------- */
/* ---------------- quadros desenhados (cenas sem slide) ---------------- */
function cardHTML(c){
  function it(x){var t=Array.isArray(x)?x[0]:x,k=Array.isArray(x)?x[1]:null;return '<span class="scI"'+(k!=null?' data-k="'+k+'"':'')+'>'+t+'</span>';}
  var h='<div class="scard'+(c.tone?' sc-'+c.tone:'')+'">'+(c.tag?'<div class="scTag">'+c.tag+'</div>':'')+'<h3>'+c.t+'</h3>'+(c.sub?'<p class="scSub">'+c.sub+'</p>':'');
  if(c.flow)h+='<div class="scFlow">'+c.flow.map(it).join('<b class="scAr">→</b>')+'</div>';
  if(c.cols)h+='<div class="scCols" style="--n:'+c.cols.length+'">'+c.cols.map(function(col){return '<div class="scCol"><h4>'+col[0]+'</h4>'+col[1].map(it).join('')+'</div>';}).join('')+'</div>';
  if(c.bul)h+='<div class="scBul">'+c.bul.map(it).join('')+'</div>';
  if(c.foot)h+='<div class="scFoot">'+c.foot+'</div>';
  return h+'</div>';
}
/* ---------------- "Como isso se conecta?" ---------------- */
function conItems(list){return (list||[]).map(function(x){var a=x[0],vid=x[2];var lab=a==='base'?'🧱 Base':(AULA[a]?'Aula '+AULA[a].n:(MOD[a]?MOD[a].icone:a));
  var go=vid&&VID[vid]?' data-cv="'+vid+'"':(AULA[a]?' data-ca="'+a+'"':'');
  return '<li><button class="conChip"'+go+(go?'':' disabled')+'><b>'+lab+'</b><span>'+x[1]+'</span>'+(vid&&VID[vid]?'<i>▶ '+esc(strip(VID[vid].titulo))+'</i>':(AULA[a]?'<i>abrir a aula →</i>':''))+'</button></li>';}).join('');}
function conBlockHTML(x,inPlayer){
  var C=(D.conexoes&&D.conexoes.aulas)||{};var aid=typeof x==='string'?x:(x&&x.kind==='aula'?x.aula:null);
  if(aid&&C[aid]){var c=C[aid];
    return '<details class="conBox"'+(inPlayer?'':' open')+'><summary>🔗 Como isso se conecta?</summary><div class="conCols"><div><h5>⬅️ Vem de</h5><ul>'+conItems(c.vem)+'</ul></div><div><h5>➡️ Leva para</h5><ul>'+conItems(c.leva)+'</ul></div></div></details>';}
  if(x&&typeof x==='object'&&x.mol&&D.moleculas){var mm=(D.moleculas||[]).filter(function(m){return m.id===x.mol;})[0];if(mm)return '<details class="conBox"><summary>🧪 Ficha da molécula</summary><ul class="conOne"><li><button class="conChip" data-cm="'+mm.id+'"><b>🧪</b><span>'+mm.n+': o que é, onde se forma, onde é consumida, trânsito e pega-ratão</span><i>abrir a ficha →</i></button></li></ul></details>';}
  if(x&&typeof x==='object'&&x.liga)return '<details class="conBox"><summary>🧩 Aulas que este vídeo liga</summary><ul class="conOne">'+conItems(x.liga)+'</ul></details>';
  return '';
}
function bindCon(root,inPlayer){
  $$('[data-cv]',root).forEach(function(b){b.onclick=function(e){e.preventDefault();var id=b.dataset.cv;if(inPlayer)closePlayer(true);openPlayer(id);};});
  $$('[data-ca]',root).forEach(function(b){b.onclick=function(e){e.preventDefault();var a=b.dataset.ca;if(inPlayer)closePlayer(true);location.hash='#/aula/'+a;};});
  $$('[data-cm]',root).forEach(function(b){b.onclick=function(e){e.preventDefault();var a=b.dataset.cm;if(inPlayer)closePlayer(true);location.hash='#/moleculas/m/'+a;};});
}
/* ---------------- mapa do semestre ---------------- */
function semMapSVG(){
  var C=D.conexoes||{},N=C.nos||{},E=C.setas||[],pv=S.prova||'all';var W=164,H=46;
  function cut(ox,oy){var hw=W/2+6,hh=H/2+6;return Math.min(Math.abs(ox)>1e-6?hw/Math.abs(ox):1e9,Math.abs(oy)>1e-6?hh/Math.abs(oy):1e9);}
  var s='<svg viewBox="-30 20 1060 640" class="semMap" role="img" aria-label="Mapa das conexões do semestre"><defs><marker id="smA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="smHead"/></marker></defs>';
  [['P1',38,'1'],['P2',258,'2'],['P3',478,'3']].forEach(function(b){s+='<rect x="-24" y="'+b[1]+'" width="1048" height="88" rx="14" class="smBand p'+b[2]+(pv!=='all'&&pv!==b[2]?' dim':'')+'"/><text x="-12" y="'+(b[1]+44)+'" transform="rotate(-90 -12 '+(b[1]+44)+')" text-anchor="middle" class="smBandT">'+b[0]+'</text>';});
  E.forEach(function(e,i){var A=N[e.de],B=N[e.para];if(!A||!B)return;var cx=e.c?e.c[0]:(A[0]+B[0])/2,cy=e.c?e.c[1]:(A[1]+B[1])/2;
    var ax=cx-A[0],ay=cy-A[1],la=Math.sqrt(ax*ax+ay*ay)||1;ax/=la;ay/=la;var bx=cx-B[0],by=cy-B[1],lb=Math.sqrt(bx*bx+by*by)||1;bx/=lb;by/=lb;
    var x1=A[0]+ax*cut(ax,ay),y1=A[1]+ay*cut(ax,ay),x2=B[0]+bx*cut(bx,by),y2=B[1]+by*cut(bx,by);
    var d='M'+x1.toFixed(1)+','+y1.toFixed(1)+' Q'+cx.toFixed(1)+','+cy.toFixed(1)+' '+x2.toFixed(1)+','+y2.toFixed(1);
    var mx=0.25*x1+0.5*cx+0.25*x2,my=0.25*y1+0.5*cy+0.25*y2;
    s+='<g class="smE" data-e="'+i+'" tabindex="0" role="button" aria-label="Conexão '+(i+1)+': '+esc(strip(e.t))+'"><path d="'+d+'" class="smHit"/><path d="'+d+'" class="smLine" marker-end="url(#smA)"'+(e.dupla?' marker-start="url(#smA)"':'')+'/><circle cx="'+mx.toFixed(1)+'" cy="'+my.toFixed(1)+'" r="13" class="smNum"/><text x="'+mx.toFixed(1)+'" y="'+(my+4.5).toFixed(1)+'" text-anchor="middle" class="smNumT">'+(i+1)+'</text></g>';});
  Object.keys(N).forEach(function(id){var a=AULA[id],n=N[id];if(!a)return;var pr=provaOf(a);s+='<g class="smN p'+pr+(pv!=='all'&&pv!==pr?' dim':'')+'" data-n="'+id+'" tabindex="0" role="button"><rect x="'+(n[0]-W/2)+'" y="'+(n[1]-H/2)+'" width="'+W+'" height="'+H+'" rx="12"/><text x="'+n[0]+'" y="'+(n[1]-3)+'" text-anchor="middle" class="smNt">'+a.icone+' Aula '+a.n+'</text><text x="'+n[0]+'" y="'+(n[1]+14)+'" text-anchor="middle" class="smNs">'+esc(n[2]||a.titulo)+'</text></g>';});
  return s+'</svg>';
}
function setaInfoHTML(i){var e=(D.conexoes.setas||[])[i];if(!e)return '';var A=AULA[e.de],B=AULA[e.para];
  return '<div class="row"><span class="smBadge">'+(i+1)+'</span><b>'+(A?'Aula '+A.n:'')+' '+(e.dupla?'⇄':'→')+' '+(B?'Aula '+B.n:'')+' · '+e.t+'</b></div><p style="margin:8px 0">'+e.d+'</p><div class="row">'+(e.v||[]).filter(function(v){return VID[v];}).map(function(v){return '<button class="btn sm" data-cv="'+v+'">▶ '+VID[v].titulo+'</button>';}).join('')+'</div>';}
var MMC=['#0f766e','#7c3aed','#be185d','#c2410c','#2563eb','#15803d'];
function mapHTML(m){return '<div class="mm" style="font-size:'+(S.mmScale||100)+'%"><div class="row noprint" style="justify-content:flex-end"><button class="btn sec sm" data-mm="-">A−</button><button class="btn sec sm" data-mm="+">A+</button></div><div style="text-align:center"><span class="mmCenter">'+m.c+'</span></div><div class="mmBranches">'+m.r.map(function(b,i){return '<div class="mmB" style="border-color:'+MMC[i%6]+'"><h4 style="background:'+MMC[i%6]+'">'+b[0]+'</h4><ul>'+(b[1]||[]).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div>';}).join('')+'</div></div>';}
document.addEventListener('click',function(e){var b=e.target.closest('[data-mm]');if(!b)return;S.mmScale=Math.max(70,Math.min(170,(S.mmScale||100)+(b.dataset.mm==='+'?15:-15)));save();var mm=b.closest('.mm');if(mm)mm.style.fontSize=S.mmScale+'%';});

/* ----------------------------- navegação ----------------------------- */
var NAV=[['inicio','🏠 Início'],['videos','🎬 Videoaulas'],['relacoes','🔗 Conexões'],['moleculas','🧪 Moléculas'],['vida','🏃 Vida Real'],['peptideo','⛓️ Peptídeo'],['cronograma','🗓️ Cronograma'],['gds','📚 GDs'],['quiz','❓ Quiz'],['ident','🔬 Identificação'],['flash','🃏 Flashcards'],['erros','🔁 Revisar erros'],['vespera','⚡ Véspera'],['pega','🪤 Pega-ratão'],['resumos','📄 Resumos'],['mapas','🧠 Mapas mentais'],['desempenho','📊 Desempenho'],['ajustes','⚙️ Ajustes']];
var curRoute='inicio';
function paintNav(){var n=errCount();$('#nav').innerHTML=NAV.map(function(x){return '<a href="#/'+x[0]+'" class="'+(curRoute===x[0]?'on':'')+'">'+x[1]+(x[0]==='erros'&&n?'<span class="badge">'+n+'</span>':'')+'</a>';}).join('');var on=$('#nav a.on');if(on&&on.scrollIntoView)try{on.scrollIntoView({block:'nearest',inline:'center'});}catch(e){}}
function route(){var h=location.hash.replace(/^#\/?/,'');var parts=h.split('/');return {r:parts[0]||'inicio',p:parts.slice(1).map(function(x){try{return decodeURIComponent(x);}catch(e){return x;}})};}
var keepScroll=null; /* {y,focus} ao navegar pela busca digitando */
function render(){var rt=route();curRoute=rt.r;paintNav();var app=$('#app');var f=VIEWS[rt.r]||VIEWS.inicio;app.innerHTML='';f(app,rt.p);pomoPaint();paintFooter();}
window.addEventListener('hashchange',function(){var ks=keepScroll;keepScroll=null;render();
  if(ks){window.scrollTo(0,ks.y);if(ks.focus){var q=$('#q');if(q&&document.activeElement!==q){try{q.focus({preventScroll:true});}catch(e){q.focus();}}}}
  else window.scrollTo(0,0);});

/* ----------------------------- componentes de lista ----------------------------- */
function vcardHTML(v){
  var lock=!unlocked(v.id),done=S.watched[v.id];var c=(v.cenas||[]).filter(function(x){return !x.card&&!x.html;})[0]||{};var th=c.img||(c.s?imgSrc(v.aula,c.s):'');var ph=S.phase[v.id];
  return '<button class="vcard'+(lock?' locked':'')+(v.resumao?' resumao':'')+(v.rel?' rel':'')+(v.mod?' mod mod-'+v.mod:'')+'" data-vid="'+v.id+'"><span class="thumb" style="background-image:url('+th+')">'+(lock?'<span class="lockI" title="Bloqueado no Modo Jogo">⛓️</span>':'')+'</span><span style="min-width:0"><span class="t">'+(v.star?'⭐ ':'')+(v.resumao?'🏁 ':'')+v.titulo+'</span><br><span class="m">⏱ '+fmt(v.total)+(v.slides?' · slides '+v.slides:'')+(ph!=null?' · quiz '+ph+'%':'')+'</span></span>'+(done?'<span class="done" title="Vídeo visto">✔</span>':'')+'</button>';
}
function bindVcards(root){$$('.vcard[data-vid]',root).forEach(function(b){b.onclick=function(){openPlayer(b.dataset.vid);};});}
function aulaColor(a){return a.cor||'#0d9488';}
function filterUnlocked(list){return list.filter(function(q){return !q.v||!VID[q.v]||VID[q.v].kind!=='aula'||unlocked(q.v);});}

/* ----------------------------- telas ----------------------------- */
var VIEWS={};
VIEWS.inicio=function(app){
  var w=watchedCount(),tot=VIDEOS.length,A=accessories();
  var acc=[['jaleco','🥼 Jaleco'],['oculos','🥽 Óculos'],['aura','✨ Aura'],['trofeu','🏆 Troféu'],['halter','🏋️ Halter (4 pomodoros)']];
  var h='<div class="hero"><div class="heroMain"><div class="uni">Universidade Federal de Viçosa · Depto. de Bioquímica e Biologia Molecular</div><h1>BQI 103 – Bioquímica I</h1><div class="sub">'+provaLabel()+'</div>'+
    '<div class="modeSwitch" role="group" aria-label="Modo de acesso"><button data-mode="normal" class="'+(S.modo==='normal'?'on':'')+'">🔓 Modo Normal</button><button data-mode="jogo" class="'+(S.modo==='jogo'?'on':'')+'">🎮 Modo Jogo</button></div>'+
    '<div class="small" style="opacity:.9;margin-top:6px">'+(S.modo==='jogo'?'Modo Jogo: cada fase (vídeo + atividades) só libera após assistir ao vídeo anterior e tirar ≥70% no quiz dele. Fases bloqueadas mostram ⛓️.':'Modo Normal: todos os vídeos e atividades liberados.')+'</div>'+
    '<div class="progWrap"><div class="avatarBox">'+avatarSVG()+'</div><div class="sp"><div class="row"><b>Progresso geral</b><span class="sp"></span><b>'+pct(w,tot)+'%</b></div><div class="bar"><i style="width:'+pct(w,tot)+'%"></i></div><div class="small" style="margin-top:6px">'+w+' de '+tot+' videoaulas vistas · 💪 Força '+forca()+' · Nível: <b>'+levelName()+'</b></div><div class="small" style="margin-top:6px">Acessórios: '+acc.map(function(x){return '<span style="opacity:'+(A[x[0]]?1:.45)+'">'+x[1]+(A[x[0]]?'':' 🔒')+'</span>';}).join(' · ')+'</div><div class="small" style="opacity:.8;margin-top:4px">Feche uma aula (todos os vídeos vistos + média ≥80% nos quizzes de fixação) para ganhar o próximo acessório.</div></div></div></div>'+
    '<div class="grid"><div class="card"><div class="row"><span class="streakFlame">🔥</span><div class="stat"><b>'+streakNow()+' dia(s)</b><span class="mute small">Ofensiva diária de estudo</span></div><span class="sp"></span><div class="stat"><b>'+errCount()+'</b><span class="mute small">questões para rever</span></div></div></div>'+
    '<div class="card pomo"><div class="row"><b>🍅 Pomodoro</b><span class="sp"></span><span class="pill pomoPhase"></span></div><div class="pomoTime">25:00</div><div class="row"><button class="btn pomoBtn" id="pBtn">▶ Iniciar</button><button class="btn sec sm" id="pRst">↺ Zerar</button><span class="sp"></span><span class="small mute">Ciclos: <b class="pomoCount">0</b> (+4 de força cada)</span></div></div></div></div>';
  h+='<div class="sectionTitle"><h2>🎬 Videoaulas por aula</h2></div>';
  if(!D.aulas.length)h+='<div class="empty">As aulas ainda estão sendo adicionadas. A estrutura já funciona: tema, modos, pomodoro, ofensiva, desempenho e exportação.</div>';
  D.aulas.forEach(function(a){var st=aulaStats(a);
    h+='<div class="aulaHead"><span class="aulaIcon" style="background:'+aulaColor(a)+'">'+a.icone+'</span><div class="sp"><h3 style="margin:0">Aula '+a.n+' – '+a.titulo+'</h3><div class="small mute">'+st.w+'/'+st.total+' vídeos · média nos quizzes '+Math.round(st.avg)+'%'+(st.closed?' · 🏅 aula fechada':'')+'</div><div class="miniBar"><i style="width:'+pct(st.w,st.total)+'%"></i></div></div><a class="btn sec sm" href="#/aula/'+a.id+'">Abrir aula</a></div><div class="grid g3">'+(a.videos||[]).map(vcardHTML).join('')+'</div>';});
  h+='<div class="sectionTitle"><h2>🚀 Atalhos</h2></div><div class="grid g4">'+[['relacoes','🔗','Conexões e relações','Mapa do semestre, pontes e aulões'],['moleculas','🧪','Central das Moléculas','Fichas, comparador e dossiês'],['vida','🏃','Na Vida Real','Treino, dieta e jejum'],['peptideo','⛓️','Monte o peptídeo','Oficina e “Ache o erro”'],['gds','📚','GDs','Resolução em vídeo e prática'],['pega','🪤','Pega-ratão','Armadilhas de prova'],['quiz','❓','Quiz','Por aula, simulado, V/F…'],['ident','🔬','Identificação','Questões com imagens dos slides'],['flash','🃏','Flashcards','Repetição espaçada'],['erros','🔁','Revisar erros',errCount()+' para rever'],['vespera','⚡','Revisão de véspera','Rápida, antes da prova'],['desempenho','📊','Desempenho','Acerto por aula e tema']].map(function(x){return '<a class="card" style="text-decoration:none;color:inherit" href="#/'+x[0]+'"><div style="font-size:28px">'+x[1]+'</div><b>'+x[2]+'</b><div class="small mute">'+x[3]+'</div></a>';}).join('')+'</div>';
  app.innerHTML=h;
  $$('[data-mode]',app).forEach(function(b){b.onclick=function(){S.modo=b.dataset.mode;save();toast(S.modo==='jogo'?'🎮 Modo Jogo ativado: fases bloqueadas mostram ⛓️':'🔓 Modo Normal: tudo liberado');render();};});
  $('#pBtn',app).onclick=pomoToggle;$('#pRst',app).onclick=pomoReset;
  bindVcards(app);
};
var PL_OPEN={};
var PL_DESC={conexoes:'Pontes entre aulas e aulões que mostram como as provas se encaixam.',moleculas:'Dossiês das moléculas-chave: de onde vêm, para onde vão, pega-ratões.',vida:'A matéria no treino, na dieta e no jejum (EFI).',peptideos:'As peças, a ligação (n − 1) e o plano peptídico.'};
function playlists(){
  var L=[];
  D.aulas.forEach(function(a){var vs=(a.videos||[]).filter(function(v){return VIDEOS.indexOf(v)>=0;});if(!vs.length)return;
    L.push({id:a.id,g:'P'+provaOf(a),ico:a.icone,cor:aulaColor(a),t:'Aula '+a.n+' – '+a.titulo,d:vs.filter(function(v){return !v.resumao&&!v.rel;}).slice(0,3).map(function(v){return strip(v.titulo);}).join(' · '),vs:vs});});
  (D.gds||[]).forEach(function(g){var vs=(g.questoes||[]).map(function(q){return q.video;}).filter(function(v){return v&&VIDEOS.indexOf(v)>=0;});if(!vs.length)return;
    L.push({id:'gd-'+g.id,g:'P'+provaOf(g),ico:'📚',cor:'#475569',t:strip(g.titulo)+' — resolução em vídeo',d:vs.length+' questões resolvidas passo a passo.',vs:vs});});
  (D.modulos||[]).forEach(function(m){var vs=(m.videos||[]).filter(function(v){return VIDEOS.indexOf(v)>=0;});if(!vs.length)return;
    if(m.id==='conexoes'){var pt=vs.filter(function(v){return v.grupo==='ponte';}),au=vs.filter(function(v){return v.grupo==='aulao';});
      if(pt.length)L.push({id:'mod-pontes',g:'X',ico:'🌉',cor:m.cor,t:'Conexões · vídeos-ponte',d:'Ligam uma aula à outra, inclusive entre provas.',vs:pt});
      if(au.length)L.push({id:'mod-auloes',g:'X',ico:'🏟️',cor:m.cor,t:'Conexões · aulões',d:'Revisão de cada prova mostrando como as aulas se encaixam.',vs:au});return;}
    L.push({id:'mod-'+m.id,g:'X',ico:m.icone,cor:m.cor,t:m.titulo,d:PL_DESC[m.id]||'',vs:vs});});
  return L;
}
function plCardHTML(p){
  var n=p.vs.length,w=p.vs.filter(function(v){return S.watched[v.id];}).length,tot=p.vs.reduce(function(s,v){return s+(v.total||0);},0),pc=n?Math.round(100*w/n):0;
  var nx=p.vs.filter(function(v){return !S.watched[v.id]&&unlocked(v.id);})[0];var open=!!PL_OPEN[p.id];
  return '<div class="plCard'+(open?' open':'')+'" data-pl="'+p.id+'" style="--pc:'+p.cor+'"><button class="plHead" aria-expanded="'+open+'"><span class="plIco">'+p.ico+'</span><span class="plTxt"><b>'+p.t+'</b><span class="plD">'+p.d+'</span>'+
    '<span class="plMeta">🎬 '+n+' aula'+(n>1?'s':'')+' · ⏱ '+fmt(tot)+' · '+(w===n&&n?'✅ concluída':w+'/'+n+' assistidas')+'</span><span class="plBar"><i style="width:'+pc+'%"></i></span></span><span class="plChev">'+(open?'▲':'▼')+'</span></button>'+
    (open?'<div class="plBody">'+(nx?'<div class="row" style="margin-bottom:8px"><button class="btn sm" data-next="'+nx.id+'">▶ Continuar: '+esc(strip(nx.titulo))+'</button></div>':'')+'<div class="grid g3">'+p.vs.map(vcardHTML).join('')+'</div></div>':'')+'</div>';
}
VIEWS.videos=function(app){
  var L=playlists(),nv=VIDEOS.length,nw=VIDEOS.filter(function(v){return S.watched[v.id];}).length;
  var G=[['P1','📘 Prova 1'],['P2','📗 Prova 2'],['P3','📙 Prova 3'],['X','✨ Extras: conexões, moléculas, vida real e peptídeos']];
  var h='<div class="sectionTitle"><h2>🎬 Videoaulas</h2><span class="pill">'+nv+' vídeos · '+L.length+' playlists</span></div>'+(S.modo==='jogo'?'<div class="lockBanner">🎮 Modo Jogo ativo: as fases bloqueadas mostram ⛓️.</div>':'')+
    '<div class="card plTop"><div><b>Progresso geral:</b> '+nw+'/'+nv+' vídeos assistidos</div><div class="plBar big"><i style="width:'+(nv?Math.round(100*nw/nv):0)+'%"></i></div><div class="row" style="margin-top:8px"><button class="btn sec sm" id="plAll">⬇️ Expandir todas</button><button class="btn sec sm" id="plNone">⬆️ Recolher todas</button></div></div>';
  G.forEach(function(g){var ps=L.filter(function(p){return p.g===g[0];});if(!ps.length)return;h+='<div class="sectionTitle"><h2>'+g[1]+'</h2><span class="pill">'+ps.length+'</span></div><div class="plList">'+ps.map(plCardHTML).join('')+'</div>';});
  if(!L.length)h+='<div class="empty">Nenhuma videoaula para a prova escolhida.</div>';
  app.innerHTML=h;bindVcards(app);
  $$('.plHead',app).forEach(function(b){b.onclick=function(){var id=b.parentNode.dataset.pl;PL_OPEN[id]=!PL_OPEN[id];var y=window.scrollY;VIEWS.videos(app);window.scrollTo(0,y);};});
  $$('[data-next]',app).forEach(function(b){b.onclick=function(){openPlayer(b.dataset.next);};});
  $('#plAll',app).onclick=function(){L.forEach(function(p){PL_OPEN[p.id]=true;});VIEWS.videos(app);};
  $('#plNone',app).onclick=function(){PL_OPEN={};VIEWS.videos(app);};
};
VIEWS.aula=function(app,p){var a=AULA[p[0]];if(!a){app.innerHTML='<div class="empty">Aula não encontrada.</div>';return;}
  var qn=QS.filter(function(q){return q.aula===a.id;});
  var h='<div class="aulaHead"><span class="aulaIcon" style="background:'+aulaColor(a)+'">'+a.icone+'</span><div><h2 style="margin:0">Aula '+a.n+' – '+a.titulo+'</h2><div class="small mute">'+(a.videos||[]).length+' videoaulas · '+qn.filter(function(q){return !q.isId;}).length+' questões teóricas · '+qn.filter(function(q){return q.isId;}).length+' de identificação · '+FL.filter(function(f){return f.aula===a.id;}).length+' flashcards</div></div></div>';
  h+='<div class="grid g3">'+(a.videos||[]).map(vcardHTML).join('')+'</div>';
  h+='<div class="sectionTitle"><h2>Atividades da aula</h2></div><div class="row"><a class="btn" href="#/quiz/aula/'+a.id+'">❓ Quiz da aula</a><a class="btn acc" href="#/ident/'+a.id+'">🔬 Identificação</a><a class="btn sec" href="#/flash/'+a.id+'">🃏 Flashcards</a><a class="btn sec" href="#/resumos/'+a.id+'">📄 Resumo de 1 página</a><a class="btn sec" href="#/mapas/'+a.id+'">🧠 Mapas mentais</a></div>';
  h+='<div class="sectionTitle"><h2>Quiz por tema (assunto)</h2></div><div class="grid g3">'+(a.videos||[]).filter(function(v){return !v.resumao;}).map(function(v){var n=QS.filter(function(q){return q.v===v.id;}).length;return '<a class="card" style="text-decoration:none;color:inherit'+(unlocked(v.id)?'':';opacity:.55')+'" href="#/quiz/tema/'+v.id+'"><b>'+(unlocked(v.id)?'':'⛓️ ')+v.titulo+'</b><div class="small mute">'+n+' questões</div></a>';}).join('')+'</div>';
  app.innerHTML=h;bindVcards(app);};
VIEWS.cronograma=function(app){
  var rows=(D.extras.cronograma||[]);
  var h='<div class="sectionTitle"><h2>🗓️ Cronograma do professor'+(provaTag()?' ('+provaTag()+')':' (todas as provas)')+'</h2></div><div class="card"><div class="crWrap"><table class="cr"><thead><tr><th>Conteúdo no cronograma</th><th>No site</th></tr></thead><tbody>';
  rows.forEach(function(r){var a=r.aula?AULA[r.aula]:null;h+='<tr><td><b>'+r.t+'</b>'+(r.obs?'<div class="small mute">'+r.obs+'</div>':'')+'</td><td>'+(a?'<div class="row"><a class="btn sm" href="#/aula/'+a.id+'">🎬 Vídeos da Aula '+a.n+'</a><a class="btn sec sm" href="#/quiz/aula/'+a.id+'">❓ Questões</a><a class="btn sec sm" href="#/resumos/'+a.id+'">📄 Resumo</a></div>':(r.link?'<a class="btn acc sm" href="'+r.link+'">'+r.linkT+'</a>':'<span class="mute small">—</span>'))+'</td></tr>';});
  if(!rows.length)h+='<tr><td colspan="2" class="mute">Cronograma não carregado.</td></tr>';
  app.innerHTML=h+'</tbody></table></div></div>';};
VIEWS.gds=function(app,p){
  var tab=p[0]||'video';var h='<div class="sectionTitle"><h2>📚 GDs (Estudos Dirigidos)</h2></div><div class="tabs"><button data-tab="video" class="'+(tab==='video'?'on':'')+'">🎬 Aba 1 — Resolução em videoaula</button><button data-tab="pratica" class="'+(tab==='pratica'?'on':'')+'">✍️ Aba 2 — Responder por conta própria</button></div><div id="gdBody"></div>';
  app.innerHTML=h;$$('[data-tab]',app).forEach(function(b){b.onclick=function(){location.hash='#/gds/'+b.dataset.tab;};});
  var body=$('#gdBody',app);
  if(!D.gds.length){body.innerHTML='<div class="empty">Nenhum GD carregado ainda.</div>';return;}
  var out='';
  D.gds.forEach(function(g){
    out+='<div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">'+g.titulo+'</h3>'+(g.nota?'<p class="small mute">'+g.nota+'</p>':'');
    if(tab==='video'){out+='<div class="grid g3">'+g.questoes.map(function(q){return q.video?vcardHTML(q.video):'<div class="card mute">Questão '+q.n+': sem vídeo</div>';}).join('')+'</div>';}
    else{out+=g.questoes.map(function(q){return '<div class="card" style="margin:12px 0"><h4 style="margin-top:0">Questão '+q.n+(q.titulo?' — '+q.titulo:'')+'</h4><div>'+q.enun+'</div>'+(q.img?'<img src="'+q.img+'" alt="Figura do GD" style="max-width:100%;border-radius:10px;margin:8px 0;filter:var(--imgf)"'+IMG_ONERR+'>':'')+(q.partes||[]).map(function(pt){return '<div class="gdPart" data-pid="'+pt.id+'" style="margin-top:12px"></div>';}).join('')+'</div>';}).join('');}
    out+='</div>';});
  body.innerHTML=out;bindVcards(body);
  $$('.gdPart',body).forEach(function(d){var q=QID[d.dataset.pid];renderQ(d,q,{});});
};
VIEWS.quiz=function(app,p){
  var mode=p[0];
  if(!mode){
    var modes=[['aula','📘','Por aula / por tema','Escolha a aula e o assunto'],['sim','⏱️','Simulado da prova','Com tempo, V/F + múltipla escolha + identificação, sem consulta'],['vf','✅','Verdadeiro ou falso','Só V/F'],['mc','🔤','Múltipla escolha','4 alternativas'],['calc','🧮','Cálculo e raciocínio','Resolução passo a passo'],['ab','📝','Questões abertas','Com gabarito comentado'],['con','🧩','Questões de Conexão','Cruzam aulas e provas (inclui relações)'],['mol','🧪','Moléculas','Dossiês das moléculas-chave'],['vida','🏃','Aplicação / Vida Real','EFI, treino e jejum'],['pep','⛓️','Ligação peptídica','Monte e identifique peptídeos'],['rel','🔗','Relações entre vias','O que o professor mais pergunta'],['#/ident','🔬','Identificação por imagem','Figuras dos slides'],['#/flash','🃏','Flashcards inteligentes','Repetição espaçada (Anki)'],['#/erros','🔁','Revisar meus erros',errCount()+' para rever'],['novas','🆕','Só as questões novas','Nunca respondidas']];
    app.innerHTML='<div class="sectionTitle"><h2>❓ Quiz — modos de treino</h2><span class="pill">'+QS.length+' questões no banco</span></div><div class="grid g3">'+modes.map(function(m){var href=m[0].charAt(0)==='#'?m[0]:'#/quiz/'+m[0];return '<a class="card" style="text-decoration:none;color:inherit" href="'+href+'"><div style="font-size:30px">'+m[1]+'</div><b>'+m[2]+'</b><div class="small mute">'+m[3]+'</div></a>';}).join('')+'</div>';return;}
  var box=document.createElement('div');
  if(mode==='aula'){
    if(!p[1]){app.innerHTML='<div class="sectionTitle"><h2>📘 Quiz por aula</h2></div><div class="grid g3">'+D.aulas.map(function(a){var n=filterUnlocked(QS.filter(function(q){return q.aula===a.id;})).length;return '<a class="card" style="text-decoration:none;color:inherit" href="#/quiz/aula/'+a.id+'"><div style="font-size:28px">'+a.icone+'</div><b>Aula '+a.n+' – '+a.titulo+'</b><div class="small mute">'+n+' questões disponíveis · <span style="text-decoration:underline">ou escolha um tema na página da aula</span></div></a>';}).join('')+'</div>'+(D.aulas.length?'':'<div class="empty">Nenhuma aula carregada.</div>');return;}
    var a=AULA[p[1]];var list=filterUnlocked(QS.filter(function(q){return q.aula===p[1];}));
    app.innerHTML='<div class="sectionTitle"><h2>📘 Quiz – '+(a?'Aula '+a.n+' – '+a.titulo:'')+'</h2><a class="btn sec sm" href="#/aula/'+p[1]+'">Escolher um tema</a></div>';
    app.appendChild(box);pickCount(box,list,'Quiz da aula '+(a?a.n:''));return;}
  if(mode==='tema'){var v=VID[p[1]];var l=QS.filter(function(q){return q.v===p[1];});app.innerHTML='<div class="sectionTitle"><h2>🎯 Tema: '+(v?v.titulo:'')+'</h2></div>';app.appendChild(box);if(v&&!unlocked(v.id)){box.innerHTML='<div class="lockBanner">⛓️ Tema bloqueado no Modo Jogo.</div>';return;}runSession(box,shuffle(l),{title:v?v.titulo:'Tema'});return;}
  if(mode==='sim'){app.innerHTML='<div class="sectionTitle"><h2>⏱️ Simulado da '+(provaTag()||'prova (todas as provas)')+'</h2></div>';app.appendChild(box);simulado(box);return;}
  var titles={vf:'✅ Verdadeiro ou falso',mc:'🔤 Múltipla escolha',calc:'🧮 Cálculo e raciocínio passo a passo',ab:'📝 Questões abertas',novas:'🆕 Só as questões novas',rel:'🔗 Relações entre vias',con:'🧩 Questões de Conexão',mol:'🧪 Moléculas',vida:'🏃 Aplicação / Vida Real (EFI & Jejum)',pep:'⛓️ Ligação peptídica'};
  var lst=filterUnlocked(QS.filter(function(q){if(mode==='novas')return !S.q[q.id];if(mode==='rel')return !!q.rel;if(mode==='con')return !!(q.rel||q.con);if(mode==='mol')return !!q.mol;if(mode==='vida')return !!q.vida;if(mode==='pep')return !!q.pep;return q.t===mode;}));
  app.innerHTML='<div class="sectionTitle"><h2>'+(titles[mode]||'Quiz')+'</h2></div>'+aulaFilterHTML(p[1],'#/quiz/'+mode);app.appendChild(box);
  if(p[1])lst=lst.filter(function(q){return q.aula===p[1];});
  pickCount(box,lst,titles[mode]);
};
function aulaFilterHTML(cur,base){return '<div class="tabs"><button onclick="location.hash=\''+base+'\'" class="'+(!cur?'on':'')+'">Todas as aulas</button>'+D.aulas.map(function(a){return '<button onclick="location.hash=\''+base+'/'+a.id+'\'" class="'+(cur===a.id?'on':'')+'">Aula '+a.n+'</button>';}).join('')+'</div>';}
function pickCount(box,list,title){
  if(!list.length){runSession(box,[],{});return;}
  box.innerHTML='<div class="card"><b>'+list.length+' questões disponíveis.</b> Quantas você quer fazer agora?<div class="row" style="margin-top:10px">'+[10,20,40].filter(function(n){return n<list.length;}).map(function(n){return '<button class="btn sec" data-n="'+n+'">'+n+'</button>';}).join('')+'<button class="btn" data-n="'+list.length+'">Todas ('+list.length+')</button></div></div>';
  $$('[data-n]',box).forEach(function(b){b.onclick=function(){runSession(box,shuffle(list).slice(0,+b.dataset.n),{title:title});};});
}
VIEWS.ident=function(app,p){
  var list=filterUnlocked(QS.filter(function(q){return q.isId&&(!p[0]||q.aula===p[0]);}));
  var h='<div class="sectionTitle"><h2>🔬 Identificação por imagem (figuras dos slides)</h2><span class="pill">'+list.length+' questões</span></div>'+aulaFilterHTML(p[0],'#/ident')+
   '<div class="card" style="margin-bottom:12px"><b>Formato de resposta</b> <span class="small mute">(as questões de associação usam toque ou arraste)</span><div class="tabs" style="margin:8px 0 0"><button data-im="mc" class="'+(S.idModo!=='digitar'?'on':'')+'">🔤 Múltipla escolha</button><button data-im="digitar" class="'+(S.idModo==='digitar'?'on':'')+'">⌨️ Digitar o nome</button></div>'+(D.extras.redesenhadas&&D.extras.redesenhadas.length?'<div class="small mute" style="margin-top:6px">Figuras redesenhadas (confirmar com o slide): '+D.extras.redesenhadas.join(', ')+'</div>':'')+'</div><div id="idBox"></div>';
  app.innerHTML=h;$$('[data-im]',app).forEach(function(b){b.onclick=function(){S.idModo=b.dataset.im;save();render();};});
  pickCount($('#idBox',app),list,'Identificação por imagem');
};
/* flashcards — repetição espaçada */
function fstate(f){return S.flash[f.id]||{due:0,ivl:0,ef:2.5,reps:0,isNew:true};}
function nextIvl(st,g){ // devolve [ivl em dias, ef]
  var ef=st.ef||2.5,ivl=st.ivl||0;
  if(g===0)return [0,Math.max(1.3,ef-0.2)];
  if(g===1)return [Math.max(1,ivl?ivl*1.2:1),Math.max(1.3,ef-0.15)];
  if(g===2)return [ivl?Math.max(ivl+1,ivl*ef):1,ef];
  return [ivl?Math.max(ivl+2,ivl*ef*1.3):4,ef+0.15];
}
function ivlLabel(d){if(d===0)return '1 min';if(d<1)return Math.round(d*24)+' h';if(d<30)return Math.round(d)+' d';return Math.round(d/30)+' mês';}
VIEWS.flash=function(app,p){
  var all=FL.filter(function(f){return (!p[0]||f.aula===p[0])&&(!f.v||!VID[f.v]||unlocked(f.v));});
  var now=Date.now();var due=all.filter(function(f){var s=S.flash[f.id];return s&&s.due<=now;});var nw=all.filter(function(f){return !S.flash[f.id];});
  var queue=due.concat(shuffle(nw).slice(0,25));
  app.innerHTML='<div class="sectionTitle"><h2>🃏 Flashcards inteligentes (repetição espaçada)</h2></div>'+aulaFilterHTML(p[0],'#/flash')+'<div class="row small mute" style="margin-bottom:10px"><span>📅 Para revisar agora: <b>'+due.length+'</b></span><span>🆕 Novos: <b>'+nw.length+'</b></span><span>Total: <b>'+all.length+'</b></span></div><div id="fBox"></div>';
  var box=$('#fBox',app);var done=0;
  function show(){
    if(!queue.length){box.innerHTML='<div class="empty">🎉 Nada para revisar agora! '+(all.length?'Volte mais tarde: os cartões reaparecem conforme sua avaliação.':'Nenhum flashcard carregado ainda.')+'<br><br>'+(done?'Você revisou '+done+' cartão(ões) nesta sessão.':'')+'</div>';return;}
    var f=queue[0],st=fstate(f);
    box.innerHTML='<div class="flash"><div class="small mute" style="text-align:center;margin-bottom:6px">'+aulaName(f.aula)+(f.v&&VID[f.v]?' · '+VID[f.v].titulo:'')+' · restam '+queue.length+'</div><div class="fcard" id="fc"><div class="fface ffront"><div>'+f.f+'<div class="small mute" style="margin-top:14px">(toque para virar)</div></div></div><div class="fface fback"><div>'+f.b+'</div></div></div><div class="srs hidden" id="srs">'+[['Errei','#b91c1c'],['Difícil','#a34d08'],['Bom','#0f766e'],['Fácil','#2563eb']].map(function(x,g){return '<button style="background:'+x[1]+'" data-g="'+g+'">'+x[0]+'<small>'+ivlLabel(nextIvl(st,g)[0])+'</small></button>';}).join('')+'</div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn sec" id="flipB">Virar cartão</button></div></div>';
    var fc=$('#fc',box);function flip(){fc.classList.add('flip');$('#srs',box).classList.remove('hidden');$('#flipB',box).classList.add('hidden');}
    fc.onclick=flip;$('#flipB',box).onclick=flip;
    $$('[data-g]',box).forEach(function(b){b.onclick=function(e){e.stopPropagation();var g=+b.dataset.g;var r=nextIvl(st,g);var ns={ivl:r[0],ef:r[1],reps:(st.reps||0)+1,due:Date.now()+(r[0]===0?60000:r[0]*86400000)};S.flash[f.id]=ns;touchStreak();save();queue.shift();done++;if(g===0)queue.splice(Math.min(queue.length,3),0,f);show();};});
  }
  show();
};
VIEWS.erros=function(app,p){
  var list=Object.keys(S.errs).map(function(k){return QID[k];}).filter(Boolean);
  if(p[0])list=list.filter(function(q){return q.aula===p[0];});
  app.innerHTML='<div class="sectionTitle"><h2>🔁 Revisar meus erros</h2><span class="pill bad">'+list.length+' para rever</span></div>'+aulaFilterHTML(p[0],'#/erros')+'<p class="mute small">Toda questão errada (inclusive de identificação e dos GDs) vem para cá. Ao acertar de novo, ela sai da lista.</p><div id="eBox"></div>';
  var box=$('#eBox',app);
  if(!list.length){box.innerHTML='<div class="empty">🎉 Nenhum erro para revisar. Continue treinando!</div>';return;}
  runSession(box,shuffle(list),{title:'Revisão de erros'});
};
VIEWS.vespera=function(app){
  var stars=VIDEOS.filter(function(v){return v.star;});var errs=Object.keys(S.errs).map(function(k){return QID[k];}).filter(Boolean);
  var h='<div class="sectionTitle"><h2>⚡ Modo revisão de véspera</h2></div><p class="mute">Passada rápida: resumões em vídeo + seus erros + os pontos-chave de cada aula.</p>';
  h+='<div class="card" style="margin-top:14px"><h3 style="margin-top:0">🔁 Meus erros ('+errs.length+')</h3>'+(errs.length?'<button class="btn" id="vErr">Revisar meus erros agora</button>':'<p class="mute">Sem erros registrados até agora.</p>')+'<div id="vErrBox" style="margin-top:12px"></div></div>';
  h+='<div class="card" style="margin-top:14px"><h3 style="margin-top:0">🔑 Pontos-chave por aula (leitura rápida)</h3>'+D.aulas.map(function(a){return '<details style="margin:8px 0"><summary><b>'+a.icone+' Aula '+a.n+' – '+a.titulo+'</b></summary><ul>'+(a.chave||[]).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></details>';}).join('')+'</div>';
  h+='<div class="card" style="margin-top:14px"><h3 style="margin-top:0">🏁 Resumões em vídeo</h3><div class="grid g3">'+VIDEOS.filter(function(v){return v.resumao;}).map(vcardHTML).join('')+'</div></div>';
  app.innerHTML=h;bindVcards(app);var b=$('#vErr',app);if(b)b.onclick=function(){runSession($('#vErrBox',app),shuffle(errs),{title:'Erros (véspera)'});};
};
/* ----------------------------- 🔗 relações entre vias ----------------------------- */
function relMapSVG(p){
  var show3=p!=='2';
  var N=[ // id, x, y, texto, prova, hub
    ['glic',110,150,'Glicose',2,null],['gli',330,150,'Glicogênio',2,null],['g6p',110,240,'Glicose-6-P',2,'g6p'],['pent',360,250,'Via das pentoses (NADPH)',2,'nadph'],
    ['dhap',110,345,'DHAP',2,'dhap'],['gcr',340,345,'Glicerol (TAG)',3,'dhap'],['pir',110,450,'Piruvato',2,'pir'],['lac',360,515,'Lactato / etanol',2,'pir'],
    ['acoa',590,450,'Acetil-CoA',2,'acoa'],['ag',590,250,'Ácidos graxos',3,'acoa'],['cc',840,250,'Corpos cetônicos',3,'acoa'],
    ['aa',330,615,'Aminoácidos',3,'akg'],['ur',330,695,'Ureia',3,'akg'],['cte',860,470,'Cadeia respiratória → ATP',2,'nadh']];
  var P={};N.forEach(function(n){n.w=Math.max(110,n[3].length*9.5+24);P[n[0]]=n;});
  var E=[ // de, para, rótulo, prova
    ['glic','g6p','',2],['gli','g6p','',2],['g6p','pent','',2],['g6p','dhap','glicólise',2],['dhap','pir','glicólise',2],['pir','lac','sem O₂',2],['pir','acoa','PDH (com O₂)',2],
    ['ag','acoa','β-oxidação',3],['acoa','cc','jejum',3],['dhap','gcr','',3],['aa','pir','alanina',3],['aa','ur','grupo amino',3]];
  function vis(pr){return pr===2||show3;}
  function cut(n,ox,oy){var hw=n.w/2+5,hh=25;return Math.min(Math.abs(ox)>1e-6?hw/Math.abs(ox):1e9,Math.abs(oy)>1e-6?hh/Math.abs(oy):1e9);}
  var s='<svg viewBox="0 70 1000 715" class="relMap" role="img" aria-label="Mapa das ligações entre as vias"><defs><marker id="rmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="rmHead"/></marker><marker id="rmG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="rmHeadG"/></marker></defs>';
  function edge(a,b,l,pr){if(!vis(pr))return '';var A=P[a],B=P[b];var dx=B[1]-A[1],dy=B[2]-A[2],d=Math.sqrt(dx*dx+dy*dy)||1;var ox=dx/d,oy=dy/d,hz=Math.abs(ox)>Math.abs(oy);
    var ta=cut(A,ox,oy),tb=cut(B,ox,oy);var x1=A[1]+ox*ta,y1=A[2]+oy*ta,x2=B[1]-ox*tb,y2=B[2]-oy*tb;
    return '<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" class="rmE'+(pr===3?' p3':'')+'" marker-end="url(#rmA)"/>'+(l?'<text x="'+((x1+x2)/2+oy*12).toFixed(1)+'" y="'+((y1+y2)/2-ox*12+(hz?0:4)).toFixed(1)+'" class="rmL" text-anchor="'+(hz?'middle':(oy*12<-2?'end':'start'))+'">'+l+'</text>':'');}
  E.forEach(function(e){s+=edge(e[0],e[1],e[2],e[3]);});
  s+='<g class="rmHub" data-hub="oaa" tabindex="0"><circle cx="590" cy="600" r="72" class="rmK"/><text x="590" y="596" text-anchor="middle" class="rmKt">Ciclo de</text><text x="590" y="616" text-anchor="middle" class="rmKt">Krebs</text>'+
     '<text x="528" y="548" text-anchor="end" class="rmS">citrato</text><text x="668" y="630" class="rmS">α-cetoglutarato</text><text x="590" y="692" text-anchor="middle" class="rmS">succinil-CoA · fumarato</text><text x="524" y="676" text-anchor="end" class="rmS">oxaloacetato</text></g>';
  s+='<line x1="590" y1="475" x2="590" y2="522" class="rmE" marker-end="url(#rmA)"/>';
  s+='<line x1="645" y1="553" x2="760" y2="497" class="rmE" marker-end="url(#rmA)"/><text x="712" y="552" class="rmL">NADH, FADH₂</text>';
  if(show3){
    s+='<line x1="399" y1="612" x2="514" y2="602" class="rmE p3" marker-end="url(#rmA)"/><text x="456" y="596" text-anchor="middle" class="rmL">esqueletos</text>';
    s+='<path d="M532,652 C480,812 40,812 40,470 L40,182 L50,170" class="rmGl" marker-end="url(#rmG)"/><text x="27" y="430" class="rmLG" transform="rotate(-90 27 430)" text-anchor="middle">gliconeogênese (oxaloacetato → PEP → glicose)</text>';
  }
  N.forEach(function(n){if(!vis(n[4]))return;var w=n.w;s+='<g class="rmN'+(n[5]?' rmHub':'')+(n[4]===3?' p3':'')+'"'+(n[5]?' data-hub="'+n[5]+'" tabindex="0"':'')+'><rect x="'+(n[1]-w/2)+'" y="'+(n[2]-20)+'" width="'+w+'" height="40" rx="10"/><text x="'+n[1]+'" y="'+(n[2]+6)+'" text-anchor="middle">'+n[3]+'</text></g>';});
  s+='<text x="985" y="98" text-anchor="end" class="rmS">toque numa caixa para ver a encruzilhada</text>';
  return s+'</svg>';
}
function conModVideos(g){var m=MOD.conexoes;return m?(m.videos||[]).filter(function(v){return v.grupo===g&&VIDEOS.indexOf(v)>=0;}):[];}
VIEWS.relacoes=function(app,pp){
  var tab=pp[0]||'mapa';var C=D.conexoes||{aulas:{},setas:[]};var nCon=QS.filter(function(q){return q.rel||q.con;}).length;
  var h='<div class="sectionTitle"><h2>🔗 Conexões e relações</h2><span class="pill">'+nCon+' questões de conexão</span></div>'+
    '<div class="tabs">'+[['mapa','🧭 Mapa do semestre'],['pontes','🌉 Pontes e aulões'],['vias','🔀 Relações entre vias (P2/P3)'],['questoes','❓ Questões de conexão']].map(function(t){return '<button data-tab="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div><div id="cxBody"></div>';
  app.innerHTML=h;$$('[data-tab]',app).forEach(function(b){b.onclick=function(){location.hash='#/relacoes/'+b.dataset.tab;};});
  var body=$('#cxBody',app);
  if(tab==='vias'){relVias(body);return;}
  if(tab==='pontes'){var pt=conModVideos('ponte'),au=conModVideos('aulao');
    body.innerHTML='<div class="card relLead">🌉 <b>Pontes</b> ligam uma aula à outra (inclusive entre provas). 🏟️ <b>Aulões</b> revisam uma prova inteira mostrando como as aulas se encaixam.'+(S.prova&&S.prova!=='all'?' <span class="small mute">Filtrado pela prova escolhida no topo.</span>':'')+'</div>'+
      '<div class="sectionTitle"><h2>🌉 Vídeos-ponte</h2><span class="pill">'+pt.length+'</span></div>'+(pt.length?'<div class="grid g2">'+pt.map(vcardHTML).join('')+'</div>':'<div class="empty">Nenhuma ponte para esta prova.</div>')+
      '<div class="sectionTitle"><h2>🏟️ Aulões</h2><span class="pill">'+au.length+'</span></div>'+(au.length?'<div class="grid g2">'+au.map(vcardHTML).join('')+'</div>':'<div class="empty">Nenhum aulão para esta prova.</div>');
    bindVcards(body);return;}
  if(tab==='questoes'){var qc=QS.filter(function(q){return q.con;}).length,qr=QS.filter(function(q){return q.rel;}).length;
    body.innerHTML='<div class="card relLead"><b>❓ Questões de Conexão</b>: perguntas que cruzam aulas e provas (ex.: “de onde vem o NADH que a cadeia usa?”, “por que a desnaturação explica o pH ótimo?”). Inclui as questões 🔗 de relação entre vias.<div class="row" style="margin-top:10px"><a class="btn" href="#/quiz/con">▶ Treinar todas ('+nCon+')</a><a class="btn sec" href="#/quiz/rel">🔀 Só relações entre vias ('+qr+')</a><a class="btn sec" href="#/quiz/sim">⏱️ Simulado (escolha o filtro “Conexão”)</a></div><p class="small mute" style="margin-bottom:0">'+qc+' questões novas de conexão + '+qr+' de relação entre vias.</p></div><div id="cxQ"></div>';
    var box=$('#cxQ',body);pickCount(box,filterUnlocked(QS.filter(function(q){return q.rel||q.con;})),'🔗 Questões de Conexão');return;}
  /* mapa */
  var o='<div class="card relLead">🧭 Cada caixa é uma aula; cada seta numerada é uma conexão. <b>Toque numa seta</b> (ou no número) para ver a explicação e os vídeos; toque numa aula para ver de onde ela vem e para onde leva.</div>';
  o+='<div class="card relMapBox">'+semMapSVG()+'<div class="small mute">Faixas: <b>P1</b> moléculas · <b>P2</b> enzimas e energia · <b>P3</b> aminoácidos, lipídeos e glicose. Setas numeradas = conexões.</div><div id="smInfo" class="smInfo"><span class="mute">👆 Toque numa seta ou numa aula do mapa.</span></div></div>';
  o+='<div class="sectionTitle"><h2>📋 Todas as conexões</h2><span class="pill">'+(C.setas||[]).length+'</span></div><div class="grid g2">'+(C.setas||[]).map(function(e,i){return '<div class="card smCard">'+setaInfoHTML(i)+'</div>';}).join('')+'</div>';
  o+='<div class="sectionTitle"><h2>🧱 Vem de / Leva para (por aula)</h2></div><div class="grid g2">'+ALL.aulas.filter(function(a){return C.aulas[a.id];}).map(function(a){return '<div class="card" id="cxa-'+a.id+'"><h3 style="margin-top:0">'+a.icone+' Aula '+a.n+' – '+a.titulo+' <span class="pill">P'+provaOf(a)+'</span></h3>'+conBlockHTML(a.id,false)+'</div>';}).join('')+'</div>';
  body.innerHTML=o;bindCon(body,false);
  var info=$('#smInfo',body);
  $$('.smE',body).forEach(function(g){var go=function(){$$('.smE.on',body).forEach(function(x){x.classList.remove('on');});g.classList.add('on');info.innerHTML=setaInfoHTML(+g.dataset.e);bindCon(info,false);};g.onclick=go;g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});
  $$('.smN',body).forEach(function(g){var go=function(){var a=AULA[g.dataset.n];info.innerHTML='<b>'+a.icone+' Aula '+a.n+' – '+a.titulo+'</b>'+conBlockHTML(a.id,false)+'<div class="row" style="margin-top:8px"><a class="btn sec sm" href="#/aula/'+a.id+'">Abrir a aula</a></div>';var d=$('details',info);if(d)d.open=true;bindCon(info,false);};g.onclick=go;g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});
};
function relVias(app){
  var p=S.prova||'all';var R=BQI.relacoes||{hubs:[],pares:[]};
  var h='<div class="sectionTitle"><h2>🔀 Relações entre vias</h2><span class="pill">'+QS.filter(function(q){return q.rel;}).length+' questões de relação</span></div>';
  if(p==='1'){app.innerHTML=h+'<div class="empty">As relações entre vias metabólicas são conteúdo da P2 e da P3. Troque a prova no seletor do topo para "P2", "P3" ou "Todas".</div>';return;}
  var okP=function(x){return p==='all'||p==='3'||String(x)===p;};
  h+='<div class="card relLead"><b>⭐ O professor pergunta muito a relação entre as vias</b> (ex.: “qual a relação da glicólise com o ciclo de Krebs?”). Aqui tudo está ligado: mapa, vídeos 🔗, cartões de relação e encruzilhadas.'+(p==='3'?' <span class="small mute">Na P3 aparecem também as relações da P2 (marcadas como base), porque as vias novas se apoiam nelas.</span>':'')+
     '<div class="row" style="margin-top:10px"><a class="btn" href="#/quiz/rel">▶ Treinar só relações</a><button class="btn sec" id="relHide">🙈 Modo teste: esconder respostas</button></div></div>';
  h+='<div class="sectionTitle"><h2>🗺️ Mapa das ligações</h2></div><div class="card relMapBox">'+relMapSVG(p)+'<div class="small mute">Setas cheias: P2 · setas tracejadas: P3 · verde: gliconeogênese.</div></div>';
  var vids=(ALL?ALL.VIDEOS:VIDEOS).filter(function(v){return v.rel&&AULA[v.aula]&&okP(provaOf(AULA[v.aula]));});
  h+='<div class="sectionTitle"><h2>🎬 Vídeos de relação</h2><span class="pill">'+vids.length+'</span></div><div class="grid g2">'+vids.map(vcardHTML).join('')+'</div>';
  var pares=R.pares.filter(function(x){return okP(x.p);}).sort(function(a,b){return p==='3'?b.p-a.p:a.p-b.p;});
  h+='<div class="sectionTitle"><h2>🔗 Qual a relação entre…?</h2><span class="pill">'+pares.length+' pares</span></div><div class="grid g2">'+pares.map(function(x){
    return '<div class="card relPar"><div class="relAB"><span>'+x.a+'</span><b>⇄</b><span>'+x.b+'</span>'+(p==='3'&&x.p===2?'<span class="pill">base P2</span>':'<span class="pill">P'+x.p+'</span>')+'</div><div class="relElo">🔑 '+x.elo+'</div><div class="relTxt">'+x.t+'</div><div class="row" style="margin-top:8px"><button class="btn sec sm relShow hidden">👀 Mostrar a relação</button>'+(x.v&&VID[x.v]?'<button class="btn sec sm" data-relv="'+x.v+'">▶ Ver no vídeo</button>':'')+'</div></div>';}).join('')+'</div>';
  h+='<div class="sectionTitle"><h2>🚦 Encruzilhadas metabólicas</h2></div><p class="mute small">Moléculas onde várias vias se encontram: é por elas que o professor costuma perguntar a relação.</p><div class="grid g2">'+R.hubs.map(function(x){var l=x.l.filter(function(i){return okP(i[0]);});if(!l.length)return '';
    return '<div class="card relHubC" id="hub-'+x.id+'"><h3 style="margin-top:0">'+x.ic+' '+x.nome+'</h3><ul>'+l.map(function(i){return '<li>'+i[1]+(p==='3'&&i[0]===2?' <span class="pill">P2</span>':'')+'</li>';}).join('')+'</ul></div>';}).join('')+'</div>';
  app.innerHTML=h;bindVcards(app);
  $$('[data-relv]',app).forEach(function(b){b.onclick=function(){openPlayer(b.dataset.relv);};});
  $$('.rmHub',app).forEach(function(g){var go=function(){var el=document.getElementById('hub-'+g.dataset.hub);if(el){if(el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('flashHL');void el.offsetWidth;el.classList.add('flashHL');}};g.onclick=go;g.onkeydown=function(e){if(e.key==='Enter')go();};});
  var hid=false;$('#relHide',app).onclick=function(){hid=!hid;this.textContent=hid?'👁️ Mostrar todas as respostas':'🙈 Modo teste: esconder respostas';$$('.relPar',app).forEach(function(c){$('.relTxt',c).classList.toggle('hidden',hid);$('.relShow',c).classList.toggle('hidden',!hid);});};
  $$('.relShow',app).forEach(function(b){b.onclick=function(){var c=b.closest('.relPar');$('.relTxt',c).classList.remove('hidden');b.classList.add('hidden');};});
}
/* ---------------- Na Vida Real (EFI & Jejum) ---------------- */
var VR={tab:'inicio',lin:'alim',esq:'org',passo:0,sim:'o2',anim:null};
function slChips(sl){return (sl||[]).map(function(x){var a=AULA[x[0]]||(ALL&&ALL.aulas.filter(function(y){return y.id===x[0];})[0]);return '<button class="slChip" data-sa="'+x[0]+'" data-ss="'+x[1]+'" title="Abrir o vídeo neste slide">🖼️ A'+(a?a.n:x[0].slice(1))+' · s'+x[1]+'</button>';}).join('');}
function vrVidBtns(vs){return (vs||[]).filter(function(id){return VID[id];}).map(function(id){return '<button class="btn sec sm" data-cv="'+id+'">▶ '+esc(strip(VID[id].titulo))+'</button>';}).join('');}
function vrBind(root){
  $$('.slChip',root).forEach(function(b){b.onclick=function(){var sc=slideScene(b.dataset.sa,+b.dataset.ss);if(sc)openPlayer(sc.v,{scene:sc.c,reforco:true});else toast('Slide sem cena de vídeo.');};});
  $$('[data-cv]',root).forEach(function(b){if(b.classList.contains('conChip'))return;b.onclick=function(){openPlayer(b.dataset.cv);};});
}
function vrSVG(E,step){
  var H=56,nos=E.nos,p=E.passos[step]||{e:[]};function nw(k){var o=nos[k];return Math.max(150,Math.round((o[2].length+2)*9.6+34));}
  function clip(k,tx,ty){var cx=nos[k][0],cy=nos[k][1],W=nw(k),dx=tx-cx,dy=ty-cy;if(!dx&&!dy)return [cx,cy];var s=Math.min((W/2+8)/Math.abs(dx||1e-9),(H/2+8)/Math.abs(dy||1e-9));return [cx+dx*s,cy+dy*s];}
  var g='';
  p.e.forEach(function(e,i){var A=nos[e[0]],Bn=nos[e[1]];if(!A||!Bn)return;var mx=(A[0]+Bn[0])/2,my=(A[1]+Bn[1])/2,dx=Bn[0]-A[0],dy=Bn[1]-A[1],L=Math.sqrt(dx*dx+dy*dy)||1,b=e[3]||0;
    var cx=mx-dy/L*b,cy=my+dx/L*b;var s=clip(e[0],cx,cy),t=clip(e[1],cx,cy);
    var lx=(s[0]+2*cx+t[0])/4,ly=(s[1]+2*cy+t[1])/4;
    g+='<g class="vrE" style="animation-delay:'+(i*0.22)+'s"><path d="M'+s[0].toFixed(1)+' '+s[1].toFixed(1)+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+t[0].toFixed(1)+' '+t[1].toFixed(1)+'" marker-end="url(#vrAr)"/>'+
      '<text x="'+lx.toFixed(1)+'" y="'+(ly-6).toFixed(1)+'" text-anchor="middle" class="vrEL">'+esc(e[2])+'</text></g>';});
  var n='';Object.keys(nos).forEach(function(k){var o=nos[k],on=p.e.some(function(e){return e[0]===k||e[1]===k;});
    var W=nw(k);n+='<g class="vrN'+(on?' on':'')+'"><rect x="'+(o[0]-W/2)+'" y="'+(o[1]-H/2)+'" width="'+W+'" height="'+H+'" rx="14"/><text x="'+o[0]+'" y="'+(o[1]+6)+'" text-anchor="middle">'+o[3]+' '+esc(o[2])+'</text></g>';});
  return '<svg class="vrSvg" viewBox="20 20 760 400" role="img" aria-label="'+esc(E.t)+'"><defs><marker id="vrAr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="vrArH"/></marker></defs>'+g+n+'</svg>';
}
VIEWS.vida=function(app,pp){
  var Vd=D.vida;if(!Vd){app.innerHTML='<div class="empty">Módulo Vida Real não carregado.</div>';return;}
  if(VR.anim){clearInterval(VR.anim);VR.anim=null;}
  var tab=pp[0]||'inicio';var m=MOD.vida;var vids=m?(m.videos||[]).filter(function(v){return VIDEOS.indexOf(v)>=0;}):[];var nq=QS.filter(function(q){return q.vida;}).length;
  var tabs=[['inicio','🟢 Tópicos'],['linha','🕒 Linha do tempo'],['esquemas','🫀 Esquemas'],['casos','🧩 12 casos'],['simulador','🎛️ E se…?'],['tradutor','🔤 Tradutor de nomes'],['videos','🎬 Vídeos ('+vids.length+')'],['questoes','❓ Questões ('+nq+')']];
  var h='<div class="sectionTitle"><h2>🏃 Na Vida Real · EFI & Jejum</h2><span class="pill">P2 · P3</span></div>'+
    '<div class="tabs vrTabs">'+tabs.map(function(t){return '<button data-tab="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div><div id="vrBody"></div>';
  app.innerHTML=h;$$('[data-tab]',app).forEach(function(b){b.onclick=function(){location.hash='#/vida/'+b.dataset.tab;};});
  var body=$('#vrBody',app),o='';
  var leg='<div class="vrLeg"><span class="vrTag ok">🟢 No slide — pode cair na prova</span><span class="vrTag warn">🟡 Extra da vida real — contexto fora do slide</span></div>';
  if(tab==='inicio'){
    o='<div class="card relLead">A bioquímica do semestre aplicada ao treino, à alimentação e ao jejum. Cada tópico <b>🟢</b> tem o slide de onde saiu (toque para abrir o vídeo naquele slide). Os tópicos <b>🟡</b> são contexto de educação física: ajudam a entender, mas <b>não são matéria de prova</b>.'+(S.prova==='1'?' <b>Obs.:</b> estes temas são da P2 e da P3.':'')+leg+'</div>';
    o+='<div class="sectionTitle"><h2>🟢 No slide — pode cair na prova</h2><span class="pill">'+Vd.topicos.length+'</span></div><div class="grid g3">'+Vd.topicos.map(function(t){return '<div class="card vrTop ok"><h4>'+t.ico+' '+t.t+'</h4><p>'+t.txt+'</p><div class="vrSl">'+slChips(t.sl)+'</div></div>';}).join('')+'</div>';
    o+='<div class="sectionTitle"><h2>🟡 Extra da vida real — contexto fora do slide</h2><span class="pill">'+Vd.extras.length+'</span></div><div class="grid g3">'+Vd.extras.map(function(t){return '<div class="card vrTop warn'+(t.conf?' conf':'')+'"><h4>'+t.ico+' '+t.t+'</h4><p>'+t.txt+'</p>'+(t.conf?'<div class="vrConf">⚠️ Confirmar com o professor ou com o slide</div>':'')+'</div>';}).join('')+'</div>';
    body.innerHTML=o;vrBind(body);return;}
  if(tab==='linha'){
    var L=Vd.linha,cur=L.filter(function(x){return x.id===VR.lin;})[0]||L[0];
    o='<div class="card relLead">Toque em cada momento do dia. A tabela compara os cinco estados; cada célula indica quem trabalha e com qual combustível.</div>';
    o+='<div class="vrSteps">'+L.map(function(x,i){return '<button class="vrStep'+(x===cur?' on':'')+'" data-l="'+x.id+'" style="--c:'+x.cor+'"><span>'+x.ico+'</span><b>'+x.t+'</b></button>'+(i<L.length-1?'<i class="vrStepAr">›</i>':'');}).join('')+'</div>';
    o+='<div class="card vrLin" style="border-left:6px solid '+cur.cor+'"><h3 style="margin-top:0">'+cur.ico+' '+cur.t+'</h3><div class="vrLinG">'+
      [['🧪 Hormônio',cur.horm],['🟤 Fígado',cur.fig],['💪 Músculo',cur.mus],['🧈 Adiposo',cur.adi],['🧠 Cérebro',cur.cer],['⛽ Combustível principal',cur.comb]].map(function(r){return '<div class="vrLinR"><b>'+r[0]+'</b><span>'+r[1]+'</span></div>';}).join('')+
      '</div><div class="vrSl">'+slChips(cur.sl)+'</div><div class="row" style="margin-top:8px">'+vrVidBtns([cur.v])+'</div></div>';
    o+='<div class="sectionTitle"><h2>📋 Comparando os cinco estados</h2></div><div class="card cmpBox"><table class="cmpT vrTab"><thead><tr><th></th>'+L.map(function(x){return '<th style="color:'+x.cor+'">'+x.ico+' '+x.t+'</th>';}).join('')+'</tr></thead><tbody>'+
      [['Hormônio','horm'],['Fígado','fig'],['Músculo','mus'],['Adiposo','adi'],['Cérebro','cer'],['Combustível','comb']].map(function(r){return '<tr><th>'+r[0]+'</th>'+L.map(function(x){return '<td>'+x[r[1]]+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';
    body.innerHTML=o;vrBind(body);$$('[data-l]',body).forEach(function(b){b.onclick=function(){VR.lin=b.dataset.l;VIEWS.vida(app,pp);};});return;}
  if(tab==='esquemas'){
    var E=Vd.esquemas.filter(function(x){return x.id===VR.esq;})[0]||Vd.esquemas[0];if(VR.passo>=E.passos.length)VR.passo=0;
    o='<div class="tabs vrEsqT">'+Vd.esquemas.map(function(x){return '<button data-e="'+x.id+'" class="'+(x===E?'on':'')+'">'+x.t+'</button>';}).join('')+'</div>';
    o+='<div class="card vrEsq"><h3 style="margin:0">'+E.t+'</h3><div class="small mute">'+E.sub+'</div><div class="vrSvgBox" id="vrSvgBox">'+vrSVG(E,VR.passo)+'</div>'+
      '<div class="row vrPass">'+E.passos.map(function(p,i){return '<button class="btn sm '+(i===VR.passo?'':'sec')+'" data-p="'+i+'">'+p.t+'</button>';}).join('')+'<span class="sp"></span><button class="btn acc sm" id="vrAnim">▶ Animar</button></div>'+
      '<div class="vrPassTxt" id="vrPassTxt"></div></div>';
    body.innerHTML=o;
    var paint=function(){var p=E.passos[VR.passo];$('#vrSvgBox',body).innerHTML=vrSVG(E,VR.passo);$('#vrPassTxt',body).innerHTML='<b>'+p.t+'</b> — '+p.txt+'<div class="vrSl">'+slChips(p.sl)+'</div>';vrBind($('#vrPassTxt',body));$$('[data-p]',body).forEach(function(b){b.className='btn sm '+(+b.dataset.p===VR.passo?'':'sec');});};
    paint();
    $$('[data-e]',body).forEach(function(b){b.onclick=function(){VR.esq=b.dataset.e;VR.passo=0;VIEWS.vida(app,pp);};});
    $$('[data-p]',body).forEach(function(b){b.onclick=function(){if(VR.anim){clearInterval(VR.anim);VR.anim=null;$('#vrAnim',body).textContent='▶ Animar';}VR.passo=+b.dataset.p;paint();};});
    $('#vrAnim',body).onclick=function(){var bt=this;if(VR.anim){clearInterval(VR.anim);VR.anim=null;bt.textContent='▶ Animar';return;}bt.textContent='⏸ Parar';VR.passo=0;paint();VR.anim=setInterval(function(){if(!document.body.contains(bt)){clearInterval(VR.anim);VR.anim=null;return;}VR.passo=(VR.passo+1)%E.passos.length;paint();},3200);};
    return;}
  if(tab==='casos'){
    o='<div class="card relLead">🧩 Doze situações de treino, dieta e clínica. Leia a situação, <b>tente responder</b> e só depois abra a resposta. Cada caso mostra as vias envolvidas, os slides e o vídeo que explica.'+leg+'</div><div class="grid g2">'+
      Vd.casos.map(function(c,i){return '<div class="card vrCaso"><div class="vrCasoN">Caso '+(i+1)+'</div><h4>'+c.ico+' '+c.t+'</h4><p>'+c.sit+'</p><p><b>❓ '+c.perg+'</b></p>'+
        '<details><summary>👀 Ver resposta</summary><div class="vrResp">'+c.resp+'</div><div class="molPills">'+c.vias.map(function(x){return '<span class="pill">'+x+'</span>';}).join('')+'</div>'+
        '<div class="vrPega">🪤 <b>Pega-ratão:</b> '+c.pega+'</div>'+(c.extra?'<div class="vrExtra">'+c.extra+'</div>':'')+(c.conf?'<div class="vrConf">⚠️ Confirmar com o professor ou com o slide</div>':'')+
        '<div class="vrSl">'+slChips(c.sl)+'</div><div class="row" style="margin-top:6px">'+vrVidBtns(c.v)+'</div></details></div>';}).join('')+'</div>';
    body.innerHTML=o;vrBind(body);return;}
  if(tab==='simulador'){
    var S0=Vd.sim.filter(function(x){return x.id===VR.sim;})[0]||Vd.sim[0];
    o='<div class="card relLead">🎛️ Escolha uma situação e veja o que acontece com cada via: <b class="vrUp">↑ acelera</b>, <b class="vrDn">↓ freia</b>, <b class="vrSt">⏸ para</b>. Vias sem efeito direto descrito no slide aparecem em cinza.</div>';
    o+='<div class="vrSimBtns">'+Vd.sim.map(function(x){return '<button class="vrSimB'+(x===S0?' on':'')+'" data-s="'+x.id+'"><span>'+x.ico+'</span>'+x.t+'</button>';}).join('')+'</div>';
    o+='<div class="card vrSimRes"><h3 style="margin-top:0">E se… '+S0.ico+' '+S0.t+'?</h3><p class="mute">'+S0.intro+'</p><div class="vrSimG">'+Vd.vias.map(function(v){var e=S0.ef[v];var d=e?e[0]:'·';var cl=d==='↑'?'up':d==='↓'?'dn':d==='⏸'?'st':'nd';
      return '<div class="vrSimV '+cl+'"><div class="vrSimD">'+(e?d:'–')+'</div><div><b>'+v+'</b><div class="small">'+(e?e[1]:'Sem efeito direto descrito nos slides.')+'</div></div></div>';}).join('')+'</div><div class="vrSimFoot">💡 '+S0.res+'</div></div>';
    body.innerHTML=o;$$('[data-s]',body).forEach(function(b){b.onclick=function(){VR.sim=b.dataset.s;VIEWS.vida(app,pp);};});return;}
  if(tab==='tradutor'){
    o='<div class="card relLead">🔤 O final do nome da enzima já diz o que ela faz. Digite um nome (ex.: <i>piruvato-carboxilase</i>, <i>fosfoglicomutase</i>) e o tradutor destaca o sufixo.<input type="search" id="vrTr" class="vrTrIn" placeholder="Digite o nome de uma enzima…" autocomplete="off"><div id="vrTrOut" class="small" style="margin-top:6px"></div></div><div class="grid g3" id="vrTrG">'+
      Vd.tradutor.map(function(t,i){return '<div class="card vrTr" data-i="'+i+'"><h4>'+t.suf+'</h4><p>'+t.sig+'</p><ul>'+t.ex.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><div class="vrPega">🪤 '+t.pega+'</div></div>';}).join('')+'</div>';
    body.innerHTML=o;
    var keys=Vd.tradutor.map(function(t){return (t.suf.match(/-[^\s()×-]+/g)||[]).map(function(w){return norm(w.slice(1)).replace(/[^a-z0-9]/g,'');});});
    $('#vrTr',body).oninput=function(){var q=norm(this.value).replace(/[^a-z0-9]/g,'');var hit=-1,best=0;
      keys.forEach(function(ks,i){ks.forEach(function(k){if(k&&q.length>=k.length&&q.slice(-k.length)===k&&k.length>best){best=k.length;hit=i;}else if(k&&q.indexOf(k)>=0&&k.length>best){best=k.length;hit=i;}});});
      $$('.vrTr',body).forEach(function(c){c.classList.toggle('hit',+c.dataset.i===hit);c.classList.toggle('dim',hit>=0&&+c.dataset.i!==hit);});
      $('#vrTrOut',body).innerHTML=!q?'':hit>=0?'✅ Sufixo reconhecido: <b>'+Vd.tradutor[hit].suf+'</b> — '+Vd.tradutor[hit].sig:'🤔 Sufixo não reconhecido. Tente -cinase, -desidrogenase, -isomerase, -mutase, -sintase, -fosfatase, -liase, -carboxilase…';
      if(hit>=0){var el=$('.vrTr.hit',body);if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest',behavior:'smooth'});}};
    return;}
  if(tab==='videos'){
    o='<div class="card relLead">🎬 8 vídeos curtos (3–6 min) que levam a matéria para o treino e o jejum. Os quadros amarelos dentro dos vídeos são contexto fora do slide.'+(S.prova&&S.prova!=='all'?' <span class="small mute">Filtrado pela prova escolhida no topo.</span>':'')+'</div>'+(vids.length?'<div class="grid g2">'+vids.map(vcardHTML).join('')+'</div>':'<div class="empty">Os vídeos da Vida Real são da P2 e da P3. Troque a prova no seletor do topo.</div>');
    body.innerHTML=o;bindVcards(body);return;}
  if(tab==='questoes'){
    body.innerHTML='<div class="card relLead"><b>❓ Aplicação / Vida Real</b>: questões de situação (tiro, jejum, dieta, diabetes, exames). No Simulado, escolha o filtro “🏃 Aplicação / Vida Real”.<div class="row" style="margin-top:10px"><a class="btn" href="#/quiz/vida">▶ Treinar no Quiz</a><a class="btn sec" href="#/quiz/sim">⏱️ Simulado</a><a class="btn sec" href="#/flash/vida">🃏 Flashcards</a></div></div><div id="vrQ"></div>';
    pickCount($('#vrQ',body),filterUnlocked(QS.filter(function(q){return q.vida;})),'🏃 Aplicação / Vida Real');return;}
};
/* ---------------- Ligação peptídica: Oficina "Monte o Peptídeo" ---------------- */
var PO={seq:[],bonds:[],agua:0,er:{}};
function pepAA(k){var L=(D.pep&&D.pep.aa)||[];for(var i=0;i<L.length;i++)if(L[i].k===k)return L[i];return null;}
function pepChainHTML(){
  var s=PO.seq,b=PO.bonds,n=s.length;if(!n)return '<div class="pgEmpty">👆 Toque em 2 a 4 aminoácidos acima para colocá-los na bancada.</div>';
  var h='';
  s.forEach(function(k,i){var a=pepAA(k);
    var left=i===0?'<span class="pgN">H₃N⁺–</span>':(b[i-1]?'':'<span class="pgAm"><b class="pgW" data-w="L'+i+'">H</b>–NH–</span>');
    var right=i===n-1?'<span class="pgC">–COO⁻</span>':(b[i]?'':'<span class="pgCo">–CO–<b class="pgW" data-w="R'+i+'">OH</b></span>');
    var rTxt=a.side?'<button class="pgSide" data-i="'+i+'" title="Tentar ligar pela cadeia lateral">'+a.R+'</button>':'<span>'+a.R+'</span>';
    h+='<div class="pgRes cl-'+a.cl+'"><div class="pgTag">'+a.c+(i===0?' · N-term':'')+(i===n-1&&n>1?' · C-term':'')+'</div><div class="pgTop">H</div><div class="pgMid">'+left+'<b class="pgCa">C<sub>α</sub></b>'+right+'</div><div class="pgBar">|</div><div class="pgR">'+rTxt+'</div></div>';
    if(i<n-1)h+=b[i]?'<div class="pgBond"><span>–CO–NH–</span><small>ligação peptídica</small></div>':'<button class="pgLink" data-j="'+i+'"><b>+</b><span>🔗 Ligar</span></button>';});
  return h;
}
function pepInfoHTML(){
  var s=PO.seq,n=s.length,nb=PO.bonds.filter(Boolean).length;if(n<2)return '<div class="small mute">Coloque pelo menos 2 aminoácidos.</div>';
  var aas=s.map(pepAA),all=nb===n-1;
  var nome=aas.map(function(a,i){return i===n-1?a.n:a.il;}).join('-'),tres=aas.map(function(a){return a.c;}).join('–'),um=aas.map(function(a){return a.k;}).join('');
  var ion=['α-amino do N-terminal ('+aas[0].c+'): NH₃⁺','α-carboxila do C-terminal ('+aas[n-1].c+'): COO⁻'];var q=0;
  aas.forEach(function(a){if(a.ion)ion.push(a.c+': '+a.ion);q+=a.q||0;});
  return '<div class="pgStats"><div><b>'+n+'</b><span>aminoácidos</span></div><div><b>'+nb+' / '+(n-1)+'</b><span>ligações peptídicas</span></div><div><b>💧 '+nb+'</b><span>H₂O liberadas</span></div></div>'+
    (all?'<div class="pgName">✅ <b>'+nome+'</b><br><span>'+tres+' · '+um+'</span></div>':'<div class="pgName mute">Ligue todos os aminoácidos para ver o nome do peptídeo.</div>')+
    '<div class="pgIon"><b>Grupos ionizáveis</b> (slides 42 e 45):<ul>'+ion.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>'+(all?'<div class="small">Carga aproximada em pH 7: <b>'+(q>0?'+':'')+q+'</b> <span class="mute">(estimativa: +1 do N-terminal, −1 do C-terminal, −1 de cada Asp/Glu, +1 de cada Lys)</span></div>':'')+'</div>'+
    '<div class="small mute">Regra: n aminoácidos → n − 1 ligações → n − 1 H₂O (slide 44).</div>';
}
VIEWS.peptideo=function(app,pp){
  var P=D.pep;if(!P){app.innerHTML='<div class="empty">Módulo de ligação peptídica não carregado.</div>';return;}
  var tab=pp[0]||'oficina';var m=MOD.peptideos;var vids=m?(m.videos||[]).filter(function(v){return VIDEOS.indexOf(v)>=0;}):[];var nq=QS.filter(function(q){return q.pep;}).length;
  var tabs=[['oficina','🧪 Monte o peptídeo'],['erro','🔍 Ache o erro'],['videos','🎬 Vídeos ('+vids.length+')'],['questoes','❓ Questões ('+nq+')']];
  app.innerHTML='<div class="sectionTitle"><h2>⛓️ Ligação peptídica</h2><span class="pill">P1 · Aula 4, slides 41–47</span></div><div class="tabs">'+tabs.map(function(t){return '<button data-tab="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div><div id="pgBody"></div>';
  $$('[data-tab]',app).forEach(function(b){b.onclick=function(){location.hash='#/peptideo/'+b.dataset.tab;};});
  var body=$('#pgBody',app);
  if(tab==='oficina'){
    body.innerHTML='<div class="card relLead">🧪 <b>Oficina:</b> escolha de 2 a 4 aminoácidos e toque em <b>🔗 Ligar</b>. A α-carboxila (–CO–<b class="pgW">OH</b>) de um reage com o α-amino (<b class="pgW">H</b>–NH–) do seguinte, formando –CO–NH– e liberando 💧 H₂O. Experimente tocar no R do Asp, do Glu ou da Lys para ver o que acontece se você tentar ligar pela cadeia lateral.</div>'+
      '<div class="card"><div class="pgPal">'+P.aa.map(function(a){return '<button class="pgAA cl-'+a.cl+'" data-k="'+a.k+'"><b>'+a.c+'</b><span>'+a.R+'</span></button>';}).join('')+'</div>'+
      '<div class="row" style="margin-top:8px"><button class="btn sec sm" id="pgUndo">↩️ Tirar o último</button><button class="btn sec sm" id="pgClr">🧹 Limpar</button><button class="btn acc sm" id="pgAll">🔗 Ligar todos</button><span class="sp"></span>'+P.exemplos.map(function(x,i){return '<button class="btn sec sm" data-ex="'+i+'">Exemplo: '+x.slice(0,4).join('')+'</button>';}).join('')+'</div></div>'+
      '<div class="card pgBench"><div class="pgChain" id="pgChain"></div><div class="pgDrops" id="pgDrops"></div></div><div class="card" id="pgInfo"></div>'+
      '<div class="card relLead"><b>🔗 Relembre:</b> a ligação é plana e rígida (ressonância, slide 47); as pontas livres são o N-terminal (α-amino) e o C-terminal (α-carboxila) (slide 44). <a href="#/peptideo/videos">Assistir aos vídeos →</a></div>';
    var paint=function(){$('#pgChain',body).innerHTML=pepChainHTML();$('#pgInfo',body).innerHTML=pepInfoHTML();bindChain();};
    var link=function(j,done){if(PO.bonds[j])return done&&done();var ch=$('#pgChain',body);$$('[data-w="R'+j+'"],[data-w="L'+(j+1)+'"]',ch).forEach(function(w){w.classList.add('go');});
      var btn=$('[data-j="'+j+'"]',ch),dr=$('#pgDrops',body);if(btn){var r=btn.getBoundingClientRect(),br=dr.getBoundingClientRect();var d=document.createElement('div');d.className='pgDrop';d.textContent='💧 H₂O';d.style.left=(r.left-br.left+r.width/2-30)+'px';d.style.top=(r.top-br.top)+'px';dr.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},1600);}
      setTimeout(function(){PO.bonds[j]=true;PO.agua++;paint();done&&done();},650);};
    var bindChain=function(){var ch=$('#pgChain',body);
      $$('[data-j]',ch).forEach(function(b){b.onclick=function(){link(+b.dataset.j);};});
      $$('.pgSide',ch).forEach(function(b){b.onclick=function(){var a=pepAA(PO.seq[+b.dataset.i]);b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},600);
        toast('❌ '+(a.side==='carboxila'?'Essa é a carboxila do R do '+a.c+'.':'Esse é o ε-amino do R da '+a.c+'.')+' A ligação peptídica usa a α-carboxila e o α-amino; o grupo do R continua livre e ionizável.',5000);};});};
    paint();
    $$('[data-k]',body).forEach(function(b){b.onclick=function(){if(PO.seq.length>=4){toast('Máximo de 4 aminoácidos na bancada.');return;}PO.seq.push(b.dataset.k);PO.bonds.length=Math.max(0,PO.seq.length-1);for(var i=0;i<PO.bonds.length;i++)PO.bonds[i]=!!PO.bonds[i];paint();};});
    $('#pgUndo',body).onclick=function(){PO.seq.pop();PO.bonds=PO.bonds.slice(0,Math.max(0,PO.seq.length-1));paint();};
    $('#pgClr',body).onclick=function(){PO.seq=[];PO.bonds=[];paint();};
    $('#pgAll',body).onclick=function(){if(PO.seq.length<2){toast('Coloque pelo menos 2 aminoácidos.');return;}var j=0;(function nx(){while(j<PO.bonds.length&&PO.bonds[j])j++;if(j<PO.bonds.length)link(j,nx);})();};
    $$('[data-ex]',body).forEach(function(b){b.onclick=function(){var ex=P.exemplos[+b.dataset.ex];PO.seq=ex.slice(0,4).filter(function(x){return x.length===1;});PO.bonds=PO.seq.slice(1).map(function(){return false;});paint();toast(ex[ex.length-1]);};});
    return;}
  if(tab==='erro'){
    var ok=0,tot=0;Object.keys(PO.er).forEach(function(k){tot++;if(PO.er[k])ok++;});
    body.innerHTML='<div class="card relLead">🔍 <b>Ache o erro:</b> cada montagem pode ter um erro clássico (ligar pela cadeia lateral do Asp/Lys, esquecer a água, inverter N/C, contar errado) ou estar correta. Escolha a alternativa.<div class="small" style="margin-top:6px">Acertos nesta sessão: <b id="pgSc">'+ok+' / '+tot+'</b></div></div><div class="grid g2">'+
      P.erros.map(function(e,i){return '<div class="card pgErr" data-e="'+i+'"><div class="vrCasoN">Montagem '+(i+1)+' · '+e.t+'</div><div class="pgDese">'+e.dese+'</div><p>'+e.txt+'</p><div class="pgOps">'+e.ops.map(function(o,j){return '<button class="pgOp" data-o="'+j+'">'+o+'</button>';}).join('')+'</div><div class="pgFb hidden"></div></div>';}).join('')+'</div>';
    $$('.pgErr',body).forEach(function(c){var e=P.erros[+c.dataset.e];$$('.pgOp',c).forEach(function(b){b.onclick=function(){if(c.classList.contains('done'))return;c.classList.add('done');var j=+b.dataset.o,acc=j===e.r;PO.er[e.id]=acc;
      $$('.pgOp',c).forEach(function(x){var k=+x.dataset.o;if(k===e.r)x.classList.add('ok');else if(k===j)x.classList.add('bad');x.disabled=true;});
      var fb=$('.pgFb',c);fb.classList.remove('hidden');fb.innerHTML=(acc?'✅ <b>Isso!</b> ':'❌ <b>Não.</b> ')+e.e;
      var ok2=0,t2=0;Object.keys(PO.er).forEach(function(k){t2++;if(PO.er[k])ok2++;});$('#pgSc',body).textContent=ok2+' / '+t2;};});});
    return;}
  if(tab==='videos'){body.innerHTML='<div class="card relLead">🎬 Três vídeos: as peças, a ligação (n − 1) e as pontas/plano.'+(S.prova&&S.prova!=='all'&&S.prova!=='1'?' <b>Estes vídeos são da P1</b> — troque a prova no topo para vê-los.':'')+'</div>'+(vids.length?'<div class="grid g3">'+vids.map(vcardHTML).join('')+'</div>':'<div class="empty">Os vídeos de ligação peptídica são da P1.</div>');bindVcards(body);return;}
  if(tab==='questoes'){
    body.innerHTML='<div class="card relLead"><b>❓ Ligação peptídica</b>: V/F, múltipla escolha, cálculo (n − 1), aberta e identificação por imagem dos slides 41–46.<div class="row" style="margin-top:10px"><a class="btn" href="#/quiz/pep">▶ Treinar no Quiz</a><a class="btn sec" href="#/quiz/sim">⏱️ Simulado (filtro “Ligação peptídica”)</a><a class="btn sec" href="#/flash/peptideos">🃏 Flashcards</a></div></div><div id="pgQ"></div>';
    pickCount($('#pgQ',body),filterUnlocked(QS.filter(function(q){return q.pep;})),'⛓️ Ligação peptídica');return;}
};
/* ---------------- Sobre o Criador ---------------- */
function criadorHTML(){var c=D.criador;if(!c)return '';var ig='https://instagram.com/'+c.insta;
  return '<div class="crCard"><img class="crFoto" src="'+c.foto+'" alt="Foto de '+esc(c.nome)+'" loading="lazy"><div class="crTxt"><h3>'+esc(c.nome)+'</h3><a class="crIg" href="'+ig+'" target="_blank" rel="noopener">📸 Instagram: @'+esc(c.insta)+'</a>'+c.bio.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</div></div>';}
function paintFooter(){var f=$('#siteFoot');if(!f)return;var c=D.criador;if(!c){f.innerHTML='';return;}
  f.innerHTML='<div class="footIn"><span>BQI 103 · Bioquímica I · UFV — estudo offline</span><a href="#/sobre" class="footCr"><img src="'+c.foto+'" alt="" loading="lazy">Sobre o Criador · '+esc(c.nome.split(' ')[0])+'</a><a href="https://instagram.com/'+c.insta+'" target="_blank" rel="noopener">@'+esc(c.insta)+'</a></div>';}
VIEWS.sobre=function(app){app.innerHTML='<div class="sectionTitle"><h2>👤 Sobre o Criador</h2></div><div class="card">'+(criadorHTML()||'<div class="empty">Informações do criador não carregadas.</div>')+'</div>';};
/* ---------------- Central das Moléculas ---------------- */
var MOLX={};function molIdx(){if(MOLX.ok)return;(D.moleculas||[]).forEach(function(m){MOLX[m.id]=m;});MOLX.ok=1;}
var MS={q:'',cat:'',fn:'',cp:'',pv:''};
function molKeys(m){return m.n.split(/\s*\/\s*|\s*\(|\)|\s+e\s+|\s*×\s*/).map(norm).filter(function(k){return k.length>=3;});}
function molQs(m){var ks=molKeys(m);return QS.filter(function(q){if(q.isId)return false;var t=' '+norm((q.q||'')+' '+(q.a||[]).join(' ')+' '+(q.e||''))+' ';return ks.some(function(k){return t.indexOf(' '+k)>=0;});});}
function slideScene(aid,s){var vs=(ALL?ALL.VIDEOS:VIDEOS);for(var pass=0;pass<2;pass++)for(var i=0;i<vs.length;i++){var v=vs[i];if(v.kind!=='aula'||v.aula!==aid||(pass===0&&(v.resumao||v.rel)))continue;for(var j=0;j<(v.cenas||[]).length;j++)if(v.cenas[j].s===s)return {v:v.id,c:j};}return null;}
function wrapTxt(t,n){var w=t.split(' '),l=[],c='';w.forEach(function(x){if((c+' '+x).trim().length>n){if(c)l.push(c);c=x;}else c=(c+' '+x).trim();});if(c)l.push(c);return l.slice(0,4);}
function transitSVG(tr){if(!tr||!tr.length)return '';var W=210,G=46,H=96,n=tr.length,tw=n*W+(n-1)*G;
  var s='<svg viewBox="0 0 '+tw+' '+(H+8)+'" class="molTr" role="img" aria-label="Trânsito da molécula"><defs><marker id="mtA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="mtHead"/></marker></defs>';
  tr.forEach(function(x,i){var x0=i*(W+G);s+='<rect x="'+(x0+1)+'" y="4" width="'+(W-2)+'" height="'+H+'" rx="12" class="mtBox"/><text x="'+(x0+W/2)+'" y="26" text-anchor="middle" class="mtLab">'+esc(x[0])+'</text>';
    wrapTxt(x[1],26).forEach(function(l,k){s+='<text x="'+(x0+W/2)+'" y="'+(48+k*17)+'" text-anchor="middle" class="mtTxt">'+esc(l)+'</text>';});
    if(i<n-1)s+='<line x1="'+(x0+W+4)+'" y1="'+(4+H/2)+'" x2="'+(x0+W+G-6)+'" y2="'+(4+H/2)+'" class="mtLine" marker-end="url(#mtA)"/>';});
  return s+'</svg>';}
function molPills(m){var C=D.molCats||{},Fn=D.molFn||{},Cp=D.molCp||{};return '<span class="pill pri">'+(C[m.cat]||['',''])[0]+' '+(C[m.cat]||['',''])[1]+'</span>'+(m.pv||[]).map(function(p){return '<span class="pill">P'+p+'</span>';}).join('')+(m.fn||[]).map(function(f){return '<span class="pill molFnP">'+(Fn[f]||f)+'</span>';}).join('')+(m.cp||[]).map(function(c){return '<span class="pill molCpP">📍 '+(Cp[c]||c)+'</span>';}).join('');}
function molCardHTML(m){var C=D.molCats||{};return '<a class="card molCard" href="#/moleculas/m/'+m.id+'"><div class="row" style="flex-wrap:nowrap"><span class="molIc">'+(C[m.cat]||['🧪'])[0]+'</span><b>'+m.n+'</b></div><div class="small mute" style="margin:6px 0">'+strip(m.o).slice(0,110)+(strip(m.o).length>110?'…':'')+'</div><div class="molPills">'+(m.pv||[]).map(function(p){return '<span class="pill">P'+p+'</span>';}).join('')+'</div></a>';}
function molFilt(){var L=D.moleculas||[],q=norm(MS.q);return L.filter(function(m){if(MS.cat&&m.cat!==MS.cat)return false;if(MS.fn&&(m.fn||[]).indexOf(MS.fn)<0)return false;if(MS.cp&&(m.cp||[]).indexOf(MS.cp)<0)return false;if(MS.pv&&(m.pv||[]).indexOf(+MS.pv)<0)return false;if(q){var t=norm(m.n+' '+(m.al||'')+' '+m.o+' '+m.an);return q.split(' ').every(function(w){return t.indexOf(w)>=0;});}return true;});}
VIEWS.moleculas=function(app,p){molIdx();if(MS._sp!==S.prova){MS._sp=S.prova;MS.pv=(S.prova&&S.prova!=='all')?String(S.prova):'';}var L=D.moleculas||[],C=D.molCats||{},Fn=D.molFn||{},Cp=D.molCp||{};
  if(p[0]==='m'&&MOLX[p[1]])return molFicha(app,MOLX[p[1]]);
  if(p[0]==='comparar')return molComparar(app,p[1],p[2]);
  if(p[0]==='dossies'){var dv=(MOD.moleculas?MOD.moleculas.videos:[]).filter(function(v){return VIDEOS.indexOf(v)>=0;});app.innerHTML='<div class="sectionTitle"><h2>🎬 Dossiês das moléculas</h2><a class="btn sec sm" href="#/moleculas">← Central</a></div>'+(dv.length?'<div class="grid g3">'+dv.map(vcardHTML).join('')+'</div>':'<div class="empty">Nenhum dossiê para a prova escolhida.</div>');bindVcards(app);return;}
  if(!MS.init){MS.init=1;if(S.prova&&S.prova!=='all')MS.pv=S.prova;}
  var nq=QS.filter(function(q){return q.mol;}).length,nf=FL.filter(function(f){return f.aula==='moleculas';}).length,nv=(MOD.moleculas?MOD.moleculas.videos:[]).filter(function(v){return VIDEOS.indexOf(v)>=0;}).length;
  var h='<div class="sectionTitle"><h2>🧪 Central das Moléculas</h2><span class="pill">'+L.length+' fichas</span></div>'+
    '<div class="card relLead">Cada ficha responde: <b>o que é</b>, <b>onde se forma</b>, <b>onde é consumida</b>, <b>por onde transita</b>, <b>como é regulada</b> e o <b>pega-ratão</b>. Toque numa molécula para abrir.<div class="row" style="margin-top:10px"><a class="btn" href="#/moleculas/dossies">🎬 Dossiês ('+nv+')</a><a class="btn sec" href="#/moleculas/comparar">⚖️ Comparar duas</a><a class="btn sec" href="#/quiz/mol">❓ Quiz ('+nq+')</a><a class="btn sec" href="#/flash/moleculas">🃏 Flashcards ('+nf+')</a></div></div>'+
    '<div class="card molFilters"><input id="molQ" type="search" placeholder="🔎 Buscar molécula (ignora acentos: “acido graxo”, “nadh”, “alfa”…)" value="'+esc(MS.q)+'">'+
    '<div class="tabs" id="molCat"><button data-v="" class="'+(!MS.cat?'on':'')+'">Todas</button>'+Object.keys(C).map(function(k){return '<button data-v="'+k+'" class="'+(MS.cat===k?'on':'')+'">'+C[k][0]+' '+C[k][1]+'</button>';}).join('')+'</div>'+
    '<div class="row"><label class="small">Função <select id="molFn"><option value="">todas</option>'+Object.keys(Fn).map(function(k){return '<option value="'+k+'"'+(MS.fn===k?' selected':'')+'>'+Fn[k]+'</option>';}).join('')+'</select></label>'+
    '<label class="small">Compartimento <select id="molCp"><option value="">todos</option>'+Object.keys(Cp).map(function(k){return '<option value="'+k+'"'+(MS.cp===k?' selected':'')+'>'+Cp[k]+'</option>';}).join('')+'</select></label>'+
    '<label class="small">Prova <select id="molPv"><option value="">todas</option>'+['1','2','3'].map(function(k){return '<option value="'+k+'"'+(MS.pv===k?' selected':'')+'>P'+k+'</option>';}).join('')+'</select></label><span class="sp"></span><button class="btn sec sm" id="molClr">Limpar filtros</button></div></div><div id="molGrid"></div>';
  app.innerHTML=h;
  function paint(){var r=molFilt();var g=$('#molGrid',app);if(!r.length){g.innerHTML='<div class="empty">Nenhuma molécula com esses filtros.</div>';return;}
    var by={};r.forEach(function(m){(by[m.cat]=by[m.cat]||[]).push(m);});
    g.innerHTML='<p class="small mute">'+r.length+' de '+L.length+' fichas</p>'+Object.keys(C).filter(function(k){return by[k];}).map(function(k){return '<div class="aulaHead"><span class="aulaIcon" style="background:#db2777">'+C[k][0]+'</span><h3 style="margin:0">'+C[k][1]+'</h3></div><div class="grid g4">'+by[k].map(molCardHTML).join('')+'</div>';}).join('');}
  paint();
  var qT2;$('#molQ',app).oninput=function(e){clearTimeout(qT2);qT2=setTimeout(function(){MS.q=e.target.value;paint();},150);};
  $$('#molCat button',app).forEach(function(b){b.onclick=function(){MS.cat=b.dataset.v;$$('#molCat button',app).forEach(function(x){x.classList.toggle('on',x===b);});paint();};});
  $('#molFn',app).onchange=function(){MS.fn=this.value;paint();};$('#molCp',app).onchange=function(){MS.cp=this.value;paint();};$('#molPv',app).onchange=function(){MS.pv=this.value;paint();};
  $('#molClr',app).onclick=function(){MS.q='';MS.cat='';MS.fn='';MS.cp='';MS.pv='';render();};
};
function molFicha(app,m){var C=D.molCats||{};var qs=molQs(m);var fl=FL.filter(function(f){return f.mf===m.id;});
  var vids=(m.v||[]).map(function(id){return VID[id];}).filter(Boolean);
  var h='<div class="row" style="margin:6px 0 10px"><a class="btn sec sm" href="#/moleculas">← Central das Moléculas</a><a class="btn sec sm" href="#/moleculas/comparar/'+m.id+'">⚖️ Comparar com…</a></div>'+
    '<div class="card molHead"><div class="row" style="flex-wrap:nowrap"><span class="molIc big">'+(C[m.cat]||['🧪'])[0]+'</span><div><h2 style="margin:0">'+m.n+'</h2><div class="molPills">'+molPills(m)+'</div></div></div></div>'+
    '<div class="grid g2" style="margin-top:12px">'+
    '<div class="card"><h3>💡 O que é</h3><p>'+m.o+'</p><p class="molAn">🎯 <b>Analogia:</b> '+m.an+'</p></div>'+
    '<div class="card"><h3>⚖️ Balanço e regulação</h3><p>'+m.ba+'</p></div>'+
    '<div class="card"><h3>🏭 Onde é formada</h3><p>'+m.fo+'</p></div>'+
    '<div class="card"><h3>🔥 Onde é consumida</h3><p>'+m.co+'</p></div></div>'+
    '<div class="card" style="margin-top:12px"><h3>🚚 Trânsito</h3><div class="molTrBox">'+transitSVG(m.tr)+'</div></div>'+
    '<div class="card pega" style="margin-top:12px"><h4>🪤 Pega-ratão</h4><div>'+m.pg+'</div></div>'+
    '<div class="card" style="margin-top:12px"><h3>🧭 Atalhos</h3>'+
    '<h4>🖼️ Slides onde aparece</h4><div class="molSl">'+(m.sl||[]).map(function(x){var a=AULA[x[0]];return '<button class="molThumb" data-sa="'+x[0]+'" data-ss="'+x[1]+'" title="Aula '+(a?a.n:'')+', slide '+x[1]+'"><img loading="lazy" src="'+imgSrc(x[0],x[1])+'" alt="Slide"'+IMG_ONERR+'><span>'+(a?'A'+a.n:'')+' · s'+x[1]+'</span></button>';}).join('')+'</div>'+
    '<h4>🎬 Vídeos</h4><div class="row">'+vids.map(function(v){return '<button class="btn sm'+(v.mod?'':' sec')+'" data-cv="'+v.id+'">▶ '+v.titulo+'</button>';}).join('')+'</div>'+
    '<h4>❓ Questões</h4><div class="row"><button class="btn acc sm" id="molTq"'+(qs.length?'':' disabled')+'>Treinar questões que citam esta molécula ('+qs.length+')</button></div><div id="molQB"></div>'+
    '<h4>🃏 Cartões</h4>'+fl.map(function(f){return '<details class="card" style="margin:6px 0"><summary>'+f.f+'</summary><div class="small" style="margin-top:6px">'+f.b+'</div></details>';}).join('')+'</div>';
  app.innerHTML=h;bindCon(app,false);
  $$('.molThumb',app).forEach(function(b){b.onclick=function(){var sc=slideScene(b.dataset.sa,+b.dataset.ss);if(sc)openPlayer(sc.v,{scene:sc.c,reforco:true});else toast('Slide sem cena de vídeo.');};});
  var tq=$('#molTq',app);if(tq)tq.onclick=function(){runSession($('#molQB',app),shuffle(qs).slice(0,15),{title:'Questões: '+strip(m.n)});};
}
function molComparar(app,a,b){molIdx();var L=D.moleculas||[];var A=MOLX[a],Bm=MOLX[b];
  function sel(id,cur){return '<select id="'+id+'" class="molSel"><option value="">— escolha —</option>'+L.map(function(m){return '<option value="'+m.id+'"'+(cur===m.id?' selected':'')+'>'+strip(m.n)+'</option>';}).join('')+'</select>';}
  var rows=[['💡 O que é','o'],['🎯 Analogia','an'],['🏭 Onde se forma','fo'],['🔥 Onde é consumida','co'],['⚖️ Balanço e regulação','ba'],['🪤 Pega-ratão','pg']];
  var h='<div class="sectionTitle"><h2>⚖️ Comparador de moléculas</h2><a class="btn sec sm" href="#/moleculas">← Central</a></div><div class="card row">'+sel('cmpA',a)+'<b>×</b>'+sel('cmpB',b)+'<span class="small mute">Sugestões: <a href="#/moleculas/comparar/nad/nadp">NADH × NADPH</a> · <a href="#/moleculas/comparar/f16bp/f26bp">F1,6BP × F2,6BP</a> · <a href="#/moleculas/comparar/g3p/g3pglicerol">G3P × glicerol-3-P</a> · <a href="#/moleculas/comparar/atp/camp">AMP × AMPc</a> · <a href="#/moleculas/comparar/insulina/glucagon">insulina × glucagon</a></span></div>';
  if(A&&Bm){h+='<div class="card cmpBox" style="margin-top:12px"><table class="cmpT"><thead><tr><th></th><th><a href="#/moleculas/m/'+A.id+'">'+A.n+'</a></th><th><a href="#/moleculas/m/'+Bm.id+'">'+Bm.n+'</a></th></tr></thead><tbody>'+
    '<tr><th>Classificação</th><td>'+molPills(A)+'</td><td>'+molPills(Bm)+'</td></tr>'+rows.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+A[r[1]]+'</td><td>'+Bm[r[1]]+'</td></tr>';}).join('')+
    '<tr><th>🚚 Trânsito</th><td>'+(A.tr||[]).map(function(x){return '<b>'+x[0]+':</b> '+x[1];}).join('<br>')+'</td><td>'+(Bm.tr||[]).map(function(x){return '<b>'+x[0]+':</b> '+x[1];}).join('<br>')+'</td></tr></tbody></table></div>';}
  else h+='<div class="empty" style="margin-top:12px">Escolha duas moléculas para ver lado a lado.</div>';
  app.innerHTML=h;var go=function(){location.hash='#/moleculas/comparar/'+($('#cmpA',app).value||'')+'/'+($('#cmpB',app).value||'');};$('#cmpA',app).onchange=go;$('#cmpB',app).onchange=go;
}
VIEWS.pega=function(app){var h='<div class="sectionTitle"><h2>🪤 Caderno de Pega-Ratão e Armadilhas de Prova</h2></div><p class="mute">Erros mais frequentes, exceções à regra e conceitos parecidos que costumam ser trocados nas questões.</p>';
  D.aulas.forEach(function(a){if(!(a.pega||[]).length)return;h+='<div class="aulaHead"><span class="aulaIcon" style="background:'+aulaColor(a)+'">'+a.icone+'</span><h3 style="margin:0">Aula '+a.n+' – '+a.titulo+'</h3></div><div class="grid g2">'+a.pega.map(function(x){return '<div class="card pega"><h4>⚠️ '+x.t+'</h4><div>'+x.d+'</div></div>';}).join('')+'</div>';});
  if(!D.aulas.some(function(a){return (a.pega||[]).length;}))h+='<div class="empty">Ainda vazio.</div>';app.innerHTML=h;};
VIEWS.resumos=function(app,p){var list=p[0]?[AULA[p[0]]].filter(Boolean):D.aulas;var h='<div class="sectionTitle"><h2>📄 Resumo de uma página por aula</h2><button class="btn sec sm noprint" onclick="window.print()">🖨️ Imprimir</button></div>'+aulaFilterHTML(p[0],'#/resumos');
  list.forEach(function(a){h+='<div class="card resumoPg" style="margin-bottom:16px"><h2>'+a.icone+' Aula '+a.n+' – '+a.titulo+'</h2>'+(a.resumo||'<p class="mute">Em construção.</p>')+conBlockHTML(a.id,false)+'</div>';});if(!list.length)h+='<div class="empty">Nenhuma aula carregada.</div>';app.innerHTML=h;bindCon(app,false);};
VIEWS.mapas=function(app,p){var list=p[0]?[AULA[p[0]]].filter(Boolean):D.aulas;var h='<div class="sectionTitle"><h2>🧠 Mapas mentais (um por assunto)</h2></div>'+aulaFilterHTML(p[0],'#/mapas');
  list.forEach(function(a){h+='<div class="aulaHead"><span class="aulaIcon" style="background:'+aulaColor(a)+'">'+a.icone+'</span><h3 style="margin:0">Aula '+a.n+' – '+a.titulo+'</h3></div>';(a.videos||[]).forEach(function(v){if(v.mapa)h+='<details class="card" style="margin-bottom:10px"><summary><b>'+v.titulo+'</b></summary>'+mapHTML(v.mapa)+'</details>';});});
  if(!list.length)h+='<div class="empty">Nenhuma aula carregada.</div>';app.innerHTML=h;};
function tubeSVG(p,color){var h=Math.round(130*p/100);return '<svg viewBox="0 0 58 170"><rect x="14" y="4" width="30" height="8" rx="3" fill="var(--line)"/><path d="M17,12 v128 a12,12 0 0 0 24,0 v-128" fill="var(--bg)" stroke="var(--mute)" stroke-width="2.5"/><clipPath id="tc'+color.replace('#','')+p+'"><path d="M18,12 v128 a11,11 0 0 0 22,0 v-128z"/></clipPath><rect clip-path="url(#tc'+color.replace('#','')+p+')" x="17" y="'+(152-h)+'" width="24" height="'+(h+2)+'" fill="'+color+'" opacity=".85"/>'+(p>0?'<circle cx="25" cy="'+(150-h*0.4)+'" r="2.5" fill="#fff" opacity=".7"><animate attributeName="cy" values="150;'+(152-h+6)+'" dur="2.5s" repeatCount="indefinite"/></circle>':'')+'</svg>';}
function agg(list){var n=0,ok=0;list.forEach(function(q){var r=S.q[q.id];if(r){n+=r.n;ok+=r.ok;}});return {n:n,ok:ok,p:pct(ok,n)};}
VIEWS.desempenho=function(app){
  var allQ=QS.concat(Object.keys(QID).map(function(k){return QID[k];}).filter(function(q){return q.aula==='gd';}));
  var tot=agg(allQ);
  var h='<div class="sectionTitle"><h2>📊 Painel de desempenho</h2></div><div class="grid g4"><div class="card stat"><b>'+tot.n+'</b><span class="mute">respostas no total</span></div><div class="card stat"><b>'+tot.p+'%</b><span class="mute">acerto geral</span></div><div class="card stat"><b>'+errCount()+'</b><span class="mute">questões para rever</span></div><div class="card stat"><b>'+watchedCount()+'/'+VIDEOS.length+'</b><span class="mute">vídeos vistos</span></div></div>';
  if(!tot.n){app.innerHTML=h+'<div class="empty" style="margin-top:16px">📈 Responda algumas questões para ver seu desempenho por aula e por tema.</div>';return;}
  h+='<div class="card" style="margin-top:16px"><h3 style="margin-top:0">🧪 Acerto por aula (tubos de ensaio)</h3><div class="tubes">';
  D.aulas.forEach(function(a){var g=agg(QS.filter(function(q){return q.aula===a.id;}));h+='<div class="tube">'+tubeSVG(g.p,aulaColor(a))+'<b>'+(g.n?g.p+'%':'—')+'</b><span class="small">Aula '+a.n+'<br>'+a.titulo+'</span><span class="small mute">'+g.n+' resp.</span></div>';});
  var gg=agg(allQ.filter(function(q){return q.aula==='gd';}));h+='<div class="tube">'+tubeSVG(gg.p,'#7c3aed')+'<b>'+(gg.n?gg.p+'%':'—')+'</b><span class="small">GDs</span><span class="small mute">'+gg.n+' resp.</span></div>';
  var gi=agg(QS.filter(function(q){return q.isId;}));h+='<div class="tube">'+tubeSVG(gi.p,'#e11d48')+'<b>'+(gi.n?gi.p+'%':'—')+'</b><span class="small">Identificação<br>por imagem</span><span class="small mute">'+gi.n+' resp.</span></div></div></div>';
  h+='<div class="card" style="margin-top:16px"><h3 style="margin-top:0">🎯 Acerto por tema</h3>';
  D.aulas.forEach(function(a){h+='<h4>'+a.icone+' Aula '+a.n+'</h4>';(a.videos||[]).forEach(function(v){if(v.resumao)return;var g=agg(QS.filter(function(q){return q.v===v.id;}));var col=g.p>=70?'var(--ok)':g.p>=50?'var(--warn)':'var(--bad)';h+='<div class="tbar"><span>'+v.titulo+'</span><span class="track"><i style="width:'+(g.n?g.p:0)+'%;background:'+col+'"></i></span><span>'+(g.n?g.p+'% ('+g.n+')':'—')+'</span></div>';});});
  app.innerHTML=h+'</div>';
};
/* busca */
VIEWS.busca=function(app,p){
  var term=p[0]||'';var nt=norm(term);var qEl=$('#q');if(qEl&&document.activeElement!==qEl)qEl.value=term;
  var h='<div class="sectionTitle"><h2>🔎 Busca: “'+esc(term)+'”</h2></div>';
  if(nt.length<2){app.innerHTML=h+'<div class="empty">Digite pelo menos 2 letras na barra de busca.</div>';return;}
  var words=nt.split(' ');function hit(s){var n=norm(s);return words.every(function(w){return n.indexOf(w)>=0;});}
  var vres=[];VIDEOS.concat(D.gds.reduce(function(acc,g){return acc.concat(g.questoes.map(function(q){return q.video;}).filter(Boolean));},[])).forEach(function(v){if(v.kind==='aula'&&!unlocked(v.id))return;var sc=null;(v.cenas||[]).forEach(function(c,ci){if(sc!=null)return;if((c.pts||[]).some(hit)||(c.f||[]).some(function(f){return hit(f[0]);}))sc=ci;});if(hit(v.titulo)&&sc==null)sc=0;if(sc!=null)vres.push({v:v,c:sc});});
  var gdQs=[];(D.gds||[]).forEach(function(g){(g.questoes||[]).forEach(function(gq){(gq.partes||[]).forEach(function(pt){gdQs.push(pt);});});});
  var qres=filterUnlocked(QS.concat(gdQs)).filter(function(q){return hit((q.q||'')+' '+(q.e||'')+' '+(q.r&&typeof q.r==='string'?q.r:'')+' '+(q.a||[]).join(' ')+' '+(q.g||''));});
  var fres=FL.filter(function(f){return (!f.v||!VID[f.v]||unlocked(f.v))&&hit(f.f+' '+f.b);});
  var mres=(D.moleculas||[]).filter(function(m){return hit(m.n+' '+(m.al||'')+' '+m.o);});
  if(mres.length)h+='<div class="card srch" style="margin-bottom:12px"><h3 style="margin-top:0">🧪 Moléculas ('+mres.length+')</h3><div class="row">'+mres.slice(0,20).map(function(m){return '<a class="btn sec sm" href="#/moleculas/m/'+m.id+'">'+m.n+'</a>';}).join('')+'</div></div>';
  h+='<div class="card srch"><h3 style="margin-top:0">🎬 Vídeos ('+vres.length+')</h3>'+(vres.length>30?'<p class="small mute">Mostrando os 30 primeiros — refine a busca para ver os demais.</p>':'')+(vres.length?vres.slice(0,30).map(function(r){return '<div class="row" style="margin:6px 0"><button class="btn sm" data-sv="'+r.v.id+'" data-sc="'+r.c+'">▶ '+r.v.titulo+'</button><span class="small mute">'+aulaName(r.v.aula)+(r.v.cenas[r.c]&&r.v.cenas[r.c].s?' · slide '+r.v.cenas[r.c].s:'')+'</span></div>';}).join(''):'<span class="mute">Nada encontrado.</span>')+'</div>';
  h+='<div class="card srch" style="margin-top:12px"><h3 style="margin-top:0">❓ Questões ('+qres.length+')</h3>'+(qres.length?'<button class="btn acc sm" id="sQ">Treinar estas questões</button><ul>'+qres.slice(0,30).map(function(q){return '<li>'+strip(q.q||('Identificação: '+(q.r||'figura'))).slice(0,140)+' <span class="small mute">('+aulaName(q.aula)+')</span></li>';}).join('')+'</ul>':'<span class="mute">Nada encontrado.</span>')+'<div id="sQBox"></div></div>';
  h+='<div class="card srch" style="margin-top:12px"><h3 style="margin-top:0">🃏 Flashcards ('+fres.length+')</h3>'+(fres.length?fres.slice(0,30).map(function(f){return '<details style="margin:6px 0"><summary>'+f.f+'</summary><div class="small">'+f.b+'</div></details>';}).join(''):'<span class="mute">Nada encontrado.</span>')+'</div>';
  app.innerHTML=h;
  $$('[data-sv]',app).forEach(function(b){b.onclick=function(){openPlayer(b.dataset.sv,{scene:+b.dataset.sc});};});
  var sq=$('#sQ',app);if(sq){if(qres.length>30)sq.textContent='Treinar 30 destas questões (de '+qres.length+' encontradas)';sq.onclick=function(){runSession($('#sQBox',app),shuffle(qres).slice(0,30),{title:'Busca: '+term});};}
};
/* simulado */
function simulado(box){
  var sim=S.sim;
  if(sim&&!sim.done){var left=sim.start+sim.dur*1000-Date.now();if(left<=0){sim.done=true;save(true);return simResult(box);}return simRun(box);}
  var SF=simFiltros(),fk=SF[S.simF]?S.simF:'tudo';
  var pool=filterUnlocked(QS.filter(function(q){return (q.t==='vf'||q.t==='mc'||q.t==='id')&&SF[fk][1](q);}));
  box.innerHTML='<div class="card"><h3 style="margin-top:0">Simulado sem consulta</h3><div class="tabs" style="margin-bottom:10px">'+Object.keys(SF).map(function(k){var n=filterUnlocked(QS.filter(function(q){return (q.t==='vf'||q.t==='mc'||q.t==='id')&&SF[k][1](q);})).length;return n||k==='tudo'?'<button data-sf="'+k+'" class="'+(k===fk?'on':'')+'">'+SF[k][0]+' ('+n+')</button>':'';}).join('')+'</div><p>Mistura de <b>verdadeiro ou falso</b>, <b>múltipla escolha</b> e <b>identificação por imagem</b> de todas as aulas. O tempo continua correndo mesmo se você recarregar a página; ao acabar, o simulado termina sozinho e mostra o resultado com as explicações.</p>'+(pool.length?'<div class="row">'+[[20,30],[30,45],[40,60]].map(function(c){return '<button class="btn'+(c[0]===30?'':' sec')+'" data-c="'+c[0]+'" data-t="'+c[1]+'">'+c[0]+' questões · '+c[1]+' min</button>';}).join('')+'</div>':'<div class="empty">Ainda não há questões no banco.</div>')+(sim&&sim.done?'<p><button class="btn sec sm" id="lastRes">Ver resultado do último simulado</button></p>':'')+'</div>';
  $$('[data-c]',box).forEach(function(b){b.onclick=function(){var n=+b.dataset.c;var pick=[];var by={};shuffle(pool).forEach(function(q){by[q.aula]=by[q.aula]||[];by[q.aula].push(q);});var ks=Object.keys(by);var k=0;while(pick.length<Math.min(n,pool.length)){var arr=by[ks[k%ks.length]];if(arr.length)pick.push(arr.shift());k++;}
    S.sim={start:Date.now(),dur:(+b.dataset.t)*60,qids:shuffle(pick).map(function(q){return q.id;}),ans:{},chosen:{},idx:0,done:false};save(true);simRun(box);};});
  var lr=$('#lastRes',box);if(lr)lr.onclick=function(){simResult(box);};
  $$('[data-sf]',box).forEach(function(b){b.onclick=function(){S.simF=b.dataset.sf;save();simulado(box);};});
}
function simFiltros(){return {tudo:['📚 Tudo',function(){return true;}],con:['🧩 Conexão',function(q){return !!(q.rel||q.con);}],vida:['🏃 Aplicação / Vida Real (EFI & Jejum)',function(q){return !!q.vida;}],mol:['🧪 Moléculas',function(q){return !!q.mol;}],pep:['⛓️ Ligação peptídica',function(q){return !!q.pep;}]};}
function simRun(box){
  var sim=S.sim;clearInterval(simRun.t);
  function left(){return Math.max(0,Math.round((sim.start+sim.dur*1000-Date.now())/1000));}
  box.innerHTML='<div class="qbox"><div class="card row" style="position:sticky;top:110px;z-index:5;margin-bottom:10px"><b>⏱️ <span id="simT">'+fmt(left())+'</span></b><span class="sp"></span><span id="simN"></span><button class="btn bad sm" id="simEnd">Entregar simulado</button></div><div class="card" id="simQ"></div><div class="row" style="margin-top:10px"><button class="btn sec" id="simPrev">◀ Anterior</button><span class="sp"></span><button class="btn" id="simNext">Próxima ▶</button></div></div>';
  simRun.t=setInterval(function(){var e=$('#simT');if(!e||!S.sim||S.sim!==sim){clearInterval(simRun.t);return;}var l=left();e.textContent=fmt(l);if(l<=0){clearInterval(simRun.t);sim.done=true;save(true);toast('⏱️ Tempo esgotado! Simulado entregue automaticamente.');simResult(box);}},1000);
  function show(){var q=QID[sim.qids[sim.idx]];$('#simN',box).textContent='Questão '+(sim.idx+1)+' de '+sim.qids.length+' · respondidas '+Object.keys(sim.ans).length;
    var qb=$('#simQ',box);
    if(!q){qb.innerHTML='<div class="empty">Questão não encontrada neste banco.</div>';return;}
    /* voltar a uma questão já respondida mostra a marcação e permite trocar
       (simulado antigo, sem chosen, abre sem marcação e pode ser refeito) */
    renderQ(qb,q,{sim:true,idModo:'mc',choice:(sim.chosen?sim.chosen[q.id]:undefined),
      onAnswered:function(ok,choice){sim.ans[q.id]=ok?1:0;if(choice!=null){sim.chosen=sim.chosen||{};sim.chosen[q.id]=String(choice);}save(true);
        $('#simN',box).textContent='Questão '+(sim.idx+1)+' de '+sim.qids.length+' · respondidas '+Object.keys(sim.ans).length;}});}
  $('#simPrev',box).onclick=function(){if(sim.idx>0){sim.idx--;save();show();}};
  $('#simNext',box).onclick=function(){if(sim.idx<sim.qids.length-1){sim.idx++;save();show();}else toast('Última questão. Clique em “Entregar simulado”.');};
  $('#simEnd',box).onclick=function(){if(confirm('Entregar o simulado agora?')){clearInterval(simRun.t);sim.done=true;save(true);simResult(box);}};
  show();
}
function simResult(box){
  var sim=S.sim;clearInterval(simRun.t);if(!sim)return simulado(box);
  if(!sim.recorded){sim.qids.forEach(function(id){var q=QID[id];if(q&&sim.ans[id]!=null)record(q,!!sim.ans[id]);});sim.recorded=true;save(true);}
  var n=sim.qids.length,ok=sim.qids.filter(function(id){return sim.ans[id]===1;}).length,ans=Object.keys(sim.ans).length;
  var byA={};sim.qids.forEach(function(id){var q=QID[id];if(!q)return;byA[q.aula]=byA[q.aula]||{n:0,ok:0};byA[q.aula].n++;if(sim.ans[id]===1)byA[q.aula].ok++;});
  box.innerHTML='<div class="card" style="text-align:center"><h2>📋 Resultado do simulado: '+ok+' de '+n+' ('+pct(ok,n)+'%)</h2><p class="mute">'+ans+' respondidas · '+(n-ans)+' em branco (contam como erro)</p><div class="row" style="justify-content:center">'+Object.keys(byA).map(function(k){return '<span class="pill pri">'+aulaName(k)+': '+byA[k].ok+'/'+byA[k].n+'</span>';}).join('')+'</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="simNew">↻ Fazer outro simulado</button></div></div><h3>Correção comentada</h3><div id="simRev"></div>';
  var rev=$('#simRev',box);
  sim.qids.forEach(function(id,i){var q=QID[id];if(!q)return;var a=sim.ans[id];var right=q.t==='vf'?(q.r?'Verdadeiro':'Falso'):q.t==='mc'?q.a[q.r]:q.r;
    var marcada=(sim.chosen&&sim.chosen[id]!=null)?sim.chosen[id]:null;
    var d=el('<div class="card" style="margin-bottom:10px"><div class="row"><b>'+(i+1)+'.</b><span class="pill '+(a===1?'ok':'bad')+'">'+(a===1?'Acertou':a===0?'Errou':'Em branco')+'</span><span class="small mute">'+aulaName(q.aula)+'</span></div>'+(q.isId?figHTML(q,{reveal:true}):'')+'<div class="qtext">'+(q.q||'Identifique a estrutura indicada')+'</div>'+(marcada!=null?'<div><b>Você marcou:</b> '+marcada+'</div>':(a!=null?'':'<div><b>Você marcou:</b> — em branco</div>'))+'<div><b>Resposta:</b> '+right+'</div><div class="small" style="margin-top:6px">'+(q.e||'')+'</div>'+(a!==1&&q.v?'<button class="btn acc sm" style="margin-top:8px">▶ Assistir o trecho da videoaula</button>':'')+'</div>');
    var b=d.querySelector('button');if(b)b.onclick=function(){openPlayer(q.v,{scene:q.c||0,reforco:true});};rev.appendChild(d);});
  $('#simNew',box).onclick=function(){S.sim=null;save(true);simulado(box);};
}
VIEWS.ajustes=function(app){
  var vo=TTS.voices.map(function(v){return '<option '+(TTS.voice&&TTS.voice.name===v.name?'selected':'')+'>'+esc(v.name)+'</option>';}).join('');
  app.innerHTML='<div class="sectionTitle"><h2>⚙️ Ajustes, progresso e publicação</h2></div><div class="grid g2">'+
  '<div class="card"><h3 style="margin-top:0">💾 Meu progresso</h3><p class="small mute">Tudo fica salvo no navegador com a chave <code>'+STORE_KEY+'</code> (exclusiva desta disciplina). Para trocar de aparelho, exporte e importe o arquivo.</p><div class="row"><button class="btn" id="exp">⬇️ Exportar progresso</button><label class="btn sec">⬆️ Importar progresso<input type="file" id="imp" accept=".json,application/json" class="hidden"></label></div><hr style="border:none;border-top:1px solid var(--line);margin:16px 0"><button class="btn bad sm" id="rst">Apagar todo o progresso</button></div>'+
  '<div class="card"><h3 style="margin-top:0">🔊 Voz reserva do navegador</h3><p class="small mute">As videoaulas usam os <b>áudios gravados</b>. A voz do navegador só entra como reserva, se o áudio de um vídeo estiver indisponível ou em revisão.</p>'+(TTS.ok?(TTS.voices.length?'<select id="voiceSel" style="width:100%">'+vo+'</select><button class="btn sec sm" id="vTest" style="margin-top:10px">Testar voz reserva</button>':'<p class="mute">Nenhuma voz em português encontrada neste aparelho. Na reserva, a narração usará a voz padrão ou mostrará o texto na tela.</p>'):'<p class="mute">Este navegador não suporta voz sintetizada. Na reserva, as falas aparecem como texto na tela.</p>')+'</div>'+
  '<div class="card"><h3 style="margin-top:0">🌐 Como publicar e compartilhar o link</h3><ol class="small"><li><b>Netlify (mais fácil):</b> acesse app.netlify.com/drop e arraste a pasta do site inteira (a que contém o <code>index.html</code> e as pastas <code>data/</code>, <code>js/</code>, <code>img/</code> e <code>audio/</code>). Pronto: o link aparece na hora.</li><li><b>GitHub Pages:</b> crie um repositório, envie todos os arquivos da pasta (index.html, js/, data/, img/, audio/), vá em Settings → Pages → Branch <i>main</i> / root → Save. O link fica <code>https://seu-usuario.github.io/nome-do-repo/</code>.</li><li><b>No tablet/celular:</b> use o link publicado. Abrir só o <code>index.html</code> solto (ex.: de dentro do zip) não carrega as pastas do site.</li></ol><p class="small mute">O progresso fica salvo em cada aparelho/navegador separadamente.</p></div>'+
  (D.criador?'<div class="card crAj"><h3 style="margin-top:0">👤 Sobre o Criador</h3>'+criadorHTML()+'</div>':'')+'<div class="card"><h3 style="margin-top:0">ℹ️ Sobre o site</h3><p class="small">Conteúdo baseado nos slides, no cronograma e nos GDs (estudos dirigidos) enviados. As videoaulas são apresentações animadas com áudios gravados frase por frase (a voz do navegador é só reserva), com zoom e destaque no trecho explicado.</p></div></div>';
  $('#exp',app).onclick=function(){var b=new Blob([JSON.stringify({key:STORE_KEY,exportado:new Date().toISOString(),dados:S},null,1)],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='progresso-BQI103.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);};
  $('#imp',app).onchange=function(e){var f=e.target.files[0];e.target.value='';if(!f)return;var r=new FileReader();
    r.onload=function(){
      var cand=null;
      try{
        var o=JSON.parse(r.result);
        if(isObj(o)&&('dados' in o||'key' in o||'exportado' in o)){
          /* envelope: chave, se presente, tem de ser a desta disciplina */
          if(o.key!==undefined&&o.key!==STORE_KEY)throw new Error('chave');
          if(o.exportado!==undefined&&typeof o.exportado!=='string')throw new Error('exportado');
          cand=cleanState(o.dados,true);
        }else cand=cleanState(o,true); /* arquivo antigo/sem envelope */
        /* precisa parecer progresso: ao menos um campo conhecido */
        var src=isObj(o)&&isObj(o.dados)?o.dados:o;
        if(cand&&!Object.keys(src).some(function(k){return k in DEF;}))cand=null;
      }catch(err){cand=null;}
      if(!cand){toast('❌ Arquivo inválido: nada foi importado e seu progresso atual foi mantido.',4500);return;}
      if(!confirm('Importar este progresso e SUBSTITUIR o progresso atual deste aparelho? Isso não pode ser desfeito (exporte o atual antes, se quiser guardar uma cópia).'))return;
      S=cand;save(true);applyProva();applyTheme();if(TTS.ok)TTS.load();render();toast('✔ Progresso importado!');
    };
    r.onerror=function(){toast('❌ Não consegui ler o arquivo.');};
    r.readAsText(f);};
  $('#rst',app).onclick=function(){if(confirm('Apagar TODO o progresso desta disciplina? Isso não pode ser desfeito.')){S=cloneDef();save(true);applyProva();applyTheme();if(TTS.ok)TTS.load();render();toast('Progresso apagado.');}};
  var vs=$('#voiceSel',app);if(vs)vs.onchange=function(){S.voice=vs.value;save();TTS.load();};
  var vt=$('#vTest',app);if(vt)vt.onclick=function(){TTS.speak('Olá! Esta é a voz da narração das videoaulas de Bioquímica.',1,function(){});};
};

/* ----------------------------- formulário rápido ----------------------------- */
function paintFormulas(){var pv=S.prova||'all';var F=(D.extras.formulas||[]).filter(function(f){return pv==='all'||provaOf(f)===pv;});$('#formDrawer').innerHTML='<div class="row"><h3 style="margin:0">ƒx Formulário rápido</h3><span class="sp"></span><button class="iconbtn" id="fClose">✕</button></div>'+(F.length?F.map(function(f){return '<div class="formula"><b>'+(pv==='all'?'<span class="pill">P'+provaOf(f)+'</span> ':'')+f.t+'</b><br><code>'+f.f+'</code>'+(f.d?'<div class="small mute">'+f.d+'</div>':'')+'</div>';}).join(''):'<p class="mute">Sem fórmulas carregadas.</p>');$('#fClose').onclick=function(){$('#formDrawer').classList.add('hidden');};}
$('#fabF').onclick=function(){var d=$('#formDrawer');if(d.classList.contains('hidden')){paintFormulas();d.classList.remove('hidden');}else d.classList.add('hidden');};

/* ----------------------------- tema ----------------------------- */
function applyTheme(){var t=S.theme||((window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light');document.documentElement.setAttribute('data-theme',t);$('#themeBtn').textContent=t==='dark'?'☀️':'🌙';}
$('#themeBtn').onclick=function(){var cur=document.documentElement.getAttribute('data-theme');S.theme=cur==='dark'?'light':'dark';save();applyTheme();};

/* ----------------------------- busca na barra ----------------------------- */
var qT;
function goBusca(v){
  var alvo='#/busca/'+encodeURIComponent(v);
  keepScroll={y:window.scrollY,focus:document.activeElement===$('#q')};
  if(location.hash===alvo){var ks=keepScroll;keepScroll=null;render();window.scrollTo(0,ks.y);}
  else location.hash=alvo;
}
$('#q').addEventListener('input',function(e){clearTimeout(qT);var v=e.target.value;qT=setTimeout(function(){
  if(v.trim().length>=2)goBusca(v.trim());
  else if(curRoute==='busca')goBusca(''); /* apagou: limpa os resultados */
},350);});
$('#q').addEventListener('keydown',function(e){if(e.key==='Enter'){var v=e.target.value.trim();goBusca(v);}});

/* ----------------------------- início ----------------------------- */
load();buildIndex();applyProva();applyTheme();
var _ps=$('#provaSel');if(_ps)_ps.onchange=function(){S.prova=_ps.value;save(true);applyProva();toast(provaLabel());render();if(!$('#formDrawer').classList.contains('hidden'))paintFormulas();};
if(TTS.ok){TTS.load();try{speechSynthesis.addEventListener('voiceschanged',TTS.load);}catch(e){speechSynthesis.onvoiceschanged=TTS.load;}}
setInterval(pomoTick,1000);
if(!storageOK)$('#storageWarn').classList.remove('hidden');
render();
window.BQIAPP={S:function(){return S;},VIDEOS:function(){return VIDEOS;},QS:function(){return QS;},QID:QID,VID:VID,FL:FL,openPlayer:openPlayer,render:render};
})();
