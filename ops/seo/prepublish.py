#!/usr/bin/env python3
"""Run before committing a release of the public site:  python ops/seo/prepublish.py

0. Rewrites the plan-fact regions of index.html and plans.html from
   ops/seo/data/plans.json (gen_regions.py).
1. Refreshes the static listings figure on the homepage and /signup. The page updates it
   with JavaScript, but crawlers that do not run JavaScript (OpenAI, Anthropic,
   Perplexity) only ever see the number written in the HTML, so it should be
   recent and carry its own date.
2. Rewrites sitemap.xml. lastmod is the date of the file's last commit, or today
   when the file has uncommitted changes (Bing and Google both ask for an accurate
   lastmod; a stale one teaches them to ignore it). Pages with language versions
   get hreflang alternates.
3. Runs check_site.py: stale plan wording, prices that disagree with plans.json, banned
   words, duplicate titles, hreflang, broken internal links, JSON-LD. Exit code 1 = do not
   release.

Byte-level edits only (these files are UTF-8 with CRLF; never re-encode them).
Afterwards, once the deploy is live:  python ops/seo/indexnow.py
"""
import datetime, json, os, re, subprocess, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = 'https://www.snypd.store'
SUPABASE = 'https://igbuqanjocfmahlzzupc.supabase.co'
ANON = ('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnYnVxYW5qb2NmbWFobHp6dXBjIiwic'
        'm9sZSI6ImFub24iLCJpYXQiOjE3NTYzMTY4OTgsImV4cCI6MjA3MTg5Mjg5OH0.iAF7dzPqrfbd3YZmnhKOTnMcNVslR5AMo8cBxxwpaJQ')

