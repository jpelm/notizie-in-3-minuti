#!/usr/bin/env python3
"""Controlla le edizioni e ricostruisce edizioni/indice.json. Uso: python3 controlla.py
Esce con errore se un'edizione non e' valida: in quel caso non pubblicare."""
import math, datetime as dt, hashlib, json, pathlib, re, sys

DIR = pathlib.Path(__file__).parent / 'edizioni'
OBBL = {'autore': ['elementi', 'idea'], 'idea': ['gesto', 'idea'], 'scena': ['elementi', 'idea'], 'numero': ['numero'], 'foto': ['url', 'credito'], 'rotta': ['confine', 'esito'], 'svolta': ['prima', 'dopo', 'evento'],
        'nave': ['numero', 'luogo'], 'stop': ['numero'], 'giorni': ['numero', 'giorni'], 'curva': ['valori', 'unita'], 'confronto': ['voci', 'unita']}
ORIENT = {None, 'Neutrale', 'Sinistra', 'Destra', 'Fonte primaria'}
OGGETTI = set(re.findall(r'^ (\w+):\(c', (DIR.parent / 'grafiche.js').read_text('utf-8'), re.M))
TEMI = ('Italia', 'Europa', 'Mondo', 'Conflitti', 'Difesa', 'Economia', 'Investimenti', 'Tecnologia', 'Scienza', 'IA', 'Spazio', 'Biotech')
# account ufficiali di Formula 1 da cui si puo' citare un post (vedi SCANSIONE.md)
X_UFFICIALI = {x.lower() for x in 'F1 fia ScuderiaFerrari redbullracing MercedesAMGF1 McLarenF1 AstonMartinF1 HaasF1Team LewisHamilton Charles_Leclerc Max33Verstappen LandoNorris GeorgeRussell63'.split()}
MATTINA = ('oggi', 'deciso', 'notte', 'spiega', 'eccezione')
GESTI = set(re.findall(r'^ (\w+)\(d,A,r,z', (DIR.parent / 'grafiche.js').read_text('utf-8'), re.M))
SERVE = {'taglia': ['nome_chi', 'nome_con'], 'ritratto': ['persona', 'nome_chi', 'credito'], 'muretto': ['nome_chi'], 'monta': ['nome_chi', 'nome_con'], 'podio': ['nomi'], 'distacco': ['nome_chi', 'nome_con', 'numero'], 'tetto': ['numero', 'testo'], 'calendario': ['data', 'nome_chi'], 'strada': ['n', 'chi'], 'gru': ['n'], 'pagina': ['n'], 'orbita': ['n', 'su'], 'wafer': ['n'], 'folla': ['n', 'su'], 'parentesi': ['nome_chi', 'nome_con'], 'muro': ['nome_con'], 'emiciclo': ['n', 'su'], 'sciame': ['n'], 'fila': ['n'], 'flusso': ['nome_chi', 'nome_con'], 'tavolo': ['nome_chi', 'nome_con'], 'sommerge': ['livello'], 'mercato': ['valori'], 'pila': ['n'], 'quota': ['n', 'su'], 'cresce': ['da', 'a'], 'livello': ['da', 'a'], 'supera': ['valore', 'limite'], 'equilibrio': ['a', 'b'],
         'trasforma': ['con'], 'scadenza': ['n'], 'manca': ['n', 'su'], 'diffonde': ['n']}
PAROLE = dict(zip('uno due tre quattro cinque sei sette otto nove dieci undici dodici'.split(), range(1, 13))) | {'un': 1, 'una': 1, 'cento': 100, 'venti': 20}
FORME = {'testo', 'linea', 'griglia', 'cerchio', 'rettangolo', 'tracciato'}
TINTE = {'carta', 'nero', 'giallo', 'arancio', 'grigio', 'buio1', 'buio2', 'buio3', 'sabbia1', 'sabbia2'}
RITMI = {'lento', 'scatto', 'caduta'}
STATI = {'Nuovo', 'Aggiornamento', 'Da verificare'}
errori, avvisi = [], []
parole = lambda *t: sum(len(x.split()) for x in t)

def data_ok(s):
    try: return bool(re.fullmatch(r'\d{4}-\d\d-\d\d', s)) and bool(dt.date.fromisoformat(s))
    except (TypeError, ValueError): return False

def frasi(v): return isinstance(v, list) and bool(v) and all(isinstance(x, str) and x.strip() for x in v)

def fonti(s, err, q):
    if not s.get('fonti'): err(q + 'serve almeno una fonte')
    if len(s.get('fonti') or []) == 1 and 'limiti' not in s and s.get('stato') != 'Da verificare': err(q + 'una sola fonte: "stato" deve essere "Da verificare"')
    viste = [f.get('url') for f in s.get('fonti') or []]
    if len(viste) != len(set(viste)): err(q + 'la stessa fonte compare due volte')
    for f in s.get('fonti') or []:
        if not f.get('nome') or not str(f.get('url')).startswith('https://'): err(q + 'ogni fonte vuole "nome" e "url" https')
        if f.get('orientamento') not in ORIENT: err(q + f'orientamento non valido: {f.get("orientamento")}')

