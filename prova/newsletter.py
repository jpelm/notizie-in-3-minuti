#!/usr/bin/env python3
"""Crea l'email quotidiana da un'edizione gia' pubblicata.

  python3 newsletter.py               l'ultima edizione
  python3 newsletter.py 2026-12-27    un'edizione precisa

Scrive in newsletter/AAAA-MM-GG/: index.html (l'email), testo.txt (versione solo testo),
invio.json (oggetto e anteprima) e le immagini. Serve Playwright, come per carosello.py.
"""
import functools, html, http.server, json, pathlib, re, shutil, sys, threading
from datetime import date
from playwright.sync_api import sync_playwright

QUI = pathlib.Path(__file__).parent
SITO = 'https://jpelm.github.io/notizie-in-3-minuti/'
TELEGRAM = 'https://t.me/TreMinuti_bot/Notizie3'
# Segnaposto: il servizio di invio li sostituisce. Se usa un'altra sigla, si cambia solo qui.
DISISCRIZIONE = '{{unsubscribe_url}}'
MITTENTE = '{{sender_address}}'

K, P, Y, O, G = '#111111', '#f5f1e8', '#ffd400', '#ff4d00', '#6b665d'
F = "font-family:'Inter Tight',Inter,'Helvetica Neue',Helvetica,Arial,sans-serif"
BARRA = {'Sinistra': '#2f6fe0', 'Neutrale': '#9b958a', 'Destra': '#b3122a', 'Fonte primaria': K}
MESI = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split()
GIORNI = 'Lunedì Martedì Mercoledì Giovedì Venerdì Sabato Domenica'.split()

e_ = lambda s: html.escape(str(s or ''), quote=True)
def quando(d): x = date.fromisoformat(d); return f'{GIORNI[x.weekday()]} {x.day} {MESI[x.month - 1]}'
def riga(cont, bg=P, pad='0 32px', extra=''): return f'<tr><td class="px" bgcolor="{bg}" style="background-color:{bg};padding:{pad};{extra}">{cont}</td></tr>\n'
def par(t, z=17, c=K, peso=400, m='0', lh=1.5): return f'<p style="margin:{m};{F};font-size:{z}px;line-height:{lh};font-weight:{peso};color:{c}">{t}</p>'
def tag(t): return f'<span style="background-color:{K};color:{P};font-weight:800;padding:1px 7px">{t}</span>'
def per_te(o):
    v = o.get('per_te') or ''; v = ' '.join(v) if isinstance(v, list) else v
    return re.sub(r'^Per te (.)', lambda m: m[1].upper(), v)   # l'etichetta lo dice gia'

def contesto(o): return 'Come ci si arriva: ' + ' '.join(o['forze']) + '\n' if o.get('forze') else ''

def fonti(o):
    r = []
    for f in o['fonti'][:5]:
        c = BARRA.get(f.get('orientamento'))
        r.append(f'<a href="{e_(f["url"])}" style="color:{K};text-decoration:none;{"border-bottom:3px solid " + c + ";" if c else ""}">{e_(f["nome"])}</a>')
    return par('&nbsp;&nbsp; '.join(r), 13, K, 600, '18px 0 0', 1.9)

def firma(o, bg=P, c=G):
    f = (o.get('grafica') or {}).get('credito')
    return riga(par(e_(f), 12, c, 500), bg, '8px 32px 6px') if f else ''

def storia(o, n, base, link):
    grave = (o.get('grafica') or {}).get('tono') == 'sobrio'
    ver = f' <span style="{F};font-size:13px;font-weight:700;color:{G}">Da verificare</span>' if o.get('stato') == 'Da verificare' else ''
    t = f'<a href="{link}" style="color:{K};text-decoration:none">{e_(o["titolo"])}</a>'
    alt = e_((o.get('grafica') or {}).get('descrizione') or o['titolo'])
    bg = {'giallo': Y, 'carta': P}.get((o.get('grafica') or {}).get('fondo'), K); ink = P if bg == K else K
    s = f'<tr><td style="padding:0;background-color:{bg}" bgcolor="{bg}"><a href="{link}" style="text-decoration:none"><img src="{base}{o["filo"]}.jpg" width="600" alt="{alt}" style="display:block;width:100%;max-width:600px;height:auto;border:0;{F};font-size:15px;color:{ink}"></a></td></tr>\n' + firma(o)
    s += riga('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
        f'<td width="62" valign="top" style="width:62px;{F};font-size:72px;line-height:62px;font-weight:900;letter-spacing:-3px;color:{"#b5afa3" if grave else O}">{n}</td>'
        f'<td valign="top"><h2 style="margin:0;{F};font-size:27px;line-height:1.1;font-weight:900;letter-spacing:-0.7px;color:{K}">{t}</h2>{ver}</td></tr></table>'
        + par(f'{tag("Cosa è cambiato")} {e_(o["cambiato"])}', m='20px 0 0') + par(e_(' '.join(o['fatto'])), m='12px 0 0') + (par(f'{tag("Come ci si arriva")} {e_(" ".join(o["forze"]))}', m='12px 0 0') if o.get('forze') else '')
        + par(f'{tag("Perché conta")} {e_(o["conta"])}', m='12px 0 0') + (par(f'{tag("Per te")} {e_(per_te(o))}', m='12px 0 0') if per_te(o) else '')
        + fonti(o) + par(f'<a href="{link}" style="color:{K};font-weight:800">Leggi l\'analisi</a>', 16, m='14px 0 0'), pad='26px 32px 44px')
    return s

