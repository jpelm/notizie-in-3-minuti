# La scansione: dove si guarda, che cosa si sceglie

**Si guarda largo, si sceglie stretto.** Ogni mattina si passano tutte le aree qui sotto. Nell'edizione entra solo ciò che serve per capire la giornata.

## 0. Il lettore, e la domanda che decide

Regola di Jacopo, 31 dicembre 2026. **Viene prima di ogni altra regola di questo file.**

Chi legge guida gruppi internazionali, consiglia governi, scrive a sua volta analisi ed editoriali. Ha già visto i titoli. Vuole **un quadro del mondo, dalla politica estera alla scienza**, e vuole capire qualcosa che ieri non aveva capito.

**La domanda: tra un anno conterà ancora?** Se no, resta fuori.

| Entra | Resta fuori |
|---|---|
| Chi guida, blocca o lascia un'istituzione mondiale | L'episodio singolo: un naufragio, un incendio, un arresto, un raid tra tanti |
| Uno spostamento di alleanze, armi, tecnologia, capitali, materie prime | Bollo, bollette, bonus, scioperi, scadenze pratiche |
| Una decisione di una banca centrale e la sua diagnosi | La seduta di Borsa, il prezzo del giorno |
| Un risultato scientifico che cambia un modello o una previsione | La curiosità, il primato, lo studio che non cambia niente |
| Un fenomeno quando cambia direzione: migrazioni, clima, demografia | L'ultimo caso del fenomeno |
| Politica italiana quando sposta Europa, conti pubblici o alleanze | La cronaca parlamentare |

Un episodio non è piccolo perché le persone contino poco. È che da solo non fa capire il mondo: si racconta il fenomeno, quando si muove.

**Ogni notizia ha quattro passaggi:** il fatto (`cambiato`, `fatto`), le forze che l'hanno prodotto (`forze`), che cosa sposta (`conta`), e nell'`analisi` anche la tesi contraria più solida. Chi scrive analisi di mestiere cerca il dettaglio che decide: la procedura, il voto, la clausola, la data.

**`trama`**, obbligatoria, da 30 a 80 parole: che cosa lega i fatti del giorno. Comincia con "Una nostra lettura", perché è un'interpretazione.

### Fonti: solo primo livello

Documenti ufficiali, riviste scientifiche, agenzie internazionali, grandi testate, centri studi riconosciuti. L'elenco è `PRIMO` in `prova/controlla.py`, e **il controllo si ferma** se un link porta altrove, anche nei `dossier`. Conta il sito, non il nome: una copia di Reuters su un portale minore non passa. Se una fonte autorevole manca dall'elenco, chiedila a Jacopo. Per uno studio serve la rivista, non chi lo riassume.

### "Non lo sappiamo" si scrive solo dopo averlo cercato

Il 31 dicembre 2026 avevamo scritto che non si sapeva perché Washington e Mosca bloccassero la favorita all'ONU. La stampa internazionale, da Politico al Washington Post, ne scriveva da settimane. Ci eravamo fermati a una fonte sola.

1. Ogni frase di `non_sappiamo` richiede **almeno due ricerche dedicate**, con la domanda scritta com'è: "perché la Russia si oppone a...". Una in inglese e una nella lingua del Paese coinvolto.
2. **"Non dichiarato" non vuol dire "sconosciuto".** Se i governi tacciono ma la stampa autorevole ricostruisce, si scrive che cosa ricostruisce e chi lo dice.
3. Quando qualcuno si oppone, si chiede sempre anche **chi sostiene invece**. Spesso è lì la notizia.

### Ogni mattina cerca anche

1. Nazioni Unite, G7, G20, NATO, Unione europea: chi decide, chi blocca, che cosa scade oggi
2. Federal Reserve, BCE, Banca del Giappone, Fondo monetario: documenti, non commenti
3. Nature, Science, The Lancet, PNAS delle ultime due settimane
4. Copernicus, Organizzazione meteorologica mondiale, Agenzia internazionale dell'energia
5. Materie prime, chip, credito all'intelligenza artificiale
6. Che cosa finisce o comincia oggi e domani: mandati, trattati, leggi

