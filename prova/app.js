/* Notizie in 3 minuti. Il codice non cambia ogni giorno: i contenuti stanno in edizioni/AAAA-MM-GG.json */
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BOT='https://t.me/TreMinuti_bot/Notizie3',TOTALE=180,APERTURA=12;

/* ---------- Telegram ---------- */
const tg=window.Telegram?.WebApp,inTg=!!tg?.initData;
const buzz=(k='light')=>{try{tg?.HapticFeedback?.impactOccurred(k)}catch{}};
try{tg?.ready();tg?.expand();if(inTg&&tg.isVersionAtLeast('7.7'))tg.disableVerticalSwipes()}catch{}
const bar=c=>{try{if(inTg&&tg.isVersionAtLeast('6.9')){tg.setHeaderColor(c);tg.setBackgroundColor(c)}}catch{}};

const {P,K,Y,FONDI,draw,fondo}=Grafiche; // grafiche.js
/* la grana della stampa: un foglio di puntini fatto una volta sola */
try{const c=document.createElement('canvas');c.width=c.height=220;const k=c.getContext('2d');for(let i=0;i<620;i++){k.globalAlpha=.1+Math.random()*.34;k.fillStyle=i%3?P:K;const r=.35+Math.random()*.75;k.fillRect(Math.random()*220,Math.random()*220,r,r)}document.documentElement.style.setProperty('--grana',`url(${c.toDataURL()})`)}catch{}

