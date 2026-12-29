#!/usr/bin/env python3
"""Crea le immagini di un carosello Instagram (1080x1350, JPG).

  python3 carosello.py                                    le prime 3 storie dell'ultima edizione
  python3 carosello.py giorno nexi,manovra,dazi-usa-cina  3 storie scelte, in quest'ordine
  python3 carosello.py storia nexi                        una sola storia, in profondita'
  python3 carosello.py giorno nexi,manovra,finlandia 2026-12-26

Serve Playwright: pip install playwright && playwright install chromium
"""
import functools, http.server, json, pathlib, shutil, sys, threading, urllib.parse
from playwright.sync_api import sync_playwright

QUI = pathlib.Path(__file__).parent

class Muto(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def main():
    a = sys.argv[1:] + [''] * 3
    formato, filo, data = a[0] or 'giorno', a[1], a[2] or json.loads((QUI / 'edizioni/indice.json').read_text())[0]
    if formato not in ('giorno', 'storia'): sys.exit('Il formato e\' "giorno" oppure "storia".')
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Muto, directory=str(QUI)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_port}/carosello.html?' + urllib.parse.urlencode({'data': data, 'formato': formato, 'filo': filo})
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1350})
        def apri(u):
            pg.goto(u, wait_until='load'); pg.wait_for_function('window.pronto'); return pg.evaluate('window.pronto')
        r = apri(base)
        if r['problemi']: sys.exit('NON PUBBLICARE\n- ' + '\n- '.join(r['problemi']))
        if not pg.evaluate("[...document.fonts].some(f=>f.family.includes('Inter Tight')&&f.status==='loaded')"): print('AVVISO  carattere Inter Tight non caricato: controlla la connessione')
        out = QUI / 'caroselli' / data / (formato if formato == 'giorno' else f'storia-{filo or "prima"}')
        shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True)
        for i in range(1, len(r['alt']) + 1):
            apri(f'{base}&slide={i}'); pg.screenshot(path=str(out / f'{i}.jpg'), type='jpeg', quality=94)
        if formato == 'giorno':
            pg.set_viewport_size({'width': 1080, 'height': 1920}); apri(base.replace('formato=giorno', 'formato=manifesto')); pg.screenshot(path=str(out / 'manifesto.jpg'), type='jpeg', quality=94)
        b.close()
    (out / 'testo.txt').write_text(r['testo'] + '\n', encoding='utf-8')
    (out / 'alt.json').write_text(json.dumps(r['alt'], ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(r["alt"])} slide in {out.relative_to(QUI)}')

if __name__ == '__main__': main()