# dal 31 dicembre 2026: solo fonti di primo livello. Conta il sito del link, cosi' una copia su un sito minore non passa
PRIMO = set('''reuters.com apnews.com afp.com ansa.it bloomberg.com ft.com wsj.com nytimes.com washingtonpost.com economist.com bbc.com bbc.co.uk theguardian.com thetimes.com cnn.com
nbcnews.com cbsnews.com abcnews.com abcnews.go.com npr.org pbs.org cnbc.com qz.com usatoday.com politico.com politico.eu euobserver.com thejc.com thehill.com axios.com theatlantic.com foreignpolicy.com foreignaffairs.com time.com
lemonde.fr lefigaro.fr faz.net spiegel.de zeit.de handelsblatt.com nzz.ch elpais.com euronews.com france24.com dw.com rfi.fr swissinfo.ch corriere.it repubblica.it ilsole24ore.com lastampa.it ilfoglio.it
japantimes.co.jp asia.nikkei.com nhk.or.jp scmp.com straitstimes.com yna.co.kr en.yna.co.kr koreaherald.com aljazeera.com haaretz.com timesofisrael.com jpost.com kyivindependent.com thestandard.com.hk brecorder.com washingtontimes.com
defensenews.com janes.com breakingdefense.com navalnews.com military.com tass.com globaltimes.cn xinhuanet.com err.ee reflect.ee addisstandard.com
understandingwar.org iiss.org csis.org cfr.org chathamhouse.org rand.org sipri.org crisisgroup.org securitycouncilreport.org ispionline.it carnegieendowment.org brookings.edu bruegel.org
nature.com science.org cell.com thelancet.com nejm.org pnas.org arxiv.org eurekalert.org esa.int nasa.gov cern.ch eso.org noirlab.edu mpg.de mpia.de
un.org ohchr.org wmo.int who.int imf.org worldbank.org oecd.org iea.org iaea.org nato.int europa.eu copernicus.eu ecb.europa.eu bis.org federalreserve.gov bancaditalia.it istat.it sec.gov
airandspaceforces.com defensescoop.com defenseone.com militarytimes.com twz.com spacenews.com spacepolicyonline.com nasaspaceflight.com
quantamagazine.org scientificamerican.com sciencenews.org newscientist.com technologyreview.com ieee.org physicsworld.com aps.org arstechnica.com wired.com theinformation.com semafor.com therobotreport.com eetimes.com
statnews.com endpoints.news endpts.com biopharmadive.com medtechdive.com fiercebiotech.com
crunchbase.com pitchbook.com sifted.eu techcrunch.com dealroom.co privateequityinternational.com
openai.com anthropic.com deepmind.google claymath.org metr.org bostondynamics.com usni.org jamanetwork.com
rte.ie focustaiwan.tw agi.it
quirinale.it governo.it arera.it gazzettaufficiale.it'''.split())
UFFICIALI = re.compile(r'(\.|^)(gov|mil|edu|int)$|\.gov\.[a-z]{2}$|(^|\.)gov\.uk$|(^|\.)gouv\.fr$|(^|\.)uni-[a-z]+\.de$')
def primo(url):
    h = re.sub(r'^https?://(?:www\.)?([^/:?#]+).*', r'\1', str(url)).lower()
    return bool(UFFICIALI.search(h)) or any('.'.join(h.split('.')[i:]) in PRIMO for i in range(h.count('.')))

def livello(e, err):
    for gruppo in ('storie', 'altre', 'approfondimenti', 'dossier'):
        for s in e.get(gruppo) or []:
            for f in s.get('fonti') or []:
                if f.get('nome') in ('Reuters', 'Associated Press', 'AFP', 'Politico') and re.search(r'//(?:[a-z]+\.)?(ahram\.org\.eg|investing\.com|yahoo\.com|usnews\.com|aol\.com|live\.euronext\.com)/', f.get('url') or ''): continue   # testo integrale dell'agenzia
                if re.match(r'https://github\.com/(openai|google-deepmind|anthropics)/', f.get('url') or ''): continue   # archivio ufficiale di chi pubblica
                if not primo(f.get('url')): err(f'{s.get("filo") or s.get("id")}: "{f.get("nome")}" non e\' una fonte di primo livello ({f.get("url")}). Risali a chi ha dato la notizia: ente, rivista, agenzia, grande testata, centro studi. L\'elenco e\' PRIMO, in controlla.py')

def tutto(s):
    return ' '.join(str(s.get(k) or '') if not isinstance(s.get(k), list) else ' '.join(map(str, s[k])) for k in ('titolo', 'fatto', 'forze', 'cambiato', 'conta', 'analisi', 'numeri', 'dettagli', 'sappiamo', 'non_sappiamo', 'limiti'))

NUM = re.compile(r'\d+(?:[.,:]\d+)*')
MESI = 'gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre'
def cifre(t): return {n for n in NUM.findall(re.sub(rf'\d+°? (?:e \d+ )?(?:{MESI})', '', str(t))) if not re.fullmatch(r'(19|20)\d\d', n) and (len(n) > 2 or int(n) > 12)}

def testo_intero(s, err, avv, q):
    """Frasi tagliate, e numeri dell'analisi che non compaiono tra i dati della notizia."""
    for k in ('conta', 'analisi', 'sappiamo', 'non_sappiamo', 'limiti', 'fatto', 'forze', 'per_te', 'dettagli'):
        for t in ([s[k]] if isinstance(s.get(k), str) else s.get(k) or []):
            t = str(t).strip()
            if t and (t[-1] not in '.!?»"”)' or re.search(r'[,;:]\.|\.\.(?!\.)|\s\.$', t)): err(q + f'"{k}" sembra tagliato: ...{t[-40:]}')
            elif k in ('analisi', 'dettagli') and len(re.split(r'(?<=[.!?])\s+', t)[-1].split()) < 3: err(q + f'"{k}" finisce con una frase troppo corta, forse tagliata: ...{t[-40:]}')
    base = ' '.join(str(s.get(k) or '') for k in ('titolo', 'cambiato', 'fatto', 'forze', 'numeri', 'sappiamo', 'dettagli'))
    fuori = sorted(cifre(s.get('analisi')) - cifre(base))
    if fuori: avv(q + f'numeri solo nell\'analisi ({", ".join(fuori)}): ricontrollali sulla fonte e riportali in "numeri", oppure toglili')
    ori = [f.get('origine') or f.get('nome') for f in s.get('fonti') or []]
    if len(ori) > 1 and len(set(ori)) == 1 and 'limiti' not in s and s.get('stato') != 'Da verificare' and not any(f.get('orientamento') == 'Fonte primaria' for f in s['fonti']): err(q + f'tutte le fonti hanno la stessa origine ({ori[0]}): "stato" deve essere "Da verificare"')

