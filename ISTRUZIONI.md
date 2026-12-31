# Istruzioni per chi scrive l'edizione

Ogni mattina **si crea un solo file di contenuti**, in `prova/edizioni/`. Dove guardare e che cosa scegliere sta in `SCANSIONE.md`: si legge prima di cominciare. Le immagini per Instagram stanno in `caroselli/` e si creano solo con `carosello.py`: le regole sono in `CAROSELLI.md`. L'email quotidiana sta in `newsletter/` e si crea solo con `newsletter.py`: le regole sono in `NEWSLETTER.md`. Tutto il resto (`index.html`, `app.js`, `grafiche.js`, `grafiche.html`, `controlla.py`, queste istruzioni) non si tocca e non si rigenera: se qualcosa non va, segnalalo a Jacopo.

## Ogni giorno, entro le 7:30

1. Aggiorna la tua copia della repo e rileggi `ISTRUZIONI.md` e `SCANSIONE.md`: possono essere cambiati. Leggi l'ultima edizione in `edizioni/`, per dare continuità alle storie.
2. Segui **Il metodo**, qui sotto, e crea `prova/edizioni/AAAA-MM-GG.json`. Usa come modello l'ultima edizione in `edizioni/`, che è già rivista.
3. Esegui `python3 prova/controlla.py`: verifica il file e aggiorna `prova/edizioni/indice.json`.
4. **Con un `ERRORE` non si consegna.** Correggi e ripeti. Gli `AVVISO` si leggono uno per uno: si correggono, oppure si spiega il motivo nella conferma.
5. Pubblica su `main` solo i due file dentro `prova/edizioni/` e manda la conferma a Jacopo. **Non copiare nulla in `edizioni/`:** l'edizione va in linea dopo la revisione e il suo ok.
6. Quando Jacopo conferma che è in linea, crea email e carosello da `edizioni/`, manda le anteprime e aspetta il suo ok.

**Se non riesci a finire in tempo,** consegna meno notizie ma verificate, senza scendere sotto 8. Se non arrivi a 8 non consegnare: resta online l'edizione di ieri, con la sua data. Avvisa Jacopo.

**Se scopri un errore dopo la pubblicazione,** segnalalo subito a Jacopo con la fonte e la correzione proposta.

Le edizioni vecchie non si cancellano: formano l'archivio.

## Il metodo

Vale per ogni notizia, di qualunque tema. `controlla.py` vede se il file è ben formato, **non se è vero**: quello dipende da questi passaggi. Si fanno nell'ordine, uno alla volta su tutta l'edizione. La raccolta può cominciare la sera prima, la seconda verifica si fa sempre la mattina.

### 1. Scegliere

Fai la scansione di tutte le aree e i temi di `SCANSIONE.md` e raccogli circa il doppio delle notizie che servono. Passa ognuna dal **filtro del mattino**: se alle 20 non è ancora giusta e utile, resta fuori o si racconta la sua parte stabile. Poi tieni quelle che superano tre domande: cambia qualcosa per chi legge o per il mondo in cui vive? C'è un fatto nuovo rispetto a ieri? Si può verificare oggi?

### 2. Leggere

Apri gli articoli e leggili: il riassunto di un motore di ricerca o di un aggregatore serve a trovare la fonte, non è la fonte. Per ogni notizia annota **chi lo dice, quando, e come fa a saperlo**. Se due articoli portano alla stessa origine, hai una fonte sola.

### 3. Pesare

Ogni frase che scrivi è di uno di questi quattro tipi, e il lettore deve capire quale:

| Tipo | Quando | Come si scrive |
|---|---|---|
| Fatto | Confermato da fonti indipendenti, o da un atto ufficiale | Senza attributi |
| Versione | Lo dice una parte, o una sola fonte | "Secondo...", con il nome |
| Deduzione | Lo ricavi tu dai fatti | "Potrebbe", "suggerisce" |
| Contesto | Precedenti, confronti, primati, "mai", "sempre" | Solo se lo dice una fonte aperta oggi, mai a memoria |

