/* Notizie in 3 minuti: quello che resta. Il filo arancio tra una notizia e l'altra e il manifesto alla fine */
const Memoria=(()=>{
const NS='http://www.w3.org/2000/svg',O=Grafiche.O,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- Sagome: ogni pezzo arancio diventa un poligono di N punti, in coordinate dello schermo ---------- */
const N=56,centro=P=>P.reduce((s,q)=>[s[0]+q[0]/P.length,s[1]+q[1]/P.length],[0,0]),area=P=>P.reduce((s,[x,y],i)=>{const[u,v]=P[(i+1)%P.length];return s+x*v-u*y},0)/2;
const ricampiona=P=>{const Q=[...P,P[0]],L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const T=L.at(-1)||1,R=[];let j=1;for(let k=0;k<N;k++){const s=T*k/N;while(j<L.length-1&&L[j]<s)j++;const u=(s-L[j-1])/((L[j]-L[j-1])||1);R.push([Q[j-1][0]+(Q[j][0]-Q[j-1][0])*u,Q[j-1][1]+(Q[j][1]-Q[j-1][1])*u])}return area(R)<0?R.reverse():R};
/* misurare un contorno costa: lo stesso disegno si misura una volta sola */
const misurati=new Map();
const contorno=x=>{const k=x.tagName+['d','r','width','height','x','y','cx','cy'].map(a=>x.getAttribute(a)).join('|');let c=misurati.get(k);if(!c){const T=x.getTotalLength(),n=x.tagName==='path'?72:48;c={T,n,p:T>0?[...Array(n+1)].map((_,i)=>{const q=x.getPointAtLength(T*i/n);return{x:q.x,y:q.y}}):[]};if(misurati.size>400)misurati.clear();misurati.set(k,c)}return c};
function poligono(x){
  const M=x.getScreenCTM(),su=p=>[M.a*p.x+M.c*p.y+M.e,M.b*p.x+M.d*p.y+M.f];
  if(!x.getTotalLength||x.tagName==='text'){const b=x.getBBox();return ricampiona([[b.x,b.y],[b.x+b.width,b.y],[b.x+b.width,b.y+b.height],[b.x,b.y+b.height]].map(([a,c])=>su({x:a,y:c})))}
  const{T,n,p:punti}=contorno(x);if(!(T>0))return null;
  /* un tracciato puo' avere piu' anelli: si tiene il piu' grande */
  let anelli=[[]],q=null;for(let i=0;i<=n;i++){const p=su(punti[i]);if(q&&Math.hypot(p[0]-q[0],p[1]-q[1])>T/n*Math.hypot(M.a,M.b)*1.6)anelli.push([]);anelli.at(-1).push(p);q=p}
  const P=anelli.sort((a,b)=>{const m=A=>{const X=A.map(z=>z[0]),Y=A.map(z=>z[1]);return Math.max(...X)-Math.min(...X)+Math.max(...Y)-Math.min(...Y)};return m(b)-m(a)})[0];if(P.length<3&&x.getAttribute('stroke')!==O)return null;
  if(x.getAttribute('fill')===O||/^(rect|circle)$/.test(x.tagName)||x.dataset.t==='c'||/Z$/.test(x.getAttribute('d')||''))return ricampiona(P);
  /* una linea diventa una striscia larga quanto il suo spessore */
  const w=(+x.getAttribute('stroke-width')||4)*Math.hypot(M.a,M.b)/2,a=[],b=[];P.forEach((p,i)=>{const u=P[Math.max(0,i-1)],v=P[Math.min(P.length-1,i+1)],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,nx=-(v[1]-u[1])/l*w,ny=(v[0]-u[0])/l*w;a.push([p[0]+nx,p[1]+ny]);b.unshift([p[0]-nx,p[1]-ny])});return ricampiona([...a,...b]);
}
function sagome(s,box,max=24){
  if(!s)return[];const r=box||s.getBoundingClientRect(),L=[];
  for(const x of Grafiche.foglie(s)){if(!Grafiche.tinta(x)||!Grafiche.visto(x))continue;const b=x.getBoundingClientRect(),w=Math.min(b.right,r.right)-Math.max(b.left,r.left),h=Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top);if(w<-1||h<-1||b.width+b.height<3)continue;L.push([x,Math.max(1,w)*Math.max(1,h)])}
  const top=Math.max(0,...L.map(q=>q[1])),pieno=L.filter(q=>q[0].getAttribute('fill')===O),V=(pieno.length&&L.length-pieno.length>6?pieno:L).filter(q=>q[1]>top*.012),pari=V.length>max;
  /* tanti segni uguali: se ne prendono alcuni, sparsi su tutta la figura */
  return (pari?V.filter((_,i)=>Math.floor(i*max/V.length)!==Math.floor((i-1)*max/V.length)):V).map(([x])=>poligono(x)).filter(Boolean).map(P=>P.map(([x,y])=>[Math.min(r.right+30,Math.max(r.left-30,x)),Math.min(r.bottom+30,Math.max(r.top-30,y))]));
}
/* un poligono diventa l'altro: stesso verso, e il giro di punti che si muove meno */
const accoppia=(A,B)=>{const a=centro(A),b=centro(B),m=(P,c)=>Math.max(1,...P.map(p=>Math.hypot(p[0]-c[0],p[1]-c[1]))),u=m(A,a),v=m(B,b);let best=1e9,k=0;for(let s=0;s<N;s+=2){let e=0;for(let i=0;i<N;i+=4){const p=A[(i+s)%N],q=B[i];e+=((p[0]-a[0])/u-(q[0]-b[0])/v)**2+((p[1]-a[1])/u-(q[1]-b[1])/v)**2}if(e<best){best=e;k=s}}const g=P=>Math.max(5,Math.min(70,Math.sqrt(Math.abs(area(P))/Math.PI)));return{A:B.map((_,i)=>A[(i+k)%N]),B,a,b,ra:g(A),rb:g(B)}};
/* a meta' strada ogni pezzo e' una goccia: cosi' una nave puo' diventare una moneta senza strapparsi */
const tondi=[...Array(N)].map((_,i)=>[Math.cos(i/N*6.2832),Math.sin(i/N*6.2832)]),fase=(P,c)=>{let b=1e9,k=0;for(let s=0;s<N;s++){let e=0;for(let i=0;i<N;i+=4){const q=tondi[(i+s)%N],l=Math.hypot(P[i][0]-c[0],P[i][1]-c[1])||1;e+=((P[i][0]-c[0])/l-q[0])**2+((P[i][1]-c[1])/l-q[1])**2}if(e<b){b=e;k=s}}return k};
let tela=null,giro=0;
function ferma(){cancelAnimationFrame(giro);tela?.remove();tela=null}
/* i pezzi di partenza si dividono o si fondono in quelli di arrivo */
function filo(da,a,fine,ms=640){
  ferma();if(!da.length||!a.length)return fine?.();
  const n=Math.max(da.length,a.length),per=(L)=>L.map((P,i)=>[P,centro(P),i]).sort((p,q)=>p[1][0]-q[1][0]).map(q=>q[0]),X=per(da),Z=per(a),C=[...Array(n)].map((_,i)=>accoppia(X[Math.floor(i*X.length/n)],Z[Math.floor(i*Z.length/n)])).map(c=>({...c,k:fase(c.B,c.b),h:fase(c.A,c.a)}));
  tela=document.createElementNS(NS,'svg');tela.setAttribute('class','filo');tela.innerHTML=C.map(()=>`<path fill="${O}"/>`).join('');document.body.append(tela);const E=[...tela.children],t0=performance.now(),io=tela;
  const passo=t=>{if(tela!==io)return;const u=Math.min(1,(t-t0)/ms);
    C.forEach((c,i)=>{const v=Math.min(1,Math.max(0,(u-.12*i/n)/.88)),k=v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2,g=Math.min(1,v/.42),s=Math.max(0,(v-.5)/.5),G=g*g*(3-2*g),S=s*s*(3-2*s),r=c.ra+(c.rb-c.ra)*k,cx=c.a[0]+(c.b[0]-c.a[0])*k,cy=c.a[1]+(c.b[1]-c.a[1])*k-Math.sin(k*Math.PI)*18;let d='';
      for(let j=0;j<N;j++){const p=c.A[j],q=c.B[j],w=v<.5?tondi[(j+c.h)%N]:tondi[(j+c.k)%N],T=v<.5?1-G:S,ux=v<.5?p[0]-c.a[0]:q[0]-c.b[0],uy=v<.5?p[1]-c.a[1]:q[1]-c.b[1],x=cx+w[0]*r*(1-T)+ux*T,y=cy+w[1]*r*(1-T)+uy*T;d+=(j?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}E[i].setAttribute('d',d+'Z')});
    if(u<1)giro=requestAnimationFrame(passo);else{fine?.();io.animate([{opacity:1},{opacity:0}],{duration:140}).onfinish=()=>{io.remove();if(tela===io)tela=null}}};
  passo(t0);
}

/* ---------- Manifesto: i pezzi arancio delle notizie lette riempiono un foglio. Stessi pezzi, stesso foglio ---------- */
const caso=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
function componi(L,W,H,gap,min=1.1){
  const p=L.map(o=>({o,z:Grafiche.arancio(o)})).filter(q=>q.z).map(q=>({...q,r:Math.min(4.2,Math.max(.42,q.z.w/q.z.a))})),r=caso(L.map(o=>o.filo).join());if(!p.length)return[];
  /* molte prove: vince la disposizione che riempie il foglio con righe diverse ma non troppo */
  let best=null;for(let t=0;t<1400;t++){const q=[...p];for(let i=q.length-1;i>0;i--){const j=r()*(i+1)|0;[q[i],q[j]]=[q[j],q[i]]}
    const righe=[];let riga=[],m=min+r()*3.6;for(const x of q){riga.push(x);if(riga.reduce((s,y)=>s+y.r,0)>=m){righe.push(riga);riga=[];m=min+r()*3.6}}if(riga.length)righe.push(riga);
    const h=righe.map(R=>(W-gap*(R.length-1))/R.reduce((s,y)=>s+y.r,0)),T=h.reduce((s,x)=>s+x,0)+gap*(h.length-1),sc=Math.abs(T-H)/H+(T>H?.4*(T-H)/H:0)+Math.max(0,Math.max(...h)/Math.min(...h)-3.4)*.3+(righe.some(R=>R.length===1&&R[0].r<1)?.25:0)+righe.filter(R=>R.some(y=>y.z.w/y.z.a<.42||y.z.w/y.z.a>4.2)).length*.02;
    if(!best||sc<best.sc)best={sc,righe,h,T}}
  const k=Math.min(1,H/best.T),out=[];let y=Math.max(0,(H-best.T*k)/2);best.righe.forEach((R,i)=>{const h=best.h[i]*k;let x=(W-W*k)/2;R.forEach(q=>{const w=q.r*h;out.push({o:q.o,z:q.z,x,y,w,h});x+=w+gap*k});y+=h+gap*k});return out;
}
const W=360,H=430,G=13;
function manifesto(L,W=360,H=430,G=13){
  const P=componi(L,W,H,G,W/H<.7?.7:1.1);
  return{pezzi:P,svg:`<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Il manifesto di oggi">${P.map(q=>`<g role="button" tabindex="0" data-filo="${esc(q.o.filo)}" aria-label="${esc(q.o.titolo)}"><rect x="${q.x}" y="${q.y}" width="${q.w}" height="${q.h}" fill="transparent"/><svg x="${q.x}" y="${q.y}" width="${q.w}" height="${q.h}" viewBox="${q.z.x} ${q.z.y} ${q.z.w} ${q.z.a}">${q.z.h}</svg></g>`).join('')}</svg>`};
}
/* immagine da mandare: 1080 x 1350, con data e nome */
async function immagine(M,data){
  const s=3,mx=0,fam='"Inter Tight",Inter,Arial,sans-serif',c=document.createElement('canvas');c.width=1080;c.height=1350;const k=c.getContext('2d');k.fillStyle='#111';k.fillRect(0,0,1080,1350);
  const u=URL.createObjectURL(new Blob([M.svg.replace('<svg ',`<svg xmlns="${NS}" width="${W*2.62}" height="${H*2.62}" font-family="Inter Tight,Inter,Arial,sans-serif" font-weight="700" font-size="15" `)],{type:'image/svg+xml'})),i=new Image();i.src=u;await i.decode();
  await document.fonts?.load?.('900 60px "Inter Tight"').catch(()=>{});
  k.drawImage(i,(1080-W*2.62)/2,60,W*2.62,H*2.62);URL.revokeObjectURL(u);
  const x=(1080-W*2.62)/2;k.fillStyle='#f5f1e8';k.textBaseline='alphabetic';k.font=`900 54px ${fam}`;k.fillText(data,x,1290);k.font=`700 30px ${fam}`;k.textAlign='right';k.fillText('Notizie in 3 minuti',1080-x,1290);
  return new Promise(r=>c.toBlob(b=>r(new File([b],'notizie-in-3-minuti.png',{type:'image/png'})),'image/png'));
}
return{sagome,filo,ferma,manifesto,immagine,ricampiona};
})();