def lunghezze(s, avv, q, lo=40, hi=70):
    n = parole(s.get('analisi') or '')
    if not lo <= n <= hi: avv(q + f'analisi di {n} parole: da {lo} a {hi}, meno solo se le fonti non bastano')
    for d in s.get('dettagli') or []:
        if parole(d) > 60: avv(q + f'dettaglio di {parole(d)} parole: massimo 60')

def numeri(t):
    """Tutti i numeri presenti in un testo italiano, anche scritti in lettere."""
    v = {float(x.replace('.', '').replace(',', '.')) for x in re.findall(r'\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?', t)}
    return v | {float(PAROLE[w]) for w in re.findall(r'[a-zà-ù]+', t.lower()) if w in PAROLE}

def mappa(g, err, q, testo):
    """Nomi dei Paesi come in mondo.json, e il punto deve cadere davvero nei Paesi accesi (con 60 km di tolleranza per valichi e stretti)."""
    f = DIR.parent / 'mondo.json'
    if not f.exists(): return err(q + 'manca mondo.json')
    M = json.loads(f.read_text('utf-8')); accesi = (g.get('paesi') or []) + (g.get('confine') or [])
    if not accesi: return err(q + 'mappa: servono "paesi" oppure "confine"')
    if g.get('confine') and len(g['confine']) != 2: err(q + 'mappa: "confine" vuole due Paesi')
    ignoti = [n for n in accesi + (g.get('vicini') or []) if n not in M['paesi']]
    if ignoti: return err(q + f'mappa: Paesi non trovati: {", ".join(ignoti)}. Usa i nomi di mondo.json')
    p = g.get('punto')
    if not p: return
    if not p.get('nome') or not all(isinstance(p.get(k), (int, float)) for k in ('lon', 'lat')): return err(q + 'mappa: "punto" vuole nome, lon e lat')
    if p['nome'].split()[-1].split("'")[-1].lower() not in testo.lower(): err(q + f'mappa: "{p["nome"]}" non compare nel testo della notizia')
    def lato(i):
        a, x, y, r = M['archi'][i if i >= 0 else ~i], 0, 0, []
        for k in range(0, len(a), 2): x += a[k]; y += a[k+1]; r.append((x / M['q'], y / M['q']))
        return r if i >= 0 else r[::-1]
    cs = math.cos(math.radians(p['lat'])); dentro = False; vicino = 1e9
    for n in accesi:
        for R in M['paesi'][n]:
            r = [z for i in R for z in lato(i)]
            for (a, b), (c, e) in zip(r, r[1:]):
                if (b > p['lat']) != (e > p['lat']) and p['lon'] < (c-a)*(p['lat']-b)/(e-b)+a: dentro = not dentro
                u, v, w, z = (a-p['lon'])*cs, b-p['lat'], (c-a)*cs, e-b
                k = max(0, min(1, -(u*w+v*z)/((w*w+z*z) or 1))); vicino = min(vicino, math.hypot(u+k*w, v+k*z)*111.32)
    if not dentro and vicino > 60: err(q + f'mappa: "{p["nome"]}" cade a {vicino:.0f} km da {", ".join(accesi)}: ricontrolla lon e lat')

def idea(g, err, q, testo):
    """La grafica deve dire quello che dice la notizia: ogni numero disegnato deve comparire nel testo."""
    k = g.get('gesto')
    if k not in GESTI: return err(q + f'gesto sconosciuto: {k}')
    if not g.get('chi') and k not in ('quota', 'taglia', 'emiciclo', 'spegne', 'mappa', 'sciame', 'flusso', 'sommerge', 'fila', 'tavolo', 'rete', 'mercato', 'calendario', 'gru', 'progetto', 'pagina', 'orbita', 'wafer', 'folla', 'parentesi', 'semaforo', 'muretto', 'monta', 'tetto', 'podio', 'distacco', 'ritratto'): err(q + 'manca "chi"')
    for c in SERVE.get(k, []):
        if g.get(c) is None: err(q + f'il gesto {k} vuole "{c}"')
    for c in ('chi', 'con'):
        x = g.get(c)
        if isinstance(x, dict):
            if not re.fullmatch(r'[MLHVCSQTAZmlhvcsqtaz0-9 ,.\-]+', x.get('d') or ''): err(q + f'{c}: "d" non e\' un tracciato valido')
        elif x and x not in OGGETTI: err(q + f'{c}: "{x}" non e\' nel catalogo, disegnalo con {{"d": "..."}}')
    if k == 'mercato':
        v = [x.get('v') for x in g.get('valori') or []]
        if len(v) < 4 or not all(isinstance(x, (int, float)) for x in v): return err(q + 'mercato: servono almeno 4 "valori" di chiusura, {"nome", "v"}')
        for x in (v[0], v[-1]):
            if float(x) not in numeri(testo): err(q + f'mercato: il primo e l\'ultimo valore ({x}) devono comparire in "numeri"')
        if not g['valori'][0].get('nome') or not g['valori'][-1].get('nome'): err(q + 'mercato: scrivi la data nel primo e nell\'ultimo valore')
    if k == 'calendario':
        if not data_ok(g.get('data')): err(q + 'calendario: "data" e\' AAAA-MM-GG')
        else:
            d = dt.date.fromisoformat(g['data'])
            if not re.search(rf'(?<!\d){d.day}°? {MESI.split("|")[d.month - 1]}', testo): err(q + f'calendario: {g["data"]} non compare nel testo')
    if k in ('orbita', 'folla', 'wafer') and not 0 < g.get('n', 0) <= (g.get('su') or 100) <= 150: err(q + f'{k}: "n" fino a "su", massimo 150')
    if k == 'ritratto':
        f = pathlib.Path(__file__).parent / 'ritratti' / f'{g.get("persona")}.json'
        if not f.exists(): err(q + f'ritratto: "{g.get("persona")}" non e\' in ritratti/. I ritratti li prepara Claude: usa un\'altra scena')
        else:
            r = json.loads(f.read_text('utf-8'))
            if g.get('credito') != r['credito']: err(q + f'ritratto: "credito" deve essere "{r["credito"]}"')
            if r['nome'].split()[-1].lower() not in testo.lower(): err(q + f'ritratto: {r["nome"]} non compare nel testo')
        if g.get('tono') == 'sobrio': err(q + 'ritratto: mai per guerra, vittime o malattia')
    if k == 'podio' and (len(g.get('nomi') or []) != 3 or not all(str(x).lower() in testo.lower() for x in g['nomi'])): err(q + 'podio: tre "nomi", tutti presenti nel testo')
    if k == 'tavolo' and g.get('presenti', 'chi') not in ('nessuno', 'chi', 'entrambi'): err(q + 'tavolo: "presenti" e\' nessuno, chi o entrambi')
    if k == 'mappa': mappa(g, err, q, testo)
    noti = numeri(testo)
    if k == 'cresce' and g.get('da') and g.get('a') is not None and round(abs(g['a'] / g['da'] - 1) * 100, 1) in noti: noti |= {float(g['da']), float(g['a'])}
    if '%' in testo or 'per cento' in testo: noti |= {100.0, 0.0}
    for c in ('n', 'su', 'da', 'a', 'b', 'valore', 'limite'):
        if isinstance(g.get(c), (int, float)) and float(g[c]) not in noti: err(q + f'"{c}": {g[c]} non compare nel testo della notizia')
    for x in numeri(str(g.get('numero') or '')) - noti: err(q + f'il numero grande "{g["numero"]}" non compare nel testo')
    for c in ('nome_chi', 'nome_con'):
        if len(g.get(c) or '') > 18: err(q + f'{c}: massimo 18 caratteri')