Il 31 dicembre 2026 nessuno di noi aveva visto che l'ONU restava senza segretario generale il giorno dopo.

### La frontiera: tecnologia, difesa, spazio, IA, biotech, capitale

Regola di Jacopo, 31 dicembre 2026: **questa parte non può essere scarna.** Ogni edizione copre almeno cinque di queste sette aree: difesa, spazio, IA, biotech e medicina, venture capital, tecnologia e robotica, scienza. Sotto cinque il controllo si ferma. Per queste aree vale una finestra di **tre settimane**: conta la portata, non l'ora.

| Area, e `tema` | Dove si guarda ogni mattina | Che cosa entra | Che cosa resta fuori |
|---|---|---|---|
| Difesa, `Difesa` | Breaking Defense, Defense News, DefenseScoop, Defense One, Janes, IISS, RUSI | Dottrina, comandi, bilanci, armi nuove, export | Il singolo contratto |
| Spazio, `Spazio` | SpaceNews, Air and Space Forces Magazine, NASA, ESA, SpacePolicyOnline | Armi e regole in orbita, accesso allo spazio, costellazioni, Luna | Il lancio di routine, la foto |
| IA di frontiera, `IA` | Blog e documenti dei laboratori, The Information, MIT Technology Review, Quanta, Axios, Semafor | Capacità nuove dimostrate, accesso, sicurezza, energia, calcolo | L'aggiornamento di un prodotto, la classifica |
| Biotech e medtech, `Biotech` | STAT, Endpoints News, Nature Medicine, The Lancet, NEJM, FDA, EMA | Approvazioni che aprono una categoria, studi decisivi, sicurezza | La designazione, il primo paziente, il comunicato |
| Venture capital, `Investimenti` | Crunchbase News, PitchBook, Sifted, Financial Times, The Information | Dove si sposta il capitale in deep tech, IA, robotica, difesa, biotech, spazio. Un round solo se cambia un settore | Il round della settimana, il software d'ufficio |
| Robotica e tecnologia, `Tecnologia` | IEEE Spectrum, The Robot Report, EE Times, Ars Technica, Physics World | Chip, quantistica, fusione, materiali, robot al lavoro davvero | La dimostrazione in video |
| Scoperte, `Scienza` | Nature, Science, PNAS, Quanta, Scientific American | Ciò che cambia un modello | La curiosità |

**Un laboratorio o un'azienda che parla di sé è fonte primaria, non prova.** Si cerca chi ha verificato e si scrive che cosa manca. Vale per tutti, comprese le aziende che producono gli strumenti con cui lavoriamo: Claude è di Anthropic, quindi le notizie su Anthropic chiedono sempre una fonte esterna.

## 1. Il filtro del mattino

L'edizione si legge alle 8, ma deve reggere fino a cena. Per ogni notizia: **"Se la leggo alle 20, è ancora giusta e mi serve?"** Se no, resta fuori o si racconta la sua parte stabile.

Ogni notizia porta il campo `mattina`:

| Valore | Che cos'è | Esempio |
|---|---|---|
| `oggi` | Deve ancora succedere, con l'ora italiana | Alle 12:30 il Senato vota la fiducia |
| `deciso` | È chiuso e non cambia più | Un pagamento arrivato, una legge approvata, uno studio pubblicato |
| `notte` | È successo dopo le 21, mentre l'Italia dormiva | Una decisione a Washington, un annuncio a Tokyo |
| `spiega` | Fa capire perché una cosa cambia, anche se il fatto è di ieri | Come funziona la tregua di Capodanno |
| `eccezione` | Si muove ancora, ma è troppo grande per lasciarla fuori | Un raid che rompe le relazioni tra due Paesi |

