"""Crea mondo.json, la mappa leggera usata dalle grafiche.
Fonte: countries-50m.json di world-atlas 2.0.2, dati Natural Earth (pubblico dominio).
Uso: python3 mappe/crea.py countries-50m.json prova/mondo.json   (serve il pacchetto babel per i nomi italiani)

Confini contesi: Natural Earth disegna il controllo di fatto. Qui la Crimea torna all'Ucraina, Cipro Nord a Cipro
e il Somaliland alla Somalia. Restano come nei dati, perche' manca la linea per dividerli: Golan e Sahara occidentale."""
import json, math, sys, heapq
from babel import Locale
d = json.load(open(sys.argv[1])); A = d['arcs']; (sx, sy), (tx, ty) = d['transform']['scale'], d['transform']['translate']
arc = []
for a in A:
    x = y = 0; r = []
    for p, q in a: x += p; y += q; r.append((x*sx+tx, y*sy+ty))
    arc.append(r)
pts = lambda i: arc[i] if i >= 0 else arc[~i][::-1]
def anello(R):
    r = []
    for i in R: r += pts(i)[1 if r else 0:]
    return r
def area(r):
    c = math.cos(math.radians(sum(p[1] for p in r)/len(r)))
    return abs(sum(a[0]*b[1]-b[0]*a[1] for a, b in zip(r, r[1:]))/2*c)*12392
def dentro(r, x, y):
    n = False
    for (a, b), (c, e) in zip(r, r[1:]):
        if (b > y) != (e > y) and x < (c-a)*(y-b)/(e-b)+a: n = not n
    return n
P = {g['properties']['name']: ([g['arcs']] if g['type'] == 'Polygon' else g['arcs']) for g in d['objects']['countries']['geometries'] if g.get('arcs')}
def fondi(L):
    """Unisce poligoni confinanti togliendo gli archi in comune."""
    tutti = [i for p in L for R in p for i in R]; s = set(tutti); resta = [i for i in tutti if ~i not in s]; out = []
    while resta:
        R = [resta.pop(0)]
        while pts(R[-1])[-1] != pts(R[0])[0]:
            j = next(k for k, i in enumerate(resta) if pts(i)[0] == pts(R[-1])[-1]); R.append(resta.pop(j))
        out.append(R)
    return [[R] for R in out]
cr = [p for p in P['Russia'] if dentro(anello(p[0]), 34.1, 44.95)]; assert len(cr) == 1
P['Russia'] = [p for p in P['Russia'] if p not in cr]; P['Ukraine'] = fondi(P['Ukraine'] + cr)
P['Cyprus'] = fondi(P['Cyprus'] + P.pop('N. Cyprus')); P['Somalia'] = fondi(P['Somalia'] + P.pop('Somaliland')); P['India'] = P['India'] + P.pop('Siachen Glacier', [])
NOMI = {'United States of America': 'Stati Uniti', 'Palestine': 'Palestina', 'Dem. Rep. Congo': 'RD Congo', 'Congo': 'Congo', 'S. Sudan': 'Sud Sudan', 'Central African Rep.': 'Repubblica Centrafricana', 'Eq. Guinea': 'Guinea Equatoriale', 'W. Sahara': 'Sahara occidentale', 'Bosnia and Herz.': 'Bosnia ed Erzegovina', 'Macedonia': 'Macedonia del Nord', 'Turkey': 'Turchia', 'Myanmar': 'Myanmar', 'eSwatini': 'Eswatini', 'Czechia': 'Cechia', "Côte d'Ivoire": "Costa d'Avorio", 'Dominican Rep.': 'Repubblica Dominicana', 'Solomon Is.': 'Isole Salomone', 'Marshall Is.': 'Isole Marshall', 'Cabo Verde': 'Capo Verde', 'Hong Kong': 'Hong Kong', 'Macao': 'Macao', 'São Tomé and Principe': 'Sao Tomé e Principe', 'Vatican': 'Vaticano', 'Falkland Is.': 'Isole Falkland', 'Faeroe Is.': 'Isole Faroe', 'Trinidad and Tobago': 'Trinidad e Tobago', 'Fr. Polynesia': 'Polinesia francese'}
en, it = Locale('en').territories, Locale('it').territories; cod = {v: k for k, v in en.items() if len(k) == 2}
def nome(n): return NOMI.get(n) or (it[cod[n]] if n in cod else n)
def semplifica(r, soglia):
    """Visvalingam: toglie i punti che spostano meno superficie, tiene sempre gli estremi."""
    n = len(r)
    if n < 3: return r
    c = math.cos(math.radians(r[n//2][1])); prv = list(range(-1, n-1)); nxt = list(range(1, n+1)); vivo = [True]*n
    def t(i): (a, b), (x, y), (e, f) = r[prv[i]], r[i], r[nxt[i]]; return abs((x-a)*(f-b)-(e-a)*(y-b))/2*c*12392
    h = [(t(i), i) for i in range(1, n-1)]; heapq.heapify(h); val = {i: v for v, i in h}
    while h:
        v, i = heapq.heappop(h)
        if not vivo[i] or val.get(i) != v: continue
        if v > soglia: break
        vivo[i] = False; nxt[prv[i]] = nxt[i]; prv[nxt[i]] = prv[i]
        for j in (prv[i], nxt[i]):
            if 0 < j < n-1: val[j] = max(v, t(j)); heapq.heappush(h, (val[j], j))
    return [p for p, k in zip(r, vivo) if k]
paesi, usati = {}, {}
for n, L in sorted(P.items(), key=lambda x: nome(x[0])):
    if n == 'Antarctica': continue
    L = sorted(L, key=lambda p: -area(anello(p[0]))); g = area(anello(L[0][0]))
    tieni = [p for i, p in enumerate(L) if i == 0 or area(anello(p[0])) > min(120, g*.02)]
    paesi[nome(n)] = [R for p in tieni for R in p if R is p[0] or area(anello(R)) > 200 or len(R) == 1 and ~R[0] in {i for q in P.values() for x in q for y in x for i in y}]
out = []; Q = 100
for n in paesi:
    for R in paesi[n]:
        for k, i in enumerate(R):
            j = i if i >= 0 else ~i
            if j not in usati:
                chiuso = arc[j][0] == arc[j][-1]; s = semplifica(arc[j], 35)
                if chiuso and len(s) < 5: s = semplifica(arc[j], .5)
                q = [(round(x*Q), round(y*Q)) for x, y in s]; q = [p for z, p in enumerate(q) if z == 0 or p != q[z-1]]
                if len(q) < 2: q = q*2
                usati[j] = len(out); out.append([v for z, p in enumerate(q) for v in (p if z == 0 else (p[0]-q[z-1][0], p[1]-q[z-1][1]))])
            R[k] = usati[j] if i >= 0 else ~usati[j]
json.dump({'fonte': 'Natural Earth, pubblico dominio', 'q': Q, 'archi': out, 'paesi': paesi}, open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(paesi), 'paesi', len(out), 'archi', sum(map(len, out))//2, 'punti'); print([n for n in paesi if nome(n) == n and n not in it.values()])
