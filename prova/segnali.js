/* Segnali dei tester. Senza un codice personale non parte nulla: i lettori normali non vengono misurati.
   Il codice arriva da un link (?t=abc234) o dal bot (startapp=t-abc234) e resta su questo dispositivo. ?t=no lo cancella.
   Quale persona c'e' dietro un codice sta scritto solo nel foglio privato, mai qui. Istruzioni: segnali/SEGNALI.md */
const Segnali=(()=>{
  const FOGLIO=''; // indirizzo dell'app web di Google, finisce con /exec. Vuoto: tutto spento
  const url=window.SEGNALI_PROVA||FOGLIO,tg=window.Telegram?.WebApp,inTg=!!tg?.initData;
  const leggi=k=>{try{return localStorage.getItem(k)}catch{return null}},scrivi=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
  const Q=new URLSearchParams(location.search),daBot=/^t-([a-z0-9]{6}|no)$/.exec(tg?.initDataUnsafe?.start_param||'')?.[1],nuovo=daBot||Q.get('t');
  let chi=leggi('tre.tester');
  if(nuovo==='no'){chi=null;scrivi('tre.tester',null)}else if(/^[a-z0-9]{6}$/.test(nuovo||'')){chi=nuovo;scrivi('tre.tester',chi)}
  const canale=inTg?'bot':Q.get('da')==='email'?'email':'sito';
  /* il codice sparisce dall'indirizzo, cosi' chi copia il link non lo passa ad altri */
  if(Q.has('t')||Q.has('da')){Q.delete('t');Q.delete('da');const s=String(Q);try{history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash)}catch{}}
  const id=()=>Math.random().toString(36).slice(2,10),visita=id();
  let ed='',L=null,da=0;
  const attivo=()=>!!(chi&&url);
  const manda=(evento,x={})=>{if(!attivo())return;const t=JSON.stringify({chi,visita,canale,edizione:ed,evento,...x});
    try{if(navigator.sendBeacon?.(url,t))return}catch{}try{fetch(url,{method:'POST',mode:'no-cors',keepalive:true,body:t}).catch(()=>{})}catch{}};
  /* tempo di lettura: solo con la pagina davanti agli occhi */
  const batti=()=>{if(L&&da){L.ms+=Date.now()-da;da=0}};
  const stato=()=>({lettura:L.id,modo:L.modo,schermata:L.max+1,totale:L.filo.length,notizia:L.filo[L.max]||'apertura',secondi:Math.round(L.ms/1000),previsti:L.previsti});
  const lascia=fine=>{if(!L)return;batti();if(L.ms!==L.inviati){L.inviati=L.ms;manda('lascia',stato())}if(fine)L=null};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)lascia();else if(L)da=Date.now()});
  addEventListener('pagehide',()=>lascia());
  const DOMANDE={1:'Cosa ti è rimasto in testa di oggi?',3:'Dove ti sei fermato, e perché?',5:'Cosa non hai capito?'};
  return{
    evento:(nome,notizia='',testo='')=>manda(nome,{notizia,testo}),
    apre(edizione){const prima=!ed;ed=edizione;if(prima)manda('apre')},
    inizia(modo,filo,previsti,at){L={id:id(),modo,filo,previsti:modo==='calma'?0:previsti,max:at,ms:0,inviati:0};da=Date.now();manda('inizia',stato())},
    schermata(i){if(L)L.max=Math.max(L.max,i)},
    lascia:()=>lascia(true),
    finisce(durata){if(!L)return;batti();
      /* toccare avanti fino in fondo non e' leggere: sotto un quarto del tempo e' "sfoglia" */
      manda(L.ms<durata*250?'sfoglia':'finisce',stato());L=null},
    /* ultima schermata, solo per i tester: una domanda lunedi', mercoledi' e venerdi', e il modo per smettere */
    chiedi(box,avviso){
      box.hidden=true;avviso.hidden=!attivo();if(!attivo())return;box.textContent='';
      const crea=(t,x={})=>Object.assign(document.createElement(t),x),d=DOMANDE[new Date().getDay()],chiave='tre.risposto',oggi=new Date().toDateString();
      if(d&&leggi(chiave)!==oggi){box.hidden=false;
        const f=crea('form'),a=crea('textarea',{id:'risposta',rows:3,maxLength:1000,placeholder:'Bastano poche parole'}),b=crea('button',{textContent:'Invia'});
        f.append(crea('label',{htmlFor:'risposta',textContent:d}),a,b);box.append(f);
        f.onsubmit=e=>{e.preventDefault();const t=a.value.trim();if(!t)return a.focus();manda('risponde',{testo:t,domanda:d});scrivi(chiave,oggi);f.replaceWith(crea('p',{textContent:'Inviata, grazie.'}))};
      }
      avviso.textContent='';const n=crea('span',{textContent:'Stai provando l\'app: registriamo aperture e letture per migliorarla. '}),s=crea('button',{textContent:'Smetti'});
      s.onclick=()=>{manda('smette');chi=null;scrivi('tre.tester',null);box.hidden=true;avviso.textContent='Fatto. Da ora non registriamo più nulla.'};
      n.append(s);avviso.append(n);
    }
  };
})();
