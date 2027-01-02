#!/usr/bin/env python3
"""Validador estático del sitio (sin dependencias). Uso: python3 scripts/validate_site.py
Falla (exit 1) si hay: títulos/descripciones/H1 duplicados o H1 != 1, canonical incorrecto, noindex,
JSON-LD inválido o referencias @id colgadas, enlaces internos rotos, páginas huérfanas, sitemap desincronizado (o con llms*.txt),
llms.txt/llms-full.txt sin alguna página canónica, pie de enlaces distinto entre páginas, términos prohibidos de competencia,
política de cancelación sin permanencia ausente en páginas clave/llms*.txt, plazos/permanencia/preavisos contradictorios,
o desviaciones de citabilidad (simuladores/buscador en llms.txt, formato de teléfono uniforme en llms*.txt,
propiedad del cliente e IA local en <main> de todas las páginas, o enlaces contextuales clave en <main> de inicio)."""
import re, glob, json, os, sys, hashlib
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
pages = sorted(f.replace(os.sep, '/') for f in glob.glob('*/index.html')) + ['index.html']
U = lambda f: '/' if f == 'index.html' else '/' + f[:-10]
urls = {U(f): f for f in pages}
errs = []
titles, descs, h1s, footers = {}, {}, {}, {}
inbound = {u: 0 for u in urls}
defined_ids, ref_ids = set(), []
org_nodes = {}
FORBIDDEN_SCHEMA_KEYS = ('streetAddress', 'postalCode', 'hasMap')
ORG_SHARED_KEYS = ('name', 'alternateName', 'description', 'disambiguatingDescription', 'telephone', 'email', 'address', 'areaServed', 'sameAs')
def _walk_ids(obj, page_file):
    if isinstance(obj, dict):
        for fk in FORBIDDEN_SCHEMA_KEYS:
            if fk in obj:
                errs.append(f'{page_file}: campo prohibido de dirección física «{fk}» (SAB sin dirección pública)')
        if obj.get('@id') == 'https://automatizard.com/#organization' and 'description' in obj:
            org_nodes[page_file] = obj
        if '@id' in obj:
            if len(obj) > 1: defined_ids.add(obj['@id'])
            else: ref_ids.append((page_file, obj['@id']))
        for k, v in obj.items():
            if k != '@id': _walk_ids(v, page_file)
    elif isinstance(obj, list):
        for item in obj: _walk_ids(item, page_file)
