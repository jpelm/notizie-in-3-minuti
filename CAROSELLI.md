# Caroselli Instagram

**Tu scegli le notizie. Il sistema disegna.** Colori, corpi, tagli e posizioni sono decisi in `carosello.js` e non si toccano. Non si creano slide a mano, con altri strumenti o con generatori di immagini.

## L'idea

**3, 2, 1, 0.** Ogni carosello è un conto alla rovescia. La cifra gigante sta a cavallo di due slide: ne vedi metà, e per vederla intera scorri. Arrivato allo zero hai finito davvero. È l'unico contenuto del feed che promette di finire, come l'app.

## I due formati

| Formato | Quando | Slide |
|---|---|---|
| `giorno` | Ogni giorno, dopo che l'edizione è online | 7: tre storie da due slide, più lo zero |
| `storia` | Al massimo 2 volte a settimana, per una notizia che merita profondità | 6: titolo, cosa è cambiato, perché conta, cosa non sappiamo, chi lo dice, zero |

## Ogni giorno

1. Parti solo da un'edizione **già pubblicata sul sito vero** in `edizioni/`. Mai da `prova/`.
2. Scegli tre storie (vedi sotto) ed esegui:

   ```
   python3 carosello.py giorno nexi,finlandia,manovra
   ```

   Se risponde `NON PUBBLICARE`, accorcia nell'edizione il testo indicato e ripeti.
3. Trovi tutto in `caroselli/AAAA-MM-GG/`: le immagini `1.jpg`, `2.jpg`..., `testo.txt` con la didascalia e `alt.json` con le descrizioni per chi non vede.
4. Guarda tutte le slide, una per una, a dimensione telefono. Poi ricontrolla che i fatti siano ancora veri: tra l'edizione e il post può essere cambiato qualcosa.
5. Pubblica le immagini nell'ordine dei numeri, con didascalia e testi alternativi.

La prima volta serve Playwright: `pip install playwright && playwright install chromium`. Senza, apri `carosello.html?data=AAAA-MM-GG&formato=giorno&filo=nexi,finlandia,manovra&slide=1` in una finestra di 1080 x 1350 e salva uno screenshot per slide.

## Scegliere le tre storie

- **La prima è la copertina.** Vince quella che tocca di più chi legge e ha la grafica più forte, non per forza la prima dell'edizione. Un oggetto riconoscibile batte un numero.
- **Fondi diversi:** guarda il campo `fondo` e alterna nero, giallo e carta. Mai tre uguali.
- **Temi diversi:** non tre guerre, non tre notizie economiche.
- **Mai una tragedia per ultima.** Si chiude con qualcosa di utile. Se la giornata lo impone, il sistema spegne da solo colori e zero.
- Niente storie `Da verificare`: nel feed la cautela si perde.

## La didascalia

Usa `testo.txt`. Puoi cambiare solo la prima riga, con queste regole: massimo 90 caratteri, un fatto e non una promessa, nessuna domanda retorica. Niente emoji, niente "non crederai", niente pile di hashtag: al massimo tre, alla fine, e solo se descrivono il tema.

## Dopo la pubblicazione

- **Errore nei fatti:** correggi l'edizione, rigenera, sostituisci il post e scrivi nella didascalia che cosa hai corretto. Avvisa Jacopo.
- **Commenti:** rispondi solo su fatti e fonti. Opinioni politiche, mai.

## Cosa non si fa

- Loghi di aziende, volti, foto trovate online, bandiere.
- Adesivi, cornici, effetti, musica di tendenza sotto notizie gravi.
- Slide aggiunte per arrivare a dieci.
- Cambiare colori "per variare": la riconoscibilità viene dalla ripetizione.