Una frase che non sai classificare si toglie. **Analisi, dettagli e grafica seguono le stesse regole del fatto:** ogni numero e ogni nome proprio si trova in una fonte elencata, e i numeri dell'analisi compaiono anche in `numeri`.

### 4. Smentire

Finita la scrittura, rileggi ogni notizia cercando di dimostrare che è sbagliata:

- **È ancora vera?** Cerca l'aggiornamento più recente, soprattutto per bilanci, voti, prezzi e trattative.
- **Chi la nega?** Cerca la versione dell'altra parte.
- **Ogni numero, data, nome e luogo coincide con la fonte?** Riaprila e confronta, non andare a memoria.
- **Che cosa manca?** Chiediti quale informazione farebbe cambiare giudizio al lettore: le persone coinvolte, quanto costa, chi decide, da quando. Se esiste e non c'è, aggiungila.
- **Il titolo promette più del testo?** Allora si abbassa il titolo.

Un dato che non supera la verifica si toglie, **in tutti i campi in cui compare**: cerca nel file prima di chiudere. Dopo ogni taglio rileggi il paragrafo intero: deve restare una frase compiuta. Una notizia che non regge senza quel dato si scarta.

### 5. Disegnare

La grafica nasce dal testo già verificato, mai prima. Guarda ogni immagine come la vedrà il lettore: c'è, si legge, non esce dal riquadro, dice la stessa cosa del testo, è diversa dalle altre di oggi. Poi falla guardare a chi non conosce la notizia (vedi "La prova del titolo coperto").

### 6. Rileggere da estraneo

Rileggi tutta l'edizione, meglio in una sessione nuova o con un'altra AI che riceve solo il testo e i link. Leggi il file pubblicato parola per parola, non la tua memoria di ciò che hai scritto. Il compito è trovare errori, non confermare: frasi non sostenute dalle fonti, contraddizioni tra una notizia e l'altra, passaggi che non si capiscono.

Poi leggi titoli e testi **ad alta voce**, perché l'app li legge davvero a chi tocca "Ascolta": frasi brevi, un verbo per frase, niente parentesi né sigle non spiegate. Se inciampi tu, inciampa anche la voce.

### 7. Imparare

Per ogni errore trovato, da te, da Jacopo o da un lettore, chiediti **quale passaggio avrebbe dovuto fermarlo**. Correggi il caso, poi ricontrolla tutta l'edizione cercando altri errori dello stesso tipo. Nella conferma proponi a Jacopo la regola generale che manca, se manca.

### Se il tempo non basta

Si riduce il numero delle notizie, mai i passaggi. Se tutta l'edizione è pronta in pochi minuti, qualche passaggio è stato saltato.

## Le tre letture

- **30 secondi:** le 3 frasi di `da_raccontare`.
- **3 minuti:** l'apertura e le 7 `storie`: `cambiato`, `fatto`, `forze`, `conta`.
- **Ho tempo:** da 16 a 19 notizie, senza timer, con l'`analisi` intera: 7 `storie`, da 7 a 10 `altre`, da 2 a 3 `approfondimenti`.

## Per chi si scrive

Chi guida gruppi internazionali, consiglia governi, scrive analisi. Vedi la sezione 0 di `SCANSIONE.md`: viene prima di tutto. Non gli si spiega la notizia, gli si dà il dettaglio che decide e la connessione che non aveva visto.

## Struttura

