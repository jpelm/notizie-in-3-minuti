/* Notizie in 3 minuti: il foglio che raccoglie i segnali dei tester.
   Si incolla in Estensioni > Apps Script di un foglio Google privato. Istruzioni: segnali/SEGNALI.md */
const FUSO='Europe/Rome',SITO='https://jpelm.github.io/notizie-in-3-minuti/',BOT='https://t.me/TreMinuti_bot/Notizie3';
const COLONNE=['quando','chi','visita','canale','edizione','evento','lettura','modo','schermata','totale','notizia','secondi','previsti','testo','domanda'];
const EVENTI=['apre','inizia','lascia','finisce','sfoglia','approfondisce','fonte','ascolta','segue','condivide','risponde','smette'];
const NOMI={breve:'30 secondi',tre:'3 minuti',calma:'Ho tempo'};

function onOpen(){SpreadsheetApp.getUi().createMenu('Tre minuti').addItem('Aggiorna adesso','aggiorna').addItem('Prepara il foglio','prepara').addToUi()}

/* Da eseguire una volta. Si puo' ripetere: non cancella i dati */
function prepara(){
  const f=SpreadsheetApp.getActive(),fai=(nome,testa)=>{let s=f.getSheetByName(nome);if(!s){s=f.insertSheet(nome);s.getRange(1,1,1,testa.length).setValues([testa]).setFontWeight('bold');s.setFrozenRows(1)}return s};
  const t=fai('Tester',['codice','nome','attivo','avvisato il','link per il sito','link per il bot']);
  if(t.getLastRow()<2){const a='abcdefghjkmnpqrstuvwxyz23456789',lettera=n=>a[Math.floor(Math.random()*n)],codice=()=>lettera(23)+'x'.repeat(5).replace(/x/g,()=>lettera(a.length)); // inizia con una lettera: il foglio non lo scambia per un numero
    const R=[1,2,3,4,5,6].map(()=>{const c=codice();return[c,'','si','',SITO+'?t='+c,BOT+'?startapp=t-'+c]});t.getRange(2,1,R.length,1).setNumberFormat('@');t.getRange(2,1,R.length,6).setValues(R)}
  fai('Segnali',COLONNE).getRange('E:E').setNumberFormat('@');
  fai('Qualità',['data','notizie','errori di fatto','fonti sostituite','grafiche rifatte','note']);
  fai('Decisioni',['data','cosa abbiamo visto','cosa cambiamo','cosa ci aspettiamo','quando verifichiamo','com\'è andata']);
  if(!ScriptApp.getProjectTriggers().some(x=>x.getHandlerFunction()==='aggiorna'))ScriptApp.newTrigger('aggiorna').timeBased().everyHours(1).create();
  aggiorna();
}

/* Riceve un segnale. Codici sconosciuti o non attivi vengono scartati */
function doPost(e){
  const fine=ContentService.createTextOutput('ok');let x;
  try{const c=e.postData.contents;if(c.length>4000)return fine;x=JSON.parse(c)}catch(_){return fine}
  if(!x||!EVENTI.includes(x.evento))return fine;
  const f=SpreadsheetApp.getActive(),noto=f.getSheetByName('Tester').getDataRange().getValues().some(r=>String(r[0])===x.chi&&String(r[2]).toLowerCase().startsWith('s'));
  if(!noto)return fine;
  const l=LockService.getScriptLock();l.waitLock(10000);
  try{f.getSheetByName('Segnali').appendRow(riga(x,new Date()))}finally{l.releaseLock()}
  return fine;
}
const NUMERI=['schermata','totale','secondi','previsti'];
function riga(x,ora){return COLONNE.map(k=>k==='quando'?ora:NUMERI.includes(k)?(Number.isFinite(x[k])?x[k]:''):
  /* un testo che comincia per = + - @ non deve diventare una formula */
  testo(String(x[k]??'').slice(0,1000)))}
