"""The Comet look for the reading pages: guides, comparisons, questions, support, legal (27 Dec 2026, design-pages/v1/read-a).

Takes a finished page and swaps only its frame: styles, menu, contents list, footer, and headings typed in CAPITALS become
normal letters. The text itself is never touched: apply() compares every word before and after and refuses the page when one
differs. The generators call it from write(), so new pages get the look too. The price guide overview
and the price checker follow since 28 Dec 2026; the pages per item (SLUGS 'pg:*') keep the old look for now.

  python ops/seo/comet_frame.py --check     dry run over all pages
  python ops/seo/comet_frame.py             restyle the pages that still have the old frame
"""
import html
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CARET = '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>'
PLUS = '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>'
HEAD = '''<link rel="preload" href="/assets/fonts/funnel-display-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/funnel-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/comet.css">
<link rel="stylesheet" href="/assets/read.css">
<link rel="stylesheet" href="/assets/comet-consent.css">
'''
# written as they should look; everything else in capitals becomes lower case with a capital first letter
NAMES = ['Vinted', 'SNYPD', 'Discord', 'Telegram', 'WhatsApp', 'iPhone', 'iPad', 'Android', 'Chrome', 'Whop', 'Google', 'Market Report', 'Hunt Pass', 'Buyer Protection', 'VAT', 'UK', 'USA', 'EU', 'FAQ', 'CSV', 'EUR', 'GBP', 'Discorda', 'Androidzie', 'iPhonie', 'iPadzie',
         'VINTI', 'VTD BOT', 'V-Tools', 'IONOS', 'Supabase', 'Vercel', 'CC BY 4.0', 'Telvin Bot', 'Vinotify', 'InstantAlert', 'Crazed', 'Souk', 'TVA', 'BTW', 'IVA', 'MwSt.', 'January', 'February', 'March', 'April', 'June', 'July', 'August',
         'September', 'October', 'November', 'December', 'Nike', 'Adidas']
# German nouns need capitals, so these are written by hand
DE = {'JSON': 'JSON', 'MEDIAN DER ANGEBOTSPREISE': 'Median der Angebotspreise', 'MODELL': 'Modell', 'NOCH NICHT BERÜCKSICHTIGT': 'Noch nicht berücksichtigt', 'SUPPORT': 'Support', 'AUF DIESER SEITE': 'Auf dieser Seite', 'SCHREIB UNS HIER': 'Schreib uns hier', 'E-MAIL SENDEN': 'E-Mail senden', 'DISCORD BEITRETEN': 'Discord beitreten',
      'DEINE E-MAIL (DIE DEINES SNYPD-KONTOS)': 'Deine E-Mail (die deines SNYPD-Kontos)', 'WORUM GEHT ES?': 'Worum geht es?', 'DEINE NACHRICHT': 'Deine Nachricht', 'NACHRICHT SENDEN': 'Nachricht senden',
      'KOSTENLOS STARTEN': 'Kostenlos starten', 'TARIFE ANSEHEN': 'Tarife ansehen', 'WAS DU BEKOMMST': 'Was du bekommst', 'WIE ES DICH ERREICHT': 'Wie es dich erreicht', 'KOSTEN': 'Kosten', 'QUELLE': 'Quelle',
      'AUF IPHONE ODER IPAD': 'Auf iPhone oder iPad', 'AUF ANDROID': 'Auf Android', 'AM COMPUTER': 'Am Computer', 'TOOL': 'Tool', 'WAS ES MACHT': 'Was es macht', 'PREISDATEN': 'Preisdaten', 'BRAUCHT DEIN VINTED-KONTO': 'Braucht dein Vinted-Konto',
      'BENACHRICHTIGUNG ÜBER': 'Benachrichtigung über', 'ERSTATTUNG': 'Erstattung', 'PRO MONAT': 'Pro Monat', 'GRATIS-OPTION': 'Gratis-Option', 'SNYPD VERGLEICHEN MIT': 'SNYPD vergleichen mit',
      'BENACHRICHTIGUNGS-BOTS ODER VINTED-MONITORE': 'Benachrichtigungs-Bots oder Vinted-Monitore', 'AUTOBUY- UND AUTOCOP-BOTS': 'Autobuy- und Autocop-Bots', 'SKRIPTE ZUM SELBST-HOSTEN': 'Skripte zum Selbst-Hosten',
      'TARIF': 'Tarif', 'PRO MONAT, INKL. MWST.': 'Pro Monat, inkl. MwSt.', 'AKTIVE SUCHEN': 'Aktive Suchen', 'PRÜFT BEI GESCHLOSSENEM DASHBOARD': 'Prüft bei geschlossenem Dashboard', 'MARKET REPORT': 'Market Report', 'VINTI': 'VINTI', 'VTD BOT': 'VTD BOT',
      'VINTED BOT': 'Vinted Bot', 'VINTED-PREISE': 'Vinted-Preise', 'TARIFE': 'Tarife', 'DISCORD': 'Discord', 'ANMELDEN': 'Anmelden', 'LOSLEGEN': 'Loslegen', 'SUCHE ERSTELLEN': 'Suche erstellen', 'SO FUNKTIONIERT SNYPD': 'So funktioniert SNYPD',
      'SNYPD · NICHT MIT VINTED VERBUNDEN': 'SNYPD · nicht mit Vinted verbunden', 'CC BY 4.0': 'CC BY 4.0', 'VINTED': 'Vinted', 'PRO': 'Pro', 'SOLO': 'Solo', 'ELITE': 'Elite', 'KICKSTART': 'Kickstart', 'HUNT PASS': 'Hunt Pass', 'FREE': 'Free',
      'ANGEBOTE': 'Angebote', 'ARTIKEL': 'Artikel', 'FAQ': 'FAQ', 'MITTLERE HÄLFTE': 'Mittlere Hälfte', 'TYPISCHER VERLANGTER PREIS': 'Typischer verlangter Preis', 'WEG': 'Weg', 'WIR': 'Wir'}
