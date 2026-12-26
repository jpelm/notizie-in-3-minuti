#!/usr/bin/env python3
"""Controlla le edizioni e ricostruisce edizioni/indice.json. Uso: python3 controlla.py
Esce con errore se un'edizione non e' valida: in quel caso non pubblicare."""
import datetime as dt, json, pathlib, re, sys

DIR = pathlib.Path(__file__).parent / 'edizioni'
OBBL = {'numero': ['numero'], 'foto': ['url', 'credito'], 'rotta': ['confine', 'esito'], 'svolta': ['prima', 'dopo', 'evento'],
        'nave': ['numero', 'luogo'], 'stop': ['numero'], 'giorni': ['numero', 'giorni'], 'curva': ['valori', 'unita'], 'confronto': ['voci', 'unita']}
ORIENT = {None, 'Neutrale', 'Sinistra', 'Destra', 'Fonte primaria'}
STATI = {'Nuovo', 'Aggiornamento', 'Da verificare'}
errori, avvisi = [], []
parole = lambda *t: sum(len(x.split()) for x in t)

def data_ok(s):
    try: return bool(re.fullmatch(r'\d{4}-\d\d-\d\d', s)) and bool(dt.date.fromisoformat(s))
    except (TypeError, ValueError): return False

def frasi(v): return isinstance(v, list) and bool(v) and all(isinstance(x, str) and x.strip() for x in v)

def fonti(s, err, q):
    if not s.get('fonti'): err(q + 'serve almeno una fonte')
    for f in s.get('fonti') or []:
        if not f.get('nome') or not str(f.get('url')).startswith('https://'): err(q + 'ogni fonte vuole "nome" e "url" https')
        if f.get('orientamento') not in ORIENT: err(q + f'orientamento non valido: {f.get("orientamento")}')

def lunghezze(s, avv, q, lo=40, hi=70):
    n = parole(s.get('analisi') or '')
    if not lo <= n <= hi: avv(q + f'analisi di {n} parole: da {lo} a {hi}, meno solo se le fonti non bastano')
    for d in s.get('dettagli') or []:
        if parole(d) > 60: avv(q + f'dettaglio di {parole(d)} parole: massimo 60')

def grafica(g, err, q):
    if g.get('tipo') not in OBBL: err(q + f'grafica sconosciuta: {g.get("tipo")}'); return
    for k in OBBL[g['tipo']] + ['descrizione']:
        if not g.get(k): err(q + f'grafica {g["tipo"]}: manca "{k}"')
    if g.get('fondo') not in ('nero', 'giallo', 'arancio'): err(q + 'fondo: nero, giallo o arancio')
    if g['tipo'] == 'rotta' and not (g.get('numero') or g.get('ora') and g.get('minuti')): err(q + 'rotta: serve "numero", oppure "ora" e "minuti"')
    if g['tipo'] in ('rotta', 'svolta', 'nave') and not g.get('schema'): err(q + f'{g["tipo"]} e\' un disegno: serve "schema": true')
    if g['tipo'] == 'curva' and len(g.get('valori') or []) < 2: err(q + 'curva: servono almeno 2 valori')


