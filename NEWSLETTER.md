# Email quotidiana

**Tu scrivi l'edizione. Il sistema impagina l'email.** Non modificare a mano l'HTML e non riscrivere i testi per l'email: se qualcosa non va, si corregge l'edizione e si rigenera.

## Ogni giorno

1. Parti solo da un'edizione **già online sul sito vero** in `edizioni/`. Mai da `prova/`.
2. Esegui `python3 newsletter.py`. Se risponde `NON INVIARE`, correggi il punto indicato nell'edizione e ripeti.
3. Trovi tutto in `newsletter/AAAA-MM-GG/`:
   - `index.html`: l'email
   - `testo.txt`: la versione solo testo, da inviare insieme all'HTML
   - `invio.json`: oggetto e testo di anteprima
   - le immagini delle storie
4. Pubblica la cartella su `main` e aspetta che le immagini siano online: apri `https://jpelm.github.io/notizie-in-3-minuti/newsletter/AAAA-MM-GG/`. Senza questo passaggio l'email arriva senza immagini.
5. Manda **prima una prova a Jacopo**. Agli iscritti si invia solo dopo il suo ok.

## Oggetto

È `apertura.titolo` dell'edizione: massimo 60 caratteri, fatti e non promesse. Niente emoji, niente maiuscole gridate, niente "non crederai".

## Com'è fatta

- **In alto** le tre frasi di `da_raccontare`: chi ha 30 secondi si ferma lì.
- **Le sei storie** in conto alla rovescia, dal 6 all'1, come nei caroselli. Nei temi gravi il numero è grigio.
- **Le altre** e gli approfondimenti, una riga ciascuno, con il link alla notizia.
- **Lo zero:** l'email finisce, e lo dice.

## Inviare con Gmail

Gmail non sostituisce i segnaposto e non gestisce le iscrizioni: lo fai tu al momento dell'invio. Lavora su una copia, senza salvare gli indirizzi nella repo, che è pubblica.

| Segnaposto | Con che cosa si sostituisce |
|---|---|
| `{{unsubscribe_url}}` | `mailto:INDIRIZZO-MITTENTE?subject=Disiscrivimi` |
| `{{sender_address}}` | Nome e contatto di chi invia, come indicati da Jacopo |

Sostituiscili sia in `index.html` sia in `testo.txt`. Poi:

1. **Formato:** invia `index.html` come corpo HTML e `testo.txt` come alternativa solo testo. Non incollare il codice nel messaggio e non allegare i file.
2. **Oggetto:** quello di `invio.json`, senza aggiunte.
3. **Destinatari:** un messaggio separato per ogni iscritto. Mai più indirizzi in A o in Cc: gli iscritti non devono vedersi tra loro.
4. **Chi riceve:** solo chi ha chiesto di iscriversi. L'elenco sta fuori dalla repo.
5. **Disiscrizioni:** prima di ogni invio leggi le risposte con oggetto "Disiscrivimi" e togli quegli indirizzi.
6. **Una volta sola:** se un invio si interrompe, riprendi da chi manca. Nessuno riceve due copie.
7. **Limiti:** Gmail ha un tetto giornaliero di invii. Se ti avvicini o ricevi un blocco, fermati e avvisa Jacopo.

Se nel messaggio pronto ci sono ancora parentesi graffe doppie, non inviarlo.

Nella conferma a Jacopo scrivi: quanti invii riusciti, quanti falliti, quante disiscrizioni.
