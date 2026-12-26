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

/* ---------- Grafiche: modelli disegnati da t (0..1), riempiti dai dati dell'edizione ---------- */
const P='#f5f1e8',K='#111',Y='#ffd400',O='#ff4d00',FONDI={nero:K,giallo:Y,arancio:O};
const txt=(x,y,t,c,a='start',z=15,w=700)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" style="font-size:${z}px;font-weight:${w}">${esc(t)}</text>`;
const big=(t,c)=>txt(20,62,t,c,'start',Math.min(54,620/Math.max(1,String(t??'').length)),900);
const sub=(t,c)=>t?txt(20,86,t,c,'start',Math.min(15,650/String(t).length)):'';
const burst=(x,y,r,c)=>[...Array(10)].map((_,i)=>{const a=i*.628,l=(i%2?22:38)*r;return `<path d="M${x+8*Math.cos(a)} ${y+8*Math.sin(a)}L${x+l*Math.cos(a)} ${y+l*Math.sin(a)}" stroke="${c}" stroke-width="6"/>`}).join('');
const num=(v,d)=>v.toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:d});
const dec=v=>(String(v).split('.')[1]||'').length;
const G={
 /* d dati, c colore del testo, a colore d'accento, bg fondo */
 apertura(t,d,c){return d.nomi.map((x,i)=>{const k=clamp(t*8-i*.8),h=d.nomi.length>6?58:80,r=h+10,X=20+i%3*122,Yy=(d.nomi.length>6?14:26)+(i/3|0)*r;return `<g opacity="${k}"><rect x="${X}" y="${Yy}" width="116" height="${h}" fill="${[O,Y,P,Y,P,O,P,O,Y][i%9]}"/>${txt(X+9,Yy+h-12,x,K,'start',Math.min(18,178/x.length))}</g>`}).join('')},
 titolo(t,d,c){const w=String(d.nome).split(' '),z=Math.min(70,600/Math.max(...w.map(x=>x.length)),190/w.length);return w.map((x,i)=>txt(20,(220-z*(w.length-1))/2+z*.35+i*z,x,c,'start',z*clamp(.9+t*2,0,1),900)).join('')},
 numero:(t,d,c)=>big(d.numero,c)+sub(d.testo,c)+`<rect x="20" y="120" width="${360*clamp(t/.3)}" height="14" fill="${c}"/>`,
 foto:(t,d)=>/^https:\/\//.test(d.url)?`<image href="${esc(d.url)}" x="0" y="0" width="400" height="220" preserveAspectRatio="xMidYMid slice"/>`:'',
 rotta(t,d,c,a){const k=clamp(t/.45),Q=q=>[330-250*q,104+44*q-22*Math.sin(q*3)],[x,y]=Q(k),fine=k>=1;let p='M330 104',n=d.numero;for(let i=1;i<=30*k;i++)p+='L'+Q(i/30);
  if(d.ora&&d.minuti){const[h,m]=d.ora.split(':').map(Number),z=h*60+m+Math.round(d.minuti*k);n=(fine?'circa ':'')+String((z/60|0)%24).padStart(2,'0')+':'+String(z%60).padStart(2,'0')}
  return `<path d="M300-300V520" stroke="${a}" stroke-width="2" stroke-dasharray="3 8"/>${txt(292,208,d.confine,a,'end')}${big(n,c)}<path d="${p}L${x} ${y}" fill="none" stroke="${d.fondo==='arancio'?K:O}" stroke-width="5"/>${fine?burst(x,y,clamp((t-.45)/.05),a)+txt(128,y+6,d.esito,c):`<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`}`},
 svolta(t,d,c){const e=clamp(t/.4)*640-200,a=[[-200,130],[270,130],[282,60],[294,178],[308,38],[322,186],[338,72],[352,156],[366,96],[380,130],[440,130]];let p='M-200 130';
  for(let i=1;i<a.length;i++){const[u,v]=a[i-1],[x,y]=a[i];if(e>=x)p+=`L${x} ${y}`;else{p+=`L${e} ${v+(y-v)*(e-u)/(x-u)}`;break}}
  const s=e<220?d.prima:d.dopo;return big(s[0],c)+sub(s[1],c)+(e>220?`<path d="M220 104V156" stroke="${c}" stroke-width="3"/>`:'')+`<path d="${p}" fill="none" stroke="${e>270&&d.fondo!=='arancio'?(d.fondo==='nero'?O:'#d93a00'):c}" stroke-width="7" stroke-linejoin="round"/>`+(e>300?txt(390,208,d.evento,c,'end'):'')},
 nave(t,d,c){const k=clamp(t/.3),x=70*(1-k),sea=d.fondo==='nero'?'#333':K;
  return big(d.numero,c)+sub(d.testo,c)+`<rect x="-400" y="172" width="1200" height="400" fill="${sea}"/><g transform="translate(${-x} 0)"><path d="M120 140H350L332 176H136Z" fill="${sea}"/><path d="M140 108h34v32h-34zM190 126h22v14h-22zM224 126h22v14h-22zM258 126h22v14h-22z" fill="${P}"/></g>`+(d.colpita?(k>=1?burst(300,132,clamp((t-.3)/.05),d.fondo==='giallo'?O:Y):`<path d="M${460-160*k} ${60+72*k}l26-12" stroke="${c}" stroke-width="6"/>`):'')+txt(390,208,d.luogo,P,'end')},
 stop(t,d,c,a){const k=clamp((t-.2)/.12),o=d.oggetto==='occhiali'?`<path d="M80 112h96l-8 62q-3 14-18 14h-42q-15 0-18-14zM224 112h96l-10 62q-3 14-18 14h-42q-15 0-18-14zM176 128q24-16 48 0M80 118L30 108M320 118l50-10"/>`:'<rect x="110" y="108" width="180" height="88"/>';
  return big(d.numero,c)+sub(d.testo,c)+`<g fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round">${o}</g><path d="M40 200L${40+320*k} ${200-96*k}" stroke="${d.fondo==='arancio'?P:O}" stroke-width="${k?12:0}"/>`},
 giorni(t,d,c){const n=d.giorni.length,w=(360-(n-1)*9)/n,h=Math.min(84,w);return big(d.numero,c)+sub(d.testo,c)+d.giorni.map((g,i)=>{const k=clamp(t*9-i*.7),x=20+i*(w+9);return `<rect x="${x}" y="108" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="4"/><rect x="${x}" y="${108+h*(1-k)}" width="${w}" height="${h*k}" fill="${c}"/>${txt(x+w/2,108+h*.66,g,k>.6?d.bg:c,'middle',h*.45,900)}`}).join('')},
 curva(t,d,c){const V=d.valori,R=d.riferimento,all=V.map(v=>v.v).concat(R?[R.v]:[]),lo=Math.min(...all),hi=Math.max(...all),y=v=>168-(v-lo)/(hi-lo||1)*121,X=i=>150+190*i/(V.length-1),q=clamp(t/.3)*(V.length-1),j=Math.min(V.length-2,q|0),e=q-j,v=V[j].v+(V[j+1].v-V[j].v)*e,x=X(j+e),D=Math.max(...V.map(z=>dec(z.v)));
  return (R?`<path d="M-300 ${y(R.v)}H700" stroke="${c}" stroke-width="2" stroke-dasharray="3 8"/>${txt(390,y(R.v)+(y(R.v)<60?-8:22),R.nome,c,'end')}`:'')+txt(20,62,num(v,D)+d.unita,c,'start',Math.min(54,190/(num(v,D)+d.unita).length*1.35),900)
  +`<path d="M${X(0)} ${y(V[0].v)}${V.slice(1,j+1).map((z,i)=>`L${X(i+1)} ${y(z.v)}`).join('')}L${x} ${y(v)}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/><circle cx="${X(0)}" cy="${y(V[0].v)}" r="8" fill="${c}"/><circle cx="${x}" cy="${y(v)}" r="12" fill="${P}" stroke="${c}" stroke-width="5"/>`
  +txt(X(0),y(V[0].v)+(y(V[0].v)>150?-18:30),`${V[0].nome} ${num(V[0].v,D)}${d.unita}`,c,'middle')+(q>=V.length-1?txt(340,y(v)+(y(v)>150?-22:34),V.at(-1).nome,c,'middle'):'')},
 confronto(t,d,c){const m=Math.max(...d.voci.map(v=>v.v)),h=Math.min(56,180/d.voci.length);return d.voci.map((v,i)=>{const k=clamp(t/.3-i*.15),y=20+i*h;return `<rect x="20" y="${y+20}" width="${Math.max(2,270*v.v/m*k)}" height="${h-28}" fill="${c}"/>${txt(20,y+13,v.nome,c)}${txt(28+270*v.v/m*k,y+h-13,num(v.v,dec(v.v))+d.unita,c,'start',19,900)}`}).join('')}
};
const draw=(o,t)=>{const d=o.grafica,bg=FONDI[d.fondo]||K,c=bg===K?P:K,a=bg===K?Y:K;
  try{return (G[d.tipo]||G.numero)(t,{...d,bg},c,a)+(d.schema?txt(20,d.tipo==='nave'?208:208,'Schema',bg===Y&&d.tipo!=='nave'?'#5b4c00':bg===O&&d.tipo!=='nave'?K:'#a9a497','start',13):'')}catch(e){console.error('Grafica non valida',d,e);return ''}};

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
const parti=(o,tutto)=>[['Cosa è cambiato',tutto?[o.cambiato]:[]],['',o.fatto],['Perché conta',[o.conta,tutto&&o.analisi]],['Per te',o.per_te||[]],['Cosa guardare',[o.guardare?.testo]],['Limiti',[o.limiti]]].map(([l,x])=>[l,x.filter(Boolean)]);
const story=o=>slide(o,(TOTALE-APERTURA)/S.length,parti(o,m==='calma'));