def scena(g, err, q):
    el = g.get('elementi') or []
    if el and not any('arancio' in (x.get('colore'), x.get('interno')) for x in el): err(q + 'nessun elemento arancio: indica che cosa cambia oggi')
    autore = g.get('tipo') == 'autore'
    if len(el) > (90 if autore else 24): err(q + f'scena con {len(el)} elementi: massimo {90 if autore else 24}')
    if autore and len({round(x.get('piano') or 0, 1) for x in el}) < 3: err(q + 'scena d\'autore: servono almeno 3 "piano" diversi, da 0 (lontano) a 1 (vicino)')
    for n, x in enumerate(el, 1):
        z = q + f'elemento {n} ({x.get("cosa")}): '
        if x.get('cosa') not in OGGETTI | FORME: err(z + 'oggetto sconosciuto: usa il catalogo oppure "tracciato"'); continue
        for k in ('colore', 'interno'):
            if x.get(k) and x[k] not in TINTE: err(z + f'{k} non valido: {x[k]}')
        if x['cosa'] == 'testo' and x.get('colore') == g.get('fondo') and not any(y.get('cosa') in OGGETTI | {'cerchio', 'rettangolo', 'tracciato'} for y in el[:n]): err(z + 'testo dello stesso colore del fondo')
        if x['cosa'] == 'testo':
            if not x.get('testo') or len(x['testo']) > 24: err(z + 'il testo va da 1 a 24 caratteri')
            if x.get('misura', 80) < 14: err(z + 'testo troppo piccolo: minimo 14')
        if x['cosa'] == 'tracciato' and not re.fullmatch(r'[MLHVCSQTAZmlhvcsqtaz0-9 ,.\-]+', x.get('d') or ''): err(z + '"d" non e\' un tracciato valido')
        if x['cosa'] == 'linea' and len(x.get('punti') or []) < 2: err(z + 'servono almeno 2 punti')
        for t in ('quando', 'quando_poi'):
            v = x.get(t)
            if v and not (len(v) == 2 and v[0] < v[1] <= .6): err(z + f'{t}: due valori crescenti, entro 0.6')
        if x['cosa'] != 'rettangolo' and x.get('misura', 80) < 200 and not x.get('poi') and x.get('opaco', 1) and not (-20 <= x.get('x', 200) <= 420 and -20 <= x.get('y', 110) <= 240): err(z + 'finisce fuori dal riquadro 400x220')