| Campo | Contenuto |
|---|---|
| `data` | Uguale al nome del file |
| `apertura.titolo` | La cosa più importante di oggi, in una frase |
| `apertura.frasi` | Due frasi brevi: conferma e anticipo delle altre storie |
| `trama` | **Obbligatorio.** Da 30 a 80 parole: che cosa lega i fatti del giorno. Comincia con "Una nostra lettura" |
| `storie` | 7 storie (ammesse da 5 a 7), dalla più importante. Solo impatto alto e almeno 3 fonti indipendenti, o 2 se una è primaria |
| `da_raccontare` | Esattamente 3 frasi da ripetere a cena, comprensibili da sole |
| `altre` | **Obbligatorio.** da 7 a 10 altre notizie complete, in ordine di importanza: stessi campi delle storie, compreso `stato`, con `forze`, senza `guardare` e `dettagli`. `grafica` è facoltativa |
| `dossier` | Da 4 a 8 grandi questioni aperte: `id`, `nome`, `domanda`, `punto`, `decide`, `mosso`, `cambio`, `tappe`, `fili`, `fonti`. Regole in `SCANSIONE.md` |
| `approfondimenti` | **Obbligatorio.** Da 1 a 3, da fonte primaria: scienza, tecnologia o capitali, mercati. Come `altre`, con `limiti` al posto di `sappiamo` e `non_sappiamo`. Senza `stato` e `cambiato`: non sono notizie del giorno |
| `blindspot` | `filo` della storia con la copertura più sbilanciata, e `testo` che dice quale voce manca. Si omette solo se nessuna copertura è davvero sbilanciata |

**La lettura veloce è breve, l'analisi no.** Il lavoro di ricerca, confronto e bias va tutto conservato: compare nell'approfondimento e in "Tutta l'edizione".

Per ogni storia:

| Campo | Contenuto |
|---|---|
| `filo` | Codice stabile della vicenda, per esempio `cina-ai`. **Se la storia continua, usa lo stesso codice**: chi la segue viene avvisato |
| `nome` | Etichetta breve, massimo 14 caratteri |
| `titolo` | Massimo 62 caratteri. Se la storia continua, dice cosa è cambiato |
| `stato` | `Nuovo`, `Aggiornamento` o `Da verificare` |
| `tema` | `Italia`, `Europa`, `Mondo`, `Conflitti`, `Difesa` (anche intelligence), `Economia`, `Investimenti`, `Tecnologia`, `IA`, `Spazio`, `Biotech` o `Scienza`. Uno solo, per tutte le notizie |
| `mattina` | Perché regge fino a sera: `oggi`, `deciso`, `notte`, `spiega` o `eccezione`. Vale per tutte le notizie, vedi `SCANSIONE.md`. Non compare nell'app |
| `cambiato` | Cosa è cambiato rispetto a prima |
| `fatto` | Elenco di frasi: cosa è successo |
| `conta` | Perché conta, in una frase. Compare nella lettura veloce |
| `analisi` | Perché conta, per esteso: conseguenze, attori, scenari. Solo nell'approfondimento |
| `numeri` | Elenco dei dati chiave |
| `verifica` | Quanto sono solide e indipendenti le fonti. La legge il lettore: niente note di lavoro. Senza punto finale |
| `forze` | Elenco di una o due frasi: che cosa ha prodotto il fatto, chi spinge e chi frena. Nell'app è "Come ci si arriva". Ha preso il posto di `per_te`, che non si usa più |
| `guardare.testo` | Un solo segnale da tenere d'occhio, comprensibile anche fuori dalla storia |
| `guardare.data` | Data del segnale (`AAAA-MM-GG`), oppure `null` se non esiste |
| `sappiamo`, `non_sappiamo` | Una o due frasi ciascuno |
| `dettagli` | Due o tre paragrafi brevi per chi approfondisce |
| `fonti` | `nome`, `url` dell'articolo esatto, `origine` se il fatto viene da un'altra agenzia, testata o nota, `orientamento`: `Neutrale`, `Sinistra`, `Destra`, `Fonte primaria` o `null` |
| `grafica` | Un modello tra quelli qui sotto |

`cambiato`, `fatto`, `forze` e `conta` insieme: circa 70 parole, massimo 85. `guardare.testo` compare nell'approfondimento.

