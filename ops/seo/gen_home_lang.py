# -*- coding: utf-8 -*-
"""Build the language versions of the homepage from index.html (the English page stays the only hand-built one).

    python ops/seo/gen_home_lang.py            write fr/index.html (and the hreflang block in index.html)
    python ops/seo/gen_home_lang.py --check    exit 1 if a written file would change

Every text piece, labelled attribute, internal link and script string is replaced from ops/seo/home_<lang>.py.
A text piece with letters that has no translation and is not in KEEP stops the build: English can not leak.
Run it after gen_regions.py and after prepublish's listings counter, because it copies what index.html holds."""
import importlib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
SITE = 'https://www.snypd.store'
LANGS = ['fr', 'de', 'nl', 'it', 'es', 'pl', 'sv']
NB = '&nbsp;'
NNB = '&#8239;'

TOKEN_RE = re.compile(r'(?is)<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<[^>]+>|[^<]+')
ENTITY_RE = re.compile(r'&[a-zA-Z0-9#]+;')
MONEY_RE = re.compile(r'&euro;(\d+(?:,\d{3})*)(?:\.(\d+))?(&ndash;\d+)?')
EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
ASOF_RE = re.compile('As of ([0-9]{1,2}) (' + '|'.join(EN_MONTHS) + ') ([0-9]{4})')
ALT_BEGIN, ALT_END = '<!--home-alternates-->', '<!--/home-alternates-->'
# every text the page's scripts show (27 Dec 2026): one JSON block in index.html, one TX dict per language
TX_RE = re.compile(r'/\*tx\*/(\{.*?\})/\*/tx\*/', re.S)


def money_for(L):
    sep = getattr(L, 'THOUSANDS', NNB)
    def f(m):
        whole = m.group(1).replace(',', sep)
        amount = whole + (',' + m.group(2) if m.group(2) else '') + (m.group(3) or '')
        if getattr(L, 'EURO_FIRST', False):
            return '&euro;' + NB + amount
        return amount + NB + '&euro;'
    return f


def has_letters(t):
    return re.search(r'[A-Za-zÀ-ɏ]{2}', ENTITY_RE.sub(' ', t)) is not None


def alternates():
    rows = ['<link rel="alternate" hreflang="en" href="%s/">' % SITE]
    for l in LANGS:
        rows.append('<link rel="alternate" hreflang="%s" href="%s%s">' % (l, SITE, importlib.import_module('home_' + l).PATH))
    rows.append('<link rel="alternate" hreflang="x-default" href="%s/">' % SITE)
    return ALT_BEGIN + '\n' + '\n'.join(rows) + '\n' + ALT_END


def with_alternates(src):
    eol = '\r\n' if '\r\n' in src else '\n'
    block = alternates().replace('\n', eol)
    if ALT_BEGIN in src:
        return re.sub(re.escape(ALT_BEGIN) + r'.*?' + re.escape(ALT_END), lambda m: block, src, flags=re.S)
    canon = re.search(r'<link rel="canonical"[^>]*>\r?\n', src)
    if not canon:
        sys.exit('gen_home_lang: no canonical link in index.html')
    return src[:canon.end()] + block + eol + src[canon.end():]


