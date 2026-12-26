# Istruzioni per chi scrive l'edizione

Ogni mattina **si crea un solo file di contenuti**. `index.html` e `app.js` non si toccano e non si rigenerano.

## Ogni giorno, entro le 8:00

1. Leggi l'ultima edizione in `edizioni/`, per dare continuità alle storie.
2. Crea `edizioni/AAAA-MM-GG.json`. Usa come modello `edizioni/2026-12-26.json`.
3. Esegui `python3 controlla.py`: verifica il file e aggiorna `edizioni/indice.json`.
   Se non puoi eseguirlo, aggiungi a mano la nuova data in cima a `indice.json`.
4. Se ci sono errori, correggili. Poi pubblica solo i file dentro `edizioni/`.

Le edizioni vecchie non si cancellano: formano l'archivio.

## Le tre letture

- **30 secondi:** le 3 frasi di `da_raccontare`.
- **3 minuti:** l'apertura e le 6 `storie`.
- **Ho tempo:** 20 notizie, cioè 6 `storie`, 12 `altre` e 2 `approfondimenti`, senza timer. Se la giornata non ne offre 20 che meritano, meglio fermarsi prima: il minimo è 15.

Nelle 20 varia temi e aree del mondo. Una notizia minore ma verificata vale più di una grande con una sola fonte debole.

## Per chi si scrive

Una persona che lavora con tecnologia e impresa in Italia, ha 3 minuti e vuole capire le conseguenze. Non è un analista: niente gergo, sigle spiegate, frasi brevi.

## Struttura

| Campo | Contenuto |
|---|---|
| `data` | Uguale al nome del file |
| `apertura.titolo` | La cosa più importante di oggi, in una frase |
| `apertura.frasi` | Due frasi brevi: conferma e anticipo delle altre storie |
| `storie` | 6 storie (ammesse da 5 a 7), dalla più importante |
| `da_raccontare` | Esattamente 3 frasi da ripetere a cena, comprensibili da sole |
| `altre` | **Obbligatorio.** Di solito 12 altre notizie, in ordine di importanza: stessi campi delle storie, compreso `stato`, senza `per_te`, `guardare` e `dettagli`. `grafica` è facoltativa |
| `approfondimenti` | **Obbligatorio.** 1 o 2, da fonte primaria: come `altre`, con `limiti` al posto di `sappiamo` e `non_sappiamo`. Senza `stato` e `cambiato`: non sono notizie del giorno |
| `blindspot` | `filo` della storia con la copertura più sbilanciata, e `testo` che dice quale voce manca. Si omette solo se nessuna copertura è davvero sbilanciata |

**La lettura veloce è breve, l'analisi no.** Il lavoro di ricerca, confronto e bias va tutto conservato: compare nell'approfondimento e in "Tutta l'edizione".

Per ogni storia:

| Campo | Contenuto |
|---|---|
| `filo` | Codice stabile della vicenda, per esempio `cina-ai`. **Se la storia continua, usa lo stesso codice**: chi la segue viene avvisato |
| `nome` | Etichetta breve, massimo 14 caratteri |
| `titolo` | Massimo 62 caratteri. Se la storia continua, dice cosa è cambiato |
| `stato` | `Nuovo`, `Aggiornamento` o `Da verificare` |
| `cambiato` | Cosa è cambiato rispetto a prima |
| `fatto` | Elenco di frasi: cosa è successo |
| `conta` | Perché conta, in una frase. Compare nella lettura veloce |
| `analisi` | Perché conta, per esteso: conseguenze, attori, scenari. Solo nell'approfondimento |
| `numeri` | Elenco dei dati chiave |
| `verifica` | Quanto sono solide e indipendenti le fonti. Senza punto finale |
| `per_te` | Conseguenza concreta. Se non cambia nulla, scrivilo. Niente consigli di investimento |
| `guardare.testo` | Un solo segnale da tenere d'occhio, comprensibile anche fuori dalla storia |
| `guardare.data` | Data del segnale (`AAAA-MM-GG`), oppure `null` se non esiste |
| `sappiamo`, `non_sappiamo` | Una o due frasi ciascuno |
| `dettagli` | Due o tre paragrafi brevi per chi approfondisce |
| `fonti` | `nome`, `url` dell'articolo esatto, `orientamento`: `Neutrale`, `Sinistra`, `Destra`, `Fonte primaria` o `null` |
| `grafica` | Un modello tra quelli qui sotto |