Al massimo una `eccezione` nelle storie.

**Restano fuori:** bilanci che salgono di ora in ora, prezzi in movimento, dichiarazioni di risposta ad altre dichiarazioni, indiscrezioni attese in giornata.

## 2. Guerre e crisi

Si controllano **ogni mattina**, anche quando poi non entrano: Ucraina e Russia, Israele, Gaza e Libano, Iran e Golfo, Yemen e Mar Rosso, Sudan, Taiwan e Mar Cinese, Caraibi. L'elenco si aggiorna quando un conflitto nasce o finisce.

Si racconta **che cosa è cambiato nel conflitto**, non il bollettino: territorio, tregue, trattative, armi, civili, energia, rotte. Il numero dei morti si mette nei `numeri` con fonte e ora, e nel titolo solo se è definitivo o se è la notizia. I morti non si tolgono mai dal racconto per renderlo più ordinato.

Per ogni guerra servono **almeno due versioni**, e una fonte che non sia una delle parti: ONU, Security Council Report, ReliefWeb, Institute for the Study of War per le mappe, ACLED per gli eventi.

## 3. Le aree

L'ordine segue il sole: si parte da dove la giornata è già avanti. Gli orari sono italiani, d'inverno.

| Area | Alle 6:00 in Italia sono le | Da dove cominciare | Che cosa cercare |
|---|---|---|---|
| Giappone | 14:00 | Nikkei Asia, NHK World, Kyodo, Japan Times | Industria, chip, Banca del Giappone, difesa |
| Cina | 13:00 | Caixin Global, South China Morning Post, Xinhua (Stato) | Regole, AI, export, immobiliare, Taiwan |
| Paesi del Golfo | 8:00 o 9:00 | The National, Arab News, Al Jazeera, AGBI | Energia, fondi sovrani, mediazioni, rotte |
| Russia | 8:00 a Mosca | Meduza, The Moscow Times, Interfax, TASS (Stato) | Guerra, sanzioni, energia, potere interno |
| Israele | 7:00 | Times of Israel, Haaretz, The Jerusalem Post | Guerra, governo, tecnologia |
| Europa geografica | da 5:00 a 8:00 | Reuters, Euronews, Politico Europe, Kyiv Independent, Balkan Insight, la testata nazionale del Paese | UE, Regno Unito, Svizzera, Norvegia, Ucraina, Balcani, Turchia, Caucaso |
| Italia | 6:00 | ANSA, AGI, Adnkronos, Sky TG24, Gazzetta Ufficiale | Agenda del giorno, Parlamento, impresa |
| Stati Uniti | mezzanotte a New York | Associated Press, Reuters, NPR, Fox News, Axios | Casa Bianca, Congresso, tribunali, tecnologia |
| Canada | mezzanotte a Toronto | CBC, The Globe and Mail, The Canadian Press | Commercio con gli USA, energia, minerali |

**Il resto del mondo non sparisce:** ogni mattina un passaggio veloce su India, Africa, America Latina e Sud-est asiatico, da agenzie internazionali.