## L'analisi: qui serve sostanza

`analisi`: da 80 a 160 parole nelle storie, da 40 a 90 in `altre` e `approfondimenti`. `dettagli`: 2 o 3 paragrafi, massimo 60 parole ciascuno, con storia, precedenti o tesi contraria: **mai le stesse frasi dell'analisi**. Modello da seguire: `prova/edizioni/2026-12-31.json`.

Una buona analisi risponde ad almeno tre di queste domande:

- **Perché adesso?** Che cosa ha portato a questo punto.
- **Come funziona?** Il meccanismo che lega il fatto alle conseguenze.
- **Chi ci guadagna e chi ci perde?** Nomi, settori, Paesi.
- **È già successo?** Un precedente utile e com'è finita.
- **Cosa può succedere ora?** Due scenari e il segnale che li distingue.
- **Dove le fonti non concordano?** Cosa sottolinea ciascuna.

Ogni passaggio poggia su una fonte elencata. Le deduzioni si presentano come tali: "potrebbe", "secondo". Se le fonti non bastano per arrivare a 80 parole, meglio un'analisi più corta che una riempita.

## Grafiche: un'idea per ogni notizia

**Ogni grafica aggiunge qualcosa che il testo da solo non fa capire.** Regola di Jacopo, 31 dicembre 2026. Prima di disegnare completa la frase: "guardandola il lettore vede che...". Se la risposta è già nel titolo, la grafica non serve. Le forme che funzionano: una proporzione (dieci voti contro due veti), una distanza nel tempo (26 anni, poi 10), un confronto (inflazione voluta e reale), un meccanismo (chi presta a chi), una posizione su una carta. Un camion che porta via dei missili è un'illustrazione, non una spiegazione. Modelli: le `scena` dell'edizione del 31 dicembre 2026.

L'immagine deve far capire la notizia **senza leggere il titolo**. Non si illustra l'argomento, si mostra **cosa cambia**. Gli argomenti sono infiniti, i modi in cui le cose cambiano no.

### La legge dell'arancio

**L'arancio è solo ciò che cambia oggi.** Il mondo è nero, giallo e carta. In ogni grafica un solo protagonista è arancio: i tre posti rimasti, il razzo ripreso, il punto dove sono arrivati i prezzi. Non è mai un fondo né una decorazione. A ogni notizia l'arancio lascia il numero in alto e diventa quel protagonista.

Con `quota` e `resto: true` l'arancio va su ciò che manca, non su ciò che c'è: usalo quando la notizia è il vuoto.

### Come trovare l'idea

1. **Riduci la notizia a una frase con un verbo concreto.** "Due bracci prendono il razzo al volo", non "successo per SpaceX".
2. **Trova che cosa cambia.** Quasi sempre è uno di questi: arriva o se ne va, cresce o cala, si rompe o si unisce, si apre o si chiude, si riempie o si svuota, supera un limite, manca qualcosa, sono due contro uno, non si sa cosa c'è dentro.
3. **Scegli l'oggetto più specifico possibile.** Il pane, non l'economia. La porta sul retro, non la sicurezza informatica.
4. **Scrivi tre idee diverse e scarta la prima**, che di solito è la più banale. Tieni quella che si capisce più in fretta.
5. **Togli.** Un'immagine, un movimento, un accento di colore. Se un elemento si può togliere senza perdere il senso, toglilo.

Esempi del 26 dicembre: gli attacchi agli ambienti di prova sono un portone blindato con la porta sul retro aperta. Le fabbriche piene sono cento posti di cui ne restano tre. I tunnel contestati sono cinque buchi con un punto interrogativo.

### La prova del titolo coperto