def crea(e):
    d = e['data']; base = f'{SITO}newsletter/{d}/'; lk = lambda f='': f'{SITO}#{d}_{f}' if f else SITO
    st, al, ap = e['storie'], e['altre'], e['approfondimenti']; f1 = e.get('formula1') or []; tot = len(st + al + ap + f1)
    oggetto = e['apertura']['titolo']; ante = e['da_raccontare'][0]
    dv = lambda o, dove: f' <span style="font-size:13px;font-weight:700;white-space:nowrap;color:{Y if dove else G}">Da verificare</span>' if o.get('stato') == 'Da verificare' else ''
    righe = lambda v, dove=False: ''.join(f'<tr><td class="px" bgcolor="{K if dove else P}" style="padding:14px 32px;border-top:1px solid {"#3a3936" if dove else "#d6d0c3"};{F}"><a href="{lk(o["filo"])}" style="color:{P if dove else K};text-decoration:none"><b style="font-size:18px;line-height:1.25;font-weight:800;letter-spacing:-0.2px">{e_(o["titolo"])}</b>{dv(o, dove)}<br><span style="font-size:15px;line-height:1.45;color:{"#b5afa3" if dove else "#4a463f"}">{e_(o["conta"])}</span></a></td></tr>\n' for o in v)
    corpo = f'<tr><td style="padding:0"><a href="{lk()}" style="text-decoration:none"><img src="{base}testata.jpg" width="600" alt="Notizie in 3 minuti" style="display:block;width:100%;max-width:600px;height:auto;border:0;background-color:{Y};{F};font-size:40px;font-weight:900;color:{K}"></a></td></tr>\n'
    corpo += riga(par(quando(d), 15, K, 700) + f'<h1 style="margin:10px 0 0;{F};font-size:32px;line-height:1.08;font-weight:900;letter-spacing:-1px;color:{K}">{e_(oggetto)}</h1>'
        + ''.join(par(e_(x), 17, m='14px 0 0') for x in e['da_raccontare']) + par(f'Hai 30 secondi? Puoi fermarti qui.', 15, G, 600, '16px 0 0'), pad='26px 32px 34px')
    corpo += ''.join(storia(o, len(st) - i, base, lk(o['filo'])) for i, o in enumerate(st))
    corpo += f'<tr><td style="padding:0;background-color:{K}" bgcolor="{K}"><a href="{lk()}" style="text-decoration:none"><img src="{base}manifesto.jpg" width="600" alt="Il manifesto di oggi: un disegno per ognuna delle {tot} notizie" style="display:block;width:100%;max-width:600px;height:auto;border:0;{F};font-size:15px;color:{P}"></a></td></tr>\n'
    corpo += riga(f'<h2 style="margin:0;{F};font-size:27px;line-height:1.1;font-weight:900;letter-spacing:-0.7px;color:{P}">Le altre {len(al)}</h2>', K, '14px 32px 20px') + righe(al, True) + riga('&nbsp;', K, '0 32px 12px')
    corpo += riga(f'<h2 style="margin:0;{F};font-size:27px;line-height:1.1;font-weight:900;letter-spacing:-0.7px;color:{K}">Per chi ha tempo</h2>', P, '34px 32px 20px') + righe(ap) + riga('&nbsp;', P, '0 32px 12px')
    if f1:
        corpo += riga(f'<h2 style="margin:0;{F};font-size:27px;line-height:1.1;font-weight:900;letter-spacing:-0.7px;color:{P}">Formula 1</h2>', K, '34px 32px 20px')
        corpo += f'<tr><td style="padding:0;background-color:{K}" bgcolor="{K}"><a href="{lk(f1[0]["filo"])}" style="text-decoration:none"><img src="{base}{f1[0]["filo"]}.jpg" width="600" alt="{e_(f1[0]["grafica"].get("descrizione"))}" style="display:block;width:100%;max-width:600px;height:auto;border:0;{F};font-size:15px;color:{P}"></a></td></tr>\n' + firma(f1[0], K, '#b5afa3') + righe(f1, True) + riga('&nbsp;', K, '0 32px 12px')
    corpo += riga(f'<p style="margin:0;{F};font-size:210px;line-height:190px;font-weight:900;letter-spacing:-8px;color:{O}">0</p><p style="margin:14px 0 0;{F};font-size:36px;line-height:1.1;font-weight:900;letter-spacing:-1px;color:{K}">Hai finito.</p>'
        + par(f'Le analisi, i numeri e le fonti di tutte le {tot} notizie sono nell\'edizione completa.', m='10px 0 24px')
        + f'<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="{K}" style="background-color:{K}"><a href="{lk()}" style="display:inline-block;padding:15px 24px;{F};font-size:17px;font-weight:800;color:{P};text-decoration:none">Apri l\'edizione</a></td></tr></table>'
        + par(f'Oppure <a href="{TELEGRAM}" style="color:{K};font-weight:700">leggila su Telegram</a>.', 16, m='18px 0 0'), Y, '34px 32px 44px')
    corpo += riga(par(f'Ricevi questa email perché ti sei iscritto a Notizie in 3 minuti.<br><a href="{DISISCRIZIONE}" style="color:{K}">Annulla l\'iscrizione</a> &nbsp; <a href="{base}" style="color:{K}">Leggi nel browser</a><br>{MITTENTE}', 13, G, m='0', lh=1.7), P, '26px 32px 34px')
    doc = f'''<!DOCTYPE html>
<html lang="it" xmlns="http://www.w3.org/1999/xhtml"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><meta name="format-detection" content="telephone=no,date=no,address=no"><meta name="robots" content="noindex"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>{e_(oggetto)}</title>
<style>@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600;700;800;900&display=swap');:root{{color-scheme:light only}}body{{margin:0;padding:0;-webkit-text-size-adjust:100%}}table{{border-collapse:collapse}}@media(max-width:480px){{.px{{padding-left:22px!important;padding-right:22px!important}}}}</style></head>
<body style="margin:0;padding:0;background-color:#e4dfd3"><div style="display:none;max-height:0;overflow:hidden;font-size:1px;color:#e4dfd3">{e_(ante)}{"&#847;&zwnj;&nbsp;" * 60}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#e4dfd3"><tr><td align="center"><!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{P}" style="max-width:600px;background-color:{P}">
{corpo}</table><!--[if mso]></td></tr></table><![endif]--></td></tr></table></body></html>
'''
    T = [f'NOTIZIE IN 3 MINUTI\n{quando(d)}\n\n{oggetto}', *e['da_raccontare']]
    for i, o in enumerate(st): T.append(f'{len(st) - i}. {o["titolo"].upper()}{" (da verificare)" if o.get("stato") == "Da verificare" else ""}\nCosa è cambiato: {o["cambiato"]}\n{" ".join(o["fatto"])}\n{contesto(o)}Perché conta: {o["conta"]}\n{"Per te: " + per_te(o) + chr(10) if per_te(o) else ""}Fonti: {", ".join(f["nome"] for f in o["fonti"])}\n{lk(o["filo"])}')
    T.append(f'LE ALTRE {len(al)}\n' + '\n'.join(f'- {o["titolo"]}{" (da verificare)" if o.get("stato") == "Da verificare" else ""}. {o["conta"]}' for o in al)); T.append('PER CHI HA TEMPO\n' + '\n'.join(f'- {o["titolo"]}. {o["conta"]}' for o in ap))
    if f1: T.append('FORMULA 1\n' + '\n'.join(f'- {o["titolo"]}. {o["conta"]}' for o in f1))
    T.append(f'0. HAI FINITO.\nEdizione completa: {lk()}\nTelegram: {TELEGRAM}\n\nAnnulla l\'iscrizione: {DISISCRIZIONE}\n{MITTENTE}')
    return doc, '\n\n'.join(T) + '\n', {'oggetto': oggetto, 'anteprima': ante}