**Media di Stato o vicini a un governo** (Xinhua, TASS, Al Jazeera per il Qatar, The National per Abu Dhabi, Arab News per l'Arabia Saudita): valgono per sapere **che cosa dice quel governo**. Sui suoi interessi non bastano mai da soli, e nel testo si scrive "secondo".

## 4. I temi

| Tema | Da dove cominciare | Che cosa cercare |
|---|---|---|
| Venture capital | Sifted, Crunchbase News, PitchBook News, TechCrunch, EU-Startups | Dove si spostano i soldi, non ogni singolo round |
| Private equity | Private Equity International, PE Hub, BeBeez per l'Italia | Acquisizioni, uscite, debito, raccolta dei fondi |
| Tecnologia | MIT Technology Review, IEEE Spectrum, Ars Technica, BleepingComputer, blog ufficiali | Cosa si può fare oggi che ieri non si poteva |
| Scienza | Nature, Science, The Lancet, NEJM, JAMA, arXiv, bioRxiv | Un risultato, quanto è solido, cosa non dimostra |
| Mercati | Banca centrale europea, Federal Reserve, Banca del Giappone, Borsa Italiana, Reuters, Il Sole 24 Ore | Un movimento e il meccanismo che lo spiega |

**Un round o un'acquisizione** entra se dice qualcosa sul settore. L'importo arriva da chi vende la notizia: si scrive chi lo dichiara, e se la valutazione non è pubblica lo si dice.

**Uno studio** si legge nell'originale, almeno riassunto, metodo e limiti. Si scrive quante persone o quanti casi, chi ha pagato, se è stato rivisto da altri. Un preprint (arXiv, bioRxiv) si chiama così: "non ancora rivisto da altri scienziati". Un test sui topi non è una cura.

**Se un articolo è a pagamento** e non lo puoi leggere, non lo citi: cerca il documento originale o un'altra testata. Il titolo da solo non è una fonte.

## 5. L'approfondimento sui mercati

Uno al giorno, dal martedì al sabato, quando c'è un movimento da spiegare. La domenica, il lunedì e dopo un giorno di Borse chiuse si salta, o si guarda alla settimana che arriva.

La mattina è l'ora giusta: Wall Street ha chiuso alle 22:00 italiane e Tokyo chiude alle 7:30 (alle 8:30 con l'ora legale). **Si usano solo prezzi di chiusura**, con data e mercato. Mai prezzi in corso.

Risponde a tre domande: **che cosa si è mosso, perché secondo le fonti, che effetto può avere su mutui, imprese, risparmi o prezzi.** Un tema solo: tassi, valute, energia, un settore, un'asta di titoli.

- Il motivo di un movimento è quasi sempre un'interpretazione: "secondo gli analisti di", con il nome.
- Mai consigli, mai previsioni nostre, mai "conviene", "è il momento", "occasione".
- In `limiti` si scrive sempre: "Non è un consiglio di investimento."

## 6. Come si compone l'edizione

| Lettura | Che cosa contiene | Quante |
|---|---|---|
| **3 minuti** | Il quadro del mondo: da 3 a 4 tra politica estera, guerra e difesa, poi economia, e sempre almeno una di scienza o clima | 7 `storie` |
| **Ho tempo** | Le 7 storie con l'analisi intera, più quelle della stessa levatura | Da 16 a 19 in totale, mai oltre 20 |

**Per entrare nei 3 minuti** una notizia supera due prove:

1. **Impatto:** cambia qualcosa per molte persone, per l'Italia o l'Europa, oppure per un intero settore. Curiosa non basta.
2. **Fonti:** almeno **3 indipendenti**, oppure 2 se una è la fonte primaria. Articoli con la stessa `origine` contano come uno. Se non ci arriva va in `altre`, per quanto sia bella.

**Ogni notizia ha un `tema`**, uno solo, scelto per quello che conta di più al lettore: `Italia`, `Europa`, `Mondo`, `Conflitti`, `Difesa`, `Economia`, `Investimenti` (venture capital e private equity), `Tecnologia`, `IA`, `Spazio`, `Biotech`, `Scienza`. L'app mette vicine le notizie dello stesso tema.

### L'apertura è il mondo

Regola di Jacopo: **si apre con politica estera, guerre, difesa e intelligence.**

- **Le prime 3 storie** hanno tema `Conflitti`, `Mondo` o `Difesa`. Il controllo si ferma se non è così. Anche il titolo dell'apertura e la prima frase da raccontare vengono da lì.
- **La quarta** di solito resta sul mondo, se la giornata lo offre.
- **Le ultime 3:** economia, tecnologia, scienza, clima. Almeno una di `Scienza`, almeno una di economia in tutta l'edizione. Guerra e difesa sono al massimo 4 su 7.
- **Da guardare ogni mattina, tutti:** Stati Uniti, Cina, Giappone, Russia, Iran, Israele, più ogni focolaio della sezione 2. Guardare tutti non vuol dire pubblicare tutti: apre chi ha il fatto più importante.
- **Più storie di conflitto vanno bene**, se sono fatti diversi. Due notizie sulla stessa guerra diventano una.