def build(src, L):
    tokens = TOKEN_RE.findall(src)
    if ''.join(tokens) != src:
        sys.exit('gen_home_lang: the page did not split cleanly into tags and text')
    missing, used, out = [], set(), []
    money_fr, sep = money_for(L), getattr(L, 'THOUSANDS', NNB)
    js_hits = [0] * len(L.JS)

    def tag(t):
        low = t.lower()
        if low.startswith('<html'):
            return re.sub(r'lang="[^"]*"', 'lang="%s"' % L.LANG, t)
        if low.startswith('<link') and 'rel="canonical"' in low:
            return '<link rel="canonical" href="%s%s">' % (SITE, L.PATH)
        if low.startswith('<link') and 'rel="alternate"' in low:
            return t
        if low.startswith('<meta'):
            m = re.search(r'(?:name|property)="([^"]+)"', t)
            key = m.group(1) if m else ''
            val = None
            if key in ('description', 'og:description', 'twitter:description'):
                val = L.DESCRIPTION
            elif key in ('og:title', 'twitter:title'):
                val = L.TITLE
            elif key == 'og:url':
                val = SITE + L.PATH
            elif key == 'og:locale':
                val = L.OG_LOCALE
            elif key == 'og:image:alt':
                val = L.OG_ALT
            return re.sub(r'content="[^"]*"', lambda _: 'content="%s"' % val, t) if val is not None else t

        def attr(m):
            name, v = m.group(1), m.group(2)
            if name == 'href':
                if v in L.LINK_SWAP:
                    return 'href="%s"' % L.LINK_SWAP[v]
                return 'href="%s"' % L.LINKS.get(v, v)
            if v in L.ATTRS:
                used.add(v)
                return '%s="%s"' % (name, L.ATTRS[v])
            if has_letters(v):
                missing.append('ATTR ' + name + ': ' + v)
            return m.group(0)
        return re.sub(r'\b(href|placeholder|aria-label|alt|title)="([^"]*)"', attr, t)

    def text(t):
        core = t.strip()
        if not core:
            return t
        key = re.sub(r'\s+', ' ', core)
        lead, trail = t[:len(t) - len(t.lstrip())], t[len(t.rstrip()):]
        if key in L.T:
            used.add(key)
            return lead + L.T[key] + trail
        if key in getattr(L, 'OPTIONAL', {}):
            return lead + L.OPTIONAL[key] + trail
        m = ASOF_RE.fullmatch(key)
        if m:  # the listings counter's date changes at every release
            return lead + L.ASOF % (m.group(1), L.MONTHS[EN_MONTHS.index(m.group(2))], m.group(3)) + trail
        if key in L.KEEP:
            return t
        if has_letters(MONEY_RE.sub('', key)):
            missing.append('TEXT: ' + key)
            return t
        core = MONEY_RE.sub(money_fr, core)
        if re.fullmatch(r'\d{1,3}(,\d{3})+', core):
            core = core.replace(',', sep)
        return lead + core + trail

    def texts(m):
        en, tr = json.loads(m.group(1)), L.TX
        for k, v in en.items():
            if k not in tr:
                missing.append('TX: ' + k)
            elif isinstance(v, str):
                if sorted(re.findall(r'\{\w+\}', v)) != sorted(re.findall(r'\{\w+\}', tr[k])):
                    missing.append('TX, other {fields} than the English text: ' + k)
            elif len(v) != len(tr[k]) or any(isinstance(x, list) and len(x) != len(y) for x, y in zip(v, tr[k])):
                missing.append('TX, list of another length: ' + k)
        missing.extend('TX, not in index.html: ' + k for k in tr if k not in en)
        return '/*tx*/' + json.dumps(tr, ensure_ascii=False) + '/*/tx*/'

    def script(t):
        if TX_RE.search(t):
            return TX_RE.sub(texts, t)
        if 'application/ld+json' in t[:80]:
            for a, b in L.LD.items():
                if a not in t:
                    missing.append('LD: ' + a[:70])
                t = t.replace(a, b)
            return t.replace('"url": "%s/"' % SITE, '"url": "%s%s"' % (SITE, L.PATH)) if False else t
        for i, (a, b) in enumerate(L.JS):
            if a in t:
                js_hits[i] += t.count(a)
                t = t.replace(a, b)
        return t

    for t in tokens:
        low = t[:8].lower()
        if low.startswith('<!--') or low.startswith('<style'):
            out.append(t)
        elif low.startswith('<script'):
            out.append(script(t))
        elif t.startswith('<'):
            out.append(tag(t))
        else:
            out.append(text(t))
    for i, n in enumerate(js_hits):
        if not n:
            missing.append('JS not found: ' + L.JS[i][0][:80])
    unused = [k for k in list(L.T) + list(L.ATTRS) if k not in used]
    if missing or unused:
        for m in missing:
            print('MISSING', m.encode('ascii', 'replace').decode())
        for u in unused:
            print('UNUSED ', u.encode('ascii', 'replace').decode())
        sys.exit('gen_home_lang: %d missing, %d unused in home_%s.py' % (len(missing), len(unused), L.LANG))
    return ''.join(out)


def main():
    check = '--check' in sys.argv
    path = os.path.join(ROOT, 'index.html')
    src = open(path, encoding='utf-8', newline='').read()
    new_src = with_alternates(src)
    results = [(path, src, new_src)]
    for l in LANGS:
        L = importlib.import_module('home_' + l)
        page = build(new_src, L)
        if re.search(r'[^\x00-\x7f]', page) and not re.search(r'[^\x00-\x7f]', src):
            pass
        out = os.path.join(ROOT, *L.OUT.split('/'))
        old = open(out, encoding='utf-8', newline='').read() if os.path.exists(out) else None
        results.append((out, old, page))
    changed = [p for p, old, new in results if old != new]
    if check:
        for p in changed:
            print('gen_home_lang: out of date:', os.path.relpath(p, ROOT))
        sys.exit(1 if changed else 0)
    for p, old, new in results:
        if old != new:
            open(p, 'w', encoding='utf-8', newline='').write(new)
            print('wrote', os.path.relpath(p, ROOT))
    if not changed:
        print('gen_home_lang: up to date')


if __name__ == '__main__':
    main()