BAN = ['Botmaker', 'SendPulse', 'Avify', 'Revista Mercado', 'cancela cuando quieras', 'sin contrato', 'GoodFirms', 'Clutch.co']
BAN_RE = [
    ('preaviso', re.compile(r'\bpreavisos?\b', re.I)),
    ('permanencia obligatoria/mínima', re.compile(r'(?<!sin )\bpermanencia\s+(?:m[ií]nima|obligatoria|forzosa|exigida|de\s+\d+)', re.I)),
    ('con permanencia', re.compile(r'\bcon\s+permanencia\b', re.I)),
    ('plazo/período/compromiso mínimo', re.compile(r'\b(?:plazo|per[ií]odo|compromiso)\s+m[ií]nimo\b', re.I)),
    ('aviso previo', re.compile(r'\baviso\s+(?:previo|de\s+\d+\s*d[ií]as|por\s+anticipado)\b', re.I)),
    ('plazo de cancelación en días', re.compile(r'\b(?:15|30|60|90)\s*d[ií]as\b.{0,40}\b(?:cancel|baja|aviso|antes|anticipaci[oó]n)', re.I)),
    ('30 días', re.compile(r'\b30\s*d[ií]as\b', re.I)),
    ('meses de permanencia/compromiso', re.compile(r'\b\d+\s*meses\s+de\s+(?:permanencia|contrato|compromiso|membres[ií]a)\b', re.I)),
    ('prohibición de cancelar', re.compile(r'\bno\s+(?:puedes|se\s+puede)\s+cancelar\b', re.I)),
]
POLICY_PAGES = [
    'index.html',
    'cuanto-cuesta-chatbot-whatsapp-rd/index.html',
    'agencia-automatizacion-ia-rd/index.html',
    'datos-clave-automatiza-rd/index.html',
    'agencia-automatizacion-santiago/index.html',
]
POLICY_PHRASES = ['cancelar cuando quieras', 'sin permanencia']
OWNERSHIP_RE = re.compile(
    r'(?:c[oó]digo|cuentas|datos|propiedad).{0,80}(?:tuy[oa]s?|suy[oa]s?|del\s+cliente|pertenecen|quedan\s+contigo|a\s+tu\s+nombre|a\s+nombre\s+del\s+cliente)'
    r'|(?:tuy[oa]s?|suy[oa]s?|del\s+cliente|propiedad\s+total).{0,80}(?:c[oó]digo|cuentas|datos)',
    re.I | re.S,
)
LOCAL_AI_RE = re.compile(
    r'ia\s+local|inteligencia\s+artificial\s+local|laboratorio\s*(?:/|y)\s*data\s+center\s+propio',
    re.I,
)
HOME_ENTITY_LINKS = ['/datos-clave-automatiza-rd/', '/agencia-automatizacion-ia-rd/']
PHONE_STD = '(849) 802-8229'
PHONE_DRIFT = '+1 (849) 802-8229'
for f in pages:
    s = open(f, encoding='utf-8').read(); u = U(f)
    t = re.search(r'<title>(.*?)</title>', s); d = re.search(r'name="description" content="(.*?)"', s)
    if not t or not d: errs.append(f'{f}: falta title/description'); continue
    titles.setdefault(t[1], []).append(f); descs.setdefault(d[1], []).append(f)
    if len(t[1]) > 62: errs.append(f'{f}: title >62 ({len(t[1])})')
    for meta_attr in ('property="og:title"', 'name="twitter:title"'):
        mt = re.search(meta_attr + r' content="(.*?)"', s)
        if not mt or mt[1] != t[1]:
            errs.append(f'{f}: {meta_attr} no coincide con title')
    if re.search(r'\(2026\)$', t[1]):
        errs.append(f'{f}: title comercial con año vencido')

    if len(d[1]) > 165: errs.append(f'{f}: description >165 ({len(d[1])})')
    h = re.findall(r'<h1[^>]*>(.*?)</h1>', s, re.S)
    if len(h) != 1: errs.append(f'{f}: {len(h)} H1')
    else: h1s.setdefault(re.sub('<[^>]+>', '', h[0]).strip(), []).append(f)
    c = re.search(r'rel="canonical" href="(.*?)"', s)
    if not c or c[1] != 'https://automatizard.com' + u + ('' if u == '/' else '/')[0:0] : errs.append(f'{f}: canonical {c and c[1]}')
    if 'noindex' in s.lower(): errs.append(f'{f}: noindex')
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try: _walk_ids(json.loads(m[1]), f)
        except Exception as e: errs.append(f'{f}: JSON-LD inválido {e}')
    for w in BAN:
        if w.lower() in s.lower(): errs.append(f'{f}: término prohibido «{w}»')
    for label, rx in BAN_RE:
        if rx.search(s): errs.append(f'{f}: término contradictorio «{label}»')
    if f in POLICY_PAGES:
        sl = s.lower()
        for ph in POLICY_PHRASES:
            if ph not in sl: errs.append(f'{f}: falta política de cancelación «{ph}»')
    mm = re.search(r'<main\b[^>]*>(.*?)</main>', s, re.S)
    if not mm:
        errs.append(f'{f}: falta etiqueta <main>')
    else:
        main_html = mm[1]
        main_text = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', main_html))
        if not OWNERSHIP_RE.search(main_text):
            errs.append(f'{f}: falta mención de propiedad de código/cuentas/datos en <main>')
        if not LOCAL_AI_RE.search(main_text):
            errs.append(f'{f}: falta mención de IA local en <main>')
        if f == 'index.html':
            for target in HOME_ENTITY_LINKS:
                if f'href="{target}"' not in main_html:
                    errs.append(f'index.html: falta enlace contextual en <main> hacia {target}')
    for m in re.finditer(r'href="(/[^"]*)"', s):
        p = m[1].split('#')[0].split('?')[0]
        if not p: continue
        if p in urls:
            if p != u: inbound[p] += 1
        elif not os.path.exists(p.lstrip('/')): errs.append(f'{f}: enlace roto {m[1]}')
    fm = re.search(r'<nav class="footer-seo-links".*?</nav>\s*<nav class="footer-seo-links footer-profiles".*?</nav>', s, re.S)
    if not fm: errs.append(f'{f}: pie unificado ausente')
    else: footers.setdefault(hashlib.md5(fm[0].encode()).hexdigest(), []).append(f)
    for m in re.finditer(r'<div\b[^>]*aria-label="[^"]*"[^>]*>', s):
        if not re.search(r'\brole="[^"]+"', m[0]):
            errs.append(f'{f}: aria-label en <div> genérico sin role: {m[0][:80]}')
    if u != '/':
        if not re.search(r'<nav\b[^>]*aria-label="Ruta de navegación"[^>]*>\s*<ol class="breadcrumbs">', s, re.S):
            errs.append(f'{f}: breadcrumbs sin <nav aria-label="Ruta de navegación">')
        if re.search(r'<ol class="breadcrumbs"[^>]*aria-label=', s):
            errs.append(f'{f}: aria-label en <ol class="breadcrumbs"> en lugar de <nav>')
    mt = re.search(r'<button id="menu-toggle"[^>]*>\s*<svg\b[^>]*>', s, re.S)
    if not mt or 'aria-hidden="true"' not in mt[0]:
        errs.append(f'{f}: #menu-toggle <svg> sin aria-hidden="true"')