/* Orientamento delle fonti: solo conteggi di quelle consultate */
const VOCI=[['Sinistra','sin','sinistra','sinistra'],['Neutrale','neu','neutrale','neutrali'],['Destra','des','destra','destra'],['Fonte primaria','pri','primaria','primarie']];
const conta=o=>VOCI.map(([k,c,a,b])=>({c,n:o.fonti.filter(f=>f.orientamento===k).length,a,b})).filter(x=>x.n);
const biasTesto=o=>{const n=o.fonti.length;return `${n} ${n>1?'fonti':'fonte'}: ${conta(o).map(x=>`${x.n} ${x.n>1?x.b:x.a}`).join(', ')||'orientamento non noto'}`};
const biasBar=o=>`<span class="bias" aria-hidden="true">${conta(o).map(x=>`<u class="${x.c}" style="flex:${x.n}"></u>`).join('')}</span>`;
const apre=(titolo)=>({titolo,grafica:{tipo:'apertura',fondo:'nero',nomi:S.map(o=>o.nome),descrizione:'I temi di oggi: '+S.map(o=>o.nome).join(', ')}});
const SETS={breve:()=>[slide(apre('Le tre cose da sapere oggi'),30,E.da_raccontare.map(x=>['',[x]]))],tre:()=>[slide(apre(E.apertura.titolo),APERTURA,[['',E.apertura.frasi]]),...S.map(story)],calma:()=>tutte().map(story)};
const cifra=()=>({breve:'30',tre:'3',calma:E?String(tutte().length):'20'}[m]),UNIT={breve:'secondi',tre:'minuti',calma:'storie'},ORD=['breve','tre','calma'];