def grafica(g, err, q, testo=''):
    if g.get('tipo') not in OBBL: err(q + f'grafica sconosciuta: {g.get("tipo")}'); return
    for k in OBBL[g['tipo']] + ['descrizione']:
        if not g.get(k): err(q + f'grafica {g["tipo"]}: manca "{k}"')
    if g['tipo'] in ('scena', 'autore'): scena(g, err, q)
    if g.get('dal'):
        if not data_ok(g['dal']): err(q + 'grafica: "dal" e\' una data AAAA-MM-GG')
        else:
            d = dt.date.fromisoformat(g['dal'])
            if not re.search(rf'(?<!\d){d.day}°? {MESI.split("|")[d.month - 1]}', testo): err(q + f'grafica: "dal" {g["dal"]} non compare nel testo della notizia')
    if g['tipo'] == 'idea': idea(g, err, q, testo)
    if g.get('fondo') not in ('nero', 'giallo', 'carta'): err(q + 'fondo: nero, giallo o carta. L\'arancio indica solo cio\' che cambia')
    if g['tipo'] == 'rotta' and not (g.get('numero') or g.get('ora') and g.get('minuti')): err(q + 'rotta: serve "numero", oppure "ora" e "minuti"')
    if g['tipo'] in ('rotta', 'svolta', 'nave') and not g.get('schema'): err(q + f'{g["tipo"]} e\' un disegno: serve "schema": true')
    ELENCHI = {'giorni': ('giorni', 2, 7), 'confronto': ('voci', 2, 5), 'curva': ('valori', 2, 12), 'svolta': ('prima', 2, 2)}
    if g['tipo'] in ELENCHI:
        k, lo, hi = ELENCHI[g['tipo']]
        if not isinstance(g.get(k), list) or not lo <= len(g[k]) <= hi: err(q + f'{g["tipo"]}: "{k}" e\' un elenco da {lo} a {hi} elementi, per esempio {{"giorni": [27, 28, 29]}}' if k == 'giorni' else q + f'{g["tipo"]}: "{k}" e\' un elenco da {lo} a {hi} elementi'); return
    if g['tipo'] == 'idea' and g.get('gesto') in ('apre', 'chiude') and g.get('chi') == 'lucchetto': err(q + '"apre" e "chiude" muovono due ante, non il lucchetto: per dati o fondi rubati usa "rompe" o "scena"')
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
    if p.stem >= '2026-12-30':
        for riempitivo in ('restano da confermare gli sviluppi', 'sviluppi delle prossime ore', 'resta da vedere come evolverà', 'situazione in evoluzione'):
            if riempitivo in p.read_text('utf-8').lower(): err(f'riempitivo generico vietato: "{riempitivo}": scrivi l\'incognita vera della notizia')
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
        alto = p.stem >= '2026-12-31'   # dal 31 dicembre 2026 "forze" prende il posto di "per_te"
        manca = [k for k in ('fatto', 'forze' if alto else 'per_te', 'dettagli', 'numeri') if not frasi(s.get(k))]
        if alto and s.get('per_te'): err(q + '"per_te" non si usa piu\': il lettore vuole capire il mondo. Scrivi "forze": che cosa ha prodotto il fatto')
        if alto and s.get('analisi') and s['analisi'].strip()[:80] in ' '.join(s['dettagli']): err(q + '"dettagli" ripete l\'analisi: deve aggiungere storia, precedenti o la tesi contraria')
        if manca: err(q + f'servono elenchi di frasi in {manca}'); continue
        g = s.get('guardare') or {}
        if not g.get('testo'): err(q + 'manca "guardare.testo"'); continue
        if g.get('data') is not None and not data_ok(g['data']): err(q + '"guardare.data" deve essere AAAA-MM-GG oppure null')
        if p.stem > '2026-12-26': lunghezze(s, avv, q, 80, 160 if alto else 120); testo_intero(s, err, avv, q)
        w = parole(s['cambiato'], *s['fatto'], *(s.get('forze') or []), s.get('conta') or '') if alto else parole(*s['fatto'], *s['per_te'], s.get('conta') or '', g['testo'])   # quello che si legge nei 3 minuti
        if s.get('stato') not in STATI: err(q + f'stato non valido: {s.get("stato")}')
        if w > 85: err(q + f'{w} parole: il massimo e\' 85')
        elif w > 78: avv(q + f'{w} parole: meglio sotto 78')
        if len(s.get('titolo') or '') > 62: avv(q + 'titolo oltre 62 caratteri')
        if len(s.get('nome') or '') > 14: avv(q + 'nome oltre 14 caratteri')
        fonti(s, err, q)
        grafica(s.get('grafica') or {}, err, q, tutto(s))
    for gruppo, campi in (('altre', ('sappiamo', 'non_sappiamo')), ('approfondimenti', ('limiti',)), ('formula1', ('sappiamo', 'non_sappiamo'))):
        for s in e.get(gruppo) or []:
            q = f'{gruppo} ({s.get("filo")}): '
            if not re.fullmatch(r'[a-z0-9-]{2,40}', s.get('filo') or '') or s['filo'] in visti: err(q + '"filo" assente, non valido o ripetuto')
            visti.add(s.get('filo'))
            breve = gruppo == 'altre' and s.get('breve') is True
            for k in ('nome', 'titolo', 'conta') if breve else ('nome', 'titolo', 'conta', 'analisi', 'verifica') + campi:
                if not isinstance(s.get(k), str) or not s[k].strip(): err(q + f'manca "{k}"')
            if breve:
                if not frasi(s.get('fatto')): err(q + 'serve un elenco di frasi in "fatto"')
                elif parole(*s['fatto']) > 45: avv(q + f'breve di {parole(*s["fatto"])} parole: massimo 45')
            elif not frasi(s.get('fatto')) or not frasi(s.get('numeri')): err(q + 'servono elenchi di frasi in "fatto" e "numeri"')
            if s.get('grafica'): grafica(s['grafica'], err, q, tutto(s))
            if gruppo in ('altre', 'formula1') and s.get('stato') not in STATI: err(q + f'stato non valido: {s.get("stato")}')
            if gruppo in ('altre', 'formula1') and not s.get('cambiato'): err(q + 'manca "cambiato"')
            if p.stem > '2026-12-26':
                if not breve: lunghezze(s, avv, q, 40, 90 if p.stem >= '2026-12-31' else 70)
                testo_intero(s, err, avv, q)
            fonti(s, err, q)
    pista = e.get('formula1') or []
    if pista and len(pista) != 3: err(f'"formula1" ha {len(pista)} notizie: ne servono 3')
    if not pista and p.stem > '2026-12-30': avv('manca "formula1": servono 3 notizie')
    for s in pista:
        X = [f for f in s.get('fonti') or [] if re.match(r'https?://(www\.|mobile\.)?(x|twitter)\.com/', f.get('url') or '')]
        for f in X:
            a = re.match(r'https://x\.com/(\w+)/status/\d+$', f['url'])
            if not a: err(f'formula1 ({s.get("filo")}): da X serve il link al singolo post, https://x.com/account/status/numero')
            elif a[1].lower() not in X_UFFICIALI: err(f'formula1 ({s.get("filo")}): @{a[1]} non e\' tra gli account ufficiali ammessi. Usalo come spunto e cita chi conferma')
            elif f.get('orientamento') != 'Fonte primaria': err(f'formula1 ({s.get("filo")}): un post ufficiale su X e\' "Fonte primaria"')
        if X and len(X) == len(s['fonti']): err(f'formula1 ({s.get("filo")}): solo post di X. Serve almeno una testata')
        ind = {f.get('origine') or f.get('nome') for f in s.get('fonti') or []}
        if len(ind) < 2: err(f'formula1 ({s.get("filo")}): servono 2 fonti indipendenti')
        if not s.get('grafica'): err(f'formula1 ({s.get("filo")}): manca la grafica')
        if any(f.get('orientamento') not in (None, 'Fonte primaria') for f in s.get('fonti') or []): err(f'formula1 ({s.get("filo")}): nello sport niente orientamento politico, solo null o "Fonte primaria"')
    tot = len(st) + len(e.get('altre') or []) + len(e.get('approfondimenti') or [])
    if p.stem > '2026-12-26':
        nuovo = p.stem >= '2026-12-30'
        if nuovo and tot < 8: err(f'l\'edizione ha {tot} notizie: il minimo e\' 8')
        elif nuovo and tot > (20 if p.stem >= '2026-12-31' else 14): err(f'l\'edizione ha {tot} notizie: massimo 20, meglio 16-19. Taglia le piu\' deboli')
        elif not nuovo and tot < 15: err(f'"Ho tempo" ha {tot} notizie: il minimo e\' 15')
        elif tot > 40: err(f'"Ho tempo" ha {tot} notizie: il massimo e\' 40')
    if not 1 <= len(e.get('approfondimenti') or []) <= 3: err('servono da 1 a 3 approfondimenti')
    if not e.get('blindspot'): avv('manca il blindspot: va bene solo se nessuna copertura e\' sbilanciata')
    if p.stem > '2026-12-26':
        tutte = st + (e.get('altre') or []) + (e.get('approfondimenti') or [])
        tipi = [(s.get('grafica') or {}).get('tipo') for s in tutte if not s.get('breve')]
        if tipi.count('autore') > 1: err('una sola scena d\'autore al giorno: se sono due, nessuna spicca')
        if tipi.count(None) > 4: avv(f'{tipi.count(None)} notizie senza grafica: meglio non piu\' di 4')
        dv = sum(s.get('stato') == 'Da verificare' for s in tutte)
        if dv > 5: avv(f'{dv} notizie "Da verificare": cerca altre conferme prima di pubblicare')
        ges = [(s.get('grafica') or {}).get('gesto') for s in tutte]
        coppie = [(g['gesto'], str(g.get('chi'))) for s in tutte if (g := s.get('grafica') or {}).get('gesto') and g['gesto'] != 'mappa']
        for x in set(coppie):
            if coppie.count(x) > 1: avv(f'stessa grafica ({x[0]} + {x[1][:20]}) in {coppie.count(x)} notizie: distinguile')
        senza = [s.get('filo') for s in tutte if s.get('fonti') and all(f.get('orientamento') is None for f in s['fonti'])]
        if len(senza) > 4: avv(f'{len(senza)} notizie hanno solo fonti non classificate ({", ".join(senza)}): risali alla testata originale o a un\'agenzia')
        for s in st:
            if s.get('filo') in senza: avv(f'storia ({s["filo"]}): nessuna fonte riconosciuta, aggiungi un\'agenzia, una testata nota o la fonte primaria')
        for x in set(ges) - {None}:
            if ges.count(x) > (6 if x == 'mappa' else 3): avv(f'gesto "{x}" usato {ges.count(x)} volte: varia')
        for x in set(tipi) - {None, 'scena', 'idea'}:
            if tipi.count(x) > 2: (err if p.stem > '2026-12-30' else avv)(f'modello "{x}" usato {tipi.count(x)} volte, al massimo 2: una cifra non racconta che cosa succede. Scegli un gesto dalla tabella "Scene a tutto campo" di ISTRUZIONI.md')
    if p.stem > '2026-12-29':
        tutte = st + (e.get('altre') or []) + (e.get('approfondimenti') or [])
        senza_tema = [str(s.get('filo')) for s in tutte if s.get('tema') not in TEMI]
        if senza_tema: err(f'"tema" assente o non valido in {len(senza_tema)} notizie ({", ".join(senza_tema[:4])}): {", ".join(TEMI)}')
        for x in TEMI:
            if p.stem < '2026-12-31' and sum(s.get('tema') == x for s in st) > 2: avv(f'piu\' di due storie con tema {x}: varia i 3 minuti')
        if p.stem < '2026-12-31' and st and len({s.get('tema') for s in st}) < 4: avv('meno di quattro temi nelle storie: varia i 3 minuti')
        vuote = [str(s.get('filo')) for s in tutte if not s.get('mattina')]
        if vuote: avv(f'manca "mattina" in {len(vuote)} notizie ({", ".join(vuote[:4])}): vedi SCANSIONE.md')
        for s in tutte:
            if s.get('mattina') and s['mattina'] not in MATTINA: err(f'{s.get("filo")}: "mattina" ammette solo {", ".join(MATTINA)}')
            if re.search(r'limite tecnico|in ricerca|da ricontrollare|va ricontrollat|bloccat[aeio] da', s.get('verifica') or '', re.I): err(f'{s.get("filo")}: "verifica" contiene una nota di lavoro, ma la legge il lettore')
        for s in st:
            ind = {f.get('origine') or f.get('nome') for f in s.get('fonti') or []}
            prim = any(f.get('orientamento') == 'Fonte primaria' for f in s.get('fonti') or [])
            if len(ind) < (2 if prim else 3): err(f'storia ({s.get("filo")}): {len(ind)} fonti indipendenti. Nei 3 minuti ne servono 3, o 2 con una primaria: aggiungine o spostala in "altre"')
        if sum(s.get('mattina') == 'eccezione' for s in st) > 1: avv('piu\' di una "eccezione" nelle storie: le altre invecchiano prima di sera')
        if st and not any(s.get('mattina') == 'oggi' for s in st): avv('nessuna storia dice che cosa succede oggi: controlla l\'agenda')
    seg = e.get('seguiti') or []
    if len(seg) > 14: err(f'"seguiti" ha {len(seg)} storie: massimo 14')
    if p.stem > '2026-12-30':
        if seg: err('"seguiti" non si usa piu\': le questioni aperte stanno in "dossier", al massimo 8. Vedi SCANSIONE.md')
        dossier(p, e, err, avv)
    for s in seg:
        q = f'seguiti ({s.get("filo")}): '
        if not re.fullmatch(r'[a-z0-9-]{2,40}', s.get('filo') or ''): err(q + '"filo" non valido')
        elif s['filo'] in visti: err(q + 'e\' gia\' nell\'edizione di oggi: sta da una parte sola')
        for k in ('nome', 'punto'):
            if not isinstance(s.get(k), str) or not s[k].strip(): err(q + f'manca "{k}"')
        if parole(s.get('punto') or '') > 45: err(q + f'"punto" di {parole(s["punto"])} parole: massimo 45')
        if parole(s.get('cambio') or '') > 25: err(q + f'"cambio" di {parole(s["cambio"])} parole: massimo 25')
        if p.stem < '2026-12-31' or len(s.get('fonti') or []) != 1: fonti(s, err, q)
    if p.stem > '2026-12-30':
        scelta(p, e, err, avv); livello(e, err)
        T = {s.get('tema') for g in ('storie', 'altre', 'approfondimenti') for s in e.get(g) or []}
        if 'Scienza' not in {s.get('tema') for s in st}: err('nessuna notizia di Scienza nel percorso principale: il lettore vuole un quadro del mondo, non solo guerre')
        if not T & {'Economia', 'Investimenti'}: err('nessuna notizia di economia')
        if not e.get('trama') or not 30 <= parole(e['trama']) <= 80: err('"trama": da 30 a 80 parole su che cosa lega i fatti del giorno. E\' una lettura, non un fatto: si presenta come tale')
        FRONTIERA = {'difesa': {'Difesa'}, 'spazio': {'Spazio'}, 'intelligenza artificiale': {'IA'}, 'biotech e medicina': {'Biotech'}, 'capitale di rischio': {'Investimenti'}, 'tecnologia': {'Tecnologia'}, 'scienza': {'Scienza'}}
        vuoti = [k for k, v in FRONTIERA.items() if not T & v]
        if len(vuoti) > 2: err(f'frontiera scarna: mancano {", ".join(vuoti)}. Al massimo due aree vuote, vedi SCANSIONE.md')
        elif vuoti: avv(f'frontiera: niente su {", ".join(vuoti)}. Dillo nella conferma')
        dif = sum(s.get('tema') in ('Conflitti', 'Difesa') for s in st)
        if dif > 4: err(f'{dif} storie su {len(st)} sono guerra e difesa: massimo 4')
    b = e.get('blindspot')
    if b and (b.get('filo') not in visti or not b.get('testo')): err('blindspot: "filo" deve indicare una notizia di oggi, con un "testo"')