Apri `grafiche.html` (in locale o sul sito): mostra tutte le grafiche senza titoli. Falle guardare a chi non ha letto la notizia, anche a un'altra AI a cui dai solo l'immagine, e chiedi: "Di cosa parla?". Se la risposta è lontana, cambia idea. Controlla anche che nulla si sovrapponga o esca dal riquadro.

### Da evitare

- Lampadine, strette di mano, ingranaggi, cervelli digitali, frecce che salgono senza un dato.
- Marchi, volti di persone reali, personaggi, bandiere usate come decorazione.
- **Ironia e giochi visivi su morti, feriti, violenza o malattia.** Lì servono sobrietà e pochi elementi: un numero, una data, un luogo.
- La stessa idea del giorno prima.

Se un'idea buona non c'è, ometti `grafica` in `altre` e `approfondimenti`: l'app mostra il `nome` in grande. È meglio di un'immagine generica. Nelle `storie` è obbligatoria.

### `idea`: lo strumento principale

Tu dici **che cosa succede, a chi e con quali numeri**. Il motore compone da solo spazio, proporzioni, colori e movimento. Nessuna coordinata.

```json
{"tipo": "idea", "fondo": "nero", "gesto": "blocca", "chi": "occhiali", "con": "martelletto",
 "nome_chi": "Occhiali Meta", "nome_con": "Tribunale",
 "idea": "Il tribunale ferma gli occhiali.", "descrizione": "Un paio di occhiali si ferma davanti a un martelletto da giudice"}
```

| `gesto` | Quando | Oltre a `chi` |
|---|---|---|
| `quota` | n su tanti | `n`, `su`, `perde: true` se erano tutti, `resto: true` se conta chi manca |
| `cresce` | Un valore sale o scende | `da`, `a`, `valori: true` e `unita` per scriverli |
| `livello` | Si riempie o si svuota | `da`, `a` in percentuale, oppure con `su` |
| `supera` | Passa o non raggiunge un limite | `valore`, `limite`, `unita`, `nome_limite` |
| `equilibrio` | Due pesi a confronto | `a`, `b`, `con` |
| `manca` | Ne mancano alcuni | `n` mancanti, `su` totale |
| `scadenza` | Il tempo corre | `n` giorni, `passati`, `quando_testo` |
| `diffonde` | Si allarga | `n`, `con` |
| `blocca` | **`chi` è quello che viene fermato**, `con` chi lo ferma | `con` |
| `passa` | Uno trova il varco, gli altri no | |
| `rompe`, `unisce`, `scontro` | Si spacca, si mette insieme, si affronta | `con` per gli ultimi due |
| `trasforma` | Diventa altro | `con` |
| `cattura` | **`chi` è quello che viene preso** | |
| `apre`, `chiude` | Due ante si aprono o si chiudono su `chi`: si rivela, sparisce. Non con `lucchetto`: per un furto usa `rompe` | |
| `arriva`, `parte`, `percorso` | Verso, via da, lungo una strada | `con` |
| `ignoto` | Non si sa | `n` |

#### Scene a tutto campo: parti sempre da qui

Sono le scene migliori del motore. Prima di usarne una, completa questa frase: **"chi guarda solo il disegno capisce che..."**. Se la risposta è una cifra, scegli un'altra scena. Il modello `numero` si usa **al massimo 2 volte per edizione**, solo quando la cifra è la notizia: dal 31 dicembre 2026 oltre 2 il controllo si ferma.

