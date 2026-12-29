/* Notizie in 3 minuti: tutte le grafiche. Le usa app.js e il foglio di prova grafiche.html */
const Grafiche=(()=>{
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- Grafiche: modelli disegnati da t (0..1), riempiti dai dati dell'edizione ---------- */
const P='#f5f1e8',K='#111',Y='#ffd400',O='#ff4d00',/* la legge: l'arancio e' SOLO cio' che cambia oggi. Per questo non e' mai un fondo: le vecchie edizioni passano a carta */
FONDI={nero:K,giallo:Y,carta:P,arancio:P};
const txt=(x,y,t,c,a='start',z=15,w=700)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" style="font-size:${z}px;font-weight:${w}">${esc(t)}</text>`;
const big=(t,c)=>txt(20,62,t,c,'start',Math.min(54,620/Math.max(1,String(t??'').length)),900);
const sub=(t,c)=>t?txt(20,86,t,c,'start',Math.min(15,650/String(t).length)):'';
const burst=(x,y,r,c)=>[...Array(10)].map((_,i)=>{const a=i*.628,l=(i%2?22:38)*r;return `<path d="M${x+8*Math.cos(a)} ${y+8*Math.sin(a)}L${x+l*Math.cos(a)} ${y+l*Math.sin(a)}" stroke="${c}" stroke-width="6"/>`}).join('');
const num=(v,d)=>v.toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:d});
const dec=v=>(String(v).split('.')[1]||'').length;
const G={
 /* d dati, c colore del testo, a colore d'accento, bg fondo */
 apertura(t,d,c){return d.nomi.map((x,i)=>{const k=clamp(t*8-i*.8),h=d.nomi.length>6?58:80,r=h+10,X=20+i%3*122,Yy=(d.nomi.length>6?14:26)+(i/3|0)*r;return `<g opacity="${k}"><rect x="${X}" y="${Yy}" width="116" height="${h}" fill="${i===0?O:[Y,P][(i+(i/3|0))%2]}"/>${txt(X+9,Yy+h-12,x,K,'start',Math.min(18,178/x.length))}</g>`}).join('')},
 titolo(t,d,c){const w=String(d.nome).split(' '),z=Math.min(70,600/Math.max(...w.map(x=>x.length)),190/w.length);return w.map((x,i)=>txt(20,(220-z*(w.length-1))/2+z*.35+i*z,x,c,'start',z*clamp(.9+t*2,0,1),900)).join('')},
 numero:(t,d,c)=>{const n=String(d.numero??''),z=Math.min(110,520/Math.max(1,n.length));return txt(20,110+z*.3,n,c,'start',z*clamp(.9+t*2,0,1),900)+txt(20,110+z*.52+22,d.testo||'',c,'start',Math.min(20,650/Math.max(1,String(d.testo||'').length)))},
 foto:(t,d)=>/^https:\/\//.test(d.url)?`<image href="${esc(d.url)}" x="0" y="0" width="400" height="220" preserveAspectRatio="xMidYMid slice"/>`:'',
 rotta(t,d,c,a){const k=clamp(t/.45),Q=q=>[330-250*q,104+44*q-22*Math.sin(q*3)],[x,y]=Q(k),fine=k>=1;let p='M330 104',n=d.numero;for(let i=1;i<=30*k;i++)p+='L'+Q(i/30);
  if(d.ora&&d.minuti){const[h,m]=d.ora.split(':').map(Number),z=h*60+m+Math.round(d.minuti*k);n=(fine?'circa ':'')+String((z/60|0)%24).padStart(2,'0')+':'+String(z%60).padStart(2,'0')}
  return `<path d="M300-300V520" stroke="${c}" stroke-width="2" stroke-dasharray="3 8"/>${txt(292,208,d.confine,c,'end')}${big(n,c)}<path d="${p}L${x} ${y}" fill="none" stroke="${O}" stroke-width="5"/>${fine?burst(x,y,clamp((t-.45)/.05),a)+txt(128,y+6,d.esito,c):`<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`}`},
 svolta(t,d,c){const e=clamp(t/.4)*640-200,a=[[-200,130],[270,130],[282,60],[294,178],[308,38],[322,186],[338,72],[352,156],[366,96],[380,130],[440,130]];let p='M-200 130';
  for(let i=1;i<a.length;i++){const[u,v]=a[i-1],[x,y]=a[i];if(e>=x)p+=`L${x} ${y}`;else{p+=`L${e} ${v+(y-v)*(e-u)/(x-u)}`;break}}
  const s=e<220?d.prima:d.dopo;return big(s[0],c)+sub(s[1],c)+(e>220?`<path d="M220 104V156" stroke="${c}" stroke-width="3"/>`:'')+`<path d="${p}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/>`+(e>270?`<path d="M270 130${p.split('L').slice(2).map(x=>'L'+x).join('')}" fill="none" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>`:'')+(e>300?txt(390,208,d.evento,c,'end'):'')},
 nave(t,d,c){const k=clamp(t/.3),x=70*(1-k),sea=d.fondo==='nero'?'#333':K;
  return big(d.numero,c)+sub(d.testo,c)+`<rect x="-400" y="172" width="1200" height="400" fill="${sea}"/><g transform="translate(${-x} 0)"><path d="M120 140H350L332 176H136Z" fill="${sea}"/><path d="M140 108h34v32h-34zM190 126h22v14h-22zM224 126h22v14h-22zM258 126h22v14h-22z" fill="${P}"/></g>`+(d.colpita?(k>=1?burst(300,132,clamp((t-.3)/.05),O):`<path d="M${460-160*k} ${60+72*k}l26-12" stroke="${c}" stroke-width="6"/>`):'')+txt(390,208,d.luogo,P,'end')},
 stop(t,d,c,a){const k=clamp((t-.2)/.12),o=d.oggetto==='occhiali'?`<path d="M80 112h96l-8 62q-3 14-18 14h-42q-15 0-18-14zM224 112h96l-10 62q-3 14-18 14h-42q-15 0-18-14zM176 128q24-16 48 0M80 118L30 108M320 118l50-10"/>`:'<rect x="110" y="108" width="180" height="88"/>';
  return big(d.numero,c)+sub(d.testo,c)+`<g fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round">${o}</g><path d="M40 200L${40+320*k} ${200-96*k}" stroke="${O}" stroke-width="${k?12:0}"/>`},
 giorni(t,d,c){const n=d.giorni.length,w=(360-(n-1)*9)/n,h=Math.min(84,w);return big(d.numero,c)+sub(d.testo,c)+d.giorni.map((g,i)=>{const k=clamp(t*9-i*.7),x=20+i*(w+9);return `<rect x="${x}" y="108" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="4"/><rect x="${x}" y="${108+h*(1-k)}" width="${w}" height="${h*k}" fill="${c}"/>${txt(x+w/2,108+h*.66,g,k>.6?d.bg:c,'middle',h*.45,900)}`}).join('')},
 curva(t,d,c){const V=d.valori,R=d.riferimento,all=V.map(v=>v.v).concat(R?[R.v]:[]),lo=Math.min(...all),hi=Math.max(...all),y=v=>168-(v-lo)/(hi-lo||1)*121,X=i=>150+190*i/(V.length-1),q=clamp(t/.3)*(V.length-1),j=Math.min(V.length-2,q|0),e=q-j,v=V[j].v+(V[j+1].v-V[j].v)*e,x=X(j+e),D=Math.max(...V.map(z=>dec(z.v)));
  return (R?`<path d="M-300 ${y(R.v)}H700" stroke="${c}" stroke-width="2" stroke-dasharray="3 8"/>${txt(390,y(R.v)+(y(R.v)<60?-8:22),R.nome,c,'end')}`:'')+txt(20,62,num(v,D)+d.unita,c,'start',Math.min(54,190/(num(v,D)+d.unita).length*1.35),900)
  +`<path d="M${X(0)} ${y(V[0].v)}${V.slice(1,j+1).map((z,i)=>`L${X(i+1)} ${y(z.v)}`).join('')}L${x} ${y(v)}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/><circle cx="${X(0)}" cy="${y(V[0].v)}" r="8" fill="${c}"/><circle cx="${x}" cy="${y(v)}" r="13" fill="${O}"/>`
  +txt(X(0),y(V[0].v)+(y(V[0].v)>150?-18:30),`${V[0].nome} ${num(V[0].v,D)}${d.unita}`,c,'middle')+(q>=V.length-1?txt(340,y(v)+(y(v)>150?-22:34),V.at(-1).nome,c,'middle'):'')},
 confronto(t,d,c){const m=Math.max(...d.voci.map(v=>v.v)),h=Math.min(56,180/d.voci.length);return d.voci.map((v,i)=>{const k=clamp(t/.3-i*.15),y=20+i*h;return `<rect x="20" y="${y+20}" width="${Math.max(2,270*v.v/m*k)}" height="${h-28}" fill="${c}"/>${txt(20,y+13,v.nome,c)}${txt(28+270*v.v/m*k,y+h-13,num(v.v,dec(v.v))+d.unita,c,'start',19,900)}`}).join('')}
};
/* ---------- Oggetti: ognuno sta in un riquadro 100x100 centrato su 0,0. c colore, b colore di fondo ---------- */
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,D=(d,f)=>`<path d="${d}" fill="${f}"/>`,L=(d,c,w=8)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const OGG={
 persona:(c)=>C(0,-28,19,c)+D('M-34 50V24a34 30 0 0 1 68 0V50Z',c),
 casa:(c,b)=>D('M-50 2L0-46L50 2H38V46H-38V2Z',c)+R(-10,14,20,32,b),
 istituzione:(c)=>D('M-50-18L0-48L50-18Z',c)+[-40,-15,10,30].map((x,i)=>R([-42,-19,5,28][i],-12,14,46,c)).join('')+R(-50,38,100,10,c),
 fabbrica:(c,b)=>D('M-50 46V-6L-22-24V-6L6-24V-6H18L22-48H36L40-6H50V46Z',c)+[-36,-10,16].map(x=>R(x,14,14,12,b)).join(''),
 documento:(c,b)=>D('M-36-50H16L36-30V50H-36Z',c)+D('M16-50V-30H36Z',b)+[-14,4,22].map(y=>R(-22,y,44,7,b)).join(''),
 pagina_vuota:(c,b)=>D('M-36-50H16L36-30V50H-36Z',c)+D('M16-50V-30H36Z',b),
 lucchetto:(c,b)=>L('M-20-6V-22a20 20 0 0 1 40 0V-6',c,10)+R(-34,-8,68,54,c)+C(0,14,8,b)+R(-3,14,6,18,b),
 porta:(c,b)=>R(-30,-50,60,100,c)+R(-21,-41,42,91,b),
 porta_chiusa:(c,b)=>R(-30,-50,60,100,c)+C(17,4,5,b),
 chip:(c,b)=>[-24,-8,8,24].map(p=>R(p-3,-50,6,100,c)+R(-50,p-3,100,6,c)).join('')+R(-36,-36,72,72,c)+R(-17,-17,34,34,b),
 razzo:(c,b)=>D('M0-50C16-36 16-20 16-10V36H-16V-10C-16-20-16-36 0-50Z',c)+D('M-16 14L-32 46H-16ZM16 14L32 46H16Z',c)+C(0,-14,6,b),
 fiamma:(c,b)=>D('M0-50C10-24 34-10 34 16A34 34 0 0 1-34 16C-34 0-22-6-18-22C-8-18-2-30 0-50Z',c)+D('M0 4C8 14 16 20 16 32A16 16 0 0 1-16 32C-16 22-6 16 0 4Z',b),
 satellite:(c)=>R(-13,-16,26,32,c)+R(-50,-12,32,24,c)+R(18,-12,32,24,c)+L('M-20 0H20',c,5)+L('M0 16V30M-10 34a10 6 0 0 1 20 0',c,5),
 aereo:(c)=>D('M50 0C50-6 40-8 28-8H10L-14-44H-26L-12-8H-32L-42-22H-50L-44 0L-50 22H-42L-32 8H-12L-26 44H-14L10 8H28C40 8 50 6 50 0Z',c),
 missile:(c)=>D('M50 0L30-9H-34L-48-24V24L-34 9H30Z',c),
 nave:(c,b)=>D('M-50 8H50L38 34H-38Z',c)+R(-34,-22,18,28,c)+[-8,10,28].map(x=>R(x,-6,14,12,c)).join('')+R(-30,-16,10,6,b),
 auto:(c,b)=>D('M-50 20V2L-34-2L-22-22H16L32-2L50 4V20Z',c)+C(-26,20,12,c)+C(28,20,12,c)+C(-26,20,5,b)+C(28,20,5,b)+D('M-20-4L-14-15H-2V-4ZM4-15H13L22-4H4Z',b),
 treno:(c,b)=>D('M-50 26V-24H20C40-24 50 6 50 26Z',c)+[-40,-20,0].map(x=>R(x,-12,14,14,b)).join('')+D('M20-12H28L38 2H20Z',b)+R(-50,32,100,5,c),
 occhiali:(c)=>L('M-46-16H-6L-10 12Q-12 20-20 20H-34Q-42 20-44 12ZM46-16H6L10 12Q12 20 20 20H34Q42 20 44 12ZM-6-8Q0-14 6-8',c,7),
 telefono:(c,b)=>`<rect x="-27" y="-50" width="54" height="100" rx="8" fill="${c}"/>`+R(-20,-38,40,70,b)+C(0,41,4,b),
 moneta:(c,b)=>C(0,0,48,c)+`<circle r="36" fill="none" stroke="${b}" stroke-width="5"/>`+R(-5,-20,10,40,b),
 banconota:(c,b)=>R(-50,-27,100,54,c)+C(0,0,15,b)+R(-42,-19,9,9,b)+R(33,10,9,9,b),
 barile:(c,b)=>D('M-32-46H32V46H-32Z',c)+[-22,0,22].map(y=>R(-32,y-3,64,6,b)).join(''),
 goccia:(c)=>D('M0-50C16-22 34-4 34 16A34 34 0 0 1-34 16C-34-4-16-22 0-50Z',c),
 scudo:(c)=>D('M0-50L42-34V0C42 26 22 42 0 50C-22 42-42 26-42 0V-34Z',c),
 bilancia:(c)=>L('M0-44V44M-24 46H24M-40-32H40',c,7)+D('M-54 6H-22A16 16 0 0 1-54 6ZM22 6H54A16 16 0 0 1 22 6Z',c)+L('M-38-32L-52 6M-38-32L-24 6M38-32L24 6M38-32L52 6',c,3),
 martelletto:(c)=>`<g transform="rotate(-35)">${R(-26,-34,52,26,c)+R(-34,-38,9,34,c)+R(25,-38,9,34,c)+R(-5,-8,10,56,c)}</g>`+R(-46,40,60,9,c),
 urna:(c,b)=>R(-42,-8,84,54,c)+R(-22,-2,44,6,b)+R(-15,-46,30,40,c),
 microfono:(c)=>`<rect x="-15" y="-50" width="30" height="56" rx="15" fill="${c}"/>`+L('M-28-12a28 28 0 0 0 56 0M0 16V44M-20 46H20',c,7),
 braccio:(c,b)=>R(-46,36,52,12,c)+L('M-20 38L-32-12L14-34',c,13)+C(-32,-12,11,c)+C(-32,-12,4,b)+L('M14-34V-18M2-4V-18H26V-4',c,7),
 cubo:(c,b)=>D('M0-46L42-22V24L0 48L-42 24V-22Z',c)+L('M-42-22L0 2L42-22M0 2V48',b,5),
 pianeta:(c)=>C(0,0,50,c),
 nuvola:(c)=>D('M-34 28A20 20 0 0 1-36-12A26 26 0 0 1 12-24A22 22 0 0 1 40 28Z',c),
 albero:(c)=>D('M0-50L32-8H18L40 26H-40L-18-8H-32Z',c)+R(-6,26,12,22,c),
 fulmine:(c)=>D('M10-50L-30 8H-4L-12 50L30-12H4Z',c),
 batteria:(c,b)=>R(-46,-26,84,52,c)+R(38,-11,10,22,c)+R(-38,-18,68,36,b)+R(-34,-14,24,28,c),
 occhio:(c,b)=>D('M-50 0Q0-52 50 0Q0 52-50 0Z',c)+C(0,0,19,b)+C(0,0,9,c),
 orologio:(c,b)=>C(0,0,48,c)+C(0,0,37,b)+L('M0-25V0L17 11',c,7),
 pillola:(c,b)=>`<g transform="rotate(-40)"><rect x="-48" y="-19" width="96" height="38" rx="19" fill="${c}"/>${R(-3,-19,6,38,b)}</g>`,
 provetta:(c,b)=>D('M-13-50H13V28A13 13 0 0 1-13 28Z',c)+R(-20,-50,40,8,c)+R(-7,-38,14,34,b),
 pallone:(c,b)=>C(0,0,46,c)+D('M0-18L17-6L11 15H-11L-17-6Z',b)+L('M0-18V-46M17-6L43-16M11 15L27 38M-11 15L-27 38M-17-6L-43-16',b,5),
 gru:(c)=>R(-30,-50,10,98,c)+R(-46,-38,96,8,c)+L('M36-32V-2',c,4)+R(24,-2,24,16,c)+R(-44,40,38,8,c),
 freccia:(c)=>D('M50 0L10-32V-12H-50V12H10V32Z',c),
 croce:(c)=>L('M-34-34L34 34M34-34L-34 34',c,16),
 spunta:(c)=>L('M-38 2L-10 30L40-30',c,16)
};
/* ---------- Scena: elementi con stato finale, stato iniziale ("da") e, se serve, uno successivo ("poi") ---------- */
const TINTE={carta:P,nero:K,giallo:Y,arancio:O,grigio:'#8d887c'},liscio=k=>k*k*(3-2*k),peso=k=>k>=1?1:1-Math.exp(-6.2*k)*Math.cos(7.5*k)*(1-k*k);
const BASE={x:200,y:110,misura:80,gira:0,opaco:1,largo:80,alto:80,accesi:0,traccia:1,livello:1,avanza:0};
let uid=0;
/* altezza reale della sagoma: cosi' "18%" riempie il 18% dell'oggetto, anche se e' basso e largo */
const alte={},altezza=h=>alte[h]??=(()=>{try{const x=document.createElementNS('http://www.w3.org/2000/svg','svg');x.style.cssText='position:absolute;visibility:hidden';x.innerHTML=`<g>${h}</g>`;document.body.append(x);const b=x.firstChild.getBBox();x.remove();return b.height?[b.y,b.y+b.height]:[-50,50]}catch{return[-50,50]}})();
function elemento(e,t,d,c){
  const v={...BASE,...e},[q0,q1]=e.quando||[0,.35],u0=clamp((t-q0)/(q1-q0||.01)),k=liscio(u0),kp=peso(u0);
  for(const n in e.da||{})if(n in BASE)v[n]=e.da[n]+(v[n]-e.da[n])*(/^(x|y|gira|misura)$/.test(n)&&!e.sobrio?kp:k);v.misura=Math.max(0,v.misura);
  if(e.poi){const[p0,p1]=e.quando_poi||[.4,.55],j=liscio(clamp((t-p0)/(p1-p0||.01)));for(const n in e.poi)if(n in BASE)v[n]+=(e.poi[n]-v[n])*j}
  if(e.avanza!=null&&e.punti&&e.cosa!=='linea'){const p=e.punti,u=clamp(v.avanza,0,1)*(p.length-1),i=Math.min(p.length-2,u|0),w=u-i;v.x=p[i][0]+(p[i+1][0]-p[i][0])*w;v.y=p[i][1]+(p[i+1][1]-p[i][1])*w}
  const col=TINTE[e.colore]||(/^#/.test(e.colore||'')?e.colore:c),b=TINTE[e.interno]||d.bg,s=v.misura/100;let h='';
  if(e.cosa==='testo')return `<text x="${v.x}" y="${v.y}" opacity="${v.opaco}" fill="${col}" text-anchor="${{sinistra:'start',centro:'middle',destra:'end'}[e.allinea]||'middle'}" style="font-size:${v.misura}px;font-weight:${v.misura>22?900:700}">${esc(e.testo)}</text>`;
  if(e.cosa==='lampo')return v.misura>1?`<g transform="translate(${v.x} ${v.y}) scale(${v.misura/76})">${burst(0,0,1,col)}</g>`:'';
  if(e.cosa==='linea')return `<path ${e.relativa?`transform="translate(${v.x} ${v.y})"`:''} d="M${(e.punti||[]).map(p=>p.map(Number).join(' ')).join('L')}" pathLength="1" ${v.traccia<1?`stroke-dasharray="${Math.max(0,v.traccia)} 1"`:e.tratteggio?'stroke-dasharray=".012 .02"':''} opacity="${v.opaco}" fill="none" stroke="${col}" stroke-width="${+e.spessore||6}" stroke-linejoin="round"/>`;
  /* tanti segni uguali che si accendono o si spengono in ordine: [x, y, lato] */
  if(e.cosa==='punti'){const n=Math.round(v.accesi),sp=TINTE[e.spenti]||e.spenti;return `<g opacity="${v.opaco}">${e.segni.map(([x,y,m],i)=>{const f=i<n?col:sp;return e.quadri?`<rect x="${x-m*.36}" y="${y-m/2}" width="${m*.72}" height="${m}" fill="${f}"/>`:`<circle cx="${x}" cy="${y}" r="${m/2}" fill="${f}"/>`}).join('')}</g>`}
  if(e.cosa==='griglia'){const r=e.righe||1,q=e.colonne||10,p=e.passo||18,n=Math.round(v.accesi),W=e.oggetto?.d?`<path d="${e.oggetto.d}" fill="${col}"/>`:OGG[e.oggetto]?OGG[e.oggetto](col,b):'';
    for(let i=0;i<(e.totale||r*q);i++){const X=(i%q-(q-1)/2)*p,Z=((i/q|0)-(r-1)/2)*p,z=p*.78;h+=W?`<g opacity="${i<n?1:.22}" transform="translate(${X} ${Z}) scale(${z/100})">${W}</g>`:`<rect x="${X-z/2}" y="${Z-z/2}" width="${z}" height="${z}" fill="${i<n?col:e.resto&&n>=Math.round(e.accesi)?e.resto:'none'}" stroke="${i>=n&&e.resto&&n>=Math.round(e.accesi)?e.resto:col}" stroke-width="2"/>`}
    return `<g transform="translate(${v.x} ${v.y})" opacity="${v.opaco}">${h}</g>`}
  const f=e.vuoto?`fill="none" stroke="${col}" stroke-width="${(+e.spessore||5)}"`:`fill="${col}"`;
  if(e.cosa==='cerchio')h=`<circle r="${v.misura/2}" ${f}/>`;
  else if(e.cosa==='rettangolo')h=`<rect x="${-v.largo/2}" y="${-v.alto/2}" width="${v.largo}" height="${v.alto}" ${f}/>`;
  else if(e.cosa==='tracciato')h=/^[MLHVCSQTAZmlhvcsqtaz0-9 ,.\-]+$/.test(e.d||'')?`<path transform="scale(${s})" d="${e.d}" ${f}/>`:'';
  else if(OGG[e.cosa])h=`<g transform="scale(${s*(e.specchio?-1:1)} ${s})">${OGG[e.cosa](col,b)}</g>`;
  /* mezza sagoma o riempimento: ritaglio in unita dell'oggetto */
  if(e.meta||e.livello!=null){const id='r'+(++uid),q=v.misura/2*1.1,k=e.meta?`M0 ${-q}L${q*.16} ${-q*.5}L${-q*.12} ${-q*.1}L${q*.14} ${q*.35}L0 ${q}${e.meta==='sx'?`H${-q}V${-q}Z`:`H${q}V${-q}Z`}`:(()=>{const[y0,y1]=altezza(e.cosa==='tracciato'?`<path d="${e.d}"/>`:OGG[e.cosa]?.('#000','#fff')||'');return `M${-q} ${q}H${q}V${(y1-(y1-y0)*v.livello)*s}H${-q}Z`})();
    h=`<clipPath id="${id}"><path d="${k}"/></clipPath><g clip-path="url(#${id})">${h}</g>`}
  return `<g transform="translate(${v.x} ${v.y}) rotate(${v.gira})" opacity="${v.opaco}">${h}</g>`;
}
G.scena=(t,d,c)=>(d.elementi||[]).map(e=>elemento(e,t,d,c)).join('')+(d.numero?big(d.numero,c)+sub(d.testo,c):'');

/* ---------- Mappe: confini veri da mondo.json, caricato solo se una notizia ne ha bisogno ----------
   grafica: {gesto:'mappa', paesi:[accesi], punto:{nome,lon,lat}, confine:[A,B], percorso:[[lon,lat],...], vicini:[solo nome], centro:[lon,lat], largo: chilometri} */
let mondo=null,attesa=null;
const carica=()=>attesa??=fetch('mondo.json').then(r=>{if(!r.ok)throw Error('mappa assente');return r.json()}).then(m=>{
  const A=m.archi.map(a=>{let x=0,y=0,r=[];for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];r.push([x/m.q,y/m.q])}return r}),lato=i=>i<0?[...A[~i]].reverse():A[i];
  mondo={lato,paesi:m.paesi,anelli:Object.fromEntries(Object.entries(m.paesi).map(([n,L])=>[n,L.map(R=>srotola(R.flatMap((i,k)=>k?lato(i).slice(1):lato(i))))]))}}).catch(e=>{attesa=null;console.error(e)});