APPUNTI = re.compile(r"fonti secondarie|va(?:nno)? attribuit|va(?:nno)? tenut[aei] separat|va(?:nno)? scritt[oaei]|va(?:nno)? lett[oaei] con i fusi|finch[eé] non arriva una (?:conferma|fonte)|cronache aperte|fonti aperte|non va cercat|qui non (?:sono|e') usat|da confermare con|vedi SCANSIONE|limite tecnico|da ricontrollare", re.I)

def dossier(p, e, err, avv):
    """Poche questioni aperte, non una lista di notizie vecchie."""
    L = e.get('dossier') or []
    if not 4 <= len(L) <= 8: err(f'"dossier": da 4 a 8 questioni, ora {len(L)}. Per farne entrare una nuova ne esce un\'altra')
    ids = [d.get('id') for d in L]
    if len(ids) != len(set(ids)): err('dossier: "id" ripetuto')
    oggi = dt.date.fromisoformat(p.stem)
    for d in L:
        q = f'dossier ({d.get("id")}): '
        for k, m in (('nome', 6), ('domanda', 16), ('punto', 45), ('decide', 30)):
            if not isinstance(d.get(k), str) or not d[k].strip(): err(q + f'manca "{k}"')
            elif parole(d[k]) > m: err(q + f'"{k}" di {parole(d[k])} parole: massimo {m}')
        if not str(d.get('domanda') or '').endswith('?'): err(q + '"domanda" e\' una domanda aperta. Se non riesci a scriverla, non e\' un dossier')
        if not frasi(d.get('fili')): err(q + 'servono i "fili" delle notizie collegate')
        if not data_ok(d.get('mosso')) or dt.date.fromisoformat(d['mosso']) > oggi: err(q + '"mosso" e\' la data dell\'ultimo cambiamento vero'); continue
        fermo = (oggi - dt.date.fromisoformat(d['mosso'])).days
        if fermo > 30: err(q + f'fermo da {fermo} giorni: esce')
        if d.get('cambio') and fermo > 1: err(q + '"cambio" vale solo se si e\' mosso oggi o ieri: toglilo')
        if parole(d.get('cambio') or '') > 22: err(q + '"cambio": massimo 22 parole')
        t = d.get('tappe') or []
        if not 1 <= len(t) <= 8 or not all(data_ok(x.get('data')) and x.get('testo') for x in t): err(q + '"tappe": da 1 a 8, ognuna con "data" e "testo"')
        if not d.get('fonti'): err(q + 'serve almeno una fonte')
    if L and not any(re.search(r'\b(ia|clima|debito|energia|scienza|onu)\b', (d.get('nome') or '').lower().replace("'", ' ')) for d in L): avv('dossier: sono tutte guerre. Servono anche economia, tecnologia, clima o istituzioni')