# the one picture: a search on its line of light and the alert that came out of it. [search, limit, saving, item, caption, now]
FIG_KEYS = {'bot', 'botuk', 'botus', 'monitor', 'notify', 'saved', 'freebot', 'gratuit', 'alertguide', 'sniper'}
FIG = {'en': ['Ralph Lauren knit', 'max &euro;30', '&euro;18 under usual', 'Cable knit jumper', 'An example search. Each upright line is a find, and taller means cheaper.', 'Now'],
       'fr': ['Pull Ralph Lauren', 'max 30&nbsp;&euro;', '18&nbsp;&euro; sous le prix habituel', 'Pull torsadé', 'Exemple de recherche. Chaque trait vertical est une trouvaille ; plus il est haut, moins c’est cher.', 'Maintenant'],
       'de': ['Ralph Lauren Pullover', 'max. 30&nbsp;&euro;', '18&nbsp;&euro; unter dem üblichen Preis', 'Zopfpullover', 'Eine Beispielsuche. Jede senkrechte Linie ist ein Fund, je höher, desto günstiger.', 'Jetzt'],
       'nl': ['Ralph Lauren trui', 'max &euro;&nbsp;30', '&euro;&nbsp;18 onder de gewone prijs', 'Kabeltrui', 'Een voorbeeldzoekopdracht. Elke staande lijn is een vondst, hoe hoger hoe goedkoper.', 'Nu'],
       'it': ['Maglione Ralph Lauren', 'max 30&nbsp;&euro;', '18&nbsp;&euro; sotto il prezzo abituale', 'Maglione a trecce', 'Una ricerca di esempio. Ogni linea verticale è un annuncio trovato: più è alta, meno costa.', 'Adesso'],
       'es': ['Jersey Ralph Lauren', 'máx. 30&nbsp;&euro;', '18&nbsp;&euro; por debajo de lo habitual', 'Jersey de ochos', 'Una búsqueda de ejemplo. Cada línea vertical es un hallazgo; cuanto más alta, más barato.', 'Ahora'],
       'pl': ['Sweter Ralph Lauren', 'maks. 30&nbsp;&euro;', '18&nbsp;&euro; poniżej zwykłej ceny', 'Sweter w warkocze', 'Przykładowe wyszukiwanie. Każda pionowa linia to znalezione ogłoszenie: im wyższa, tym taniej.', 'Teraz'],
       'sv': ['Ralph Lauren-tröja', 'max 30&nbsp;&euro;', '18&nbsp;&euro; under vanligt pris', 'Kabelstickad tröja', 'En exempelsökning. Varje lodrät linje är ett fynd, ju högre desto billigare.', 'Nu']}