def controlla(p):
    err = lambda m: errori.append(f'{p.name}: {m}')
    avv = lambda m: avvisi.append(f'{p.name}: {m}')
    e = json.loads(p.read_text('utf-8'))
    if e.get('data') != p.stem or not data_ok(p.stem): err('"data" e nome del file devono coincidere (AAAA-MM-GG)')
    a = e.get('apertura') or {}
    if not a.get('titolo') or not frasi(a.get('frasi')): err('apertura: servono "titolo" e "frasi"')
    if not frasi(e.get('da_raccontare')) or len(e['da_raccontare']) != 3: err('"da_raccontare" deve avere 3 frasi')
    if '\u2014' in p.read_text('utf-8'): avv('contiene trattini lunghi: usa virgola o due punti')
    st = e.get('storie') or []
    if not 5 <= len(st) <= 7: err(f'servono da 5 a 7 storie, meglio 6 (ora {len(st)})')
    visti = set()
    for n, s in enumerate(st, 1):
        q = f'storia {n} ({s.get("filo")}): '
        if not re.fullmatch(r'[a-z0-9-]{2,40}', s.get('filo') or ''): err(q + '"filo" ammette solo lettere minuscole, numeri e trattini')
        if s.get('filo') in visti: err(q + 'filo ripetuto')
        visti.add(s.get('filo'))
        for k in ('nome', 'titolo', 'conta', 'analisi', 'cambiato', 'verifica', 'sappiamo', 'non_sappiamo'):
            if not isinstance(s.get(k), str) or not s[k].strip(): err(q + f'manca "{k}"')
        manca = [k for k in ('fatto', 'per_te', 'dettagli', 'numeri') if not frasi(s.get(k))]
        if manca: err(q + f'servono elenchi di frasi in {manca}'); continue
        g = s.get('guardare') or {}
        if not g.get('testo'): err(q + 'manca "guardare.testo"'); continue
        if g.get('data') is not None and not data_ok(g['data']): err(q + '"guardare.data" deve essere AAAA-MM-GG oppure null')
        if p.stem > '2026-12-26': lunghezze(s, avv, q, 80, 120)
        w = parole(*s['fatto'], *s['per_te'], s.get('conta') or '', g['testo'])
        if s.get('stato') not in STATI: err(q + f'stato non valido: {s.get("stato")}')
        if w > 85: err(q + f'{w} parole: il massimo e\' 85')
        elif w > 78: avv(q + f'{w} parole: meglio sotto 78')
        if len(s.get('titolo') or '') > 62: avv(q + 'titolo oltre 62 caratteri')
        if len(s.get('nome') or '') > 14: avv(q + 'nome oltre 14 caratteri')
        fonti(s, err, q)
        grafica(s.get('grafica') or {}, err, q)
    for gruppo, campi in (('altre', ('sappiamo', 'non_sappiamo')), ('approfondimenti', ('limiti',))):
        for s in e.get(gruppo) or []:
            q = f'{gruppo} ({s.get("filo")}): '
            if not re.fullmatch(r'[a-z0-9-]{2,40}', s.get('filo') or '') or s['filo'] in visti: err(q + '"filo" assente, non valido o ripetuto')
            visti.add(s.get('filo'))
            for k in ('nome', 'titolo', 'conta', 'analisi', 'verifica') + campi:
                if not isinstance(s.get(k), str) or not s[k].strip(): err(q + f'manca "{k}"')
            if not frasi(s.get('fatto')) or not frasi(s.get('numeri')): err(q + 'servono elenchi di frasi in "fatto" e "numeri"')
            if s.get('grafica'): grafica(s['grafica'], err, q)
            if gruppo == 'altre' and s.get('stato') not in STATI: err(q + f'stato non valido: {s.get("stato")}')
            if gruppo == 'altre' and not s.get('cambiato'): err(q + 'manca "cambiato"')
            if p.stem > '2026-12-26': lunghezze(s, avv, q)
            fonti(s, err, q)
    tot = len(st) + len(e.get('altre') or []) + len(e.get('approfondimenti') or [])
    if p.stem > '2026-12-26':
        if tot < 15: err(f'"Ho tempo" ha {tot} notizie: ne servono 20, minimo 15')
        elif tot != 20: avv(f'"Ho tempo" ha {tot} notizie: l\'obiettivo e\' 20')
    if not 1 <= len(e.get('approfondimenti') or []) <= 2: err('servono 1 o 2 approfondimenti')
    if not e.get('blindspot'): avv('manca il blindspot: va bene solo se nessuna copertura e\' sbilanciata')
    b = e.get('blindspot')
    if b and (b.get('filo') not in visti or not b.get('testo')): err('blindspot: "filo" deve indicare una notizia di oggi, con un "testo"')

ed = sorted(p for p in DIR.glob('*.json') if p.name != 'indice.json')
for p in ed:
    try: controlla(p)
    except Exception as x: errori.append(f'{p.name}: non leggibile ({x})')
for x in avvisi: print('AVVISO ', x)
for x in errori: print('ERRORE ', x)
if errori or not ed: sys.exit('Non pubblicare: correggi gli errori.')
(DIR / 'indice.json').write_text(json.dumps([p.stem for p in reversed(ed)]) + '\n', 'utf-8')
print(f'Tutto a posto: {len(ed)} edizioni, ultima {ed[-1].stem}.')