for name, dct in (('title', titles), ('description', descs), ('H1', h1s)):
    for k, v in dct.items():
        if len(v) > 1: errs.append(f'{name} duplicado en {v}')
if len(footers) > 1: errs.append(f'pie distinto entre páginas: {[v for v in footers.values()]}')
errs += [f'página huérfana {u}' for u, n in inbound.items() if n == 0]
sm = re.findall(r'<loc>https://automatizard.com([^<]*)', open('sitemap.xml', encoding='utf-8').read())
errs += [f'sitemap sin {u}' for u in urls if u not in sm]
errs += [f'sitemap con URL no-página {u}' for u in sm if u not in urls]
for f in ['llms.txt', 'llms-full.txt', 'robots.txt']:
    if not os.path.exists(f): errs.append(f'falta {f}')
for pf, rid in ref_ids:
    if rid not in defined_ids: errs.append(f'{pf}: JSON-LD @id colgado {rid}')
if len(org_nodes) != 3:
    errs.append(f'esperados 3 nodos #organization completos, encontrados {len(org_nodes)}: {sorted(org_nodes)}')
else:
    base_file = 'index.html'
    base_org = org_nodes.get(base_file)
    if not base_org:
        errs.append('falta nodo #organization completo en index.html')
    else:
        if not base_org.get('disambiguatingDescription'):
            errs.append('index.html: #organization sin disambiguatingDescription')
        for pf, node in org_nodes.items():
            if pf == base_file: continue
            for k in ORG_SHARED_KEYS:
                if node.get(k) != base_org.get(k):
                    errs.append(f'{pf}: #organization.{k} difiere de index.html')
NO_DOMOTICA_RE = re.compile(r'no\s+(?:ofrece(?:mos)?\s+)?dom[oó]tica', re.I)
if not NO_DOMOTICA_RE.search(open('datos-clave-automatiza-rd/index.html', encoding='utf-8').read()):
    errs.append('datos-clave-automatiza-rd/index.html: falta desambiguación explícita (no domótica)')
for f in ['llms.txt', 'llms-full.txt']:
    txt = open(f, encoding='utf-8').read()
    if not NO_DOMOTICA_RE.search(txt):
        errs.append(f'{f}: falta desambiguación explícita (no domótica)')
    for w in BAN:
        if w.lower() in txt.lower(): errs.append(f'{f}: término prohibido «{w}»')
    for label, rx in BAN_RE:
        if rx.search(txt): errs.append(f'{f}: término contradictorio «{label}»')
    tl = txt.lower()
    for ph in POLICY_PHRASES:
        if ph not in tl: errs.append(f'{f}: falta política de cancelación «{ph}»')
    if PHONE_STD not in txt:
        errs.append(f'{f}: falta teléfono estándar «{PHONE_STD}»')
    if PHONE_DRIFT in txt:
        errs.append(f'{f}: formato de teléfono inconsistente «{PHONE_DRIFT}» (usar «{PHONE_STD}»)')
    if f == 'llms.txt':
        for anchor in ('#simuladores', '#buscador'):
            if anchor not in txt:
                errs.append(f'llms.txt: falta referencia a {anchor}')
    for u in urls:
        full_u = 'https://automatizard.com' + u
        if full_u not in txt: errs.append(f'{f}: falta URL {full_u}')