/* chi attraversa il meridiano 180 (Russia, Figi) resta un pezzo solo */
const srotola=r=>{let g=0;return r.map((q,i)=>{if(i){const s=q[0]-r[i-1][0];if(s>180)g-=360;else if(s<-180)g+=360}return g?[q[0]+g,q[1]]:q})};
const serveMappa=L=>L.some(o=>o.grafica?.gesto==='mappa');
const nelPoligono=(S,x,y)=>{let n=false;for(const r of S)for(let i=1;i<r.length;i++){const[a,b]=r[i-1],[c,e]=r[i];if((b>y)!==(e>y)&&x<(c-a)*(y-b)/(e-b)+a)n=!n}return n};
function mappa(d,c,buio){
  const giallo=d.bg===Y,terra=buio?'#3a3833':giallo?'#dcb600':'#d8d2c4',acceso=c,mare=d.bg,p=d.punto,tutti=[...(p?[[p.lon,p.lat]]:[]),...(d.percorso||[])];
  const cen=d.centro||(tutti.length?[tutti.reduce((s,q)=>s+q[0],0)/tutti.length,tutti.reduce((s,q)=>s+q[1],0)/tutti.length]:(()=>{const r=mondo.anelli[(d.paesi||d.confine)[0]][0],X=r.map(q=>q[0]),V=r.map(q=>q[1]);return[(Math.min(...X)+Math.max(...X))/2,(Math.min(...V)+Math.max(...V))/2]})());
  const k=400*111.32/(d.largo||1500),cs=Math.cos(cen[1]*Math.PI/180),px=([a,b],g=0)=>[200+(a+g-cen[0])*cs*k,110-(b-cen[1])*k],giro=([a])=>a-cen[0]>180?-360:a-cen[0]<-180?360:0;
  /* solo quello che si vede, e senza punti piu' vicini di mezzo pixel */
  const S={},zona=(x,y)=>(x<-260?1:x>660?2:0)+(y<-320?3:y>540?6:0),filo=(r,g)=>{const q=[];let X=1e9,Z=1e9,f=0,fuori=0;r.forEach((a,i)=>{const[x,y]=px(a,g),h=zona(x,y);if(h&&h===f){if(fuori++)q[q.length-1]=[x,y];else q.push([x,y]);X=x;Z=y;return}if(h!==f||Math.abs(x-X)+Math.abs(y-Z)>1.3||i===r.length-1){q.push([x,y]);X=x;Z=y;f=h;fuori=0}});return q},path=(q,z='Z')=>'M'+q.map(a=>a[0].toFixed(1)+' '+a[1].toFixed(1)).join('L')+z;
  for(const n in mondo.anelli)for(const r of mondo.anelli[n])for(const g of[-360,0,360]){const q=filo(r,g);let a=1e9,b=-1e9,e=1e9,f=-1e9;for(const[x,y]of q){a=Math.min(a,x);b=Math.max(b,x);e=Math.min(e,y);f=Math.max(f,y)}if(b>-260&&a<660&&f>-320&&e<540)(S[n]??=[]).push(q)}
  const su=new Set([...(d.paesi||[]),...(d.confine||[]).slice(0,1)]),disegna=(n,f)=>`<path d="${S[n].map(q=>path(q)).join('')}" fill="${f}" stroke="${mare}" stroke-width="1.6" stroke-linejoin="round" fill-rule="evenodd"/>`;
  let base='',luce='',scritte='';for(const n in S)if(su.has(n))luce+=disegna(n,acceso);else base+=disegna(n,terra);
  /* scritte: scatole che non si toccano. Il nome sta dentro il Paese, piu' grande che puo'; se non entra va in mare, accanto */
  const P0=p&&px([p.lon,p.lat],giro([p.lon])),pieni=[],urta=B=>pieni.some(Q=>B[0]<Q[2]&&B[2]>Q[0]&&B[1]<Q[3]&&B[3]>Q[1]),scatola=(x,y,w,z)=>[x-w/2-5,y-z*.6,x+w/2+5,y+z*.6];
  if(P0){const w=String(p.nome).length*10+20,dx=d.verso==='sinistra'||P0[0]+w+26>394?-1:1;pieni.push([P0[0]-20,P0[1]-20,P0[0]+20,P0[1]+20],dx>0?[P0[0],P0[1]-19,P0[0]+w+26,P0[1]+19]:[P0[0]-w-26,P0[1]-19,P0[0],P0[1]+19]);p.dx=dx;p.w=w}
  if(d.numero)pieni.push([-9,-9,Math.max(String(d.numero).length*33,String(d.testo||'').length*8)+40,104]);
  /* per cercare il posto ai nomi bastano i contorni in vista, alleggeriti */
  const V={},I={};for(const n in S){V[n]=S[n].filter(q=>{let a=1e9,b=-1e9,e=1e9,f=-1e9;for(const[x,y]of q){a=Math.min(a,x);b=Math.max(b,x);e=Math.min(e,y);f=Math.max(f,y)}return b>0&&a<400&&f>0&&e<220}).map(q=>q.filter((z,i)=>i%3===0||i===q.length-1));I[n]=V[n].flat().filter(([x,y])=>x>-20&&x<420&&y>-20&&y<240)}
  const occupa=(x,y)=>Object.values(V).some(L=>nelPoligono(L,x,y));
  for(const n of new Set([...(d.paesi||[]),...(d.confine||[]),...(d.vicini||[])])){if(!V[n]?.length)continue;const si=su.has(n);let v=null;
    for(const z of si?[30,26,22,19,16,14,13]:[19,17,15,13]){const w=n.length*z*.57;let best=-1;
      for(let x=14+w/2;x<=386-w/2;x+=9)for(let y=16;y<=206;y+=8){const L=w/2+(z>16?4:0),H=z*.5+(z>16?2:-1);if(![-1,1,-.8,-.6,-.4,-.2,0,.2,.4,.6,.8].every(k=>nelPoligono(V[n],x+k*L,y-H)&&nelPoligono(V[n],x+k*L,y+H)))continue;if(urta(scatola(x,y,w,z)))continue;let m=Math.min(x-w/2,400-x-w/2,y,220-y,46);for(const[a,b]of I[n]){const h=Math.hypot(Math.max(0,Math.abs(a-x)-w/2),Math.max(0,Math.abs(b-y)-z*.4));if(h<m)m=h}if(m>best){best=m;v=[x,y,z,w,si?mare:null]}}
      if(v)break}
    if(!v){const z=si?19:14,w=n.length*z*.57;let best=1e9;for(let x=12+w/2;x<=388-w/2;x+=9)for(let y=16;y<=206;y+=9){if(urta(scatola(x,y,w,z))||[-.5,0,.5].some(k=>occupa(x+k*w,y-z*.4)||occupa(x+k*w,y+z*.4)))continue;let m=1e9;for(const[a,b]of I[n])m=Math.min(m,Math.hypot(Math.max(0,Math.abs(a-x)-w/2),b-y));if(m<best&&m<(si?44:30)){best=m;v=[x,y,z,w,si?c:null]}}}
    if(!v)continue;pieni.push(scatola(v[0],v[1],v[3],v[2]));scritte+=txt(v[0],v[1]+v[2]*.35,n,v[4]||(buio?'#b9b3a7':'#4a4639'),'middle',v[2],si?900:700)}
  let conf='';if(d.confine){const[a,b]=d.confine.map(n=>new Set(mondo.paesi[n].flat().map(i=>i<0?~i:i)));for(const i of a)if(b.has(i)){const r=mondo.lato(i);for(const g of[-360,0,360]){const q=filo(r,g);if(q.some(([x,y])=>x>-260&&x<660&&y>-320&&y<540))conf+=path(q,'')}}}
  const via=(d.percorso||[]).map(q=>px(q,giro(q)));
  return t=>{const a=liscio(clamp(t/.24)),b=liscio(clamp((t-.14)/.24)),e=d.tono==='sobrio'?b:peso(clamp((t-.24)/.2)),O0=P0||via.at(-1)||[200,110],z=1+.3*(1-a);
    return `<g transform="translate(${O0[0]} ${O0[1]}) scale(${z}) translate(${-O0[0]} ${-O0[1]})">${base}<g opacity="${.25+.75*a}">${luce}</g>${conf?`<path d="${conf}" fill="none" stroke="${O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="${b}"/>`:''}</g><g opacity="${b}">${scritte}</g>`
     +(via.length>1?`<path d="${path(via,'')}" pathLength="1" stroke-dasharray="${b} 1" fill="none" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>`:'')
     +(P0&&e>.02?`<g transform="translate(${P0[0]} ${P0[1]}) scale(${Math.max(0,e)})"><circle r="15" fill="none" stroke="${O}" stroke-width="4"/><circle r="6" fill="${O}"/><rect x="${p.dx>0?22:-22-p.w}" y="-14" width="${p.w}" height="28" fill="${O}"/>${txt(p.dx>0?31:-31,6,p.nome,K,p.dx>0?'start':'end',17,900)}</g>`:'')
     +(d.numero?`<rect x="-400" y="-400" width="${400+Math.max(String(d.numero).length*33,String(d.testo||'').length*8)+36}" height="500" fill="${mare}"/>`+big(d.numero,c)+sub(d.testo,c):'')};
}

