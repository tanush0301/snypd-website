"""Generate /login, /signup and /reset-password from one template.

The three pages are one design ("SNYPDAuthScreen", Claude Design project
a9271573-..., boards in "SNYPD Auth 1a States.dc.html"); only the <head>
metadata and the starting view differ. All behaviour lives in
/assets/auth.js. Edit this file, then run from the repo root:

    python ops/auth/gen_auth_pages.py

ops/ is in .vercelignore, so this script never deploys.
"""
import os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'ops', 'seo'))
import plans  # noqa: E402  (trial length from ops/seo/data/plans.json)

SUPABASE_URL = 'https://igbuqanjocfmahlzzupc.supabase.co'
SUPABASE_ANON = ('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnYnVxYW5qb2Nm'
                 'bWFobHp6dXBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYzMTY4OTgsImV4cCI6MjA3MTg5Mjg5OH0.'
                 'iAF7dzPqrfbd3YZmnhKOTnMcNVslR5AMo8cBxxwpaJQ')

PAGES = {
    'login': dict(file='login.html', title='Log in to SNYPD',
                  desc='Log in to your SNYPD dashboard to see new Vinted listings that match your saved searches.',
                  # noindex since 9 Oct 2026: 33 Google impressions in 28 days, 0 clicks (GSC), taking brand
                  # queries that the homepage answers better. Not in the sitemap.
                  index=False),
    'signup': dict(file='signup.html', title='Sign up free - SNYPD Vinted Monitor',
                   desc='Create a free SNYPD account: one Vinted search free, checked 24/7 for the first '
                        '%d days. Get a push alert when a new listing matches your filters.' % plans.TRIAL_DAYS,
                   index=True),
    'reset': dict(file='reset-password.html', title='Set a new password - SNYPD',
                  desc='Set a new password for your SNYPD account.', index=False),
}

PLAN_INTENT = """<script>
  /* Homepage START SOLO / KICKSTART / PRO / ELITE link here as /signup?plan=<plan>.
     Remember the choice so the dashboard can send the buyer to that checkout
     once they are signed in (see the plan-intent hook in dashboard.html). */
  (function () {
    try {
      var plan = (new URLSearchParams(location.search).get('plan') || '').toLowerCase();
      if (plan === 'solo' || plan === 'kickstart' || plan === 'pro' || plan === 'elite' || plan === 'pass') {
        localStorage.setItem('snypd_plan_intent', JSON.stringify({ plan: plan, ts: Date.now() }));
      }
    } catch (e) {}
  })();
</script>
"""

HEAD = """<!DOCTYPE html>
<html lang="en" data-i18n-app>
<head>
<meta charset="utf-8">
<script src="/assets/i18n.js"></script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<title>{title}</title>
<meta name="description" content="{desc}">
{seo}<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<meta name="theme-color" content="#121115">
<link rel="preload" href="/assets/fonts/funnel-display-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/funnel-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/auth.css">
<link rel="stylesheet" href="/assets/comet-consent.css">
<script>
  /* Capture the URL before the Supabase client reads (and clears) it, so an
     error sent back by Google or an email link can be shown. */
  window.SNYPD_AUTH_URL = {{ hash: location.hash, search: location.search }};
</script>
<script src="/assets/vendor/supabase-js-2.45.4.js"></script>
<script>
  window.SNYPD = window.SNYPD || {{}};
  if (!SNYPD.supabase && window.supabase) {{
    SNYPD.supabase = supabase.createClient(
      '{sb_url}',
      '{sb_anon}'
    );
  }}
</script>
<!-- Cookie consent: Google Analytics and the Whop pixel load only after the visitor agrees -->
<script src="/assets/consent.js" data-ga="G-VBC0SXPR6F" data-whop="biz_FO7MS9yTf8rm6n"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
  gtag('config', 'G-VBC0SXPR6F');
</script>
{extra}</head>
"""

SEO = """<link rel="canonical" href="https://www.snypd.store/{path}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://www.snypd.store/{path}">
<meta property="og:site_name" content="SNYPD">
<meta property="og:locale" content="en_GB">
<meta property="og:image" content="https://www.snypd.store/assets/og/og-v5.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="SNYPD - Vinted monitor and new listing alerts for resellers">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="https://www.snypd.store/assets/og/og-v5.png">
"""

BODY = """<body>
<header class="top"><a class="logo" href="/">SNYPD_</a><div class="r"><span data-i18n-switch></span><a class="back" href="/">Back to site</a></div></header>
<main class="mid{solo}" id="au-main">
  <div class="line" id="au-line"{hide}><div class="nm"><b></b><span class="mx"></span><span class="st"></span></div><div class="lane" aria-hidden="true"><canvas></canvas><i></i><i></i><i></i></div><div class="steps" aria-hidden="true"><span>Account</span><span>Email</span><span>Watching</span></div></div>
  <div class="form"><form id="au-form" class="au" novalidate aria-busy="false"></form>
  <noscript><p>Logging in to SNYPD needs JavaScript. Turn it on for this site and reload the page.</p></noscript></div>
</main>
<script src="/assets/search-contract.js"></script>
<script src="/assets/auth-line.js"></script>
<script src="/assets/auth.js" data-page="{page}"></script>
{ready}</body>
</html>
"""


def build(page, cfg):
    path = {'login': 'login', 'signup': 'signup', 'reset': 'reset-password'}[page]
    if cfg['index']:
        seo = SEO.format(path=path, title=cfg['title'], desc=cfg['desc'])
    else:
        seo = '<meta name="robots" content="noindex, nofollow">\n'
    extra = PLAN_INTENT if page == 'signup' else ''
    # the browser waits for the carried search before it shows the page, so the homepage's search box can glide to it
    wait = '<link rel="expect" href="#au-ready" blocking="render">\n' if page == 'signup' else ''
    head = HEAD.format(title=cfg['title'], desc=cfg['desc'], seo=seo, sb_url=SUPABASE_URL,
                       sb_anon=SUPABASE_ANON, extra=wait + extra)
    return head + BODY.format(page=page, ready='<i id="au-ready" hidden></i>\n' if page == 'signup' else '', solo='' if page == 'signup' else ' solo', hide='' if page == 'signup' else ' hidden')


if __name__ == '__main__':
    only = sys.argv[1:]  # e.g. "signup" to rebuild one page
    for page, cfg in PAGES.items():
        if only and page not in only:
            continue
        out = os.path.join(ROOT, cfg['file'])
        data = build(page, cfg)
        with open(out, 'w', encoding='utf-8', newline='\n') as fh:
            fh.write(data)
        print('wrote', cfg['file'])
