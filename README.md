# Notizie in 3 minuti

Briefing quotidiano, usato come Mini App Telegram e come sito.

- `index.html`, `app.js`: l'esperienza. Non cambiano ogni giorno.
- `edizioni/AAAA-MM-GG.json`: un file per edizione. `edizioni/indice.json`: elenco delle date.
- `grafiche.js`: motore delle grafiche. `grafiche.html`: foglio di prova, senza titoli.
- `controlla.py`: verifica le edizioni e aggiorna l'indice.
- `ISTRUZIONI.md`: come scrivere l'edizione.

Per provarlo in locale: `python3 -m http.server`, poi apri `http://localhost:8000`.

Link diretti: `#2026-12-26_kyiv` sul sito, `?startapp=2026-12-26_kyiv` su Telegram.