/* ---------- Motore: dal significato alla scena ----------
   L'edizione dice CHE COSA SUCCEDE (gesto), A CHI (chi, con) e con QUALI NUMERI.
   Ogni gesto compone una scena: spazio, scala, quantita, direzione e tempi derivano dai dati.
   Lo stesso contenuto da sempre la stessa immagine, contenuti diversi danno varianti diverse. */
const SINONIMI={nave:'petroliera|traghetto|barca|porto|mercantile|cargo|marina',istituzione:'governo|parlamento|tribunale|corte|banca|ministero|senato|commissione|congresso|museo|universit',documento:'legge|accordo|contratto|trattato|report|rapporto|sentenza|norma|decreto|bilancio|firma',pagina_vuota:'bozza',fabbrica:'stabiliment|industria|impianto|produzione',casa:'affitt|mutu|abitazion|immobil|quartiere',persona:'lavorator|dipendent|cittadin|student|pazient|abitant|migrant|person|candidat|medic|insegnant',chip:'semicondutt|processor|nvidia|tsmc|calcolo',razzo:'starship|lancio spaziale|spacex|vettore',satellite:'orbita|starlink|galileo',missile:'drone|attacco aereo|razzi',aereo:'volo|voli|aeroport|compagnia aerea|caccia',auto:'automobil|veicol|guida autonoma|traffico',treno:'ferrovi|metro|sciopero dei treni',telefono:'smartphone|app|social|iphone',moneta:'euro(?![a-z])|dollar|prezz|inflazion|tassi|yen|costo|costi|stipend|salari|multa|penal',banconota:'miliardi|milioni di euro|investiment|finanziament|debito',barile:'petrolio|greggio|brent|opec',goccia:'acqua|siccit|pioggia|alluvion|fiume|inquinament',fiamma:'incendi|gas|calor|caldo',albero:'foresta|bosco|clima|natura|piant',fulmine:'energia|elettric|blackout|corrente',batteria:'accumul|ricarica',scudo:'difesa|sicurezza|protezion|nato',lucchetto:'cyber|hacker|password|privacy|dati personali',bilancia:'giustizia|equilibrio|equit',martelletto:'giudic|condann|process|sentenz',urna:'elezion|voto|voti|referendum|sondaggi',microfono:'discorso|intervista|podcast|concerto|cantant|musica',braccio:'robot|automazion',pianeta:'terra|mondo|globale|luna|marte',nuvola:'cloud|meteo|temporal|emission',occhio:'sorveglian|telecamer|controllo|spia',occhiali:'visore|smart glasses',orologio:'scadenza|ritardo|ore|attesa',pillola:'farmac|medicin|vaccin|cura|terapia',provetta:'ricerca|laborator|scienziat|scopert|esperiment|studio',pallone:'calcio|partita|campionato|mondiali|squadra',gru:'cantier|costruzion|ponte|infrastruttur',cubo:'pacco|merci|dazi|export|import|magazzin',porta:'accesso|ingresso|confine|frontier'};
const SIN=Object.entries(SINONIMI).map(([k,v])=>[k,new RegExp('(^|[^a-zà-ù])('+k.replace('_',' ')+'|'+v+')','i')]);
const oggettoPer=t=>OGG[t]?t:(SIN.find(([,r])=>r.test(t||''))||[])[0];
const seme=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const fmt=(v,u='')=>(Math.abs(v)>=1e4||Number.isInteger(v)?v.toLocaleString('it-IT',{useGrouping:'always'}):num(v,dec(v)))+(/^[a-zà-ú]/i.test(u)?' ':'')+u;
/* un protagonista: oggetto del catalogo, sinonimo, oppure {d:'tracciato'} disegnato per la notizia */
const ente=(x,p)=>x&&x.d?{cosa:'tracciato',d:x.d,...p}:oggettoPer(x)?{cosa:oggettoPer(x),...p}:{cosa:'cerchio',...p,misura:(p.misura||80)*.8};
/* celle piu grandi possibile, ma a parita quasi di misura vincono le righe complete */
const griglia=(n,A)=>{let b={v:0};for(let q=1;q<=n;q++){const r=Math.ceil(n/q),p=Math.min(A.w/q,A.h/r),v=p*(n%q?1:1.22);if(v>b.v+.01)b={p,q,r,v}}return b};
/* A spazio libero, z tinte (c forte, a accento, g tenue), r caso ripetibile, et etichetta sotto un punto */
const GESTI={
 mappa(d,A,r,z){return []},
 /* ----- composizioni a tutto campo: occupano la scena da bordo a bordo e mettono da sole numero e nomi ----- */
 taglia(d,A,r,z){const y=132,n=(t,x,a)=>({cosa:'testo',testo:t,x,y:96,misura:Math.min(40,300/Math.max(5,t.length)),allinea:a,colore:z.c}),q=[.16,.3];
  return [{cosa:'linea',punti:[[-400,y],[148,y]],spessore:20,colore:z.c},{cosa:'linea',punti:[[252,y],[800,y]],spessore:20,colore:z.c},{cosa:'linea',punti:[[148,y],[252,y]],spessore:20,colore:z.c,opaco:0,da:{opaco:1},quando:[.12,.18]},
   ...[1,-1].map(v=>({cosa:'linea',relativa:true,x:v>0?146:254,y:y,punti:[[0,2],[v*36,30]],spessore:20,colore:z.a,opaco:1,da:{opaco:0},quando:q})),n(d.nome_chi||'',20,'sinistra'),n(d.nome_con||'',380,'destra')]},
 muro(d,A,r,z){const x0=222,m=170;return [ente(d.chi,{x:x0-m*.52,y:128,misura:m,colore:z.a,da:{x:-m},quando:[.04,.3]}),{cosa:'rettangolo',x:x0+300,y:110,largo:600,alto:900,colore:z.c},
   {cosa:'testo',testo:d.nome_con||'',x:x0+20,y:52,misura:Math.min(30,230/Math.max(5,(d.nome_con||'').length)),allinea:'sinistra',colore:z.nsua},{cosa:'testo',testo:String(d.numero||''),x:x0+18,y:142,misura:Math.min(92,250/Math.max(1,String(d.numero||'').length)),allinea:'sinistra',colore:z.nsua},{cosa:'testo',testo:d.testo||'',x:x0+20,y:168,misura:16,allinea:'sinistra',colore:z.nsua}]},
 emiciclo(d,A,r,z){const R1=186,R0=86,cx=200,cy=208,su=d.su,F=Math.max(3,Math.round(Math.sqrt(su)/2.1)),ra=[...Array(F)].map((_,i)=>R0+(R1-R0)*i/(F-1)),T=ra.reduce((a,b)=>a+b),segni=[];let resta=su;
  ra.forEach((q,i)=>{const n=i===F-1?resta:Math.round(su*q/T);resta-=n;for(let j=0;j<n;j++){const a=Math.PI*(1-j/(n-1));segni.push([cx+q*Math.cos(a),cy-q*Math.sin(a),(R1-R0)/(F-1)*.74,a])}});segni.sort((a,b)=>b[3]-a[3]||b[2]-a[2]);
  return [{cosa:'punti',segni,accesi:d.n,colore:z.a,spenti:z.g,da:{accesi:0},quando:[.04,.4]},{cosa:'linea',punti:[[cx,cy-R0+14],[cx,cy-R1-14]],spessore:4,colore:z.c},{cosa:'testo',testo:String(d.numero??d.n),x:cx,y:cy-16,misura:52,colore:z.c},{cosa:'testo',testo:d.testo||'',x:cx,y:cy+5,misura:14,colore:z.c}]},
 spegne(d,A,r,z){const el=[],segni=[];let x=-160;while(x<560){const w=44+r()*34|0,h=(64+r()*78)*(x<150&&x>-40?.62:1)|0,q=Math.max(2,w/17|0),f=h/19|0;el.push({cosa:'rettangolo',x:x+w/2,y:220-h/2+150,largo:w-3,alto:h+300,colore:z.palazzo});for(let i=0;i<q;i++)for(let j=0;j<f;j++)segni.push([x+w*(i+.5)/q,220-h+13+j*19,11,r()]);x+=w}
  segni.sort((a,b)=>a[3]-b[3]);return [...el,{cosa:'punti',quadri:true,segni,accesi:Math.round(segni.length*(d.resta??.08)),colore:'giallo',spenti:z.buia,da:{accesi:segni.length},quando:[.1,.42]}]},
 pila(d,A,r,z){const n=clamp(d.n,2,14),k=d.nuovi||1,m=104,x0=62,p=(338-x0)/(n-1),y=158;return [...Array(n)].flatMap((_,i)=>{const e={x:x0+p*i,y,da:i<n-k?{}:{y:-90},quando:[.08,.32]};return [{cosa:'cerchio',misura:m+9,colore:z.nome,...e},ente(d.chi,{misura:m,colore:i<n-k?z.c:z.a,...e})]})},
 quota(d,A,r,z){const g=griglia(d.su,A),og=d.su<=40&&d.chi&&(d.chi.d?d.chi:oggettoPer(d.chi));return [{cosa:'griglia',x:A.x+A.w/2,y:A.y+A.h/2,colonne:g.q,righe:g.r,passo:g.p,totale:d.su,accesi:d.n,oggetto:og||undefined,colore:d.resto?z.c:z.a,resto:d.resto?z.a:undefined,da:{accesi:d.perde?d.su:0},quando:[.04,.36]}]},
 cresce(d,A,r,z,et){const k=d.a/d.da,su=k>=1,m=su?k:1/k;
  if(m>12){const n=Math.min(120,Math.round(m)),w=A.w*.2,B={x:A.x+w+18,y:A.y,w:A.w-w-18,h:A.h},g=griglia(n,B),one=Math.min(w,g.p),uno={cosa:'rettangolo',x:A.x+w/2,y:A.y+A.h/2,largo:one*.78,alto:one*.78,colore:z.c},tanti={cosa:'griglia',x:B.x+B.w/2,y:B.y+B.h/2,colonne:g.q,righe:g.r,passo:g.p,totale:n,accesi:su?n:0,colore:z.a,da:{accesi:su?0:n},quando:[.08,.4]};return [uno,tanti]}
  const h=A.h*.94,big=Math.min(h,A.w*.46),min=big*Math.sqrt(1/m),[p,q]=su?[min,big]:[big,min],y0=A.y+A.h*.97;
  if(su||d.valori)return [ente(d.chi,{x:A.x+A.w*.26,y:y0-p/2,misura:p,colore:z.g}),ente(d.chi,{x:A.x+A.w*.72,y:y0-q/2,misura:q,colore:z.a,da:{misura:p,y:y0-p/2,x:A.x+A.w*.26},quando:[.06,.34]}),...(d.valori?[et(fmt(d.da,d.unita),A.x+A.w*.26,y0+16),et(fmt(d.a,d.unita),A.x+A.w*.72,y0+16)]:[])];
  const x=A.x+A.w/2,y=A.y+A.h/2;return [ente(d.chi,{x,y,misura:q,colore:z.a,da:{misura:p},quando:[.06,.34]}),{...ente(d.chi,{x,y,misura:p}),colore:z.c,opaco:.22}]},
 livello(d,A,r,z){const s=Math.min(A.h,A.w*.8),x=A.x+A.w/2,y=A.y+A.h/2,M=d.su||100;return [ente(d.chi,{x,y,misura:s,colore:z.g,opaco:.45}),ente(d.chi,{x,y,misura:s,colore:z.a,livello:d.a/M,da:{livello:d.da/M},quando:[.05,.38]})]},
 supera(d,A,r,z,et){const L=A.y+A.h*.5,k=clamp((d.valore-d.limite)/Math.abs(d.limite||1)*1.6,-.8,.8)||.3,s=A.h*.46,x=A.x+A.w*(.4+r()*.2),y=L-(k>0?s*.56+k*A.h*.06:-s*.56+k*A.h*.06);return [{cosa:'linea',punti:[[-300,L],[700,L]],spessore:4,tratteggio:true,colore:z.c},ente(d.chi,{x,y,misura:s,colore:z.a,da:{y:k>0?A.y+A.h+s:A.y-s},quando:[.05,.35]}),et(d.nome_limite||'Limite '+fmt(d.limite,d.unita),A.x+A.w-46,L+(k>0?20:-9))]},
 blocca(d,A,r,z){const v=r()<.5?1:-1,x=A.x+A.w/2,y=A.y+A.h/2,s=Math.min(A.h*.62,A.w*.36);const muro=d.con?ente(d.con,{x:x+v*A.w*.25,y,misura:Math.min(A.h*.95,A.w*.42),colore:z.c}):{cosa:'rettangolo',x:x+v*A.w*.12,y,largo:22,alto:A.h*1.02,colore:z.c};
  return [{...muro,da:{y:-A.h},quando:[.04,.2]},ente(d.chi,{x:x-v*A.w*.27,y,misura:s,colore:z.a,specchio:v<0,gira:0,da:{x:x-v*(A.w*.5+s+60)},quando:[.1,.28],poi:{x:x-v*A.w*.33,gira:-7*v},quando_poi:[.28,.4]})]},
 passa(d,A,r,z){const v=r()<.5?1:-1,x=A.x+A.w/2,n=4,gap=Math.floor(r()*n),h=A.h/n,s=h*.9,el=[];for(let i=0;i<n;i++){const y=A.y+h*(i+.5);if(i!==gap)el.push({cosa:'rettangolo',x,y,largo:24,alto:h+1,colore:z.c});el.push(ente(d.chi,i===gap?{x:x+v*A.w*.3,y,misura:s,colore:z.a,specchio:v<0,da:{x:x-v*A.w*.75},quando:[.2,.44]}:{x:x-v*(s*.5+22),y,misura:s,colore:z.g,specchio:v<0,da:{x:x-v*A.w*.75},quando:[.04+i*.03,.2+i*.03]}))}return el},
 rompe(d,A,r,z){const s=Math.min(A.h,A.w*.6),x=A.x+A.w/2,y=A.y+A.h/2,g=s*.13;return [ente(d.chi,{x:x-g,y,misura:s,gira:-9,meta:'sx',colore:z.c,da:{x,gira:0},quando:[.18,.32]}),ente(d.chi,{x:x+g,y,misura:s,gira:9,meta:'dx',colore:z.a,da:{x,gira:0},quando:[.18,.32]})]},
 unisce(d,A,r,z){const x=A.x+A.w/2,y=A.y+A.h/2;if(d.con){const s=Math.min(A.h*.8,A.w*.32);return [{cosa:'linea',punti:[[x-s*.75,y],[x+s*.75,y]],spessore:10,colore:z.a,traccia:1,da:{traccia:0},quando:[.28,.42]},ente(d.chi,{x:x-s*.85,y,misura:s,colore:z.c,da:{x:A.x-s},quando:[.04,.28]}),ente(d.con,{x:x+s*.85,y,misura:s,colore:z.c,da:{x:A.x+A.w+s},quando:[.04,.28]})]}
  const s=Math.min(A.h,A.w*.6);return ['sx','dx'].map((m,i)=>ente(d.chi,{x,y,misura:s,meta:m,colore:z.c,da:{x:x+(i?1:-1)*A.w*.3,gira:(i?1:-1)*14},quando:[.06,.34]}))},
 scontro(d,A,r,z){const x=A.x+A.w/2,y=A.y+A.h/2,s=Math.min(A.h*.74,A.w*.36);return [ente(d.chi,{x:x-s*.72,y,misura:s,colore:z.c,da:{x:A.x-s},quando:[.04,.24]}),ente(d.con||d.chi,{x:x+s*.72,y,misura:s,colore:z.c,specchio:true,da:{x:A.x+A.w+s},quando:[.04,.24]}),{cosa:'lampo',x,y,misura:s*.8,colore:z.a,da:{misura:0},quando:[.23,.32]}]},
 equilibrio(d,A,r,z){const x=A.x+A.w/2,py=A.y+A.h*.68,W=A.w*.33,s=Math.min(A.h*.5,A.w*.26),k=clamp((d.b-d.a)/((d.a+d.b)||1)*1.6,-1,1)*17,R0=k*Math.PI/180,q=[.12,.36];return [{cosa:'tracciato',d:'M0-50L44 50H-44Z',x,y:py+A.h*.17,misura:A.h*.32,colore:z.c},{cosa:'rettangolo',x,y:py,largo:W*2+s*.7,alto:9,gira:k,colore:z.c,da:{gira:0},quando:q},...[-1,1].map((v,i)=>ente(i?d.con||d.chi:d.chi,{x:x+v*W,y:py+v*W*Math.sin(R0)-s*.55,misura:s,gira:k,colore:(i?d.b>d.a:d.a>d.b)?z.a:z.c,da:{y:py-s*.55,gira:0},quando:q}))]},
 trasforma(d,A,r,z){const y=A.y+A.h/2,s=Math.min(A.h*.9,A.w*.36),l=A.x+A.w*.2,R1=A.x+A.w*.8;return [ente(d.chi,{x:l,y,misura:s,colore:z.c,opaco:.3,da:{opaco:1},quando:[.12,.34]}),{cosa:'freccia',x:A.x+A.w/2,y,misura:s*.42,colore:z.c,opaco:1,da:{opaco:0,x:A.x+A.w*.4},quando:[.1,.24]},ente(d.con,{x:R1,y,misura:s,colore:z.a,da:{misura:0,x:l},quando:[.14,.36]})]},
 cattura(d,A,r,z){const x=A.x+A.w/2,y=A.y+A.h/2,s=Math.min(A.h*.72,A.w*.4),g=s*.66;return [ente(d.chi,{x,y,misura:s,colore:z.a,da:r()<.5?{y:A.y-s}:{x:A.x-s},quando:[.02,.26]}),...[-1,1].map(v=>({cosa:'linea',punti:[[v*-14,-s*.6],[0,-s*.6],[0,s*.6],[v*-14,s*.6]],spessore:11,relativa:true,x:x+v*g,y,colore:z.c,da:{x:x+v*(A.w*.5+30)},quando:[.2,.34]}))]},
 ignoto(d,A,r,z){const n=Math.min(8,d.n||1),g=griglia(n,A),s=g.p*.86,el=[];for(let i=0;i<n;i++){const x=A.x+A.w/2+((i%g.q)-(g.q-1)/2)*g.p,y=A.y+A.h/2+((i/g.q|0)-(g.r-1)/2)*g.p,q=[.02+i*.04,.14+i*.04];el.push(ente(d.chi,{x,y,misura:s,colore:z.c,da:{misura:0},quando:q}),{cosa:'cerchio',x,y,misura:s*.62,colore:z.a,da:{misura:0},quando:[.3,.4]},{cosa:'testo',testo:'?',x,y:y+s*.17,misura:s*.5,colore:z.sua,da:{opaco:0},quando:[.34,.42]})}return el},
 scadenza(d,A,r,z,et){const n=clamp(d.n||5,2,14),y=A.y+A.h*.62,p=A.w*.86/(n-1),x0=A.x+A.w*.07,s=Math.min(A.h*.5,64),X=x0+p*(n-1),q=clamp((d.passati||0)/(n-1));return [{cosa:'linea',punti:[[x0,y],[X,y]],spessore:5,colore:z.c},...[...Array(n)].map((_,i)=>({cosa:'cerchio',x:x0+i*p,y,misura:i===n-1?26:13,colore:i===n-1?z.a:z.c})),ente(d.chi||'orologio',{x:x0+(X-x0)*q,y:y-s*.72,misura:s,colore:z.c,da:{x:x0-A.w*.3},quando:[.04,.36]}),et(d.quando_testo||'',X-18,y+34)]},
 diffonde(d,A,r,z){const n=clamp(d.n||14,3,40),x=A.x+A.w/2,y=A.y+A.h/2,m=clamp(150/Math.sqrt(n),15,44),o=r()*6.28,el=[];for(let i=1;i<=n;i++){const a=o+i*2.39996,k=Math.sqrt((i+n*.12+1.5)/(n*1.12+1.5)),X=x+Math.cos(a)*k*(A.w/2-m/2),W=y+Math.sin(a)*k*(A.h/2-m/2);el.push(ente(d.con||d.chi,{x:X,y:W,misura:m,colore:z.a,da:{x,y,misura:0},quando:[.06+.24*k,.18+.24*k]}))}return [...el,ente(d.chi,{x,y,misura:m*1.9,colore:z.c})]},
 manca(d,A,r,z){const n=clamp(d.su||5,2,40),k=d.n||1,g=griglia(n,A),el=[],via=new Set();while(via.size<Math.min(k,n))via.add(r()*n|0);for(let i=0;i<n;i++){const x=A.x+A.w/2+((i%g.q)-(g.q-1)/2)*g.p,y=A.y+A.h/2+((i/g.q|0)-(g.r-1)/2)*g.p,s=g.p*.82;el.push(via.has(i)?{cosa:'cerchio',x,y,misura:s*.8,vuoto:true,spessore:3,colore:z.a}:ente(d.chi,{x,y,misura:s,colore:z.c}));if(via.has(i))el.push(ente(d.chi,{x,y:300,misura:s,gira:40,colore:z.a,da:{y,gira:0},quando:[.14,.36]}))}return el},
 percorso(d,A,r,z){const n=6,s=Math.min(A.h*.42,70),b=r()<.5?1:-1,pt=[...Array(n+1)].map((_,i)=>{const k=i/n;return[A.x+s*.5+(A.w-s)*k,A.y+A.h/2+b*Math.sin(k*3.14*(1+r()*.12))*A.h*.27+(r()-.5)*A.h*.07]}),K1=pt[n],K0=pt[0];return [{cosa:'linea',punti:pt,spessore:5,colore:z.a,da:{traccia:0},quando:[.05,.4]},{cosa:'cerchio',x:K0[0],y:K0[1],misura:18,colore:z.c},d.con?ente(d.con,{x:K1[0],y:K1[1],misura:s,colore:z.c}):{cosa:'cerchio',x:K1[0],y:K1[1],misura:22,vuoto:true,colore:z.c},ente(d.chi,{punti:pt,avanza:d.con?.66:1,misura:s*.86,colore:z.c,da:{avanza:0},quando:[.05,.4]})]},
 apre(d,A,r,z){return ante(d,A,z,true)},
 chiude(d,A,r,z){return ante(d,A,z,false)},
 arriva(d,A,r,z){return moto(d,A,r,z,true)},
 parte(d,A,r,z){return moto(d,A,r,z,false)}
};
const ante=(d,A,z,su)=>{const x=A.x+A.w/2,y=A.y+A.h/2,w=Math.min(A.w*.3,A.h*.62),h=A.h*1.02,s=Math.min(A.h*.8,w*1.5),q=[.1,.36],ap=x0=>x0*(w*1.45),ch=x0=>x0*w*.5;return [ente(d.chi,{x,y,misura:s,colore:z.a}),...[-1,1].map(v=>({cosa:'rettangolo',x:x+(su?ap(v):ch(v)),y,largo:w-2,alto:h,colore:z.c,da:{x:x+(su?ch(v):ap(v))},quando:q})),...[-1,1].map(v=>({cosa:'cerchio',x:x+(su?ap(v)-v*w*.33:v*w*.17),y,misura:11,colore:z.sua,da:{x:x+(su?v*w*.17:ap(v)-v*w*.33)},quando:q}))]};
const moto=(d,A,r,z,su)=>{const y=A.y+A.h*.88,s=Math.min(A.h*.7,A.w*.36),S=Math.min(A.h*.95,A.w*.46),v=r()<.5?1:-1,x=A.x+A.w/2,dst=d.con?x-v*A.w*.27:x,out=v>0?A.x-s*1.4:A.x+A.w+s*1.4;return [...(d.con?[ente(d.con,{x:x+v*A.w*.22,y:y-S*.46,misura:S,colore:z.c})]:[]),{cosa:'rettangolo',x:200,y:y+3,largo:1200,alto:5,colore:z.c},ente(d.chi,{x:su?dst:out,y:y-s*.48,misura:s,specchio:su?v<0:v>0,colore:z.a,da:{x:su?out:dst},quando:[.06,.36]})]};

