/* Caroselli Instagram di "Notizie in 3 minuti".
   Muse sceglie le notizie, qui si decide tutto il resto: griglia, corpi, colori, tagli. */
'use strict';
const Carosello=(()=>{
const {P,K,Y,O}=Grafiche,W=1080,H=1350,M=84,FONT="'Inter Tight','Inter Display',Inter,Arial,sans-serif";
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cx=document.createElement('canvas').getContext('2d');
const largo=(t,z,w,ls=0)=>{cx.font=`${w} ${z}px ${FONT}`;return cx.measureText(t).width+ls*z*t.length};
const problemi=[];

/* a capo bilanciato: stesso numero di righe, larghezze simili, niente parole orfane */
const righe=(t,z,w,max,ls)=>{
  const p=String(t).trim().replace(/ (\S{1,3}[.!?]?)$/,'\u00a0$1')
    .replace(/(^|[ \u00a0])([a-zàèìòùA-ZÈ]) (?=\S)/g,'$1$2\u00a0').replace(w>=900?/(\d[\d.,]*[°%]?) (?=[a-zàèìòùA-Z]{1,3}(?![a-zà-ù]))/g:/(\d[\d.,]*[°%]?) (?=[a-zàèìòùA-Z]{1,10}(?![a-zà-ù]))/g,'$1\u00a0').split(' ');
  const spezza=m=>{const r=[];let l='';for(const x of p){const n=l?l+' '+x:x;if(l&&largo(n,z,w,ls)>m){r.push(l);l=x}else l=n}return r.concat(l)};
  const r=spezza(max),n=r.length;let a=max*.5,b=max;
  for(let i=0;i<12;i++){const m=(a+b)/2;spezza(m).length>n||p.some(x=>largo(x,z,w,ls)>m)?a=m:b=m}
  return spezza(b)};
/* il testo piu' grande che entra nel riquadro. Sotto il minimo non si rimpicciolisce: si segnala */
const blocco=(t,{x,y,l,h,da,a,peso=700,c=K,inter=1.16,ls=-.015,basso,nome})=>{
  let z=da,r;for(;;z-=2){r=righe(t,z,peso,l,ls);if(z<=a||(r.length*z*inter<=h&&r.every(q=>largo(q,z,peso,ls)<=l+1)))break}
  if(r.length*z*inter>h+2)problemi.push(`${nome}: testo troppo lungo (${String(t).length} caratteri)`);
  const alto=r.length*z*inter,Y0=(basso?y+h-alto:y)+z*.86;
  return {alto,z,svg:`<text fill="${c}" style="font-size:${z}px;font-weight:${peso};letter-spacing:${ls}em">${r.map((q,i)=>`<tspan x="${x}" y="${(Y0+i*z*inter).toFixed(1)}">${esc(q)}</tspan>`).join('')}</text>`}};
const riga=(t,x,y,z,c,w=700,an='start')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${an}" style="font-size:${z}px;font-weight:${w};letter-spacing:-.01em">${esc(t)}</text>`;
const etichetta=(t,x,y,f,c)=>`<rect x="${x}" y="${y}" width="${largo(t,38,900,-.01)+36}" height="60" fill="${f}"/>${riga(t,x+18,y+43,38,c,900)}`;

/* il conto alla rovescia: la cifra sta a cavallo di due slide, meta' di qua e meta' di la' */
const cifra=(n,lato,c,f)=>{const x=(lato==='dx'?W:0)+(n===1?64:0),t=(dx,dy,q)=>`<text x="${x+dx}" y="${1262+dy}" fill="${q}" text-anchor="middle" style="font-size:640px;font-weight:900;letter-spacing:-.04em">${n}</text>`;return (c===O?t(-9,-7,f===P?Y:P):'')+t(0,0,c)};
/* le stesse mani dell'app: fondo inciso dalla luce, taglio, grana. U = pixel per unita' della scena */
const U=2.7,ALTO=198,TAGLIO=792;
const solchi=(f,luce,segno,op=1)=>`<path transform="scale(${U})" d="${Grafiche.incisione(luce&&luce.map(v=>v/U),segno,-10,H/U+10)}" fill="${Grafiche.SOLCO[f]}" opacity="${op}"/>`;
const sobrio=o=>(o.grafica||{}).tono==='sobrio';
const inchiostro=f=>f===K?P:K;
const slide=(f,corpo,alt)=>({alt,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${FONT}"><rect width="${W}" height="${H}" fill="${f}"/>${corpo}${Grafiche.grana(W,H,2600,1.7)}</svg>`});
const giorno=d=>new Date(d+'T12:00').toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
const testata=(e,c,f)=>{const g=giorno(e.data).replace(/^./,x=>x.toUpperCase());return `<path d="${Grafiche.lama([[M-22,66],[M+Math.max(largo('Notizie in 3 minuti',38,900),largo(g,34,600))+22,66],[M+Math.max(largo('Notizie in 3 minuti',38,900),largo(g,34,600))+22,180],[M-22,180]],2.5,3,90)}" fill="${f}"/>`+riga('Notizie in 3 minuti',M,114,38,c,900)+riga(g,M,158,34,c,600)};

/* immagine e titolo */
const figura=(e,o,n,testa)=>{
  const g=o.grafica||{tipo:'titolo',fondo:'nero',nome:o.nome},f=Grafiche.FONDI[g.fondo]||K,c=inchiostro(f),q=sobrio(o)?(f===K?'#3a3936':'#cfc9bb'):O;
  const t=blocco(o.titolo,{x:M,y:800,l:W-M-250,h:H-M-800,da:112,a:64,peso:900,c,inter:1.02,ls:-.035,basso:true,nome:o.filo+' titolo'});
  const x={...o,grafica:{...g}},dis=Grafiche.fondo(x)+Grafiche.draw(x,1);
  return slide(f,`<g transform="translate(0 ${ALTO}) scale(${U})">${dis}</g>`
    +`<path d="${Grafiche.lama([[-20,TAGLIO],[W+20,TAGLIO],[W+20,H+20],[-20,H+20]],4,n||5,110)}" fill="${f}"/>`
    +(g.credito?riga(g.credito,W-24,TAGLIO-18,22,f===K?K:P,700,'end').replace('<text','<text stroke="'+(f===K?P:K)+'" stroke-width="6" paint-order="stroke"'):'')+(testa?testata(e,c,f):'')+(n?cifra(n,'dx',q,f):'')+t.svg,`${o.titolo}. ${g.descrizione||''}`)};

const fonti=(o,x,y,l,c)=>{let X=x,s='',n=0;const col={Sinistra:'#2f6fe0',Neutrale:'#9b958a',Destra:'#b3122a','Fonte primaria':c};
  for(const f of o.fonti){const w=largo(f.nome,30,700);if(X+w>x+l-(n<o.fonti.length-1?92:0))break;s+=riga(f.nome,X,y,30,c)+(f.orientamento?`<rect x="${X}" y="${y+12}" width="${w}" height="7" fill="${col[f.orientamento]}"/>`:'');X+=w+30;n++}
  return s+(n<o.fonti.length&&X+60<x+l?riga('+'+(o.fonti.length-n),X,y,30,c):'')};

/* cosa cambia, perche' conta, per te */
const parole=(o,n,dopo)=>{
  /* carta, tranne quando anche la slide dopo e' carta: due storie non si devono confondere */
  const f=dopo&&Grafiche.FONDI[(dopo.grafica||{}).fondo]===P?K:P,c=inchiostro(f),q=sobrio(o)?(f===K?'#3a3936':'#cfc9bb'):O,l=W-2*M;
  const a=blocco(o.cambiato,{x:M,y:176,l,h:330,da:68,a:48,peso:700,c,nome:o.filo+' cambiato'}),y2=176+a.alto+64;
  const b=blocco(o.conta,{x:M,y:y2+84,l,h:790-y2-84,da:56,a:42,peso:500,c,inter:1.22,nome:o.filo+' conta'});
  const eti=o.per_te?'Per te':'Come ci si arriva',te=o.per_te||o.forze,pt=(Array.isArray(te)?te:[te||'']),px=290,pl=W-M-px;
  let testo=pt.join(' ');if(testo.length>120)testo=pt[0];
  const d=testo?blocco(testo,{x:px,y:926,l:pl,h:266,da:50,a:40,peso:500,c,inter:1.2,nome:o.filo+' per te'}):{svg:''};
  return slide(f,(q===O?solchi(f,[0,1040],'cerchi',.6):'')+etichetta('Cosa è cambiato',M,84,c,f)+a.svg+etichetta('Perché conta',M,y2,c,f)+b.svg
    +cifra(n,'sx',q,f)+(testo?etichetta(eti,px,842,c,f)+d.svg:'')+fonti(o,px,1258,pl,c),
    `Cosa è cambiato: ${o.cambiato} Perché conta: ${o.conta}${testo?` ${eti}: `+testo:''} Fonti: ${o.fonti.map(x=>x.nome).join(', ')}.`)};

/* lo zero: il carosello finisce, e lo dice */
/* dopo una notizia grave lo zero e' spento: niente festa */
const fine=(testo,sotto,grave)=>slide(grave?P:Y,(grave?'':solchi(Y,[W/2,540],'raggi')+`<text x="${W/2-13}" y="895" fill="${P}" text-anchor="middle" style="font-size:1010px;font-weight:900">0</text>`)+`<text x="${W/2}" y="905" fill="${grave?'#cfc9bb':O}" text-anchor="middle" style="font-size:1010px;font-weight:900">0</text>`
  +blocco(testo,{x:M,y:930,l:W-2*M,h:200,da:112,a:90,peso:900,c:K,inter:1,ls:-.035,basso:true,nome:'fine'}).svg
  +blocco(sotto,{x:M,y:1162,l:W-2*M,h:110,da:42,a:38,peso:600,c:K,inter:1.22,nome:'fine'}).svg,`${testo} ${sotto}`);

/* pagina di solo testo, per il formato "storia" */
const pagina=(f,tit,forte,piani,sx,dx,nome,tit2)=>{const c=inchiostro(f),prima=problemi.length;let A,B,y,piano;
  /* prima si stringe il titolo, poi si toglie una frase: mai sotto 42 px */
  prova:for(piano of [...piani,''])for(const h of [430,350,290]){problemi.length=prima;
    A=blocco(forte,{x:M,y:176,l:W-2*M,h,da:84,a:50,peso:900,c,inter:1.06,ls:-.03,nome});y=176+A.alto+(tit2?148:50);
    B=piano?blocco(piano,{x:M,y,l:W-2*M,h:795-y,da:56,a:42,peso:500,c,inter:1.22,nome:nome+' testo'}):{svg:''};
    if(problemi.length===prima)break prova}
  return slide(f,((dx||sx||'').includes(O)?solchi(f,[sx?0:W,1040],'cerchi',.6):'')+etichetta(tit,M,84,c,f)+A.svg+(tit2&&piano?etichetta(tit2,M,y-84,c,f):'')+B.svg+(sx||'')+(dx||''),`${tit}: ${forte} ${piano}`)};
const frasi=(t,max)=>{let s='';for(const x of String(t).match(/[^.!?]+(?:[.!?](?!\s|$)[^.!?]*)*[.!?]+/g)||[String(t)]){if((s+x).length>max)break;s+=x}return s.trim()};

const accorcia=t=>{const r=[t];for(let m=t.length-1;m>40;){const x=frasi(t,m);if(!x)break;r.push(x);m=x.length-1}return r};

const bias=(o)=>{const c=K,col={Sinistra:'#2f6fe0',Neutrale:'#9b958a',Destra:'#b3122a','Fonte primaria':K},nomi={Sinistra:'sinistra',Neutrale:'neutrale',Destra:'destra','Fonte primaria':'fonte primaria'};
  const n=o.fonti.slice(0,6),h=Math.min(120,700/n.length);
  const v=blocco(o.verifica+'.',{x:M,y:190+n.length*h+30,l:W-2*M,h:H-M-(190+n.length*h+30),da:46,a:38,peso:500,c,inter:1.22,nome:o.filo+' verifica'});
  return slide(P,etichetta('Chi lo dice',M,84,c,P)+n.map((x,i)=>{const y=190+i*h,z=Math.min(60,560/largo(x.nome,1,900));return `<rect x="${M}" y="${y+10}" width="16" height="${h-26}" fill="${col[x.orientamento]||'none'}" ${x.orientamento?'':`stroke="${K}" stroke-width="3"`}/>`+riga(x.nome,M+44,y+h/2+16,z,c,900)+riga(nomi[x.orientamento]||'non classificata',W-M,y+h/2+14,34,c,500,'end')}).join('')+v.svg,
    `Fonti: ${n.map(x=>`${x.nome}, ${nomi[x.orientamento]||'non classificata'}`).join('; ')}. ${o.verifica}.`)};

const tutte=e=>[...e.storie,...(e.altre||[]),...(e.approfondimenti||[]),...(e.formula1||[])];
const crea=(e,formato='giorno',filo='')=>{
  problemi.length=0;const T=tutte(e),n=T.length;
  const scelti=filo?filo.split(',').map(f=>{const o=e.storie.concat(formato==='storia'?[...e.altre,...(e.formula1||[])]:[]).find(x=>x.filo===f);if(!o)throw Error(`"${f}" non è tra le storie del ${e.data}`);return o}):e.storie.slice(0,formato==='storia'?1:3);
  let S,testo;
  if(formato==='storia'){const o=scelti[0],q=sobrio(o)?'#cfc9bb':O;
    S=[figura(e,o,3,true),
      pagina(P,'Cosa è cambiato',o.cambiato,accorcia(o.fatto.join(' ')),cifra(3,'sx',q,P),cifra(2,'dx',q,P),o.filo+' cambiato'),
      pagina(sobrio(o)?P:Y,'Perché conta',o.conta,accorcia(frasi(o.analisi,330)),cifra(2,'sx',q,sobrio(o)?P:Y),cifra(1,'dx',q,sobrio(o)?P:Y),o.filo+' conta'),
      pagina(P,'Cosa non sappiamo',o.non_sappiamo||o.limiti,[o.guardare?o.guardare.testo:o.sappiamo||''],cifra(1,'sx',q,P),'',o.filo+' non sappiamo',o.guardare?'Da guardare':'Cosa sappiamo'),
      bias(o),fine('Ora la sai.',`Le altre ${n-1} notizie di oggi: link in bio.`,q!==O)];
    testo=`${o.titolo}.\n\n${o.fatto.join(' ')}\n\nPerché conta: ${o.conta}\n\nFonti: ${o.fonti.map(f=>f.nome).join(', ')}.\n\nLe altre ${n-1} notizie di oggi sono nel link in bio.`;
  }else{if(scelti.length!==3)throw Error('Il formato giorno vuole 3 storie');
    S=scelti.flatMap((o,i)=>[figura(e,o,3-i,!i),parole(o,3-i,scelti[i+1])]).concat(fine(sobrio(scelti[2])?'Per oggi è tutto.':'Hai finito.',`Vuoi le altre ${n-3} notizie di oggi? Sono nel link in bio.`,sobrio(scelti[2])));
    testo=`Le 3 notizie da sapere, ${giorno(e.data)}.\n\n${scelti.map((o,i)=>`${3-i}. ${o.titolo}`).join('\n')}\n\nFonti: ${[...new Set(scelti.flatMap(o=>o.fonti.map(f=>f.nome)))].join(', ')}.\n\nL'edizione completa, ${n} notizie, è nel link in bio.`}
  return {slide:S,testo,problemi:[...new Set(problemi)]}};
/* il manifesto del giorno, 1080 x 1920 per le storie: i margini alto e basso restano liberi per i comandi di Instagram */
const manifesto=(e,L)=>{const w=360,h=470,k=(W-2*M)/w,c=Memoria.manifesto(L,w,h,13).svg;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920" font-family="${FONT}" font-weight="700"><rect width="1080" height="1920" fill="${K}"/><path transform="scale(${U})" d="${Grafiche.incisione(null,'righe',-10,730)}" fill="#1c1b18"/>${c.replace('<svg ',`<svg x="${M}" y="270" width="${w*k}" height="${h*k}" style="width:${w*k}px;height:${h*k}px;font-size:15px" `)}${riga(giorno(e.data).replace(/^./,x=>x.toUpperCase()),M,290+h*k+92,64,P,900)}${riga(`${L.length} notizie. Notizie in 3 minuti`,M,290+h*k+150,36,P,600)}${Grafiche.grana(1080,1920,3600,1.7)}</svg>`};
return {crea,manifesto,W,H,FONT};
})();
