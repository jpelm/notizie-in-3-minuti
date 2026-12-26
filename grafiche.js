/* Notizie in 3 minuti: tutte le grafiche. Le usa app.js e il foglio di prova grafiche.html */
const Grafiche=(()=>{
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
const TINTE={carta:P,nero:K,giallo:Y,arancio:O,grigio:'#8d887c'},liscio=k=>k*k*(3-2*k);
const BASE={x:200,y:110,misura:80,gira:0,opaco:1,largo:80,alto:80,accesi:0,traccia:1};
function elemento(e,t,d,c){
  const v={...BASE,...e},[q0,q1]=e.quando||[0,.35],k=liscio(clamp((t-q0)/(q1-q0||.01)));
  for(const n in e.da||{})if(n in BASE)v[n]=e.da[n]+(v[n]-e.da[n])*k;
  if(e.poi){const[p0,p1]=e.quando_poi||[.4,.55],j=liscio(clamp((t-p0)/(p1-p0||.01)));for(const n in e.poi)if(n in BASE)v[n]+=(e.poi[n]-v[n])*j}
  const col=TINTE[e.colore]||c,b=TINTE[e.interno]||d.bg,s=v.misura/100;let h='';
  if(e.cosa==='testo')return `<text x="${v.x}" y="${v.y}" opacity="${v.opaco}" fill="${col}" text-anchor="${{sinistra:'start',centro:'middle',destra:'end'}[e.allinea]||'middle'}" style="font-size:${v.misura}px;font-weight:${v.misura>22?900:700}">${esc(e.testo)}</text>`;
  if(e.cosa==='linea')return `<path d="M${(e.punti||[]).map(p=>p.map(Number).join(' ')).join('L')}" pathLength="1" ${v.traccia<1?`stroke-dasharray="${Math.max(0,v.traccia)} 1"`:e.tratteggio?'stroke-dasharray=".012 .02"':''} opacity="${v.opaco}" fill="none" stroke="${col}" stroke-width="${+e.spessore||6}" stroke-linejoin="round"/>`;
  if(e.cosa==='griglia'){const r=e.righe||1,q=e.colonne||10,p=e.passo||18,n=Math.round(v.accesi);
    for(let i=0;i<r*q;i++){const X=(i%q-(q-1)/2)*p,Z=((i/q|0)-(r-1)/2)*p,z=p*.78;h+=e.oggetto&&OGG[e.oggetto]?`<g opacity="${i<n?1:.22}" transform="translate(${X} ${Z}) scale(${z/100})">${OGG[e.oggetto](col,b)}</g>`:`<rect x="${X-z/2}" y="${Z-z/2}" width="${z}" height="${z}" fill="${i<n?col:'none'}" stroke="${col}" stroke-width="2"/>`}
    return `<g transform="translate(${v.x} ${v.y})" opacity="${v.opaco}">${h}</g>`}
  const f=e.vuoto?`fill="none" stroke="${col}" stroke-width="${(+e.spessore||5)}"`:`fill="${col}"`;
  if(e.cosa==='cerchio')h=`<circle r="${v.misura/2}" ${f}/>`;
  else if(e.cosa==='rettangolo')h=`<rect x="${-v.largo/2}" y="${-v.alto/2}" width="${v.largo}" height="${v.alto}" ${f}/>`;
  else if(e.cosa==='tracciato')h=/^[MLHVCSQTAZmlhvcsqtaz0-9 ,.\-]+$/.test(e.d||'')?`<path transform="scale(${s})" d="${e.d}" ${f}/>`:'';
  else if(OGG[e.cosa])h=`<g transform="scale(${s*(e.specchio?-1:1)} ${s})">${OGG[e.cosa](col,b)}</g>`;
  return `<g transform="translate(${v.x} ${v.y}) rotate(${v.gira})" opacity="${v.opaco}">${h}</g>`;
}
G.scena=(t,d,c)=>(d.elementi||[]).map(e=>elemento(e,t,d,c)).join('')+(d.numero?big(d.numero,c)+sub(d.testo,c):'');

const draw=(o,t)=>{const d=o.grafica,bg=FONDI[d.fondo]||K,c=bg===K?P:K,a=bg===K?Y:K;
  try{return (G[d.tipo]||G.numero)(t,{...d,bg},c,a)+(d.schema?txt(20,d.tipo==='nave'?208:208,'Schema',bg===Y&&d.tipo!=='nave'?'#5b4c00':bg===O&&d.tipo!=='nave'?K:'#a9a497','start',13):'')}catch(e){console.error('Grafica non valida',d,e);return ''}};
return {P,K,Y,O,FONDI,OGG,draw};
})();
