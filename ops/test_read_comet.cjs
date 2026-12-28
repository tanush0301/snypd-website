/*
 * The reading pages in the Comet style (27 Dec 2026): guides, comparisons, questions, support, legal, ad pages.
 *   node ops/test_read_comet.cjs            (add "breaks" to prove it notices faults)
 * Real pages from this folder; every outside address is blocked, so nothing leaves this computer.
 */
'use strict';
const fs = require('node:fs'), http = require('node:http'), path = require('node:path'), puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..'), CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let breaks = [];
const fileOf = u => { let f = path.join(root, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(root, u + '.html'); return fs.existsSync(f) ? f : null; };
const read = u => { let b = fs.readFileSync(fileOf(u)); for (const [n, a, z] of breaks) if (u === n) { const s = b.toString('utf8'); if (!s.includes(a)) throw new Error('break not found: ' + a); b = Buffer.from(s.replace(a, z)); } return b; };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = fileOf(u); if (!f) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(read(u)); });
const wait = ms => new Promise(r => setTimeout(r, ms));

/* every page file of the site */
const files = []; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) { if (!['.git', 'node_modules', 'ops', 'assets', '.claude'].includes(e.name)) walk(path.join(d, e.name)); } else if (e.name.endsWith('.html')) files.push(path.join(d, e.name)); } })(root);
const NAMES = /^(SNYPD_?|VINTI|VTD BOT|FAQ|EUR|GBP|CSV|USD|IONOS|CC BY 4\.0|HTTPS?|VAT|TVA|BTW|IVA|SMS|API|JSON|URL|PLN|SEK|CZK|DKK|HUF|RON|USA)$/;
const LOOK = ['/vinted-bot', '/vinted-bot-comparison', '/vinted-fees', '/vinted-profit-calculator', '/vinted-search-builder', '/faq', '/support', '/cookies', '/terms', '/start', '/404', '/vinted-deals', '/vinted-market-report', '/de/vinted-bot', '/fr/comparatif-bot-vinted', '/pl/bot-vinted'];