function componi(d,c){
  const buio=d.bg===K,pieno=/^(taglia|muro|emiciclo|spegne)$/.test(d.gesto),nome=Object.keys(FONDI).find(k=>FONDI[k]===d.bg),z={c,a:O,g:pieno?(buio?'#3a3833':d.bg===Y?'#d9b400':'#d5cfc0'):'#8d887c',sua:d.bg,nome,nsua:nome,palazzo:buio?'#2b2924':K,buia:buio?'#3b3831':'#33302a'},r=seme((d.seme||'')+d.gesto+JSON.stringify([d.chi,d.con,d.n]));
  /* spazio: il numero si prende la fascia alta oppure il lato sinistro, la scena usa il resto */
  let A={x:20,y:16,w:360,h:188};const N=String(d.numero||''),lw=N.length*Math.min(54,620/(N.length||1))*.6,tw=String(d.testo||'').length*7.4;
  if(N)A=Math.max(lw,tw)<150&&!/quota|percorso|scadenza|cresce|equilibrio|unisce|scontro|passa|trasforma/.test(d.gesto)?{x:196,y:18,w:188,h:184}:{x:20,y:d.testo?98:78,w:360,h:d.testo?108:128};
  if(pieno)return GESTI[d.gesto](d,A,r,z);
  const nomi=d.nome_chi||d.nome_con;if(nomi||d.valori)A.h-=20;
  const et=(t,x,y)=>({cosa:'testo',testo:t,x:clamp(x,14+t.length*3.9,386-t.length*3.9),y:Math.min(y,214),misura:15,colore:c});
  let el=GESTI[d.gesto](d,A,r,z,et);
  if(nomi){const po=el.filter(e=>e.cosa!=='testo'&&e.cosa!=='linea'&&e.cosa!=='rettangolo'&&e.x!=null).map(e=>e.x),uno=/^(livello|rompe|cattura|ignoto|quota|apre|chiude)$/.test(d.gesto)||!d.nome_con;const a=el.find(e=>e.colore===z.a&&e.cosa!=='testo')?.x,xs=uno?[A.x+A.w/2]:[Math.min(...po),Math.max(...po)];
    if(uno)el.push(et(d.nome_chi||d.nome_con,xs[0],214));else{const inv=/^(blocca|arriva|parte)$/.test(d.gesto)&&a>A.x+A.w/2;el.push(et(inv?d.nome_con:d.nome_chi||'',xs[0],214),et(inv?d.nome_chi||'':d.nome_con,xs[1],214))}}
  /* tono sobrio: niente rincorse ne lampi, solo comparsa lenta */
  if(d.tono==='sobrio')el=el.filter(e=>e.cosa!=='lampo').map(e=>({...e,colore:e.colore===z.a?c:e.colore,poi:null,sobrio:true,da:{opaco:0},quando:[.02,.3]}));
  return el.filter(e=>e.cosa!=='testo'||e.testo);
}
G.idea=(t,d,c)=>{if(d.gesto==='mappa'){if(!mondo){carica();return ''}return (d.mappa_cache??=mappa(d,c,d.bg===K))(t)}const k=d.elementi_cache||(d.elementi_cache=componi(d,c));return G.scena(t,{...d,elementi:k,...(/^(taglia|muro|emiciclo)$/.test(d.gesto)?{numero:''}:{})},c)};