| `gesto` | Chi guarda capisce che | Campi | Esempio |
|---|---|---|---|
| `muro` | qualcosa arriva e trova chiuso | `chi`, `nome_con`, `numero`, `testo` | la nave del gas russo davanti all'Europa |
| `taglia` | un legame si spezza | `nome_chi`, `nome_con` | un Paese rompe con un altro |
| `flusso` | qualcosa smette di passare, o torna a passare | `nome_chi`, `nome_con`, `apre: true` se riparte | un gasdotto chiuso |
| `tavolo` | si tratta, o qualcuno manca | `nome_chi`, `nome_con`, `presenti`: `chi`, `entrambi`, `nessuno` | l'Iran non si siede |
| `emiciclo` | c'è o manca la maggioranza | `n`, `su`, `numero`, `testo` | 186 seggi su 350 |
| `calendario` | una data cambia le cose | `data`, `nome_chi`, `n` giorni che mancano (da 0 a 5) | la manovra in vigore il 1° gennaio |
| `strada` | manca ancora molto | `chi` la meta, `n` tratti | 44 giorni al voto |
| `gru` | il prossimo resta appeso | `n` già consegnati | 13 pacchetti inviati, uno fermo |
| `progetto` | esiste solo sulla carta | `numero`, `testo` | una fabbrica annunciata |
| `pagina` | un testo c'è ma non si legge | `n` articoli | una legge non pubblicata |
| `folla` | quante persone su cento | `n`, `su: 100` | ha votato una su tre |
| `rete` | qualcosa passa da un punto agli altri | `chi`, `n` facoltativo | un attacco informatico, una rete in vendita |
| `pila` | se ne aggiunge uno | `chi`, `n`, `nuovi` | l'ultima di dieci rate |
| `cresce` | quanto è più grande di prima | `chi`, `da`, `a`, `valori: true` | da 20.000 a 100.000 chip |
| `supera` | passa una soglia | `chi`, `valore`, `limite`, `nome_limite` | un tasso sopra il 5 per cento |
| `mercato` | come si è mosso un prezzo | `valori`: `[{"nome", "v"}]`, `unita` | una settimana di Borsa |
| `mappa` | dove succede | `paesi`, `punto`, `confine`, `percorso`, `vicini`, `centro`, `largo` | un confine violato |
| `sciame` | quanti ne arrivano | `chi`, `n` | un attacco di droni |
| `fila` | persone costrette a partire | `n` | sfollati |
| `spegne` | la luce se ne va | `resta` da 0 a 1 | un blackout |
| `sommerge` | l'acqua sale | `livello` da 0 a 100 | un'alluvione |
| `orbita`, `wafer` | satelliti, chip | `n`, `su` | 6 satelliti nuovi su 45 |
| `parentesi` | qualcuno rifiuta un'etichetta | `nome_chi`, `nome_con` | Taiwan e Cina |

Regole che valgono per tutte:

- `idea` è una frase con un verbo: "Il prossimo invio resta appeso". Non "13 pacchetti".
- L'arancio è solo ciò che cambia oggi. Lo decide il motore.
- Lo stesso gesto al massimo 3 volte, `mappa` al massimo 6.
- Se una storia continua, la scena può tornare e andare avanti: il calendario di ieri perde un foglio.
- La scena `autore` la prepara Claude durante la revisione, una al giorno. Tu segnala nella conferma quale notizia la merita.
- Modello da copiare: `prova/edizioni/2026-12-31.json`.

- `chi` e `con`: un oggetto del catalogo, oppure `{"d": "..."}`, un tracciato disegnato per quella notizia in un riquadro 100 x 100 centrato su 0,0. Forma piena, riconoscibile dalla sagoma.
- `numero` e `testo`: il dato grande in alto, facoltativi. `nome_chi` e `nome_con`: etichette, massimo 18 caratteri.
- `tono: "sobrio"` **obbligatorio** con guerra, morti, feriti, violenza o malattia, in ogni tipo di grafica: niente effetti d'ingresso, impatti o accenti.
- **Ogni numero disegnato deve comparire nel testo della notizia**, altrimenti il controllo si ferma. Non inventare quantità per usare un gesto.
- Prima di scegliere il gesto chiediti chi subisce l'azione: "il tribunale blocca i telefoni" ha `chi: "telefono"`.

### `scena`: quando l'idea è unica

Se nessun gesto rende l'idea, componi tu la scena. Usala per 2 o 3 notizie al giorno, quelle con l'intuizione migliore.