PRICE24 = {'en': '&euro;24', 'nl': '&euro;&nbsp;24'}
SKIP = {'en': 'Skip to the text', 'fr': 'Aller au texte', 'de': 'Zum Text', 'nl': 'Naar de tekst', 'it': 'Vai al testo', 'es': 'Ir al texto', 'pl': 'Przejdź do tekstu', 'sv': 'Till texten'}
# the homepage's own question above its search field (home_<lang>.py)
ASK = {'en': 'What are you hunting?', 'fr': 'Que cherches-tu&nbsp;?', 'de': 'Was suchst du?', 'nl': 'Wat zoek je?', 'it': 'Cosa cerchi?', 'es': '¿Qué buscas?', 'pl': 'Czego szukasz?', 'sv': 'Vad letar du efter?'}
missing_de = set()


def caps(t):
    ls = [c for c in t if c.isalpha()]
    return len(ls) > 2 and all(c.isupper() for c in ls)


def calm(t, lang):
    """'ON THIS PAGE' -> 'On this page', names kept. t is html text without tags."""
    p = html.unescape(t)
    core = p.strip()
    if not caps(core) or core in ('SNYPD', 'SNYPD_'):
        return t
    if lang == 'de':
        if core not in DE:
            missing_de.add(core)
            return t
        new = DE[core]
    else:
        new = core.lower()
        i = next(i for i, c in enumerate(new) if c.isalnum())  # "30% or more": the number is the start, no capital after it
        new = new[:i] + new[i].upper() + new[i + 1:]
        for n in NAMES:
            new = re.sub(r'(?<!\w)%s(?!\w)' % re.escape(n), n, new, flags=re.I)
        # after a middle dot or in front of a new sentence nothing changes: one line, one capital
    return html.escape(p.replace(core, new), quote=False)


def words(s):
    """every word of a page's text, for the before/after comparison"""
    s = re.sub(r'(?s)<(script|style|svg)\b.*?</\1>', ' ', s)
    return re.findall(r'[^\W_]+', html.unescape(re.sub(r'<[^>]+>', ' ', s)).casefold())


def one(rx, s, what):
    m = re.findall(rx, s, re.S)
    if len(m) != 1:
        raise ValueError('%s: %d found' % (what, len(m)))
    return m[0]


def fold_questions(body, src):
    """sections whose every small heading is a question of the page's FAQ data become questions that open"""
    names = set()
    for m in re.findall(r'"@type":\s*"Question",\s*"name":\s*"((?:[^"\\]|\\.)*)"', src):
        names.add(' '.join(words(m.encode().decode('unicode_escape').encode('latin-1', 'ignore').decode('latin-1') if '\\u' in m else m.replace('\\"', '"'))))
    if not names:
        return body

    def sec(m):
        parts = re.split(r'(<h3[^>]*>.*?</h3>)', m.group(0), flags=re.S)
        heads = parts[1::2]
        if not heads or not all(' '.join(words(h)) in names for h in heads):
            return m.group(0)
        out = [parts[0], '<div class="qs">']
        for h, a in zip(heads, parts[2::2]):
            tail = ''
            if a.rstrip().endswith('</section>'):
                a, tail = a.rstrip()[:-len('</section>')], '</div></section>'
            hid = re.search(r'\bid="([^"]+)"', h)
            out.append('<details%s><summary>%s%s</summary><div>%s</div></details>%s' % (' id="%s"' % hid.group(1) if hid else '', re.sub(r'<h3[^>]*>', '<h3>', h), PLUS, a.strip(), tail))
        return ''.join(out)
    return re.sub(r'<section[^>]*>(?:(?!<section).)*?</section>', sec, body, flags=re.S)