/* ---------- Lettura automatica del testo. Nell'app si usa solo se nel testo c'e' una quantita' (gesti con numeri):
   chi fa cosa a chi si puo' fraintendere, quindi gli altri casi sono solo suggerimenti nel foglio di prova ---------- */
const VERBI=[['quota',/(\d+) (?:su|satelliti su|degli) (\d+)/],['blocca',/\b(ferma|blocc|viet|sospend|stop|bocci|proib|fermat)/i],['rompe',/\b(cris[ie]|rott|romp|croll|spacc|fallisc|fallit|divis)/i],['unisce',/\b(accord|allean|fusion|unisc|insieme|intesa|pace)/i],['scontro',/\b(scontr|contro|sfid|rival|guerra comm|duell)/i],['cattura',/\b(riprend|recuper|cattur|arrest|sequestr|ritrova)/i],['chiude',/\b(chiu[ds]|serrat|stop ai)/i],['apre',/\b(apr[eio]|apert|inaugur|debutt|lanci)/i],['diffonde',/\b(diffond|contag|epidemi|espand|ovunque|diffus)/i],['manca',/\b(manc|carenz|scars|perd|spar)/i],['ignoto',/\b(mister|sconosci|ignot|da verificare|non si sa|contes)/i],['parte',/\b(lasci|addio|dimission|esc[eo]|part[eo]no|fug)/i],['arriva',/\b(arriv|entra|torn|sbarc|raggiung)/i]];
const GRAVE=/\b(mort|vittim|ferit|uccis|strage|suicid|malat|cancro|abus|attentat|bombard)/i;
function leggi(o,suggerisci){
  const T=o.titolo||'',tutto=[T,...(o.fatto||[])].join(' '),chi=oggettoPer(o.nome||'')||(SIN.find(([,x])=>x.test(T))||[])[0]||(SIN.find(([,x])=>x.test(tutto))||[])[0];
  if(!chi)return null;const q=tutto.match(VERBI[0][1]);
  const base={tipo:'idea',chi,automatica:true,...(GRAVE.test(tutto)?{tono:'sobrio'}:{})};
  if(q&&+q[2]>+q[1]&&+q[2]<=200)return {...base,gesto:'quota',n:+q[1],su:+q[2],numero:`${q[1]} su ${q[2]}`};
  const p=T.match(/(\d+(?:[.,]\d+)?)\s?%/);if(p){const v=parseFloat(p[1].replace(/\.(?=\d{3})/g,'').replace(',','.')),giu=/\b(cal|scend|giù|men|perd|taglia|ridu)/i.test(T);if(/\b(su|sal|cresc|aument|più|cal|scend|giù|men|taglia|ridu|corr)/i.test(T)&&v>0&&(!giu||v<100))return {...base,gesto:'cresce',da:100,a:giu?100-v:100+v,numero:(giu?'-':'+')+p[1]+'%'}}
  if(!suggerisci)return null;
  const g=VERBI.slice(1).filter(([k])=>k!=='manca').find(([,x])=>x.test(T));return g?{...base,gesto:g[0]}:null;
}

const draw=(o,t)=>{const d=o.grafica,bg=FONDI[d.fondo]||K,c=bg===K?P:K,a=O;
  try{return (G[d.tipo]||G.numero)(t,Object.assign(d,{bg,seme:o.filo||o.titolo}),c,a)+(d.schema?txt(20,d.tipo==='nave'?208:208,'Schema',bg===Y&&d.tipo!=='nave'?'#5b4c00':bg===P&&d.tipo!=='nave'?'#6f6a5e':'#a9a497','start',13):'')}catch(e){console.error('Grafica non valida',d,e);return G.titolo(1,{nome:o.nome||o.titolo||''},c)}};
return {P,K,Y,O,FONDI,OGG,GESTI,draw,leggi,carica,serveMappa};
})();