**`Difesa`** comprende forze armate, armi e industria militare, basi, alleanze, deterrenza nucleare, spionaggio, sabotaggi, attacchi informatici di Stato.

| Da dove cominciare | Per che cosa |
|---|---|
| Reuters, Associated Press, Defense News, Breaking Defense, Janes | Decisioni, armi, contratti, esercitazioni |
| RID, Analisi Difesa | Italia e NATO |
| Institute for the Study of War, IISS, RUSI, CSIS | Contesto e mappe, non primi annunci |
| The Record, Bellingcat, comunicati delle agenzie nazionali | Intelligence, spionaggio, attacchi di Stato |

**Con l'intelligence la cautela è doppia.** Un servizio segreto che parla ha uno scopo. Si scrive sempre "secondo", si dice quale governo parla e che cosa non mostra, e lo stato è `Da verificare` se manca una conferma indipendente. Mai pubblicare posizioni di truppe o dettagli utili a colpire qualcuno.

**"Ho tempo" si compone così:** 7 `storie`, da 7 a 10 `altre` complete, da 2 a 3 `approfondimenti`. Niente brevi, niente quote per area o per tema. Se le notizie forti sono 9, l'edizione ne ha 9.

### La prova del lettore

**"Che cosa capisce, dopo, che prima non sapeva?"** Se la risposta è un'informazione e non una comprensione, la notizia non è pronta.

- **Titoli precisi, mai a effetto.** "Ankara rimuove gli S-400 e riapre la partita degli F-35", non "si libera dei missili".
- **Lingua colta e limpida.** Niente gergo, ma nemmeno spiegazioni scolastiche. Il nome dell'istituzione, della legge, della clausola si scrive.
- **Di rilievo e fresca, tutte e due.** Per scienza e clima vale una finestra di due settimane.
- **Una storia già uscita** non torna, salvo un fatto eclatante: vedi sotto.
- **Guarda dentro le notizie:** se il fatto più forte è una riga di un'altra notizia, diventa una notizia sua.
- **Controllo finale:** Financial Times, Economist, Foreign Affairs, Le Monde. Se una grande questione è lì e da noi manca, spiega perché.

### I grandi dossier: `dossier`

Regola di Jacopo, 31 dicembre 2026: **non si perde tempo a seguire filoni sotto il nostro livello.** Il campo `seguiti` non esiste più. Al suo posto ci sono da 4 a 8 questioni aperte, con la stessa domanda dell'edizione: tra un anno conterà ancora?

**Si aggiorna solo quando qualcosa si muove.** Nei giorni fermi il dossier si copia dall'edizione di ieri senza toccarlo, togliendo `cambio`. Il tempo risparmiato va alla frontiera.

| Campo | Contenuto |
|---|---|
| `id`, `nome` | Stabili nel tempo. Il nome ha al massimo 6 parole |
| `domanda` | La questione ancora aperta, con il punto interrogativo. Se non riesci a scriverla, non è un dossier |
| `punto` | A che punto siamo, massimo 45 parole |
| `decide` | Che cosa la deciderebbe: un fatto osservabile, non "gli sviluppi" |
| `mosso` | Data dell'ultimo cambiamento vero. Non la data di oggi per abitudine |
| `cambio` | Solo se si è mosso oggi o ieri: una frase |
| `tappe` | Da 1 a 8 passaggi che contano davvero, con data. Non i titoli dei giorni passati |
| `fili` | I `filo` delle notizie collegate: l'app mostra da sola quelle di oggi |
| `fonti` | Solo primo livello, come il resto |