class Muto(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def main():
    data = sys.argv[1] if len(sys.argv) > 1 else json.loads((QUI / 'edizioni/indice.json').read_text())[0]
    f = QUI / f'edizioni/{data}.json'
    if not f.exists(): sys.exit(f'NON INVIARE\n- edizione {data} non trovata in edizioni/')
    e = json.loads(f.read_text()); doc, testo, invio = crea(e)
    guai = []
    if len(doc.encode()) > 100_000: guai.append('email oltre 100 KB: Gmail la taglia. Accorcia i testi')
    if len(invio['oggetto']) > 60: guai.append(f'oggetto di {len(invio["oggetto"])} caratteri: il massimo è 60. Accorcia "apertura.titolo"')
    if guai: sys.exit('NON INVIARE\n- ' + '\n- '.join(guai))
    out = QUI / 'newsletter' / data; shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Muto, directory=str(QUI)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(viewport={'width': 600, 'height': 330}, device_scale_factor=2)
        g.goto(f'http://127.0.0.1:{srv.server_port}/carosello.html'); g.wait_for_function('window.pronto')
        g.evaluate('e=>{const L=[...e.storie,...e.altre,...e.approfondimenti,...(e.formula1||[])];return Grafiche.serveMappa(L)?Grafiche.carica(L):0}', e)
        TELA = '''(w,h,vb,c)=>{document.body.innerHTML=`<svg id="tela" xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" style="position:fixed;left:0;top:0;width:${w}px;height:${h}px;font:700 15px 'Inter Tight','Inter Display',Inter,Arial">${c}</svg>`}'''
        for o in e['storie'] + (e.get('formula1') or [])[:1]:
            g.evaluate('''o=>{const G=o.grafica||{tipo:'titolo',fondo:'nero',nome:o.nome},x={...o,grafica:G},s=Grafiche.fondo(x)+Grafiche.draw(x,1);(''' + TELA + ''')(600,330,'0 0 400 220',`<rect width="400" height="220" fill="${Grafiche.FONDI[G.fondo]||'#111'}"/>${s}${Grafiche.grana(400,220,420,.62)}`)}''', o)
            g.screenshot(path=str(out / f'{o["filo"]}.jpg'), type='jpeg', quality=88)
        g.set_viewport_size({'width': 600, 'height': 230})
        g.evaluate('''()=>{const {K,Y,P,O}=Grafiche,L=[200,77],s=(f)=>`<path d="${Grafiche.incisione(L,'raggi')}" fill="${Grafiche.SOLCO[f]}"/>`,t=(x,y,z,q,c,a='start')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" style="font-size:${z}px;font-weight:900;letter-spacing:-.03em">${q}</text>`,y=Grafiche.lama([[200,-10],[420,-10],[420,170],[200,170]],1.3,4,22);(''' + TELA + ''')(600,230,'0 0 400 153.333',`<rect width="400" height="154" fill="${K}"/>${s(K)}<clipPath id="g"><path d="${y}"/></clipPath><path d="${y}" fill="${Y}"/><g clip-path="url(#g)">${s(Y)}</g>${t(197.5,130.5,150,3,P,'middle')}${t(200,132,150,3,O,'middle')}${t(20,37,25,'Notizie in',P)}${t(380,136,25,'minuti',K,'end')}${Grafiche.grana(400,154,300,.62)}`)}''')
        g.screenshot(path=str(out / 'testata.jpg'), type='jpeg', quality=88)
        g.set_viewport_size({'width': 600, 'height': 640})
        g.evaluate('''e=>{const L=[...e.storie,...e.altre,...e.approfondimenti,...(e.formula1||[])],M=Memoria.manifesto(L,360,370,12).svg;(''' + TELA + ''')(600,640,'0 0 600 640',`<rect width="600" height="640" fill="#111"/>${M.replace('<svg ','<svg x="32" y="40" width="536" height="551" ')}${Grafiche.grana(600,640,900,1)}`)}''', e)
        g.screenshot(path=str(out / 'manifesto.jpg'), type='jpeg', quality=88)
        b.close()
    (out / 'index.html').write_text(doc, encoding='utf-8'); (out / 'testo.txt').write_text(testo, encoding='utf-8')
    (out / 'invio.json').write_text(json.dumps(invio, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'Email pronta in {out.relative_to(QUI)} ({len(doc.encode()) // 1024} KB)\nOggetto: {invio["oggetto"]}\nAnteprima: {invio["anteprima"]}')

if __name__ == '__main__': main()