/* ---------- Edizione ---------- */
let E=null,S=[],INDICE=[];
const get=async u=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw Error(u+' '+r.status);return r.json()};
const dl=(q,o)=>new Date(q+'T12:00').toLocaleDateString('it-IT',o),giorno=q=>dl(q,{day:'numeric',month:'long'}),lunga=q=>dl(q,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const now=new Date(),oggi=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');

/* Fili seguiti: restano su questo dispositivo. Un filo conserva lo stesso nome tra un'edizione e l'altra */
let fili={};try{fili=JSON.parse(localStorage.getItem('tre.fili'))||{}}catch{}
const save=()=>{try{localStorage.setItem('tre.fili',JSON.stringify(fili))}catch{}};
const segui=o=>({dal:fili[o.filo]?.dal||E.data,visto:E.data,nome:o.nome,testo:o.guardare.testo,data:o.guardare.data||null});

const slide=(o,dur,parts)=>{const c=[];let n=0;for(const[l,ss]of parts)ss.forEach((x,j)=>{c.push({t:x,l:j?'':l,first:!j,a:n});n+=x.length+1});c.forEach(x=>x.a/=n);return{o,dur,c,len:n}};
const parti=(o,tutto)=>[[o.forze&&!tutto?'':'Cosa è cambiato',tutto||o.forze?[o.cambiato]:[]],['',o.fatto],['Come ci si arriva',o.forze||[]],['Perché conta',[o.conta,tutto&&o.analisi]],['Per te',o.per_te||[]],['Cosa guardare',[(tutto||!o.forze)&&o.guardare?.testo]],['Limiti',[o.limiti]]].map(([l,x])=>[l,x.filter(Boolean)]);
const story=o=>slide(o,(TOTALE-APERTURA)/S.length,parti(o,m==='calma'));

/* Formula 1: tre notizie in fondo all'edizione, fuori dai 3 minuti. Si aprono anche da sole, dalla copertina */
const F1='Formula 1',pista=()=>E?.formula1||[];
const griglia=()=>pista().length?[slide({titolo:F1,tema:F1,grafica:{tipo:'idea',fondo:'nero',gesto:'semaforo',descrizione:'Il semaforo della partenza con cinque luci accese'}},10,pista().map(o=>['',[o.titolo+'.']])),...pista().map(story)]:[];
/* Orientamento delle fonti: solo conteggi di quelle consultate */
const VOCI=[['Sinistra','sin','sinistra','sinistra'],['Neutrale','neu','neutrale','neutrali'],['Destra','des','destra','destra'],['Fonte primaria','pri','primaria','primarie']];
const conta=o=>VOCI.map(([k,c,a,b])=>({c,n:o.fonti.filter(f=>f.orientamento===k).length,a,b})).filter(x=>x.n);
const biasTesto=o=>{const n=o.fonti.length;if(o.tema===F1)return `${n} ${n>1?'fonti':'fonte'}`;const x=n-o.fonti.filter(f=>VOCE(f.orientamento)>=0).length;return `${n} ${n>1?'fonti':'fonte'}: ${[...conta(o).map(x=>`${x.n} ${x.n>1?x.b:x.a}`),x?`${x} non classificat${x>1?'e':'a'}`:''].filter(Boolean).join(', ')}`};
/* Loghi delle fonti in ordine di orientamento: la striscia sotto ogni logo e' il bias. Se il logo non arriva restano le iniziali */
const VOCE=k=>VOCI.findIndex(v=>v[0]===k),sigla=n=>{const p=n.replace(/^(The|Il|La)\s/i,'').split(/[\s\/.,]+/).filter(Boolean);return(p.length>1?p[0][0]+p[1][0]:p[0].slice(0,2)).toUpperCase()};
const logo=f=>{let d='';try{d=new URL(f.url).hostname.replace(/^www\./,'')}catch{}return `<span class="logo ${VOCI[VOCE(f.orientamento)]?.[1]||''}" title="${esc(f.nome)}${f.orientamento?', '+esc(f.orientamento.toLowerCase()):''}"><b>${esc(sigla(f.nome))}</b>${d?`<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=64" alt="" referrerpolicy="no-referrer">`:''}</span>`};
const ordinate=o=>[...o.fonti].sort((x,y)=>(VOCE(x.orientamento)+5)%5-(VOCE(y.orientamento)+5)%5);
const loghi=(o,max=6)=>{const L=ordinate(o);return `<span class="loghi" aria-hidden="true">${L.slice(0,max).map(logo).join('')}${L.length>max?`<span class="logo"><b>+${L.length-max}</b></span>`:''}</span>`};
document.addEventListener('error',e=>{const x=e.target;if(x.matches?.('.logo img'))x.remove();
  /* foto che non arriva: resta il nome in grande */
  if(x.matches?.('#pic image')&&D[i]){const o=D[i].o;o.grafica={tipo:'titolo',fondo:o.grafica.fondo,nome:o.nome,descrizione:o.titolo};svg.dataset.k='';$('credit').textContent='';svg.setAttribute('preserveAspectRatio','xMidYMid meet');paint()}},true);
const apre=(titolo)=>({titolo,grafica:{tipo:'apertura',fondo:'nero',nomi:S.map(o=>o.nome),descrizione:'I temi di oggi: '+S.map(o=>o.nome).join(', ')}});
const SETS={breve:()=>[slide(apre('Le tre cose da sapere oggi'),30,E.da_raccontare.map(x=>['',[x]]))],tre:()=>[slide(apre(E.apertura.titolo),APERTURA,[['',E.apertura.frasi]]),...S.map(story)],calma:()=>[...tutte().filter(o=>o.tema!==F1).map(story),...griglia()]};
const cifra=()=>({breve:'30',tre:'3',calma:E?String(tutte().length):'20'}[m]),UNIT={breve:'secondi',tre:'minuti',calma:'storie'},ORD=['breve','tre','calma'];

let m='tre',D=[],mode='cover',i=0,f=0,paused=false,hold=false,sheet=false,voice=false,words=[],fills=[],last=0;
const svg=document.getElementById('scena'),sotto=document.getElementById('fondo'),running=()=>mode==='play'&&!paused&&!hold&&!sheet;

/* Voce del dispositivo: si sceglie la migliore, si scrive per l'orecchio, si mettono in coda le frasi per non avere buchi */
const synth=window.speechSynthesis&&window.SpeechSynthesisUtterance?window.speechSynthesis:null;
let ticket=0,speaking=false,seg=0,dog=0,coda=[],tratto=null,segue=false;
$('voice').hidden=!synth;
/* le voci "naturali" prima, quelle compatte o giocattolo per ultime */
const voto=v=>(/natural|neural|premium|enhanced|ottimizzata|siri/i.test(v.name+v.voiceURI)?8:0)+(/google|online/i.test(v.name)?4:0)+(/^it[-_]it/i.test(v.lang)?2:0)-(/espeak|compact|eloquence|\b(eddy|flo|grandma|grandpa|nonna|nonno|reed|rocko|sandy|shelley)\b/i.test(v.name+v.voiceURI)?6:0);
const voceIt=()=>synth.getVoices().filter(v=>/^it/i.test(v.lang)).sort((a,b)=>voto(b)-voto(a))[0];
try{synth?.getVoices();synth?.addEventListener?.('voiceschanged',()=>{})}catch{}
/* sigle, orari e simboli come li direbbe una persona */
const DICI=[[/\b\d{1,3}(?:\.\d{3})+(?![\d.]*\d)/g,n=>n.replace(/\./g,'')],[/(\d),(?=\d)/g,'$1 virgola '],[/\bAI\b/g,'intelligenza artificiale'],[/(^|[.:,] |\b(?:gli|degli|agli|dagli|negli|sugli|tra|fra|con|e|contro) )USA\b/gi,'$1Stati Uniti'],[/\bUSA\b/g,'degli Stati Uniti'],[/\bUE\b/g,'Unione europea'],[/\bIRGC\b/g,'i Pasdaran'],[/\bkW\b/g,'kilowatt'],[/\bkm\b/g,'chilometri'],[/\b1°? (?=gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)/g,'primo '],[/\b(\d{1,2}):00\b/g,'$1'],[/\b(\d{1,2}):0(\d)\b/g,'$1 e $2'],[/\b(\d{1,2}):(\d{2})\b/g,'$1 e $2'],[/(\d) ?€/g,'$1 euro'],[/(\d)-(\d)/g,'$1, $2'],[/ \/ /g,', '],[/[«»"“”]/g,'']];
const dici=t=>DICI.reduce((x,[r,y])=>x.replace(r,y),String(t));
const frasi=t=>(String(t).match(/[^.!?]+(?:[.!?](?!\s|$)[^.!?]*)*[.!?]*\s*/g)||[t]).filter(x=>x.trim());
/* al posto delle etichette, domande brevi che cambiano da una storia all'altra */
const LEGA={'Come ci si arriva':['Come ci si è arrivati? ','Da dove viene? '],'Perché conta':['Perché conta? ','Che cosa significa? ','Perché ci interessa? '],'Per te':['E per te? ','In pratica? '],'Cosa guardare':['Da tenere d\'occhio: ','Il prossimo passaggio: '],'Limiti':['Attenzione, però. ']};
const lega=l=>LEGA[l]?.[i%LEGA[l].length]||'';
/* il copione di una storia: [testo, segmento, inizio, fine] con inizio e fine tra 0 e 1 dentro il segmento */
function copione(da){
  const s=D[i],o=s.o,R=[],h=new Date().getHours();
  if(!da){
    if(!i)R.push([(E.data===oggi?(h<13?'Buongiorno. ':h<18?'Buon pomeriggio. ':'Buonasera. '):'')+'Notizie di '+lunga(E.data).replace(/ \d{4}$/,'')+'.',0,0,0]);
    const fine=i&&i===D.length-1;
    R.push([(fine?'E per finire. ':'')+dici(o.titolo).replace(/[.:]?$/,'.').replace(/^([^:]{2,20}): (.)/,(_,a,b)=>a+'. '+b.toUpperCase()),0,0,0]);
  }
  let sospesa='';s.c.forEach((c,k)=>{if(k<da)return;const F=frasi(c.t),n=c.t.length;let p=0;
    F.forEach((x,j)=>{const a=p/n;p+=x.length;let t=dici(x.trim());
      /* "Per te non cambia nulla" a voce e' tempo perso: si passa alla frase dopo */
      if(/^Per te non cambia nulla/.test(t)){sospesa=c.l;return}
      let l=j?'':lega(c.l||sospesa);if(l)sospesa='';if(/: $/.test(l))t=t.replace(/^(Il|Lo|La|L'|I|Gli|Le|Un|Uno|Una|Se|Che|Quando)(?=[ A-ZÈa-z])/,q=>q.toLowerCase());
      R.push([l+t,k,a,Math.min(1,p/n)])})});
  if(i===D.length-1)R.push(['È tutto. A presto.',s.c.length-1,1,1]);
  return R;
}
function hush(){ticket++;speaking=false;tratto=null;coda=[];clearTimeout(dog);if(synth)synth.cancel()}
const segEnd=(k=seg)=>D[i].c[k+1]?.a??1;
function say(){
  const my=++ticket,v=voceIt(),R=copione(segue?seg:0);segue=false;speaking=true;
  const fail=()=>{if(my!==ticket)return;voice=false;hush();ui();$('state').textContent='Voce non disponibile qui'};
  coda=R.map(([t,k,a,b],n)=>{
    const u=new SpeechSynthesisUtterance(t),A=D[i].c[k].a,L=segEnd(k)-A,da=A+L*a,fino=A+L*b;
    u.lang=v?.lang||'it-IT';if(v)u.voice=v;u.rate=1;
    u.onstart=()=>{if(my!==ticket)return;clearTimeout(dog);seg=k;f=da;tratto={fino,car:0}};
    /* dove il dispositivo lo permette, le parole si accendono insieme alla voce */
    u.onboundary=e=>{if(my!==ticket||!tratto||!(e.charIndex>=0))return;tratto.car=1;f=da+(fino-da)*Math.min(1,e.charIndex/t.length)};
    u.onend=()=>{if(my!==ticket)return;f=fino;if(n===R.length-1){speaking=false;tratto=null;go(1)}};
    u.onerror=fail;return u});
  clearTimeout(dog);dog=setTimeout(fail,3500);
  coda.forEach(u=>synth.speak(u));
}
function sync(){
  const want=voice&&running();
  if(want&&!speaking){seg=Math.max(0,D[i].c.findLastIndex(c=>c.a<=f+.0001));segue=f>.002;f=segue?D[i].c[seg].a:0;say()}
  else if(!want&&speaking)hush();
}

function ui(){
  $('state').textContent=paused?'In pausa':D[i]?.o.tema||'';
  $('pause').dataset.on=paused;$('pause').setAttribute('aria-label',paused?'Riprendi':'Metti in pausa');$('pause').hidden=m==='calma'&&!voice;
  $('voice').textContent=voice?'Voce attiva':'Ascolta';$('voice').setAttribute('aria-pressed',voice);
  $('three').setAttribute('aria-label',mode==='play'?"Torna all'inizio":"Avvia l'edizione");
  const id=D[i]?.o.filo,on=!!fili[id];
  $('follow').style.visibility=$('more').style.visibility=id?'':'hidden';
  $('follow').hidden=!!id&&!D[i].o.guardare;
  $('follow').textContent=on?'Filo seguito':'Segui il filo';$('follow').setAttribute('aria-pressed',on);
  try{if(inTg)(mode==='cover'&&!sheet?tg.BackButton.hide():tg.BackButton.show())}catch{}
}
function pick(x){
  m=x;const n=cifra();$('three').dataset.n=$('three').textContent=n;$('three').dataset.w=n.length;$('unit').textContent=UNIT[m];
  document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
  if(!E)return;
  const torna=S.filter(o=>fili[o.filo]&&fili[o.filo].visto<E.data);
  $('note').textContent=torna.length?`${torna.length>1?'Tornano i tuoi fili':'Torna un tuo filo'}: ${torna.map(o=>o.nome).join(', ')}.`:`${lunga(E.data).replace(/ \d{4}$/,'').replace(/^./,c=>c.toUpperCase())}. Tocca il ${n} per iniziare.`;
}
function load(dir,da){
  const s=D[i],o=s.o;hush();cancelAnimationFrame(molla);mano=null;tempi=null;presa.hidden=true;
  $('pic').style.background=FONDI[o.grafica.fondo]||K;svg.setAttribute('aria-label',o.grafica.descrizione||'');
  svg.setAttribute('preserveAspectRatio',o.grafica.tipo==='foto'?'xMidYMid slice':o.grafica.tipo==='autore'||o.grafica.gesto==='folla'?'xMidYMax meet':'xMidYMid meet');
  $('credit').textContent=o.grafica.credito||'';
  document.querySelector('#txt h2').textContent=o.titolo;
  let h='';s.c.forEach((c,k)=>{if(c.first)h+=(k?'</p>':'')+(c.l==='Per te'?'<p class="te">':'<p>')+(c.l?`<b>${c.l}</b> `:'');h+=c.t.split(' ').map(w=>`<i>${esc(w)}</i>`).join(' ')+' '});
  $('words').innerHTML=h+'</p>';$('src').innerHTML=o.fonti?(o.accordo?`<span class="linea">${esc(o.accordo.linea)}</span>`:loghi(o)+`<span>${esc(biasTesto(o))}</span>`):'';$('txt').scrollTop=0;
  words=[...$('words').querySelectorAll('i')];let n=0;words.forEach(w=>{w.at=n/s.len;n+=w.textContent.length+1});
  if(fili[o.filo]&&o.guardare){fili[o.filo]=segui(o);save()}
  const x=$('txt');x.style.setProperty('--d',dir);x.classList.remove('in');void x.offsetWidth;x.classList.add('in');
  $('stage').classList.toggle('autore',o.grafica.tipo==='autore');
  svg.dataset.k='';ui();entrata(da?.length?da:sobria(o)?[]:dalNumero());
}
/* Il filo arancio: l'arancio di una notizia diventa quello della successiva. Se manca, o se la notizia e' di guerra o di lutto, parte dal numero in alto */
const TRE='M-0.3 50.0C23.5 50.0 39.5 37.7 39.5 21.1C39.5 9.6 31.7 -0.7 17.2 -2.2V-2.4C28.2 -3.7 36.5 -11.2 36.5 -23.1C36.5 -38.9 21.5 -50.0 0.0 -50.0C-23.7 -50.0 -37.7 -36.4 -37.7 -18.7H-12.5C-12.5 -25.6 -7.2 -30.5 0.0 -30.5C6.8 -30.5 11.8 -26.0 11.8 -19.8C11.8 -13.5 6.6 -9.8 -2.1 -9.8H-11.4V8.4H-2.1C7.0 8.4 12.7 12.6 12.7 19.1C12.7 25.4 7.3 29.8 -0.4 29.8C-9.0 29.8 -14.2 24.3 -14.2 15.1H-39.5C-39.5 33.2 -28.0 50.0 -0.3 50.0Z';
const sobria=o=>o?.grafica.tono==='sobrio',pic=$('pic');
let arriva=false,attesa=0,ieri=null,ultimo=[];
const dalNumero=()=>{const a=$('three').getBoundingClientRect(),s=document.createElementNS('http://www.w3.org/2000/svg','svg');if(!a.width)return[];s.style.cssText='position:fixed;left:0;top:0;width:100px;height:100px;overflow:visible;visibility:hidden';s.innerHTML=`<path fill="#ff4d00" transform="translate(40 ${a.top+a.height/2}) scale(.42)" d="${TRE}"/>`;document.body.append(s);s.setAttribute('viewBox','0 0 100 100');const P=Memoria.sagome(s,{left:-99,top:-99,right:9999,bottom:9999,width:9999,height:9999});s.remove();return P};
const lega_=da=>{ // porta i pezzi "da" sull'arancio della scena appena caricata
  const a=Memoria.sagome(svg);if(!a.length||!da.length)return;pic.classList.add('attesa');Memoria.filo(da,a,()=>pic.classList.remove('attesa'))};
/* Le scene ricordano: se la notizia torna, si vede per un attimo com'era l'ultima volta, poi l'arancio va dove sta oggi */
let STORIA={};
const passate=o=>(STORIA[o?.filo]||[]).filter(x=>x.data<E.data);
function entrata(da){
  clearTimeout(attesa);ieri=null;pic.classList.remove('attesa');Memoria.ferma();$('giorno').textContent='';
  const o=D[i].o,g=o.grafica;arriva=false;
  if(calm||mode!=='play'||sobria(o)||g.tipo==='foto'){segno(o);return paint()}
  const p=passate(o).at(-1),uguale=p&&JSON.stringify([p.grafica.gesto,p.grafica.chi,p.grafica.nome_chi,p.grafica.n,p.grafica.numero])===JSON.stringify([g.gesto,g.chi,g.nome_chi,g.n,g.numero]);
  const poi=x=>{arriva=true;svg.dataset.k='';paint();if(!Memoria.sagome(svg).length){arriva=false;paint()}else lega_(x);segno(o)};
  if(p&&!uguale&&p.grafica.tono!=='sobrio'&&p.grafica.tipo!=='foto'){
    ieri={...p,nome:o.nome};$('giorno').textContent=quando(p.data);pic.style.background=FONDI[p.grafica.fondo]||K;paint();lega_(da);
    attesa=setTimeout(()=>{const x=Memoria.sagome(svg);ieri=null;pic.style.background=FONDI[g.fondo]||K;poi(x)},1700);
  }else poi(da);
}
const quando=d=>{const n=Math.round((new Date(E.data+'T12:00')-new Date(d+'T12:00'))/864e5);return n===1?'Ieri':giorno(d)};
/* "dal": la data, scritta nel testo, da cui dura la situazione disegnata */
const segno=o=>{const n=o.grafica.dal?Math.round((new Date(E.data+'T12:00')-new Date(o.grafica.dal+'T12:00'))/864e5):0;$('giorno').textContent=n>1?`Da ${n} giorni`:''};

/* La presa: dove l'arancio si muove, il dito lo porta avanti e indietro. Chi non tocca vede tutto lo stesso. Mai su guerra e lutti */
const presa=$('presa');let mano=null,tempi=null,corsa=null,molla=0;
const mezzo=()=>{const P=Memoria.sagome(svg,null,4);if(!P.length)return null;const r=pic.getBoundingClientRect(),q=P[0],X=q.map(z=>z[0]),Z=q.map(z=>z[1]),k=(v,a,b)=>Math.min(b,Math.max(a,v));return[k((Math.min(...X)+Math.max(...X))/2-r.left,34,r.width-34),k((Math.min(...Z)+Math.max(...Z))/2-r.top,34,r.height-34)]};
function preparaPresa(){ // misura il percorso dell'arancio dall'inizio alla fine
  const o=D[i].o,g=o.grafica.gesto;tempi=Grafiche.tempo(o);if(!tempi)return;
  const vede=u=>{svg.innerHTML=draw(o,tempi[0]+(tempi[1]-tempi[0])*u);return mezzo()},r=pic.getBoundingClientRect(),z=vede(1),a=vede(0)||z;if(!z)return tempi=null;
  if(g==='sommerge'){const M=svg.getScreenCTM(),y=v=>v*M.d+M.f-r.top,d=212-(o.grafica.livello??50)*.86;corsa=[[r.width*.82,y(206)],[r.width*.82,y(d)]]}
  else if(g==='flusso'){const M=svg.getScreenCTM(),y=52*M.d+M.f-r.top;corsa=[[r.width/2-44,y],[r.width/2+44,y]]}
  else if(g==='mercato'){const M=svg.getScreenCTM(),y=176*M.d+M.f-r.top;corsa=[[34,y],[366*M.a+M.e-r.left,y]]}
  else{const w=Math.min(300,r.width-70);corsa=[[r.width-28-w,r.height-26],[r.width-28,r.height-26]]}
  presa.classList.toggle('giu',Math.abs(corsa[1][1]-corsa[0][1])>Math.abs(corsa[1][0]-corsa[0][0]));metti(1);presa.hidden=false;
}
const metti=u=>{const[a,b]=corsa;presa.style.left=a[0]+(b[0]-a[0])*u+'px';presa.style.top=a[1]+(b[1]-a[1])*u+'px'};
presa.onpointerdown=e=>{e.stopPropagation();e.preventDefault();cancelAnimationFrame(molla);presa.setPointerCapture(e.pointerId);buzz();mano=1;hold=true;sync()};
presa.onpointermove=e=>{if(mano===null||!presa.hasPointerCapture(e.pointerId))return;const r=pic.getBoundingClientRect(),[a,b]=corsa,x=e.clientX-r.left-a[0],y=e.clientY-r.top-a[1],u=b[0]-a[0],v=b[1]-a[1];mano=clamp((x*u+y*v)/(u*u+v*v||1));metti(mano);paint()};
presa.onpointerup=presa.onpointercancel=e=>{e.stopPropagation();if(mano===null)return;const da=mano,t0=performance.now(),torna=t=>{const u=clamp((t-t0)/420);mano=da+(1-da)*(1-Math.pow(1-u,3));metti(mano);paint();if(u<1)molla=requestAnimationFrame(torna);else{mano=null;hold=false;ui();sync()}};molla=requestAnimationFrame(torna)};
presa.onclick=e=>e.stopPropagation();
function paint(){
  const s=D[i],free=m==='calma'&&!voice,foto=s.o.grafica.tipo==='foto';
  const su=ieri||s.o;if(sotto.o!==su){sotto.o=su;sotto.innerHTML=foto?'':fondo(su);sotto.setAttribute('preserveAspectRatio',svg.getAttribute('preserveAspectRatio'))}
  if(!foto||!svg.dataset.k){const t=calm?1:f;if(ieri)svg.innerHTML=draw(ieri,1);else if(mano!==null)svg.innerHTML=draw(s.o,tempi[0]+(tempi[1]-tempi[0])*mano);else svg.innerHTML=draw(s.o,t,arriva);svg.dataset.k=1;
    /* la presa compare quando la scena ha finito di raccontarsi */
    if(!ieri&&mano===null&&presa.hidden&&tempi===null&&t>.46&&mode==='play'){tempi=[];preparaPresa();svg.innerHTML=draw(s.o,t,arriva)}}
  words.forEach(w=>w.classList.toggle('on',free||w.at<=f));
  fills.forEach((b,n)=>b.style.width=(n<i||free&&n===i?100:n>i?0:f*100)+'%');
  let a=0,z=0;D.forEach((x,n)=>{z+=x.dur;a+=n<i?x.dur:n===i?x.dur*(free?0:f):0});
  $('three').style.setProperty('--p',a/z);
}
function show(x){
  mode=x;document.body.className=x==='cover'?'':x+(x==='play'&&m==='calma'?' calma':'');
  $('cover').hidden=x!=='cover';$('player').hidden=x!=='play';$('fin').hidden=x!=='end';
  bar({cover:Y,play:P,end:K}[x]);
}
/* Il tasto Indietro del browser esce dalla lettura, non dal sito. In Telegram c'e' gia' il suo */
let dentro=false;
const entra=()=>{if(!inTg&&!dentro)try{history.pushState(null,'');dentro=true}catch{}};
const lascia=()=>{if(dentro){dentro=false;history.back()}};
addEventListener('popstate',()=>{if(!dentro)return;dentro=false;if(sheet){shut();if(mode!=='cover')entra()}else if(mode!=='cover')home()});
function start(at=0,filo,solo){
  if(!E)return;entra();if(solo){const n=String(pista().length);$('three').dataset.n=$('three').textContent=n;$('three').dataset.w=n.length}D=solo?griglia():SETS[m]();i=filo?Math.max(0,D.findIndex(x=>x.o.filo===filo)):at;f=0;paused=false;show('play');
  $('line').innerHTML=D.map(x=>`<span style="flex:${x.dur}"><b></b></span>`).join('');fills=[...document.querySelectorAll('#line b')];
  load(1);sync();
}
function home(){hush();clearTimeout(attesa);ieri=null;Memoria.ferma();document.getElementById('foto')?.remove();voice=false;D=[];i=0;paused=false;show('cover');$('three').style.setProperty('--p',0);pick(m);ui();lascia()}
function finish(da=[]){
  const lette=[...new Set((m==='breve'?S:D.map(x=>x.o)).filter(o=>o.filo))],fin=D[i]?.o.filo;clearTimeout(attesa);
  pic.classList.remove('attesa');hush();buzz('medium');show('end');ui();$('three').style.setProperty('--p',1);
  $('take').innerHTML=E.da_raccontare.map(x=>`<li>${esc(x)}</li>`).join('');
  const by=(a,b)=>(a.data||'9')<(b.data||'9')?-1:1,mine=Object.values(fili).filter(x=>x?.testo).sort(by);
  const L=mine.length?mine:S.filter(o=>o.guardare.data).map(o=>({nome:o.nome,testo:o.guardare.testo,data:o.guardare.data})).sort(by).slice(0,3);
  $('th').textContent=mine.length?'I tuoi fili, in ordine di data':L.length?'Le prossime date':'';
  $('threads').innerHTML=L.map(x=>`<li><b>${esc(x.nome)}, ${x.data?giorno(x.data):'data da definire'}</b>${esc(x.testo)}</li>`).join('');
  $('extra').innerHTML=(E.trama?`<h3>Che cosa lega la giornata</h3><p class="trama">${esc(E.trama)}</p>`:'')+resto()+evoluzione();$('arch').hidden=INDICE.length<2;$('fin').scrollTop=0;stampa(lette,fin,da);
}
/* Il manifesto: i pezzi arancio delle notizie lette. Toccane uno per riaprirla */
let foglio=null;
function stampa(L,fin,da){
  Memoria.ferma();const q=$('manifesto');foglio=null;$('sx').hidden=L.length<4;$('fin').classList.toggle('con',L.length>3);if(L.length<4)return;
  foglio=Memoria.manifesto(L);q.innerHTML=foglio.svg;$('data').textContent=lunga(E.data).replace(/ \d{4}$/,'').replace(/^./,c=>c.toUpperCase());
  if(calm)return;const G=[...q.querySelectorAll('g[role]')],ult=G.find(g=>g.dataset.filo===fin);
  G.forEach((g,n)=>{if(g===ult&&da.length)return;const s=sobria(L.find(o=>o.filo===g.dataset.filo));g.animate(s?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(46px) scale(.7)'},{opacity:1,transform:'none'}],{duration:s?900:520,delay:160+n*Math.min(90,900/G.length),easing:'cubic-bezier(.2,.9,.25,1.08)',fill:'backwards'})});
  /* l'ultima notizia letta arriva con il filo */
  if(ult&&da.length){const a=Memoria.sagome(ult.querySelector('svg'),q.firstChild.getBoundingClientRect());if(a.length){ult.style.opacity=0;Memoria.filo(da,a,()=>ult.style.opacity='',760)}}
}
async function mandaManifesto(){
  if(!foglio)return;buzz();const x=await Memoria.immagine(foglio,giorno(E.data));
  if(!inTg&&navigator.canShare?.({files:[x]}))return navigator.share({files:[x],text:`Notizie in 3 minuti, ${lunga(E.data)}`}).catch(()=>{});
  /* dentro Telegram, o dove non si possono mandare file: l'immagine si tiene premuta e si salva */
  const d=document.createElement('div');d.id='foto';d.innerHTML=`<p>Tieni premuta l'immagine per salvarla o mandarla.</p><img alt="Il manifesto di oggi"><button>Chiudi</button>`;const r=new FileReader();r.onload=()=>d.querySelector('img').src=r.result;r.readAsDataURL(x);d.querySelector('button').onclick=()=>d.remove();document.body.append(d);
}
/* quello che l'arancio lascia a chi viene dopo */
const lascito=()=>sobria(ieri||D[i]?.o)?[]:Memoria.sagome(svg);
function go(d){
  if(mode!=='play')return;buzz();const da=lascito();
  if(d<0&&(i===0||m!=='calma'&&f>.15)){f=0;load(-1)}
  else if(i+d>=D.length)return finish(da);
  else{i+=d;f=0;load(d,da)}
  sync();
}
function toggle(){if(m==='calma'&&!voice)return;paused=!paused;buzz();ui();sync()}

/* ---------- Pannello: approfondimento, archivio, metodo ---------- */
let back=null,aperta=null;
function panel(title,html,send){
  if(!sheet)back=document.activeElement;sheet=true;entra();sync();$('st').textContent=title;$('body').innerHTML=html;$('send').hidden=!send;
  $('shade').hidden=false;$('sheet').scrollTop=0;$('close').focus({preventScroll:true});ui();
}
function shut(){if(!sheet)return;sheet=false;$('shade').hidden=true;back?.focus?.({preventScroll:true});ui();sync();if(mode==='cover')lascia()}
const blocco=(t,x)=>x&&x.length?`<h3>${t}</h3>`+[].concat(x).map(p=>`<p>${esc(p)}</p>`).join(''):'';
/* Certo, conteso, manca: al posto dell'orientamento, su che cosa le fonti concordano e su che cosa no. Campo facoltativo "accordo" */
const accordo=a=>`<div class="acc"><p class="certo"><b>Certo</b>${esc(a.certo)}</p>${(a.conteso||[]).map(c=>`<div class="conteso"><p><b>Conteso</b>${esc(c.tema)}</p><dl>${c.versioni.map(v=>`<div><dt>${esc(v.chi)}</dt><dd>${esc(v.dice)}</dd></div>`).join('')}</dl></div>`).join('')}${a.manca?`<p class="manca"><b>Manca</b>${esc(a.manca)}</p>`:''}</div>`;
/* La stessa notizia nelle edizioni passate, scena per scena */
const prima=o=>{const L=passate(o);return L.length?`<h3>Com'era prima</h3><div class="prima">${L.slice(-6).reverse().map(x=>`<figure><svg viewBox="0 0 400 220" aria-hidden="true" style="background:${FONDI[x.grafica.fondo]||K}">${fondo(x)+draw({...x,nome:o.nome},1)}</svg><figcaption><b>${esc(quando(x.data))}</b>${esc(x.titolo)}</figcaption></figure>`).join('')}</div>`:''};
/* Analisi completa: vale per storie, altre notizie e approfondimenti. I campi assenti non compaiono */
function analisi(o,intera){
  aperta=o;buzz();const B=E.blindspot?.filo===o.filo&&!o.accordo?E.blindspot.testo:'';
  panel(o.titolo,(o.stato?`<p class="tag">${esc(o.stato)}</p>`:'')+(intera?blocco('Cosa è successo',o.fatto):'')+(o.accordo?accordo(o.accordo):'')+blocco('Cosa è cambiato',o.cambiato)+blocco('Come ci si arriva',o.forze)
   +blocco('Perché conta',[o.conta,o.analisi].filter(Boolean))
   +(o.sappiamo&&!o.accordo?`<div class="know"><p><b>Sappiamo</b>${esc(o.sappiamo)}</p><p><b>Non sappiamo</b>${esc(o.non_sappiamo)}</p></div>`:'')
   +blocco('Limiti',o.limiti)
   +(o.forze?blocco('Da seguire',o.guardare?.testo):'')
   +(o.numeri?.length?`<h3>I numeri</h3><ul class="num">${o.numeri.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'')
   +prima(o)+blocco('Il contesto',o.dettagli)
   +`<h3 id="chi">Chi lo racconta</h3>${loghi(o,20)}<p>${esc(biasTesto(o))}.${o.verifica?' '+esc(o.verifica)+'.':''}</p>`+(B?`<p class="blind"><b>Punto cieco del giorno</b>${esc(B)}</p>`:'')
   +ordinate(o).filter(x=>/^https?:\/\//.test(x.url)).map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${logo(x)}<span class="nome">${esc(x.nome)}</span>${x.orientamento?`<small>${esc(x.orientamento)}</small>`:''}</a>`).join(''),true);
}
function open(){const o=D[i]?.o;if(mode==='play'&&!sheet&&o.filo)analisi(o)}
/* stesso tema vicino: i temi seguono l'ordine in cui compaiono, quindi la notizia piu' importante resta prima */
const perTema=L=>{const T=[...new Set(L.map(o=>o.tema))];return[...L].sort((a,b)=>T.indexOf(a.tema)-T.indexOf(b.tema))};
const tutte=()=>[...S,...perTema([...(E.altre||[]),...(E.approfondimenti||[])]),...pista()];
const resto=()=>{const L=tutte().slice(S.length);return L.every(o=>o.tema)?[...new Set(L.map(o=>o.tema))].map(x=>gruppo(x,L.filter(o=>o.tema===x))).join(''):gruppo('Altre notizie',E.altre)+gruppo('Approfondimenti',E.approfondimenti)+gruppo(F1,pista())};

/* le storie gia' aperte: fuori dall'edizione finche' non succede qualcosa di grosso. Punto di oggi e titoli dei giorni scorsi */
/* I grandi dossier: poche questioni aperte, con la domanda, lo stato, che cosa le deciderebbe e le tappe. Le edizioni vecchie hanno ancora "seguiti" */
const dossier=(tit=true)=>{const L=[...E.dossier].sort((a,b)=>a.mosso<b.mosso?1:a.mosso>b.mosso?-1:0);
  return(tit?'<h3>I grandi dossier</h3>':'')+'<p class="nota">Le questioni aperte che contano. Si aggiornano solo quando si muovono.</p>'+L.map(x=>{const O=tutte().filter(o=>x.fili.includes(o.filo));return `<details class="ev"><summary>${esc(x.nome)}<em>${esc(x.domanda)}</em>${x.cambio?`<span>${esc(x.cambio)}</span>`:''}</summary><p class="mosso">Ultimo movimento: ${esc(giorno(x.mosso))}</p><h4>A che punto siamo</h4><p>${esc(x.punto)}</p><h4>Che cosa lo deciderebbe</h4><p>${esc(x.decide)}</p><h4>Le tappe</h4><ol>${[...x.tappe].sort((a,b)=>a.data<b.data?1:-1).map(y=>`<li><b>${esc(giorno(y.data))}</b> ${esc(y.testo)}</li>`).join('')}</ol>${O.length?`<h4>Nell'edizione di oggi</h4>${O.map(o=>`<button class="ed" data-filo="${esc(o.filo)}"><b>${esc(o.titolo)}</b></button>`).join('')}`:''}<div class="df">${x.fonti.map(f=>`<a href="${esc(f.url)}" target="_blank" rel="noopener">${logo(f)}<span class="nome">${esc(f.nome)}</span></a>`).join('')}</div></details>`}).join('')};
const evoluzione=(tit=true)=>{if(E.dossier?.length)return dossier(tit);const L=[...(E.seguiti||[])].sort((a,b)=>!!b.cambio-!!a.cambio),n=L.filter(x=>x.cambio).length;return L.length?(tit?'<h3>Le storie che seguiamo</h3>':'')+`<p class="nota">${n?(n>1?n+' si sono mosse':'Una si è mossa')+' nelle ultime 24 ore.':'Oggi niente di decisivo.'} Tocca per vedere a che punto sono.</p>`+L.map(x=>`<details class="ev"><summary>${esc(x.nome)}${x.cambio?`<span>${esc(x.cambio)}</span>`:''}</summary><p>${esc(x.punto)}</p>${passate(x).length?`<ol>${passate(x).map(y=>`<li><b>${esc(giorno(y.data))}</b> ${esc(y.titolo)}</li>`).join('')}</ol>`:''}<small>${loghi(x,4)}${esc(x.fonti.map(f=>f.nome).join(', '))}</small></details>`).join(''):''};
const righe=L=>L.map(o=>`<button class="ed" data-filo="${esc(o.filo)}"><b>${esc(o.titolo)}</b><small>${loghi(o,4)}${o.stato?esc(o.stato)+'. ':''}${esc(biasTesto(o))}</small></button>`).join('');
const gruppo=(t,L)=>L?.length?`<h3>${t}</h3>${righe(L)}`:'';
const elenco=()=>E&&panel("Tutta l'edizione",gruppo('Le storie di oggi',S)+resto()+evoluzione());
const scegli=e=>{const id=e.target.closest('[data-filo]')?.dataset.filo;if(id){analisi(tutte().find(o=>o.filo===id),true);return true}};
const archivio=()=>panel('Edizioni passate',INDICE.map(q=>`<button class="ed" data-ed="${esc(q)}">${esc(lunga(q))}</button>`).join(''));
const metodo=()=>panel('Come lavoriamo','<p>Una storia entra se cambia gli equilibri del mondo o quello che ne sappiamo, e se tra un anno conterà ancora.</p><p>Le fonti sono documenti ufficiali, riviste scientifiche, agenzie internazionali, grandi testate e centri studi riconosciuti. Ognuna porta all\'articolo consultato, con il suo orientamento quando è noto: sinistra, neutrale, destra o fonte primaria. La barra conta solo le fonti consultate, senza percentuali.</p><p>Il «Punto cieco del giorno» è la storia con la copertura più sbilanciata.</p><p>Quello che non si sa è scritto in «Non sappiamo».</p><p>Le grafiche con la scritta «Schema» spiegano un fatto, non sono mappe né misure.</p>');

/* ---------- Condivisione ---------- */
const code=o=>E.data+(o?'_'+o.filo:'');
function share(o){
  const url=location.pathname.includes('/prova')?`${location.origin}${location.pathname}#${code(o)}`:`${BOT}?startapp=${code(o)}`,t=o?`${o.titolo}\n\n${o.fatto.join(' ')}\n\nPerché conta: ${o.conta||''}${o.per_te?'\n\nPer te: '+o.per_te.join(' '):''}`:`Notizie in 3 minuti, ${lunga(E.data)}\n\n`+E.da_raccontare.map(x=>'• '+x).join('\n');
  const link='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('\n'+t);
  buzz();if(inTg)return tg.openTelegramLink(link);
  if(navigator.share)return navigator.share({text:t,url}).catch(()=>{});
  location.href=link;
}

/* ---------- Comandi ---------- */
/* Il 3: tocco = entra o torna all'inizio, trascinamento laterale = manopola del tempo */
const T=$('three');let k=null,turned=false;
T.onpointerdown=e=>{turned=false;if(mode==='cover'){k=e.clientX;T.setPointerCapture(e.pointerId)}};
T.onpointermove=e=>{if(k!==null)T.style.setProperty('--r',clamp((e.clientX-k)/4,-35,35)+'deg')};
T.onpointerup=T.onpointercancel=e=>{if(k===null)return;const d=e.clientX-k;k=null;T.style.setProperty('--r','0deg');if(Math.abs(d)>12)turned=true;if(Math.abs(d)>40){buzz();pick(ORD[clamp(ORD.indexOf(m)+Math.sign(d),0,2)])}};
T.onclick=()=>{if(turned){turned=false;return}if(mode==='play'){buzz();home()}else if(E){buzz('medium');start()}else boot()};
$('modes').onclick=e=>{const x=e.target.dataset.m;if(x){buzz();pick(x)}};
$('again').onclick=$('esci').onclick=home;$('arch').onclick=archivio;$('how').onclick=metodo;$('f1').onclick=()=>{buzz('medium');pick('calma');start(0,'',true)};$('corso').onclick=()=>{buzz();panel(E.dossier?.length?'I grandi dossier':'Le storie che seguiamo',evoluzione(false))};$('copy').onclick=()=>share();$('send').onclick=()=>share(aperta);$('all').onclick=$('all2').onclick=elenco;$('extra').onclick=$('manifesto').onclick=scegli;$('manifesto').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();scegli(e)}};$('stampa').onclick=mandaManifesto;
$('pause').onclick=toggle;$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
$('more').onclick=open;$('src').onclick=()=>{open();if(!D[i]?.o.accordo)$('chi')?.scrollIntoView()};$('close').onclick=shut;$('shade').onclick=e=>{if(e.target===$('shade'))shut()};
$('body').onclick=e=>{const a=e.target.closest('a'),q=e.target.dataset.ed;
  if(a&&inTg){e.preventDefault();tg.openLink(a.href)}
  if(q){shut();boot(q)}else scegli(e)};
$('voice').onclick=()=>{voice=!voice;paused=false;ui();paint();sync()};
$('follow').onclick=()=>{const o=D[i].o;buzz();if(fili[o.filo])delete fili[o.filo];else fili[o.filo]=segui(o);save();ui();if(fili[o.filo])$('state').textContent=o.guardare.data?'Da guardare il '+giorno(o.guardare.data):'Lo ritrovi alla fine'};
try{if(inTg)tg.BackButton.onClick(()=>sheet?shut():home())}catch{}

/* Gesti sulla storia: tieni premuto = ferma, tocco = pausa, lato = cambia, su = approfondisci */
const st=$('stage');let g=null;
st.onpointerdown=e=>{if(e.button)return;g={x:e.clientX,y:e.clientY,t:performance.now()};st.setPointerCapture(e.pointerId);hold=true;if(m!=='calma'||voice)$('state').textContent='In pausa';sync()};
st.onpointerup=e=>{if(!g)return;const x=e.clientX-g.x,y=e.clientY-g.y,ms=performance.now()-g.t;g=null;hold=false;
  if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y))go(x<0?1:-1);
  else if(y<-50&&m!=='calma')open();
  else if(ms<250&&Math.hypot(x,y)<12)toggle();
  ui();sync()};
st.onpointercancel=()=>{g=null;hold=false;ui();sync()};
st.oncontextmenu=e=>e.preventDefault();

/* Linea del tempo: trascina, o passa sopra con il mouse */
const ln=$('line');
function scrub(e){const n=Math.max(0,fills.findLastIndex(b=>b.parentNode.getBoundingClientRect().left<=e.clientX)),r=fills[n].parentNode.getBoundingClientRect();
  hold=true;sync();const q=clamp((e.clientX-r.left)/r.width,0,.995),d=n-i;f=q;if(d){i=n;load(Math.sign(d))}else paint()}
const drop=()=>{if(hold&&!g){hold=false;ui();sync()}};
ln.onpointerdown=e=>{ln.setPointerCapture(e.pointerId);scrub(e)};
ln.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)scrub(e)};
ln.onpointerup=e=>{if(e.pointerType!=='mouse')drop()};ln.onpointerleave=ln.onpointercancel=drop;

addEventListener('keydown',e=>{
  if(e.key==='Escape')return sheet?shut():mode==='cover'?0:home();
  if(sheet||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key===' '&&!/BUTTON|^A$/.test(e.target.tagName)){e.preventDefault();if(mode==='play')toggle();else if(mode==='cover')start()}
  const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
  if(d)mode==='cover'?pick(ORD[clamp(ORD.indexOf(m)+d,0,2)]):go(d);
  if(e.key==='ArrowUp'&&mode==='play'){e.preventDefault();open()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play'&&(m!=='calma'||voice)){paused=true;ui();sync()}});

function tick(t){
  const dt=Math.min(.1,(t-last)/1000);last=t;
  if(running()){
    if(voice){if(tratto&&!tratto.car)f=Math.min(Math.max(f,tratto.fino-.001),f+dt*14/D[i].len)}
    else if(m==='calma')f=ieri?0:Math.min(1,f+dt/(D[i].o.grafica.tipo==='autore'?16:9));
    else f+=dt/D[i].dur;
    if(!voice&&m!=='calma'&&f>=1)go(1);else paint();
  }
  requestAnimationFrame(tick);
}

const integra=e=>{const T=x=>typeof x==='string'&&x,L=x=>Array.isArray(x)&&x.length&&x.every(T),ok=s=>T(s.filo)&&T(s.nome)&&T(s.titolo)&&L(s.fatto)&&Array.isArray(s.fonti);
  if(!T(e.data)||!T(e.apertura?.titolo)||!L(e.apertura.frasi)||!L(e.da_raccontare)||!e.storie?.length||!e.storie.every(s=>ok(s)&&(L(s.per_te)||L(s.forze))&&T(s.guardare?.testo))||![...(e.altre||[]),...(e.approfondimenti||[]),...(e.formula1||[])].every(ok))throw Error('campi mancanti');return e};
/* Avvio: ultima edizione, oppure quella e la storia indicate dal link (AAAA-MM-GG_filo) */
async function boot(q,filo){
  $('note').textContent='Carico l\'edizione...';
  try{
    INDICE=(await get('edizioni/indice.json')).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x)).sort().reverse();
    /* se l'edizione piu' recente e' rotta si usa la precedente: meglio ieri che niente */
    const st=get('edizioni/storia.json').then(x=>STORIA=x).catch(()=>{});
    let e=null;for(const d of [...(INDICE.includes(q)?[q]:[]),...INDICE]){try{e=integra(await get(`edizioni/${d}.json`));break}catch(x){console.error('Edizione '+d+' non valida',x)}}
    if(!e)throw Error('nessuna edizione valida');
    /* le storie dei fili seguiti che tornano passano in testa */
    const mine=o=>fili[o.filo]&&fili[o.filo].visto<e.data?0:1;
    S=perTema([...e.storie].sort((a,b)=>mine(a)-mine(b)));E=e;pista().forEach(o=>o.tema=F1);$('f1').hidden=!pista().length;$('corso').hidden=!(E.dossier||E.seguiti||[]).length;$('corso').textContent=E.dossier?.length?'Dossier':'Storie in corso';
    await Promise.race([st,new Promise(r=>setTimeout(r,1200))]);
    /* i confini si scaricano solo se oggi c'e' una mappa, e si preparano mentre il lettore e' sulla copertina */
    if(Grafiche.serveMappa(tutte()))Grafiche.carica(tutte()).then(()=>{if(mode==='play')paint();tutte().filter(o=>o.grafica?.gesto==='mappa').forEach((o,n)=>setTimeout(()=>Grafiche.draw(o,0),200+n*120))});
    /* senza grafica propria il motore prova a ricavarla dal testo, altrimenti mostra il nome in grande */
    tutte().forEach((o,n)=>o.grafica??={...(Grafiche.leggi(o)||{tipo:'titolo',nome:o.nome}),fondo:['nero','giallo','carta'][n%3],descrizione:o.titolo});home();
    const at=tutte().findIndex(o=>o.filo===filo);if(at>=0){pick('calma');start(0,filo)}else if(q==='formula1'&&pista().length){pick('calma');start(0,'',true)}
  }catch(err){console.error(err);E=null;$('note').textContent='Non riesco a caricare l\'edizione. Tocca il 3 per riprovare.'}
}
const [q,filo]=(tg?.initDataUnsafe?.start_param||location.hash.slice(1)).split('_');
pick('tre');bar(Y);boot(q,filo);requestAnimationFrame(tick);
}