def scelta(p, e, err, avv):
    """Gli errori del 30 dicembre 2026, resi impossibili: storie di ieri, Formula 1 uguale, appunti nei testi."""
    fuori = [s.get('filo') for s in (e.get('storie') or [])[:3] if s.get('tema') not in ('Conflitti', 'Mondo', 'Difesa')]
    if fuori: err(f'apertura: le prime 3 storie sono politica estera, guerre, difesa o intelligence. Sposta {", ".join(map(str, fuori))}')
    vecchie = [json.loads(x.read_text('utf-8')) for x in sorted(DIR.glob('20*.json')) if x.stem < p.stem][-7:]
    if not vecchie: return
    prende = lambda d, *g: [s for k in g for s in d.get(k) or []]
    ieri = {s['filo']: s for s in prende(vecchie[-1], 'storie', 'altre', 'approfondimenti', 'formula1')}
    prima = {s['filo'] for d in vecchie for s in prende(d, 'storie', 'altre', 'approfondimenti', 'formula1')}
    oggi = prende(e, 'storie', 'altre', 'approfondimenti')
    torna = [s for s in oggi if s.get('filo') in prima]
    if len(torna) > 2: err(f'{len(torna)} notizie sono storie gia\' uscite negli ultimi giorni ({", ".join(s["filo"] for s in torna)}): massimo 2, e solo per fatti eclatanti. Le altre aggiornano un dossier, se ne fanno parte')
    for s in oggi + prende(e, 'formula1'):
        f = s.get('filo') or ''
        if f in prima and parole(s.get('rientra') or '') < 5: err(f'{f}: e\' una storia gia\' uscita. Aggiorna il suo dossier, se c\'e\'. Rientra solo per un fatto eclatante, da scrivere in "rientra"')
        if f in ieri and s.get('titolo') == ieri[f].get('titolo'): err(f'{f}: stesso titolo di ieri, quindi non c\'e\' una notizia nuova')
        simili = sorted(x for x in prima if x != f and x.split('-')[0] == f.split('-')[0])
        if f not in prima and simili and parole(s.get('distinta') or '') < 6: err(f'{f}: somiglia a {", ".join(simili)}. Se e\' la stessa storia usa lo stesso "filo" e aggiorna il suo dossier. Se e\' davvero un\'altra, spiega perche\' in "distinta"')
        for k, v in s.items():
            if k in ('fonti', 'grafica', 'rientra', 'distinta'): continue
            m = APPUNTI.search(json.dumps(v, ensure_ascii=False))
            if m: err(f'{f}: in "{k}" e\' rimasto un appunto di lavoro ("{m[0]}"). Il lettore deve sapere che cosa si sa e chi lo dice')
    if len(e.get('formula1') or []) == 3 and sum(s.get('filo') in ieri for s in e['formula1']) > 1: err('formula1: almeno 2 notizie su 3 devono essere nuove rispetto a ieri')