Riquadro 400 x 220, con 0,0 in alto a sinistra. Campi: `tipo: "scena"`, `fondo`, `idea` (la frase con il verbo), `descrizione`, `elementi`, e se serve `numero` e `testo`, che occupano l'angolo in alto a sinistra.

```json
{"tipo": "scena", "fondo": "nero", "idea": "Due bracci prendono il razzo al volo.",
 "descrizione": "Un razzo scende e i bracci di una torre lo afferrano",
 "elementi": [
  {"cosa": "razzo", "colore": "arancio", "x": 236, "y": 112, "misura": 150, "da": {"y": -90}, "quando": [0, 0.28]},
  {"cosa": "rettangolo", "x": 270, "y": 100, "largo": 116, "alto": 11, "colore": "carta", "da": {"x": 330}, "quando": [0.2, 0.32]}]}
```

- Almeno un elemento è `arancio`: è ciò che cambia.
- I valori principali dicono **come finisce**. `da` dice come inizia. `quando` va da 0 a 1 sul tempo della storia: chiudi entro 0.45. Per un secondo movimento: `poi` e `quando_poi`.
- Si possono animare `x`, `y`, `misura`, `gira`, `opaco`, `largo`, `alto`, `accesi`, `traccia`.
- `colore` e `interno`: `carta`, `nero`, `giallo`, `arancio`, `grigio`. Gli elementi si disegnano nell'ordine scritto.
- **Forme:** `cerchio` e `rettangolo` (anche `vuoto`), `linea` (`punti`, `spessore`, `tratteggio`, `traccia`), `testo` (`testo`, `misura`, `allinea`), `griglia` (`colonne`, `righe`, `passo`, `accesi`, `oggetto`) per mostrare quantità contandole.
- **Oggetti pronti:** persona, casa, istituzione, fabbrica, documento, pagina_vuota, lucchetto, porta, porta_chiusa, chip, razzo, fiamma, satellite, aereo, missile, nave, auto, treno, occhiali, telefono, moneta, banconota, barile, goccia, scudo, bilancia, martelletto, urna, microfono, braccio, cubo, pianeta, nuvola, albero, fulmine, batteria, occhio, orologio, pillola, provetta, pallone, gru, freccia, croce, spunta.
- **L'oggetto non c'è? Disegnalo** con `tracciato`: `d` è un path SVG in un riquadro 100 x 100 centrato su 0,0. Forme piene, poche curve, riconoscibile dalla sagoma.

### Modelli pronti, quando il dato è già l'idea

Tutti vogliono `tipo`, `fondo` (`nero`, `giallo`, `carta`) e `descrizione`. Alterna i fondi e non usare lo stesso modello più di 3 volte per edizione.

| `tipo` | Quando | Campi |
|---|---|---|
| `curva` | Un valore nel tempo | `unita`, `valori` (`nome`, `v`), `riferimento` facoltativo (`nome`, `v`) |
| `confronto` | Più quantità, massimo 5 | `unita`, `voci` (`nome`, `v`) |
| `giorni` | Date vicine | `numero`, `testo`, `giorni`: elenco da 2 a 7 date, per esempio `[27, 28, 29]` |
| `svolta` | Calma, poi un evento | `prima` e `dopo` (numero e testo), `evento`, `schema: true` |
| `rotta` | Qualcosa attraversa un confine | `confine`, `esito`, `numero` oppure `ora` e `minuti`, `schema: true` |
| `nave` | Fatti in mare | `numero`, `testo`, `luogo`, `colpita`, `schema: true` |
| `stop` | Divieti e blocchi | `numero`, `testo`, `oggetto`: `occhiali` oppure assente |
| `foto` | La foto racconta meglio di tutto | `url`, `credito`. Solo foto che possiamo usare |
| `numero` | Nessun altro modello è adatto, massimo 2 volte per edizione | `numero`, `testo` |