cp = open('.cpanel.yml', encoding='utf-8').read()
errs += [f'.cpanel.yml no copia {u.strip("/")}' for u in urls if u != '/' and u.strip('/') + '/index.html' not in cp]
# Recursos y enlaces locales: que existan, que el ancla exista y que el despliegue los copie.
for f in list(pages) + ['404.html', 'depth.js']:
    t = open(f, encoding='utf-8').read()
    for bad in ('instagram.com/', 'youtube.com/'):
        if bad in t: errs.append(f'{f}: enlaza {bad} (Automatiza RD no tiene ese perfil)')
    for ref in set(re.findall(r'(?:href|src)\s*=\s*["\'](/[^"\']*|#[^"\']+)["\']', t)):
        path, _, frag = ref.partition('#')
        path = path.split('?')[0]
        if path.startswith('/cdn-cgi/'): continue
        target = f if not path else (path.lstrip('/') + 'index.html' if path.endswith('/') else path.lstrip('/'))
        if not os.path.isfile(target): errs.append(f'{f}: enlace local roto {ref}'); continue
        if frag.startswith('sim-') and f"'{frag}'" in open('consola.js', encoding='utf-8').read(): continue  # lo resuelve consola.js
        if frag and f'id="{frag}"' not in open(target, encoding='utf-8').read(): errs.append(f'{f}: ancla inexistente {ref}')
        if target.startswith('assets/') and f'assets/*{os.path.splitext(target)[1]}' not in cp: errs.append(f'.cpanel.yml no copia {target}')
# Las restricciones de robots no son control de acceso; cada grupo explícito debe aplicarlas.
robot_text = open('robots.txt', encoding='utf-8').read()
for group in re.split(r'\n\s*\n', robot_text):
    if 'User-agent:' not in group:
        continue
    for path in ('/cgi-bin/', '/admin/', '/private/'):
        if f'Disallow: {path}' not in group:
            errs.append(f'robots.txt: grupo {group.splitlines()[0]} sin exclusión {path}')
agency_text = open('agencia-automatizacion-ia-rd/index.html', encoding='utf-8').read()
if re.search(r'perfiles oficiales[^<]{0,180}(?:Instagram|YouTube)', agency_text, re.I):
    errs.append('agencia: anuncia perfiles propios de Instagram o YouTube inexistentes')
# La matriz debe ser una plantilla sin datos de clientes, y el ejemplo ha de ser reproducible.
import csv
matrix_path = 'assets/matriz-diagnostico-automatizacion-rd.csv'
with open(matrix_path, encoding='utf-8-sig', newline='') as csv_fp:
    matrix_rows = list(csv.reader(csv_fp))
if len(matrix_rows) < 3 or any(len(row) != len(matrix_rows[0]) for row in matrix_rows):
    errs.append('matriz de diagnóstico: filas de longitud inconsistente')
else:
    example = matrix_rows[1]
    try:
        count, minutes_before, days, hours_before, minutes_after, hours_after, reclaimed = map(float, example[2:9])
        if not example[0].startswith('Ejemplo ilustrativo') or abs(count*minutes_before*days/60-hours_before)>0.001 or abs(count*minutes_after*days/60-hours_after)>0.001 or abs(hours_before-hours_after-reclaimed)>0.001:
            errs.append('matriz de diagnóstico: ejemplo no reproduce las horas publicadas')
    except ValueError:
        errs.append('matriz de diagnóstico: valores de ejemplo inválidos')
    if any(cell.strip() for row in matrix_rows[2:] for cell in row[2:]):
        errs.append('matriz de diagnóstico: filas plantilla contienen datos')
print(f'{len(pages)} páginas revisadas; {len(errs)} problemas')
for e in errs: print(' -', e)
sys.exit(1 if errs else 0)