function testo(t){return String(t).replace(/^(?=[=+@\t\r]|-.)/,"'")}

/* Ricalcola Griglia, Abbandoni, Tempi e Risposte */
function aggiorna(){
  const giorno=d=>Utilities.formatDate(new Date(d),FUSO,'yyyy-MM-dd'),f=SpreadsheetApp.getActive(),S=f.getSheetByName('Segnali').getDataRange().getValues().slice(1).map(r=>Object.fromEntries(COLONNE.map((k,i)=>[k,k==='edizione'&&r[i]?.getTime?giorno(r[i]):r[i]])));
  const T=f.getSheetByName('Tester').getDataRange().getValues().slice(1).filter(r=>r[0]&&r[1]).map(r=>({codice:String(r[0]),nome:String(r[1])}));
  const V=calcola(S,T,giorno,new Date());
  for(const nome in V){const s=f.getSheetByName(nome)||f.insertSheet(nome),R=V[nome],n=Math.max(...R.map(r=>r.length));
    s.clear();s.getRange(1,1,R.length,n).setNumberFormat('@').setValues(R.map(r=>[...r,...Array(n-r.length).fill('')].map(testo)));s.getRange(1,1,1,n).setFontWeight('bold');s.setFrozenRows(1)}
}
function calcola(S,T,giorno,ora){
  const nome=c=>T.find(t=>t.codice===c)?.nome,V=S.filter(x=>nome(x.chi)).map(x=>({...x,g:giorno(x.quando)}));
  const G=[...Array(14)].map((_,n)=>giorno(new Date(ora.getTime()-(13-n)*864e5)));
  const voto=(c,g)=>{const E=V.filter(x=>x.chi===c&&x.g===g).map(x=>x.evento);return E.includes('finisce')?'finito':E.includes('sfoglia')?'sfogliato':E.length?'aperto':'-'};
  const Griglia=[['tester','finite negli ultimi 7 giorni',...G]];
  T.forEach(t=>{const v=G.map(g=>voto(t.codice,g));Griglia.push([t.nome,v.slice(-7).filter(x=>x==='finito').length+' su 7',...v])});
  /* una lettura manda piu' segnali: vale l'ultimo, ma chi ha finito ha finito */
  const L={};V.filter(x=>x.lettura).forEach(x=>{const p=L[x.lettura];if(!p||!['finisce','sfoglia'].includes(p.evento))L[x.lettura]=x});
  const tutte=Object.values(L),fermi=tutte.filter(x=>!['finisce','sfoglia'].includes(x.evento));
  const A={};tutte.forEach(x=>{const k=x.edizione+'|'+x.modo;(A[k]=A[k]||[]).push(x)});
  const Abbandoni=[['edizione','lettura','letture iniziate','arrivate in fondo','sfogliate','dove si sono fermati']];
  Object.keys(A).sort().reverse().forEach(k=>{const[e,m]=k.split('|'),R=A[k];Abbandoni.push([e,NOMI[m]||m,R.length,R.filter(x=>x.evento==='finisce').length,R.filter(x=>x.evento==='sfoglia').length,
    R.filter(x=>fermi.includes(x)).map(x=>`${nome(x.chi)}: ${x.schermata} di ${x.totale} (${x.notizia})`).join('; ')])});
  const Tempi=[['giorno','tester','lettura','secondi veri','secondi promessi','esito']];
  tutte.slice().reverse().forEach(x=>Tempi.push([x.g,nome(x.chi),NOMI[x.modo]||x.modo,x.secondi,x.previsti||'-',x.evento==='finisce'?'finito':x.evento==='sfoglia'?'sfogliato':'fermato']));
  const Risposte=[['giorno','tester','domanda','risposta']];
  V.filter(x=>x.evento==='risponde').reverse().forEach(x=>Risposte.push([x.g,nome(x.chi),x.domanda,x.testo]));
  return{Griglia,Abbandoni,Tempi,Risposte};
}