let m='tre',D=[],mode='cover',i=0,f=0,paused=false,hold=false,sheet=false,voice=false,words=[],fills=[],last=0;
const svg=document.querySelector('#pic svg'),running=()=>mode==='play'&&!paused&&!hold&&!sheet;

/* Voce: una frase alla volta, cosi la pausa riprende dall'inizio della frase */
const synth=window.speechSynthesis&&window.SpeechSynthesisUtterance?window.speechSynthesis:null;
let ticket=0,speaking=false,seg=0,dog=0,keep=null;
$('voice').hidden=!synth;
function hush(){ticket++;speaking=false;clearTimeout(dog);if(synth)synth.cancel()}
const segEnd=()=>D[i].c[seg+1]?.a??1;
function say(){
  const my=++ticket,c=D[i].c[seg];speaking=true;
  const u=keep=new SpeechSynthesisUtterance((c.l?c.l+'. ':'')+c.t);u.lang='it-IT';
  const v=synth.getVoices().find(v=>/^it/i.test(v.lang));if(v)u.voice=v;
  u.onstart=()=>{if(my===ticket)clearTimeout(dog)};
  u.onend=()=>{if(my!==ticket)return;f=segEnd();if(++seg<D[i].c.length)say();else{speaking=false;go(1)}};
  const fail=()=>{if(my!==ticket)return;voice=false;hush();ui();$('state').textContent='Voce non disponibile qui'};
  u.onerror=fail;clearTimeout(dog);dog=setTimeout(fail,3500);
  synth.speak(u);
}
function sync(){
  const want=voice&&running();
  if(want&&!speaking){seg=Math.max(0,D[i].c.findLastIndex(c=>c.a<=f+.0001));f=D[i].c[seg].a;say()}
  else if(!want&&speaking)hush();
}

