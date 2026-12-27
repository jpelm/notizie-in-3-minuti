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

## Prima del primo invio

Nel file ci sono due segnaposto che il servizio di invio deve sostituire:

| Segnaposto | Che cos'è |
|---|---|
| `{{unsubscribe_url}}` | Link per annullare l'iscrizione |
| `{{sender_address}}` | Nome e indirizzo di chi invia |

Se il servizio usa sigle diverse, si cambiano una volta sola in cima a `newsletter.py`. Non inviare mai un'email in cui i segnaposto sono ancora visibili. Si scrive solo a chi si è iscritto.