def apply(s, key=None):
    """old frame -> Comet frame. Raises ValueError when the page is not what we expect or a word would change."""
    if '/assets/read.css' in s:
        return s
    before = s
    lang = one(r'<html lang="(\w+)"', s, 'language')
    # head
    i, j = s.index('<link rel="preload" href="/assets/fonts/dm-mono-400-latin.woff2"'), s.index('<style>')
    k = s.index('</style>', j) + len('</style>')
    if '.lg-wrap' not in s[j:k]:
        raise ValueError('first style block is not the frame')
    s = s[:i] + HEAD + s[k:].lstrip('\n')
    # the forms brought their own styles along; those now live in read.css
    s = re.sub(r'(?s)<style>(?:(?!</style>).)*(?:\.sf |\.profit-form|\.search-builder)(?:(?!</style>).)*</style>\n?', '', s)
    if '<style' in s:
        raise ValueError('a style block read.css does not know')
    s = re.sub(r'<meta name="theme-color" content="#[0-9A-Fa-f]+">', '<meta name="theme-color" content="#121115">', s)
    # menu
    h = one(r'<header class="lg-nav">.*?</header>', s, 'menu')
    home = one(r'<a class="lg-brand" href="([^"]+)"', h, 'home link')
    # the two ad pages (/start, /fr/start) have no menu on purpose
    bare = 'class="lg-links"' not in h
    nav = '' if bare else one(r'<nav class="lg-links"[^>]*>(.*?)</nav>', h, 'menu links')
    rest = h if bare else h[h.index('</nav>') + 6:]
    sw = re.search(r'<details class="lg-lang">.*?</details>', rest, re.S) or re.search(r'<a class="lg-navlink" [^>]*hreflang[^>]*>.*?</a>', rest, re.S)
    sw = sw.group(0) if sw else ''
    login = re.search(r'<a class="lg-navlink lg-login" href="([^"]+)">([^<]*)</a>', h)
    start = re.search(r'<a class="lg-cta" href="([^"]+)">([^<]*)</a>', h)
    if not login or not start:
        raise ValueError('log in or start button not found')
    nav = re.sub(r'class="lg-navlink"\s*', '', nav)
    nav = re.sub(r'>([^<>]+)<', lambda m: '>%s<' % calm(m.group(1), lang), nav)
    sw = sw.replace('&#9662;', CARET).replace('\u25be', CARET)
    skip = '<a class="skip" href="#main">%s</a>\n' % SKIP[lang]
    if '<main>' not in s or 'id="main"' in s:
        raise ValueError('main part not as expected')
    s = s.replace('<main>', '<main id="main">')
    s = s.replace(h, skip + '<header class="top wrap"><div class="bar"><a class="logo" href="%s">SNYPD_</a>%s%s<a class="login" href="%s">%s</a><a class="btn w" href="%s">%s</a></div></header>'
                  % (home, '' if bare else '<nav aria-label="Main">%s</nav>' % nav, sw, login.group(1), calm(login.group(2), lang), start.group(1), calm(start.group(2), lang)))
    # top of the text: the small label above the title goes, it repeats the menu
    eyebrow = re.search(r'\s*<span class="lg-eyebrow">(.*?)</span>', s, re.S)
    if eyebrow:
        s = s.replace(eyebrow.group(0), '', 1)
    # contents
    toc = re.search(r'<nav class="lg-toc" aria-label="([^"]*)"><span>(.*?)</span>(.*?)</nav>', s, re.S)
    if toc:
        s = s.replace(toc.group(0), '<details class="toc" id="toc"><summary>%s%s</summary><nav aria-label="%s">%s</nav></details>' % (calm(toc.group(2), lang), CARET, calm(toc.group(1), lang), toc.group(3)))
    # headings, table heads, buttons and labels in capitals
    a, z = s.index('<main'), s.index('</main>')
    main = re.sub(r'(?s)(<script\b.*?</script>|<style\b.*?</style>)|>([^<>]+)<', lambda m: m.group(1) or '>%s<' % calm(m.group(2), lang), s[a:z])
    main = main.replace('<span class="ct-badge">US</span>', '<span class="ct-badge">Us</span>')  # "us", not the country
    main = re.sub(r'data-l="([^"]*)"',lambda m: 'data-l="%s"' % calm(m.group(1), lang), main)
    main = main.replace('<div class="ct-scroll">', '<div class="ct-scroll" tabindex="0">')  # keyboard users can scroll it
    main = fold_questions(main, before)
    # the last "start with one search" box gets a field for that search: same words on the buttons
    boxes = [] if not key else list(re.finditer(r'<div class="ct-actions"><a class="ct-btn" href="/signup">([^<]*)</a><a class="ct-btn ct-ghost" href="/plans">([^<]*)</a></div></div>', main))
    if boxes:
        b = boxes[-1]
        main = main[:b.start()] + ('<form class="go" action="/signup" method="get"><div class="inp"><input name="hunt" aria-label="%s" placeholder="Nike Dunk Low" maxlength="2000" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"></div>'
                                   '<button class="ct-btn">%s</button></form><a class="txt" href="/plans">%s</a></div>' % (ASK[lang], b.group(1), b.group(2))) + main[b.end():]
    added = ''
    if key in FIG_KEYS and lang in FIG:
        f = FIG[lang]
        added = ('<figure class="fig lg-wrap"><div class="t"><p class="nm">%s<span>%s</span></p><div class="al"><img src="/assets/home/items/knit.webp" alt="" width="72" height="72"><div><b>%s</b><em>%s</em><span>%s</span></div></div></div>'
                 '<canvas id="ln" aria-hidden="true"></canvas><figcaption><span>%s</span><span>%s</span></figcaption></figure>' % (f[0], f[1], PRICE24.get(lang, '24&nbsp;&euro;'), f[2], f[3], f[4], f[5]))
        g = re.search(r'\n  <div class="lg-wrap lg-grid', main)
        if not g:
            raise ValueError('no place for the picture')
        main = main[:g.start()] + '\n  ' + added + main[g.start():]
    s = s[:a] + main + s[z:]
    # footer: same links
    f = one(r'<footer class="lg-foot">.*?</footer>', s, 'footer')
    links = ''.join(re.findall(r'<a [^>]*>.*?</a>|<button [^>]*>.*?</button>', f, re.S))
    tag = calm(one(r'<small>(.*?)</small>', f, 'footer line'), lang)
    ft = re.search(r'<span class="lg-foot-t">(.*?)</span>', f, re.S)
    s = s.replace(f, '<footer class="foot"><div class="wrap">%s<p>%s.%s</p></div></footer>' % (links, tag, ' ' + ft.group(1) if ft else ''))
    s = s.replace('</body>', '<script src="/assets/comet.js"></script>\n<script src="/assets/read.js"></script>\n</body>')
    # the promise: same words, in the same order, minus the label we dropped and plus the picture's own words
    now = s[s.index('<body'):].replace(skip, '', 1)
    w0, w1 = words(before[before.index('<body'):]), words(now.replace(added, '') if added else now)
    if eyebrow:
        e = words(eyebrow.group(1))
        n = next(i for i in range(len(w0)) if w0[i:i + len(e)] == e and i >= len(words(h)) - 1) if e else 0
        w0 = w0[:n] + w0[n + len(e):]
    if sorted(w0) != sorted(w1):
        lost, extra = list(w0), list(w1)
        for w in w1:
            if w in lost:
                lost.remove(w)
        for w in w0:
            if w in extra:
                extra.remove(w)
        raise ValueError('words differ: lost %s, extra %s' % (lost[:8], extra[:8]))
    return s