- **Entra** una questione che riguarda equilibri di potere, energia, tecnologia, economia, clima o istituzioni. Mai solo guerre.
- **Esce** se è ferma da 30 giorni o se la domanda ha avuto risposta. Oltre gli 8, per una che entra ne esce una.
- **La scelta dei dossier è di Jacopo.** Tu proponi entrate e uscite nella conferma.
- **Non fanno muovere un dossier:** un altro raid, un bilancio che sale, una dichiarazione, un rinvio.

**Una storia già uscita non torna in edizione.** Rientra solo per un fatto eclatante, al massimo 2 volte per edizione, con il campo `rientra`: una guerra comincia, finisce o si allarga; un accordo viene firmato o crolla; un leader cade; si usa un'arma nuova; una decisione definitiva cambia le regole per tutti.

**L'apertura sul mondo si fa con fatti nuovi**, non con la puntata di oggi delle solite guerre.

### Che cosa blocca la consegna

`prova/controlla.py` si ferma se trova uno di questi errori, tutti successi il 30 dicembre 2026:

- una delle prime 3 storie che non è politica estera, guerra, difesa o intelligence
- più di 2 storie già uscite negli ultimi 7 giorni
- una storia già uscita senza `rientra`, o con lo stesso titolo di ieri
- più di una notizia di Formula 1 già uscita ieri
- appunti di lavoro nei testi
- più di 2 grafiche con solo una cifra
- meno di 8 o più di 20 notizie, o meno di cinque aree di frontiera su sette
- una storia con un `filo` che somiglia a uno già uscito, senza il campo `distinta`: una frase che spiega perché è davvero un'altra storia. Il lettore non la vede

Un blocco non si aggira cambiando nome al `filo` o una parola al titolo: si cambia notizia. Se alle 7:30 il controllo è ancora fermo, scrivi a Jacopo quali errori restano.

**Dopo che l'edizione è online**, ordine, testi e apertura si cambiano solo se Jacopo lo chiede, e lo scrivi nella conferma.

### Prima di dire "non c'è altro di nuovo"

Il 31 dicembre 2026 l'edizione aveva sei storie vecchie con un nome nuovo, e mancavano la Turchia che rimanda via gli S-400, il rapporto del Pentagono sulla Cina, il dazio sul rame e l'ONU senza un segretario generale. Erano tutte su Associated Press o Reuters da ore.

Ogni sera e ogni mattina, **prima di scegliere**, fai queste ricerche con la data del giorno e annota il primo risultato davvero nuovo di ognuna:

1. ministero della Difesa, NATO, Pentagono
2. spionaggio, arresti, sabotaggio, intelligence
3. Cina e Taiwan, forze armate
4. Giappone e Corea, difesa e governo
5. Casa Bianca: decreti, dazi, telefonate tra leader
6. Israele, Iran, Turchia: decisioni di governo
7. attacchi informatici a Stati e infrastrutture
8. le prime pagine di Associated Press, Reuters e di due quotidiani italiani

Se un tema non dà niente di nuovo, lo scrivi. Una storia vecchia non riempie il posto.

### Prima si sceglie, poi si scrive

1. **Entro le 23:00** manda a Jacopo **30 titoli**, almeno 12 di frontiera, uno per riga, in ordine di forza: titolo, perché conta in una frase, fonti trovate.
2. Jacopo taglia e risponde. **Se non risponde entro mezzanotte**, tieni i 18 più forti secondo la prova del lettore e scrivilo nella conferma.
3. Scrivi solo quelli scelti. Il tempo risparmiato va in fonti e scene.
4. **Alle 6:00** controlla che cosa è successo nella notte: una notizia grande può sostituire la più debole, o cambiare una storia già scritta.

Esempio da seguire: l'edizione del 30 dicembre 2026 in `prova/edizioni/`, scesa da 19 a 12 notizie.

## 7. Che cosa scrivere nella conferma