`fatto`, `conta`, `per_te` e `guardare.testo` insieme: circa 70 parole, massimo 85.

## L'analisi: qui serve sostanza

`analisi`: da 80 a 120 parole nelle storie, da 40 a 70 in `altre` e `approfondimenti`. `dettagli`: 2 o 3 paragrafi, massimo 60 parole ciascuno. L'edizione del 26 dicembre è più corta: vale come modello per i campi, non per la lunghezza.

Una buona analisi risponde ad almeno tre di queste domande:

- **Perché adesso?** Che cosa ha portato a questo punto.
- **Come funziona?** Il meccanismo che lega il fatto alle conseguenze.
- **Chi ci guadagna e chi ci perde?** Nomi, settori, Paesi.
- **È già successo?** Un precedente utile e com'è finita.
- **Cosa può succedere ora?** Due scenari e il segnale che li distingue.
- **Dove le fonti non concordano?** Cosa sottolinea ciascuna.

Ogni passaggio poggia su una fonte elencata. Le deduzioni si presentano come tali: "potrebbe", "secondo". Se le fonti non bastano per arrivare a 80 parole, meglio un'analisi più corta che una riempita.

## Grafiche

Chi scrive l'edizione sceglie il modello e fornisce i dati. Il disegno lo fa l'app: non servono immagini né codice. Obbligatoria nelle `storie`, facoltativa nelle altre: se manca, l'app mostra il `nome` in grande.

Tutte vogliono `tipo`, `fondo` (`nero`, `giallo`, `arancio`) e `descrizione` per chi non vede. Alterna i fondi.

| `tipo` | Quando | Campi |
|---|---|---|
| `curva` | Un valore nel tempo | `unita`, `valori` (`nome`, `v`), `riferimento` facoltativo (`nome`, `v`) |
| `confronto` | Più quantità, massimo 5 | `unita`, `voci` (`nome`, `v`) |
| `giorni` | Date vicine | `numero`, `testo`, `giorni` (da 2 a 7) |
| `svolta` | Calma, poi un evento | `prima` e `dopo` (numero e testo), `evento`, `schema: true` |
| `rotta` | Qualcosa attraversa un confine | `confine`, `esito`, `numero` oppure `ora` e `minuti`, `schema: true` |
| `nave` | Fatti in mare | `numero`, `testo`, `luogo`, `colpita`, `schema: true` |
| `stop` | Divieti e blocchi | `numero`, `testo`, `oggetto`: `occhiali` oppure assente |
| `foto` | La foto racconta meglio di tutto | `url`, `credito`. Solo foto che possiamo usare |
| `numero` | Nessun altro modello è adatto | `numero`, `testo` |

## Cosa resta fuori dall'edizione

Punteggi di rilevanza, notizie scartate con il motivo e ora di verifica non si pubblicano: vanno nella conferma in chat a Jacopo, dopo la pubblicazione.

## Regole che non si negoziano

- Elenca tutte le fonti consultate: la barra del bias si calcola da `orientamento`, niente percentuali.
- Con poche fonti non dire che una parte ignora la notizia. Di' solo quali voci mancano tra quelle consultate.
- Ogni numero, data e citazione compare in una delle fonti elencate.
- Se le fonti si contraddicono, va scritto in `non_sappiamo`.
- Non inventare rotte, luoghi o valori per riempire una grafica.
- Una supposizione non si presenta come fatto.
- Niente trattini lunghi, niente emoji.