def coerenza(file):
    """La stessa testata deve avere sempre lo stesso orientamento, tra notizie ed edizioni."""
    noti = {}
    for p in file:
        e = json.loads(p.read_text('utf-8'))
        for s in (e.get('storie') or []) + (e.get('altre') or []) + (e.get('approfondimenti') or []):
            for f in s.get('fonti') or []:
                n, o = f.get('nome'), f.get('orientamento')
                if n in noti and noti[n][0] != o: errori.append(f'{p.name}: "{n}" e\' {o} in {s.get("filo")}, ma {noti[n][0]} in {noti[n][1]}')
                noti.setdefault(n, (o, f'{p.stem}, {s.get("filo")}'))

ed = sorted(p for p in DIR.glob('*.json') if p.name not in ('indice.json', 'storia.json'))
for p in ed:
    try: controlla(p)
    except Exception as x: errori.append(f'{p.name}: non leggibile ({x})')
try: coerenza(ed)
except Exception as x: errori.append(f'orientamenti non controllabili ({x})')
for x in avvisi: print('AVVISO ', x)
for x in errori: print('ERRORE ', x)
if errori or not ed: sys.exit('Non pubblicare: correggi gli errori.')
(DIR / 'indice.json').write_text(json.dumps([p.stem for p in reversed(ed)]) + '\n', 'utf-8')
# le scene delle notizie che tornano, per l'app: edizioni/storia.json
storia = {}
for p in ed[-30:]:
    e = json.loads(p.read_text('utf-8'))
    for s in (e.get('storie') or []) + (e.get('altre') or []) + (e.get('formula1') or []):
        if s.get('grafica') and s['grafica'].get('tipo') != 'foto': storia.setdefault(s['filo'], []).append({'data': p.stem, 'titolo': s['titolo'], 'grafica': s['grafica']})
seguite = {s['filo'] for s in json.loads(ed[-1].read_text('utf-8')).get('seguiti') or []} | {f for d in json.loads(ed[-1].read_text('utf-8')).get('dossier') or [] for f in d.get('fili') or []}
storia = {k: v[-7:] for k, v in storia.items() if len(v) > 1 or k in seguite}
(DIR / 'storia.json').write_text(json.dumps(storia, ensure_ascii=False, separators=(',', ':')) + '\n', 'utf-8')
# sigla di versione: se il motore cambia, il browser lo riscarica invece di usare quello vecchio in memoria
for pagina in ('index.html', 'carosello.html'):
    f = DIR.parent / pagina
    if not f.exists(): continue
    h = f.read_text('utf-8')
    n = re.sub(r'<script src="(\w+\.js)(?:\?v=\w*)?">', lambda m: f'<script src="{m[1]}?v={hashlib.sha1((DIR.parent / m[1]).read_bytes()).hexdigest()[:8]}">', h)
    if n != h: f.write_text(n, 'utf-8')
print(f'Tutto a posto: {len(ed)} edizioni, ultima {ed[-1].stem}.')