## Fonti e orientamento

- Almeno 2 fonti indipendenti per notizia, meglio 3 o 4. Con una sola, `stato` è `Da verificare` e il limite va scritto in `non_sappiamo`. Gli approfondimenti possono avere solo la fonte primaria.
- Due testate che riprendono la stessa agenzia contano come una: `stato` è `Da verificare`, anche se i link sono due. Scrivi in `origine` da dove viene il fatto, per esempio `"origine": "AP"`: il controllo lo usa.
- Se il fatto è un annuncio di chi parla di sé (un'azienda sul proprio incidente, un governo su una propria legge), l'annuncio basta a dire **che lo ha detto**. Non basta a dire che è vero. In questi casi elenca la nota originale come `Fonte primaria`: lo `stato` resta normale, e il testo dice "secondo l'azienda".
- **`Da verificare` significa che la conferma non esiste, non che non l'hai cercata.** Prima di usarlo cerca altre due testate. Se sono più di 5 in un'edizione, la ricerca non è finita.
- **Risali all'originale.** Cita l'agenzia, la testata nota o l'ente che ha dato la notizia, non il sito che la riassume. Se non riesci ad aprire l'originale, dillo in `verifica`. Ogni storia ha almeno una fonte di questo tipo.
- **Prima le persone.** Se una notizia coinvolge vite umane, morti e feriti stanno in `fatto`. Se i bilanci sono diversi, dillo.
- Apri ogni `url` prima di usarlo: deve portare all'articolo, non alla home.
- Scrivi con parole tue. Citazioni brevi, tra virgolette e attribuite.

`orientamento` descrive la testata, non il singolo articolo:

- `Fonte primaria`: governo, azienda, tribunale, ente o studio che parla di sé. Le aziende e i governi hanno interessi: dillo in `verifica`.
- `Neutrale`: agenzie di stampa (Reuters, AP, AFP, ANSA, AGI, Adnkronos) e testate senza una linea politica riconosciuta.
- `Sinistra` o `Destra`: solo se la collocazione è riconosciuta da classificazioni pubbliche.
- `null`: in tutti gli altri casi. **Nel dubbio, `null`.** Il sito scrive "non classificata".

La stessa testata ha sempre lo stesso orientamento: prima di assegnarlo guarda le edizioni precedenti.

## Prima la notizia, poi l'effetto

La grafica accompagna, non sostituisce. Il testo è sempre visibile subito, nessuna notizia è nascosta dietro un gioco e nessuna si taglia perché manca una bella immagine. Se devi scegliere dove mettere il tempo: prima le fonti, poi l'analisi, poi la grafica.

## Cosa resta fuori dall'edizione

Punteggi di rilevanza, notizie scartate con il motivo e ora di verifica non si pubblicano: vanno nella conferma in chat a Jacopo, dopo la pubblicazione. Si scrive guardando l'edizione online, non ricordando le modifiche fatte. La conferma contiene anche:

- una riga per notizia: fonti aperte, dato principale e dove l'hai letto, esito della prova del titolo coperto;
- che cosa hai cambiato o tolto nei passaggi 4 e 6. Se non hai trovato niente da correggere, dillo;
- i passaggi saltati e i dubbi rimasti, senza abbellire;
- le testate di cui hai assegnato l'orientamento per la prima volta;
- il tempo di ogni passaggio.

## Regole che non si negoziano

- Elenca tutte le fonti consultate: la barra del bias si calcola da `orientamento`, niente percentuali.
- Con poche fonti non dire che una parte ignora la notizia. Di' solo quali voci mancano tra quelle consultate.
- Ogni numero, data e citazione compare in una delle fonti elencate.
- Se le fonti si contraddicono, va scritto in `non_sappiamo`.
- Non inventare rotte, luoghi o valori per riempire una grafica.
- Una supposizione non si presenta come fatto.
- Niente trattini lunghi, niente emoji.