function ui(){
  $('state').textContent=paused?'In pausa':'';
  $('pause').textContent=paused?'Riprendi':'Pausa';$('pause').hidden=m==='calma'&&!voice;
  $('voice').textContent=voice?'Voce attiva':'Ascolta';$('voice').setAttribute('aria-pressed',voice);
  $('three').setAttribute('aria-label',mode==='play'?(paused?'Riprendi':'Metti in pausa'):"Avvia l'edizione");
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
function load(dir){
  const s=D[i],o=s.o;hush();
  $('pic').style.background=FONDI[o.grafica.fondo]||K;svg.setAttribute('aria-label',o.grafica.descrizione||'');
  svg.setAttribute('preserveAspectRatio',o.grafica.tipo==='foto'?'xMidYMid slice':'xMidYMid meet');
  $('credit').textContent=o.grafica.credito||'';
  document.querySelector('#txt h2').textContent=o.titolo;
  let h='';s.c.forEach((c,k)=>{if(c.first)h+=(k?'</p>':'')+(c.l==='Per te'?'<p class="te">':'<p>')+(c.l?`<b>${c.l}</b> `:'');h+=c.t.split(' ').map(w=>`<i>${esc(w)}</i>`).join(' ')+' '});
  $('words').innerHTML=h+'</p>';$('src').innerHTML=o.fonti?biasBar(o)+`<span>${o.stato||o.limiti?esc(o.stato||'Approfondimento')+'. ':''}${esc(biasTesto(o))}</span>`:'';$('txt').scrollTop=0;
  words=[...$('words').querySelectorAll('i')];let n=0;words.forEach(w=>{w.at=n/s.len;n+=w.textContent.length+1});
  if(fili[o.filo]&&o.guardare){fili[o.filo]=segui(o);save()}
  const x=$('txt');x.style.setProperty('--d',dir);x.classList.remove('in');void x.offsetWidth;x.classList.add('in');
  svg.dataset.k='';ui();paint();
}
function paint(){
  const s=D[i],free=m==='calma'&&!voice,foto=s.o.grafica.tipo==='foto';
  if(!foto||!svg.dataset.k){svg.innerHTML=draw(s.o,calm?1:f);svg.dataset.k=1}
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
function start(at=0){
  if(!E)return;D=SETS[m]();i=at;f=0;paused=false;show('play');
  $('line').innerHTML=D.map(x=>`<span style="flex:${x.dur}"><b></b></span>`).join('');fills=[...document.querySelectorAll('#line b')];
  load(1);sync();
}
function home(){hush();voice=false;D=[];i=0;paused=false;show('cover');$('three').style.setProperty('--p',0);pick('tre');ui()}
function finish(){
  hush();buzz('medium');show('end');ui();$('three').style.setProperty('--p',1);
  $('take').innerHTML=E.da_raccontare.map(x=>`<li>${esc(x)}</li>`).join('');
  const by=(a,b)=>(a.data||'9')<(b.data||'9')?-1:1,mine=Object.values(fili).filter(x=>x?.testo).sort(by);
  const L=mine.length?mine:S.filter(o=>o.guardare.data).map(o=>({nome:o.nome,testo:o.guardare.testo,data:o.guardare.data})).sort(by).slice(0,3);
  $('th').textContent=mine.length?'I tuoi fili, in ordine di data':L.length?'Le prossime date':'';
  $('threads').innerHTML=L.map(x=>`<li><b>${esc(x.nome)}, ${x.data?giorno(x.data):'data da definire'}</b>${esc(x.testo)}</li>`).join('');
  $('extra').innerHTML=gruppo('Altre notizie',E.altre)+gruppo('Approfondimenti',E.approfondimenti);$('arch').hidden=INDICE.length<2;$('fin').scrollTop=0;
}
function go(d){
  if(mode!=='play')return;buzz();
  if(d<0&&(i===0||m!=='calma'&&f>.15)){f=0;load(-1)}
  else if(i+d>=D.length)return finish();
  else{i+=d;f=0;load(d)}
  sync();
}
function toggle(){if(m==='calma'&&!voice)return;paused=!paused;buzz();ui();sync()}

/* ---------- Pannello: approfondimento, archivio, metodo ---------- */
let back=null,aperta=null;
function panel(title,html,send){
  if(!sheet)back=document.activeElement;sheet=true;sync();$('st').textContent=title;$('body').innerHTML=html;$('send').hidden=!send;
  $('shade').hidden=false;$('sheet').scrollTop=0;$('close').focus({preventScroll:true});ui();
}
function shut(){if(!sheet)return;sheet=false;$('shade').hidden=true;back?.focus?.({preventScroll:true});ui();sync()}
const blocco=(t,x)=>x&&x.length?`<h3>${t}</h3>`+[].concat(x).map(p=>`<p>${esc(p)}</p>`).join(''):'';
/* Analisi completa: vale per storie, altre notizie e approfondimenti. I campi assenti non compaiono */
function analisi(o,intera){
  aperta=o;buzz();const B=E.blindspot?.filo===o.filo?E.blindspot.testo:'';
  panel(o.titolo,(o.stato?`<p class="tag">${esc(o.stato)}</p>`:'')+(intera?blocco('Cosa è successo',o.fatto):'')+blocco('Cosa è cambiato',o.cambiato)
   +blocco('Perché conta',[o.conta,o.analisi].filter(Boolean))
   +(o.sappiamo?`<div class="know"><p><b>Sappiamo</b>${esc(o.sappiamo)}</p><p><b>Non sappiamo</b>${esc(o.non_sappiamo)}</p></div>`:'')
   +blocco('Limiti',o.limiti)
   +(o.numeri?.length?`<h3>I numeri</h3><ul class="num">${o.numeri.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'')
   +blocco('Il contesto',o.dettagli)
   +`<h3>Chi lo racconta</h3>${biasBar(o)}<p>${esc(biasTesto(o))}.${o.verifica?' '+esc(o.verifica)+'.':''}</p>`+(B?`<p class="blind"><b>Punto cieco del giorno</b>${esc(B)}</p>`:'')
   +o.fonti.filter(x=>/^https?:\/\//.test(x.url)).map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener"><span>${esc(x.nome)}</span>${x.orientamento?`<small>${esc(x.orientamento)}</small>`:''}</a>`).join(''),true);
}
function open(){const o=D[i]?.o;if(mode==='play'&&!sheet&&o.filo)analisi(o)}
const tutte=()=>[...S,...(E.altre||[]),...(E.approfondimenti||[])];
const righe=L=>L.map(o=>`<button class="ed" data-filo="${esc(o.filo)}"><b>${esc(o.titolo)}</b><small>${biasBar(o)}${o.stato?esc(o.stato)+'. ':''}${esc(biasTesto(o))}</small></button>`).join('');
const gruppo=(t,L)=>L?.length?`<h3>${t}</h3>${righe(L)}`:'';
const elenco=()=>E&&panel("Tutta l'edizione",gruppo('Le storie di oggi',S)+gruppo('Altre notizie',E.altre)+gruppo('Approfondimenti',E.approfondimenti));
const scegli=e=>{const id=e.target.closest('[data-filo]')?.dataset.filo;if(id){analisi(tutte().find(o=>o.filo===id),true);return true}};
const archivio=()=>panel('Edizioni passate',INDICE.map(q=>`<button class="ed" data-ed="${esc(q)}">${esc(lunga(q))}</button>`).join(''));
const metodo=()=>panel('Come lavoriamo','<p>Una storia entra se ha un impatto concreto, è una novità reale e può cambiare qualcosa per chi legge.</p><p>Ogni fonte porta all\'articolo consultato, con il suo orientamento quando è noto: sinistra, neutrale, destra o fonte primaria. La barra conta solo le fonti consultate, senza percentuali.</p><p>Il «Punto cieco del giorno» è la storia con la copertura più sbilanciata.</p><p>Quello che non si sa è scritto in «Non sappiamo».</p><p>Le grafiche con la scritta «Schema» spiegano un fatto, non sono mappe né misure.</p>');

/* ---------- Condivisione ---------- */
const code=o=>E.data+(o?'_'+o.filo:'');
function share(o){
  const url=`${BOT}?startapp=${code(o)}`,t=o?`${o.titolo}\n\n${o.fatto.join(' ')}\n\nPerché conta: ${o.conta||''}${o.per_te?'\n\nPer te: '+o.per_te.join(' '):''}`:`Notizie in 3 minuti, ${lunga(E.data)}\n\n`+E.da_raccontare.map(x=>'• '+x).join('\n');
  const link='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('\n'+t);
  buzz();if(inTg)return tg.openTelegramLink(link);
  if(navigator.share)return navigator.share({text:t,url}).catch(()=>{});
  location.href=link;
}

/* ---------- Comandi ---------- */
/* Il 3: tocco = avvia o pausa, trascinamento laterale = manopola del tempo */
const T=$('three');let k=null,turned=false;
T.onpointerdown=e=>{turned=false;if(mode==='cover'){k=e.clientX;T.setPointerCapture(e.pointerId)}};
T.onpointermove=e=>{if(k!==null)T.style.setProperty('--r',clamp((e.clientX-k)/4,-35,35)+'deg')};
T.onpointerup=T.onpointercancel=e=>{if(k===null)return;const d=e.clientX-k;k=null;T.style.setProperty('--r','0deg');if(Math.abs(d)>12)turned=true;if(Math.abs(d)>40){buzz();pick(ORD[clamp(ORD.indexOf(m)+Math.sign(d),0,2)])}};
T.onclick=()=>{if(turned){turned=false;return}if(mode==='play')toggle();else if(E){buzz('medium');start()}else boot()};
$('modes').onclick=e=>{const x=e.target.dataset.m;if(x){buzz();pick(x)}};
$('again').onclick=home;$('arch').onclick=archivio;$('how').onclick=metodo;$('copy').onclick=()=>share();$('send').onclick=()=>share(aperta);$('all').onclick=$('all2').onclick=elenco;$('extra').onclick=scegli;
$('pause').onclick=toggle;$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
$('more').onclick=open;$('close').onclick=shut;$('shade').onclick=e=>{if(e.target===$('shade'))shut()};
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
  if(e.key==='Escape')return shut();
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
    if(voice)f=Math.min(segEnd()-.001,f+dt*14/D[i].len);
    else if(m==='calma')f=Math.min(1,f+dt/9);
    else f+=dt/D[i].dur;
    if(!voice&&m!=='calma'&&f>=1)go(1);else paint();
  }
  requestAnimationFrame(tick);
}