# (url path, source file, {hreflang: path} or None). Only public, indexable pages.
# Keep in sync with vercel.json's noindex list: nothing noindexed belongs here.
PAGES = [
    # Homepage language versions (ops/seo/gen_home_lang.py builds fr/, de/, nl/, it/, es/, pl/ and sv/index.html from index.html).
    ('/',        'index.html',   {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/fr',      'fr/index.html', {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/de',      'de/index.html', {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/nl',      'nl/index.html', {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/it',      'it/index.html', {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/es',      'es/index.html', {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/pl',      'pl/index.html', {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/sv',      'sv/index.html', {'en': '/', 'fr': '/fr', 'de': '/de', 'nl': '/nl', 'it': '/it', 'es': '/es', 'pl': '/pl', 'sv': '/sv', 'x-default': '/'}),
    ('/plans',   'plans.html',   None),
    ('/faq',     'faq.html',     None),
    ('/signup',  'signup.html',  None),
    ('/support', 'support.html', None),
    ('/cookies', 'cookies.html', None),
    # /privacy and /terms are noindexed (vercel.json, 19 Oct 2026): they carry the operator's legal
    # name, which is shown nowhere else.
    ('/vinted-bot',                 'vinted-bot.html',                 None),
    ('/vinted-saved-search-alerts', 'vinted-saved-search-alerts.html', None),
    ('/vinted-bot-comparison',      'vinted-bot-comparison.html',      None),
    ('/vinted-deals',               'vinted-deals.html',               None),
    ('/vinted-fees',                'vinted-fees.html',                None),
    ('/vinted-monitor',             'vinted-monitor.html',             None),
    ('/vinted-notifications-not-working', 'vinted-notifications-not-working.html', None),
    ('/vinted-sold-items',          'vinted-sold-items.html',          None),
    ('/vinted-price-checker',       'vinted-price-checker.html',       None),
    ('/how-to-resell-on-vinted', 'how-to-resell-on-vinted.html', None),
    ('/best-brands-to-resell-on-vinted', 'best-brands-to-resell-on-vinted.html', None),
    ('/vinted-profit-calculator', 'vinted-profit-calculator.html', None),
    ('/best-vinted-reselling-tools', 'best-vinted-reselling-tools.html', None),
    ('/how-to-make-money-on-vinted', 'how-to-make-money-on-vinted.html', None),
    ('/vinted-most-hunted', 'vinted-most-hunted.html', None),
    ('/vinted-search-builder', 'vinted-search-builder.html', None),
    ('/vinted-alerts-on-your-phone', 'vinted-alerts-on-your-phone.html', None),
    ('/vinted-saved-searches',      'vinted-saved-searches.html',      None),
    ('/vinted-price-drop-notifications', 'vinted-price-drop-notifications.html', None),
    # French-only guide (21 Nov 2026): one language, so the hreflang loop below skips it.
    ('/fr/alerte-vinted-nouvelle-annonce', 'fr/alerte-vinted-nouvelle-annonce.html', None),
    ('/fr/alerte-vinted-telegram', 'fr/alerte-vinted-telegram.html', None),
    ('/fr/bot-vinted-gratuit', 'fr/bot-vinted-gratuit.html', None),
    ('/fr/snypd-vs-vinti', 'fr/snypd-vs-vinti.html', None),
    ('/fr/snypd-vs-telvin-bot', 'fr/snypd-vs-telvin-bot.html', None),
    ('/fr/snypd-vs-vinotify', 'fr/snypd-vs-vinotify.html', None),
    # English-only guide (22 Nov 2026).
    ('/vinted-alerts-push-vs-discord', 'vinted-alerts-push-vs-discord.html', None),
    ('/vinted-alerts-uk-us', 'vinted-alerts-uk-us.html', None),
    ('/vinted-sniper', 'vinted-sniper.html', None),
    ('/free-vinted-bot', 'free-vinted-bot.html', None),
    # English-only country pages (9 Dec 2026).
    ('/vinted-bot-uk', 'vinted-bot-uk.html', None),
    ('/vinted-bot-usa', 'vinted-bot-usa.html', None),
    ('/vinted-discord-alerts', 'vinted-discord-alerts.html', None),
]
# Language versions are added for every language gen_content.LIVE publishes
# (French, German, ...). Each set gets hreflang alternates in every direction.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_content import SLUGS, live_langs  # noqa: E402
# gen_help registers /fr/faq and the support pages in 7 languages in SLUGS when imported (it writes nothing
# on import). Without it this script built a sitemap without those 8 pages (found 19 Nov 2026).
import gen_help  # noqa: E402,F401
_done = []
for key, s_ in SLUGS.items():
    if key == 'guide' or key.startswith('pg:'):
        continue  # these sets belong to gen_price_guide.sitemap_pages(), regardless of import order
    langs = live_langs(key)
    if len(langs) < 2:
        continue  # English-only page
    alts = {l: s_[l] for l in langs}
    alts['x-default'] = s_['en']
    _done.extend((s_[l], s_[l].lstrip('/') + '.html', alts) for l in langs if l != 'en')
    PAGES[:] = [(u, f, alts if u == s_['en'] else a) for (u, f, a) in PAGES]
PAGES.extend(_done)
# Vinted price guide (hub + one page per item, EN + FR): its own generator knows the published items.
from gen_price_guide import sitemap_pages  # noqa: E402
PAGES.extend(sitemap_pages())
from gen_market_report import sitemap_pages as market_report_pages  # noqa: E402
PAGES.extend(market_report_pages())
# Pages that carry the static listings figure: file, language of the "As of" line, id of the
# number, id of the date. The auth pages are generated by ops/auth/gen_auth_pages.py, which keeps
# whatever figure this script last wrote.
COUNTER_PAGES = [('index.html', 'en', 'stat-listings', 'stat-listings-asof'),
                 ('signup.html', 'en', 'au-listings', 'au-asof'),
                 ('login.html', 'en', 'au-listings', 'au-asof'),
                 ('reset-password.html', 'en', 'au-listings', 'au-asof')]
MONTHS = {'en': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
          'fr': ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']}
ASOF = {'en': 'As of {d} {m} {y}', 'fr': 'Au {d} {m} {y}'}
GROUP = {'en': ',', 'fr': ' '}  # fr: narrow no-break space


def git_date(path):
    dirty = subprocess.run(['git', 'status', '--porcelain', '--', path], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    if dirty:
        return datetime.date.today().isoformat()
    d = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', path], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    return d or datetime.date.today().isoformat()


def refresh_counter():
    req = urllib.request.Request(SUPABASE + '/rest/v1/public_stats?select=value,as_of&key=eq.listings_matched',
                                 headers={'apikey': ANON, 'Authorization': 'Bearer ' + ANON})
    rows = json.load(urllib.request.urlopen(req, timeout=20))
    if not rows or not isinstance(rows[0].get('value'), int) or rows[0]['value'] <= 0:
        sys.exit('public_stats returned nothing usable; counter left unchanged')
    value = rows[0]['value']
    when = datetime.datetime.fromisoformat(rows[0]['as_of'].replace('Z', '+00:00')).astimezone(datetime.timezone.utc)
    for name, lang, num_id, asof_id in COUNTER_PAGES:
        path = os.path.join(ROOT, name)
        b = open(path, 'rb').read()
        num = f'{value:,}'.replace(',', GROUP[lang]).encode('utf-8')
        asof = ASOF[lang].format(d=when.day, m=MONTHS[lang][when.month - 1], y=when.year).encode('utf-8')
        b2, n1 = re.subn(rb'(id="' + num_id.encode() + rb'"[^>]*>)[^<]*(<)', lambda m: m.group(1) + num + m.group(2), b)
        b2, n2 = re.subn(rb'(id="' + asof_id.encode() + rb'"[^>]*>)[^<]*(<)', lambda m: m.group(1) + asof + m.group(2), b2)
        if n1 != 1 or n2 != 1:
            sys.exit(f'{name}: expected one counter and one date, found {n1}/{n2}')
        if b2 != b:
            open(path, 'wb').write(b2)
        print(f'counter {name}: {num.decode()} / {asof.decode()}')


def write_sitemap():
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for url, src, alts in PAGES:
        if not os.path.isfile(os.path.join(ROOT, src)):
            sys.exit(f'sitemap: {src} does not exist')
        lines.append('  <url>')
        lines.append(f'    <loc>{SITE}{url}</loc>')
        lines.append(f'    <lastmod>{git_date(src)}</lastmod>')
        if alts:
            for lang, p in alts.items():
                lines.append(f'    <xhtml:link rel="alternate" hreflang="{lang}" href="{SITE}{p}"/>')
        lines.append('  </url>')
    lines.append('</urlset>')
    data = ('\n'.join(lines) + '\n').encode('utf-8')
    open(os.path.join(ROOT, 'sitemap.xml'), 'wb').write(data)
    print(f'sitemap.xml: {len(PAGES)} URLs')


if __name__ == '__main__':
    import gen_regions, gen_reseller, gen_expansion, gen_home_lang, check_site  # noqa: E402
    gen_reseller.main()
    gen_expansion.main()
    gen_regions.run()
    refresh_counter()
    # after the regions and the counter: the language homepages copy what index.html holds
    sys.argv = [a for a in sys.argv if a != '--check']
    gen_home_lang.main()
    write_sitemap()
    sys.exit(check_site.main())