Le notizie scelte, le tre escluse più a fatica e perché. Le aree si guardano tutte, ma non devono comparire tutte: un'area vuota va bene, un'area non guardata si dichiara. Così Jacopo vede dove la scansione è debole.

## Sei regole di selezione

Jacopo, 30 dicembre 2026.

1. Per ogni notizia scrivi in una frase che cosa il lettore capisce o può fare dopo averla letta. Se la frase è generica, scartala, anche se serve a una quota.
2. Non esistono quote da riempire. Conta solo la prova del lettore.
3. Le guerre si contano per argomento, non per sezione.
4. Le fonti sono indipendenti solo se l'origine è diversa: due testate che riprendono Reuters valgono una.
5. Nei titoli usa soglie stabili, non totali giornalieri.
6. Nel resoconto indica le tre notizie più deboli e perché sono rimaste.
7. Nei campi pubblicati non entrano appunti di lavoro. Vietate frasi come "secondo fonti secondarie aperte", "va attribuito finché", "va scritto circa", "finestre diverse da tenere separate": al lettore si dice che cosa si sa, chi lo dice e che cosa manca.
8. Prima di consegnare rileggi `non_sappiamo` accanto a `fatto`: non devono contraddirsi.
9. Le 3 notizie di Formula 1 non possono essere le stesse di ieri. Se una storia continua, serve un fatto nuovo.

## Formula 1

Tre notizie al giorno, in fondo all'edizione, nel campo `formula1`. Stanno fuori dai 3 minuti e non contano nel totale delle 10-12.

- **Formato:** come `altre`, con `"tema": "Formula 1"`, `sappiamo`, `non_sappiamo` e sempre una grafica.
- **Che cosa entra:** decisioni ufficiali, regole, contratti, risultati, tecnica. Una sulla Ferrari quando c'è un fatto vero, non per obbligo.
- **Che cosa resta fuori:** classifiche nostalgiche, battute tra piloti, titoli costruiti su mezza frase.
- **Fine settimana di gara:** venerdì prove, sabato qualifiche, domenica gara e classifica. Orari sempre in ora italiana.
- **Voci di mercato:** se una testata autorevole (BBC, Gazzetta, Sky, Autosport, The Race) riporta un fatto preciso, è una notizia e va nel titolo, con il nome di chi lo scrive. Si scrive sempre chi lo dice. Se nessuna fonte ufficiale conferma, `"stato": "Da verificare"`.
- **Fonti:** almeno 2 indipendenti. `orientamento` è `null`, oppure `Fonte primaria` per FIA, Formula1.com, squadre e piloti.

### X, in prova

X serve a due cose diverse.

1. **Annunci ufficiali.** Un post di FIA, Formula 1, squadre o piloti si può citare come `Fonte primaria`, con il link al singolo post. Controlla nome dell'account, spunta e data. Gli account ammessi sono in `X_UFFICIALI` dentro `prova/controlla.py`: se ne manca uno, segnalalo a Jacopo.
2. **Spunti.** I post di giornalisti servono a capire che cosa cercare, non a dimostrarlo. In edizione si cita la testata che conferma.

Mai: account di tifosi, parodie, aggregatori, screenshot, numero di like come prova di importanza. Un post ufficiale dimostra che la squadra l'ha detto, non che sia vero: serve sempre anche una testata. Se X non si apre, si va avanti senza. Non si inseriscono password.

### Grafiche

Non si disegnano livree, marchi, volti o tracciati a memoria. Scene disponibili in `prova/`: `muretto` (un posto vuoto), `monta` (due parti che si uniscono), `tetto` (un limite, con `"ipotesi": true` se non è deciso), `podio`, `distacco`, `semaforo` (riservata all'apertura della sezione).

I ritratti incisi (`ritratto`) li prepara Claude, da foto con licenza libera. Puoi usare solo quelli già presenti in `prova/ritratti/`, copiando il `credito` così com'è.