/* Avvio: ultima edizione, oppure quella e la storia indicate dal link (AAAA-MM-GG_filo) */
async function boot(q,filo){
  $('note').textContent='Carico l\'edizione...';
  try{
    INDICE=(await get('edizioni/indice.json')).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x)).sort().reverse();
    const e=await get(`edizioni/${INDICE.includes(q)?q:INDICE[0]}.json`);
    /* le storie dei fili seguiti che tornano passano in testa */
    const mine=o=>fili[o.filo]&&fili[o.filo].visto<e.data?0:1;
    S=[...e.storie].sort((a,b)=>mine(a)-mine(b));E=e;
    /* senza grafica propria, la notizia mostra il suo nome in grande */
    tutte().forEach((o,n)=>o.grafica??={tipo:'titolo',fondo:['nero','giallo','arancio'][n%3],nome:o.nome,descrizione:o.nome});home();
    const at=tutte().findIndex(o=>o.filo===filo);if(at>=0){pick('calma');start(at)}
  }catch(err){console.error(err);E=null;$('note').textContent='Non riesco a caricare l\'edizione. Tocca il 3 per riprovare.'}
}
const [q,filo]=(tg?.initDataUnsafe?.start_param||location.hash.slice(1)).split('_');
pick('tre');bar(Y);boot(q,filo);requestAnimationFrame(tick);
}