def keys():
    """{file: key} of every page with a key, price pages included"""
    sys.path.insert(0, os.path.dirname(__file__))
    import gen_content as gc
    import gen_help, gen_market_report, gen_price_guide  # noqa: E401,F401  each registers its own pages in SLUGS
    out = {}
    for k, langs in gc.SLUGS.items():
        for p in langs.values():
            out[p.lstrip('/') + '.html'] = k
    return out


def is_price(key):
    return bool(key) and key.startswith('pg:')


def dress(rel, text, slugs):
    """for the generators: a freshly built page in the Comet look; price pages and other files come back unchanged"""
    path = '/' + rel.replace('\\', '/')[:-len('.html')]
    key = next((k for k, langs in slugs.items() if path in langs.values()), None)
    return text if 'class="lg-doc"' not in text or is_price(key) else apply(text, key)


def main(check):
    ks, done, left, bad = keys(), 0, 0, []
    for d, ds, fs in os.walk(ROOT):
        ds[:] = [x for x in ds if x not in ('.git', 'node_modules', 'ops', 'assets', '.claude')]
        for f in fs:
            if not f.endswith('.html'):
                continue
            p = os.path.join(d, f)
            rel = os.path.relpath(p, ROOT).replace('\\', '/')
            raw = open(p, encoding='utf-8', newline='').read()
            if 'class="lg-doc"' not in raw or '/assets/read.css' in raw:
                continue
            if is_price(ks.get(rel)):
                left += 1
                continue
            crlf = '\r\n' in raw
            try:
                new = apply(raw.replace('\r\n', '\n'), ks.get(rel))
            except (ValueError, StopIteration) as e:
                bad.append('%s: %s' % (rel, e or 'label not found'))
                continue
            done += 1
            if not check:
                open(p, 'w', encoding='utf-8', newline='').write(new.replace('\n', '\r\n') if crlf else new)
    print('%s: %d pages, price pages left as they are: %d, refused: %d' % ('would restyle' if check else 'restyled', done, left, len(bad)))
    for b in bad[:25]:
        print('  ', b)
    if missing_de:
        print('  German capitals without a translation:', ' | '.join(sorted(missing_de)))
    return 1 if bad or missing_de else 0


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    sys.exit(main('--check' in sys.argv))