async function suite(browser, base, only) {
  let passed = 0; const bad = [], ok = (v, n) => { if (v) passed++; else bad.push(n); };
  async function open(u, w, tab) {
    const ctx = await browser.createBrowserContext(), p = await ctx.newPage(); await p.setViewport({ width: w, height: w < 900 ? 844 : 900, isMobile: w < 900, hasTouch: w < 900 }); await p.setRequestInterception(true);
    p.on('request', r => r.url().startsWith(base) || r.url().startsWith('data:') ? r.continue() : r.abort()); p.on('pageerror', e => bad.push(u + ' error: ' + e.message));
    await p.goto(base + u, { waitUntil: 'load' }); await wait(tab || 200); return p;
  }
  const shut = p => p.browserContext().close();

  /* 1. all files: one frame, no leftovers, price pages untouched */
  if (!only) {
    let n = 0, price = 0;
    for (const f of files) {
      const s = fs.readFileSync(f, 'utf8'), rel = path.relative(root, f).replace(/\\/g, '/'); if (!s.includes('class="lg-doc"')) continue;
      if (!s.includes('/assets/read.css')) { price++; ok(/prijzen|prezzi|preise|prix|price|precio|prezzo|preis|cen/i.test(rel), rel + ' still has the old frame and is not a price page'); continue; }
      n++; const main = s.slice(s.indexOf('<main'), s.indexOf('</main>')).replace(/<script\b[\s\S]*?<\/script>/g, '');
      const caps = [...main.matchAll(/>([^<>]+)</g)].map(m => m[1].replace(/&[a-z]+;/g, ' ').trim()).filter(t => { const l = t.replace(/[^\p{L}]/gu, ''); return l.length > 2 && l === l.toUpperCase() && l !== l.toLowerCase() && !NAMES.test(t); });
      const left = ['<style', 'lg-nav-in', 'lg-foot-in', 'lg-eyebrow', 'lg-toc', 'dm-mono', 'CabinetGrotesk'].filter(x => s.includes(x));
      ok(!caps.length && !left.length && (s.match(/<h1/g) || []).length === 1 && s.includes('<main id="main">') && ['comet.css', 'comet-consent.css', 'comet.js', 'read.js', 'consent.js'].every(x => s.includes('/assets/' + x)), rel + ': ' + JSON.stringify({ caps: caps.slice(0, 4), left }));
    }
    ok(n > 95 && price > 150, 'number of pages: ' + n + ' new, ' + price + ' price pages');
  }

  const looks = only ? ['/vinted-bot', '/vinted-fees'] : LOOK, sizes = only ? [390, 1440] : [320, 390, 768, 1440];
  const jobs = [
    /* 2. sizes */
    ...looks.flatMap(u => sizes.map(w => async () => {
      const p = await open(u, w), n = u + ' at ' + w + ': ', m = await p.evaluate(phone => {
        const vis = e => e.checkVisibility({ visibilityProperty: true }) && e.getClientRects().length && !e.closest('.sr-only,.sf-hp,.skip,[aria-hidden=true],.snc-bar'), box = e => e.getBoundingClientRect(), name = e => e.tagName + '.' + e.className + ' "' + e.textContent.trim().slice(0, 24) + '" ' + Math.round(box(e).height), all = q => [...document.querySelectorAll(q)].filter(vis);
        const small = new Set(), t = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (t.nextNode()) { const e = t.currentNode.parentElement; if (t.currentNode.data.trim() && vis(e) && parseFloat(getComputedStyle(e).fontSize) < 15) small.add(name(e)); }
        return { wide: document.documentElement.scrollWidth - document.documentElement.clientWidth, out: all('main *').filter(e => !e.closest('.ct-scroll,.toc') && (box(e).right > document.documentElement.clientWidth + 1 || box(e).left < -1)).slice(0, 3).map(name), small: [...small].slice(0, 3),
          tap: all('.btn,.ct-btn,.lg-btn,.top nav a,.top .login,.lg-navlink,.qs summary,.toc summary,.toc a,.foot a,main button,main select,main input,main textarea,.txt').filter(e => box(e).height < (phone ? 44 : 34)).slice(0, 3).map(name), login: all('.top .login').length };
      }, w < 900);
      ok(m.wide <= 0 && !m.out.length, n + 'something sticks out ' + m.wide + ' ' + m.out); ok(!m.small.length, n + 'text under 15 px: ' + m.small); ok(!m.tap.length, n + 'too small to tap: ' + m.tap); ok(m.login === (w < 900 && u !== '/start' ? 0 : 1), n + 'log in in sight on a computer, and on a page without a menu'); await shut(p);
    })),
    /* 3. contents list */
    async () => {
      const p = await open('/vinted-bot', 390), n = 'contents on a phone: '; ok(await p.$eval('#toc', e => !e.open), n + 'folded'); await p.click('#toc summary'); ok(await p.$eval('#toc a', e => e.checkVisibility()), n + 'opens on a tap');
      const id = await p.$eval('#toc a:nth-of-type(3)', e => { e.click(); return e.hash.slice(1); }); await wait(250); ok(await p.evaluate(i => !document.getElementById('toc').open && Math.abs(document.getElementById(i).getBoundingClientRect().top - 90) < 60, id), n + 'goes to the part and folds again'); await shut(p);
    },
    async () => {
      const p = await open('/vinted-bot', 1440), n = 'contents on a computer: '; ok(await p.evaluate(() => { const t = document.getElementById('toc'), a = t.getBoundingClientRect(), b = document.querySelector('.lg-doc').getBoundingClientRect(); return t.open && !t.querySelector('summary').offsetHeight && a.right < b.left; }), n + 'open beside the text');
      await p.evaluate(() => document.getElementById('faq').scrollIntoView()); ok(await p.waitForFunction(() => { const t = document.getElementById('toc').getBoundingClientRect(), on = [...document.querySelectorAll('#toc a.on')]; return t.top > 60 && t.top < 140 && on.length === 1 && on[0].hash === '#faq'; }, { timeout: 4000 }).then(() => true, () => false), n + 'stays in view and lights the part being read'); await shut(p);
    },
    /* 4. questions */
    async () => {
      const p = await open('/faq', 390), n = 'questions: '; ok(await p.$$eval('.qs details', a => a.length > 10 && a.every(d => !d.open && d.querySelector('summary h3') && d.querySelector('div').textContent.trim().length > 20)), n + 'all there, all closed, all with an answer'); await p.click('.qs summary'); ok(await p.$eval('.qs details div', e => e.checkVisibility() && e.offsetHeight > 20), n + 'opens on a tap');
      const id = await p.$$eval('.qs details', a => { a[6].id = a[6].id || 'q-test'; return a[6].id; }); await p.evaluate(i => { location.hash = i; }, id); await wait(150); ok(await p.evaluate(i => document.getElementById(i).open, id), n + 'a link to one question opens it'); await shut(p);
    },
    /* 5. tools */
    async () => {
      const p = await open('/vinted-fees', 390), t = () => p.evaluate(() => ['fc-fee', 'fc-total', 'fc-pct', 'fc-seller'].map(i => document.getElementById(i).textContent).join(' ')); ok(await t() === '\u20ac1.70 \u20ac21.70 8.5% \u20ac20.00', 'fee calculator: ' + await t()); await p.$eval('#fc-price', e => { e.value = '50'; e.dispatchEvent(new Event('input', { bubbles: true })); }); ok(await t() === '\u20ac3.20 \u20ac53.20 6.4% \u20ac50.00', 'fee calculator at 50: ' + await t()); await shut(p);
    },
    async () => {
      const p = await open('/vinted-bot-comparison', 390), seen = () => p.$$eval('.ct-duel thead th[data-t]', a => a.filter(e => e.offsetWidth).map(e => e.textContent.trim().split(' (')[0]).join()); ok(await seen() === 'Souk' && !await p.$eval('.ct-full', e => e.offsetHeight), 'comparison on a phone: one tool next to SNYPD'); await p.select('#duel-pick', '9'); ok(await seen() === 'Resell Vault', 'comparison on a phone: another tool after choosing: ' + await seen()); await shut(p);
      const q = await open('/vinted-bot-comparison', 1440); ok(await q.evaluate(() => !document.querySelector('.ct-duel').offsetHeight && document.querySelectorAll('.ct-full tbody tr').length > 20), 'comparison on a computer: the whole table'); await shut(q);
    },
    /* 6. the picture */
    ...[390, 1440].map(w => async () => {
      const p = await open('/vinted-bot', w, 1100), r = await p.evaluate(() => { const c = document.getElementById('ln'), x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data, a = document.querySelector('.al').getBoundingClientRect(), b = c.getBoundingClientRect(), q = c.width / b.width; let top = 1e9, at = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 120) { const y = (i / 4 / c.width) | 0; if (y < top) { top = y; at = (i / 4) % c.width; } } const X = b.left + at / q; return { top: top / q, under: X > a.left && X < a.right, img: document.querySelector('.al img').naturalWidth }; });
      ok(r.top < 20 && r.under && r.img > 0, 'picture at ' + w + ': the tallest find stands under its alert ' + JSON.stringify(r)); await shut(p);
    }),
    /* 7. the search field at the end */
    ...[['nike  dunk low ', { hunt: 'nike dunk low' }], ['', { hunt: null }], ['https://www.vinted.co.uk/catalog?search_text=nike%20tech&brand_ids[]=53&size_ids[]=207&price_to=45&currency=GBP&order=newest_first', { hunt: 'nike tech', site: 'vinted.co.uk', max: '45', f: 'brand_ids:53;size_ids:207' }], ['https://www.vinted.fr/items/123-pull', { hunt: null, site: null }], ['x'.repeat(120), { hunt: 'x'.repeat(80) }]].map(([typed, want]) => async () => {
      const p = await open('/vinted-bot?utm_source=chatgpt.com&a=partner1', 390), n = 'search field, "' + typed.slice(0, 30) + '": '; await p.$eval('form.go input', (e, v) => { e.value = v; }, typed); await Promise.all([p.waitForNavigation({ timeout: 8000 }), p.$eval('form.go', e => e.requestSubmit())]);
      const u = new URL(p.url()), q = u.searchParams; ok(u.pathname === '/signup' && Object.entries(want).every(([k, v]) => q.get(k) === v), n + 'reaches sign-up as ' + u.search); ok(q.get('utm_source') === 'chatgpt.com' && q.get('a') === 'partner1' && q.get('from') === 'vinted-bot', n + 'keeps where the visitor came from: ' + u.search); await shut(p);
    }),
    async () => { const p = await open('/fr/bot-vinted', 390); await p.$eval('form.go input', e => { e.value = 'pull'; }); await Promise.all([p.waitForNavigation({ timeout: 8000 }), p.$eval('form.go', e => e.requestSubmit())]); ok(new URL(p.url()).searchParams.get('lang') === 'fr', 'search field on a French page opens the French sign-up: ' + p.url()); await shut(p); },
    /* 8. phone menu */
    async () => {
      const p = await open('/vinted-bot', 390), n = 'phone menu: '; ok(await p.$eval('.pm', e => e.hidden), n + 'closed at first'); await p.click('.mb');
      const a = await p.$$eval('.pm a', x => x.map(e => { const b = e.getBoundingClientRect(); return [e.textContent, e.getAttribute('href'), b.height >= 44 && b.left >= 0 && b.right <= document.documentElement.clientWidth && b.bottom <= 844 && e.checkVisibility()]; }));
      ok(a.length === 5 && a.every(x => x[2]) && a.some(x => x[1].startsWith('/plans')) && a[4][0] === 'Log in' && a[4][1].startsWith('/login'), n + 'four links and log in, all in sight: ' + JSON.stringify(a)); await p.keyboard.press('Escape'); ok(await p.$eval('.pm', e => e.hidden), n + 'closes with Escape'); await p.click('.mb'); await p.touchscreen.tap(200, 700); ok(await p.$eval('.pm', e => e.hidden), n + 'closes on a tap elsewhere'); await shut(p);
      const q = await open('/vinted-bot', 1440); ok(await q.$eval('.mb', e => !e.checkVisibility()), n + 'not on a computer'); await shut(q);
    },
    /* 9. language list */
    async () => {
      const p = await open('/vinted-bot', 390), n = 'languages: '; await p.click('.lg-lang summary'); ok(await p.$$eval('.lg-lang div a', a => a.length === 7 && a.every(e => { const b = e.getBoundingClientRect(); return b.height >= 44 && b.right <= document.documentElement.clientWidth && b.left >= 0; })), n + 'seven, all on screen'); await p.keyboard.press('Escape'); ok(await p.$eval('.lg-lang', e => !e.open), n + 'closes with Escape'); await shut(p);
    },
  ];
  /* eight at a time, so the computer stays usable */
  let k = 0; await Promise.all(Array.from({ length: 8 }, async () => { while (k < jobs.length) { const j = jobs[k++]; await j().catch(e => bad.push('stopped: ' + e.message.split('\n')[0])); } }));
  for (const c of browser.browserContexts()) if (c !== browser.defaultBrowserContext()) await c.close(); return [passed, bad];
}
const J = '/assets/read.js', C = '/assets/read.css', BREAKS = [
  ['contents never fold', J, 'toc.open = wide.matches', 'toc.open = true'], ['part being read not lit', J, "a.classList.toggle('on', i === k)", 'void 0'], ['question link does not open', J, 'd.open = true; d.scrollIntoView();', ''], ['pasted link loses its filters', J, "if (L.f) q.set('f', L.f);", ''],
  ['words cut wrongly', J, 'v.slice(0, 80)', 'v'], ['source lost', J, 'a.click()', 'location.href = a.href'], ['picture not drawn', J, 'COMET.lane(c,', '(() => {})(c,'], ['log in missing', C, '.top .logo{', '.top .login{display:none}.top .logo{'], ['phone menu without log in', '/assets/comet.js', "[...nav.children, bar.querySelector('.login')]", '[...nav.children]'], ['text too small', C, '.lg-doc p,.lg-doc li{font-size:18px', '.lg-doc p,.lg-doc li{font-size:13px'],
  ['tool choice hidden', C, '.ct-duel [data-t].on{display:table-cell}', ''], ['buttons too low', C, 'min-height:52px;padding:10px 22px', 'min-height:30px;padding:0 22px'], ['page too wide', C, '.lg-doc{min-width:0', '.lg-doc{min-width:600px'], ['language list off screen', C, '.lg-lang>div{position:absolute;right:-8px', '.lg-lang>div{position:absolute;left:70px;right:auto'],
];
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + server.address().port, browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] }); let code = 0;
  const faults = process.argv[2] === 'breaks', half = Number(process.argv[3]) || 0, todo = BREAKS.filter((b, i) => !half || i % 2 === half - 1); /* "breaks 1" and "breaks 2" can run side by side */
  const [n, bad] = await suite(browser, base, faults); console.log(bad.length ? 'FAIL' : 'PASS', n + ' reading page checks'); bad.slice(0, 40).forEach(b => console.log('  FAIL', b)); code = bad.length ? 1 : 0;
  if (faults && !code) { let hit = 0; for (const b of todo) { breaks = [b.slice(1)]; const [, f] = await suite(browser, base, true); if (f.length) hit++; else console.log('  NOT NOTICED', b[0]); } console.log(hit + ' of ' + todo.length + ' deliberate faults noticed'); code = hit === todo.length ? 0 : 1; }
  await browser.close(); server.close(); process.exit(code);
})();
