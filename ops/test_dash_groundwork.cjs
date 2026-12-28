/*
 * Groundwork for the new dashboard, on the REAL dashboard.html (27 Dec 2026, website outreach/83 step 1):
 *   1. a purchase keeps how far it was under (or over) the usual price
 *   2. assets/screen-report.js tells our server about faults, without anything personal
 *   node ops/test_dash_groundwork.cjs            the checks
 *   node ops/test_dash_groundwork.cjs breaks     deliberate breaks, in memory only: no file is ever changed
 * Needs Google Chrome (CHROME_PATH or the default Windows path). No production request.
 */
'use strict';
const fs = require('node:fs'), http = require('node:http'), path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const PAGE = read('dashboard.html'), SCREEN = read('assets/screen-report.js');
const wait = ms => new Promise(r => setTimeout(r, ms));
const swap = html => html.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2[^"]*"><\/script>/, '<script src="/__stock_engine.js"></script><script src="/__qa_mock.js"></script>');
const LONE = '<!doctype html><meta charset="utf-8"><title>x</title><script src="/assets/screen-report.js"></script><p>only the reporter</p>';
const UID = '11111111-2222-3333-4444-555555555555';

function serve(pageHtml, screenJs) {
  const s = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const send = (body, type) => { res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
    try {
      if (p === '/__qa_mock.js') return send(read('ops/qa_mock.js'), 'application/javascript');
      if (p === '/__stock_engine.js') return send(read('ops/stock_engine.js'), 'application/javascript');
      if (p === '/__boom.js') return send('setTimeout(function () { throw new TypeError("no field 1234567 in \\"secret words\\" for a.b@mail.com"); }, 0); Promise.reject(new Error("late answer"));', 'application/javascript');
      if (p === '/assets/screen-report.js') return send(screenJs, 'application/javascript');
      if (p === '/dashboard.html') return send(swap(pageHtml), 'text/html; charset=utf-8');
      if (p === '/dashboard-next' || p === '/dashboard') return send(LONE, 'text/html; charset=utf-8');
      const f = path.join(root, p);
      if (!f.startsWith(root) || p.startsWith('/ops/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nope'); }
      send(fs.readFileSync(f), MIME[path.extname(f)] || 'application/octet-stream');
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  });
  return new Promise(r => s.listen(0, '127.0.0.1', () => r(s)));
}

/* Runs in the page before anything else: a sign-in, a recorder for our reports, and prices for the purchase cases. */
function prepare(o) {
  if (o.signedIn) localStorage.setItem('sb-test-auth-token', JSON.stringify({ access_token: 'tok-1', user: { id: o.uid, email: 'qa@example.com', created_at: '2026-01-01T00:00:00Z' } }));
  window.__sent = []; window.__said = 0;
  if (o.fast) { const st = window.setTimeout.bind(window); window.setTimeout = (f, ms) => st(f, (ms || 0) / 10); }   // 15 seconds become 1.5
  const say = console.error; console.error = function () { window.__said++; return say.apply(console, arguments); };
  if (o.hidden) Object.defineProperty(document, 'hidden', { configurable: true, get: () => window.__shown !== true });
  const wrap = fn => function (url, opts) {
    if (String(url).indexOf('/api/v1/screen-report') === -1) return fn.call(window, url, opts);
    window.__sent.push({ url: String(url), method: opts.method, auth: opts.headers.Authorization, keep: opts.keepalive, cookies: opts.credentials, raw: opts.body, body: JSON.parse(opts.body) });
    return o.fail ? Promise.reject(new Error('no network')) : Promise.resolve(new Response('{"ok":true}'));
  };
  let cur = wrap(window.fetch.bind(window));
  Object.defineProperty(window, 'fetch', { configurable: true, get: () => cur, set: f => { cur = wrap(f); } });
  let db; Object.defineProperty(window, '__qaDB', { configurable: true, get: () => db, set: v => {
    db = v; const row = i => v.current_ads.find(r => r.listing_id === i);
    if (!row(7001)) return;
    row(7004).item_box.snypd_price.m = 3000;                    // 45.00 against a usual 30.00: over it
    Object.assign(row(7003).item_box.snypd_price, { m: 2000, n: 29 });   // too few finds behind the price
    row(7007).item_box.snypd_price.m = '3000';                  // not a number
    row(7000).item_box.snypd_price.m = 0;
  } });
}

async function suite(browser, pageHtml, screenJs) {
  const server = await serve(pageHtml, screenJs), base = 'http://127.0.0.1:' + server.address().port, out = [], errs = [];
  const t = (name, ok) => out.push([name, !!ok]);
  async function open(url, o) {
    const ctx = await browser.createBrowserContext(), page = await ctx.newPage();
    await page.setViewport({ width: 390, height: 844 });
    await page.setRequestInterception(true);
    page.on('request', r => (r.url().startsWith(base) || r.url().startsWith('data:') ? r.continue() : r.abort()));
    page.on('pageerror', e => errs.push(url + ': ' + e.message));
    await page.evaluateOnNewDocument(prepare, Object.assign({ signedIn: true, uid: UID }, o));
    await page.goto(base + url, { waitUntil: 'domcontentloaded' });
    return { page, end: () => ctx.close() };
  }
  const sent = p => p.evaluate(() => window.__sent);
  const until = async (p, n, ms) => { const e = Date.now() + ms; while (Date.now() < e && (await sent(p)).length < n) await wait(100); return sent(p); };
  const leave = p => p.evaluate(() => window.dispatchEvent(new Event('pagehide')));

  const purchases = async () => {
    const { page, end } = await open('/dashboard.html?plan=elite&pr=1');
    await page.waitForSelector('.claim-btn[data-listing="7001"]', { timeout: 15000 });
    const buy = async id => {
      await page.$eval(`.claim-btn[data-listing="${id}"]`, b => b.click()); await wait(700);
      const r = await page.evaluate(i => { const c = window.__qaDB.user_claims.find(x => x.listing_id === i); return c ? [c.bought_price_cents, c.under_market_cents, c.status] : null; }, id);
      await page.$eval('#claim-receipt-done', b => b.click()); await wait(250); return JSON.stringify(r);
    };
    t('bought at 22, usual 30: 8 under', await buy(7001) === '[2200,800,"holding"]');
    t('bought at 45, usual 30: 15 over', await buy(7004) === '[4500,-1500,"holding"]');
    t('usual price from fewer than 30 finds: not known', await buy(7003) === '[800,null,"holding"]');
    t('no usual price on the find: not known', await buy(7002) === '[1400,null,"holding"]');
    t('usual price of nothing: not known', await buy(7000) === '[1200,null,"holding"]');
    t('usual price that is not a number: not known', await buy(7007) === '[1800,null,"holding"]');
    await end();
  };
  const visit = async () => {
    const { page, end } = await open('/dashboard.html?plan=free&trial=1&sellers=1');
    let s = await until(page, 1, 12000); await wait(1500); s = await sent(page); const a = s[0] || { body: {} };
    // The stand-in for the server lacks two database functions, so this page has two real faults of its own from the start.
    t('faults while the page loads are in the first report', s.length === 1 && a.body.first === true && ['dashboard_boot RPC failed', 'dashboard_feed RPC failed'].every(x => a.body.faults.some(f => f.w.includes(x))));
    t('it says the page opened and how long the finds took', a.body.page === 'dashboard' && a.body.open === true && Number.isInteger(a.body.drawn) && a.body.drawn > 0 && a.body.drawn < 15000);
    t('sent the right way', a.url === 'https://api.snypd.store/api/v1/screen-report' && a.method === 'POST' && a.auth === 'Bearer tok-1' && a.keep === true && a.cookies === 'omit');
    const before = await page.evaluate(() => window.__said);
    await page.evaluate(() => { for (let i = 0; i < 3; i++) console.error('SNYPD: could not save claim', { code: '23505', message: 'Key (listing_id)=(998877)' }); console.error('someone else complains'); });
    const said = await page.evaluate(() => window.__said) - before;
    await page.evaluate(() => { const i = new Image(); i.src = '/no-such-photo.png'; document.body.appendChild(i); window.dispatchEvent(new ErrorEvent('error', { message: 'extension trouble', filename: 'chrome-extension://abc/x.js' })); });
    await wait(300); t('a fault is not sent at once, but gathered', (await sent(page)).length === 1);
    await leave(page); s = await sent(page); const b = s[1] || { body: { faults: [] } };
    t('leaving the page sends it: our text, its code, how often', JSON.stringify(b.body.faults) === '[{"w":"SNYPD: could not save claim","c":"23505","n":3}]');
    t('the visit is not counted twice, nor marked again', b.body.open === false && !('drawn' in b.body) && !('first' in b.body));
    t('the browser still shows every error', said === 4);
    await page.evaluate(() => { const x = document.createElement('script'); x.src = '/__boom.js'; document.body.appendChild(x); const y = document.createElement('script'); y.src = '/npm/@lib/lib-js@2?v=secret'; document.body.appendChild(y); });
    await wait(600); await leave(page); s = await sent(page); const c = ((s[2] || { body: { faults: [] } }).body.faults).map(f => f.w + '|' + f.c).sort();
    t('uncaught faults are seen, without the personal parts', c.includes('Fault: Uncaught TypeError: no field <n> in <text> for <mail>|TypeError'));
    t('a script that did not load is seen', c.some(x => /^Script did not load: \S+\/npm\/lib\/lib-js2\|$/.test(x)));
    t('a promise nobody caught is seen', c.includes('Fault, not caught: late answer|'));
    for (let i = 0; i < 4; i++) { await page.evaluate(n => { for (let k = 0; k < 12; k++) console.error('SNYPD: round ' + 'abcdefghijkl'[k] + 'xyzw'[n]); }, i); await leave(page); }
    s = await sent(page); t('at most 4 reports a visit, at most 8 faults in one', s.length === 4 && s[3].body.faults.length === 8);
    t('no account, mail or search word in any of them', !/qa@example|11111111-2222|secret|998877|1234567/.test(s.map(x => x.raw).join()));
    await end();
  };
  const small = async () => {
    const w = await open('/dashboard', { fast: true }), n = await open('/dashboard-next'), f = await open('/dashboard', { fail: true }), g = await open('/dashboard', { signedIn: false }), h = await open('/dashboard', { hidden: true });
    await n.page.evaluate(() => { window.SNYPD_SCREEN.drawn(); window.SNYPD_SCREEN.drawn(); }); await wait(400);
    const a = await sent(n.page); t('the new page reports under its own name, once', a.length === 1 && a[0].body.page === 'dashboard-next' && a[0].body.drawn >= 0);
    t('all is well: one report, four facts, no faults', a.length === 1 && JSON.stringify(Object.keys(a[0].body).sort()) === '["drawn","faults","open","page"]' && a[0].body.faults.length === 0);
    await n.page.evaluate(() => console.error('SNYPD: later trouble')); await leave(n.page); const a2 = await sent(n.page);
    t('a visit that turns bad later is marked then', a2.length === 2 && a2[1].body.first === true && a2[1].body.open === false);
    await f.page.evaluate(() => { window.SNYPD_SCREEN.drawn(); }); await wait(400); await f.page.evaluate(() => console.error('SNYPD: x')); await leave(f.page); await wait(300);
    t('a report that fails stays silent', (await sent(f.page)).length === 2 && (await f.page.evaluate(() => window.__said)) === 1);
    await g.page.evaluate(() => { window.SNYPD_SCREEN.drawn(); console.error('SNYPD: x'); }); await leave(g.page); await wait(200);
    t('not signed in: nothing is sent', (await sent(g.page)).length === 0);
    await h.page.evaluate(() => { window.SNYPD_SCREEN.drawn(); }); await wait(300); const b = await sent(h.page);
    t('opened in the background: counted, but no drawing time', b.length === 1 && b[0].body.open === true && !('drawn' in b[0].body));
    t('cleaning is the same as on the server', await w.page.evaluate(() => window.SNYPD_SCREEN.clean('SNYPD: failed for anna.b@mail.com at https://www.vinted.fr/catalog?search_text=secret "carhartt jacket" 11111111-2222-3333-4444-555555555555 1234567 caf\u00e9')) === 'SNYPD: failed for <mail> at <link> <text> <id> <n> caf?');
    const x = await open('/dashboard', { fast: true }); await wait(700); t('nothing drawn yet: nothing sent yet', (await sent(x.page)).length === 0); await x.end();
    const late = await until(w.page, 1, 4000); t('never drawn: still reported after 15 seconds, without a time', late.length === 1 && late[0].body.open === true && !('drawn' in late[0].body));
    await Promise.all([w, n, f, g, h].map(x => x.end()));
  };
  const guarded = fn => fn().catch(e => t('stopped early: ' + String(e.message).split('\n')[0], false));
  await Promise.all([guarded(purchases), guarded(visit), guarded(small)]);
  const own = errs.filter(e => !/no field 1234567|late answer/.test(e)); t('no error of our own on any page ' + own.join(' / '), own.length === 0);
  server.close(); return out;
}

const BREAKS = [
  ['p', '        under_market_cents: underCents,\n', ''], ['p', 'usual.m - boughtCents : null', 'boughtCents - usual.m : null'], ['p', 'usual.n >= 30)\n', 'usual.n >= 3)\n'],
  ['p', 'usual.m > 0 && Number.isInteger(usual.n)', 'Number.isInteger(usual.n)'], ['p', 'Number.isInteger(usual.m) && usual.m > 0', 'usual.m > 0'], ['p', '      if (window.SNYPD_SCREEN) window.SNYPD_SCREEN.drawn();', '      '],
  ['p', '<script src="/assets/screen-report.js"></script>\n', ''],
  ['s', 'return real.apply(console, arguments);', 'return;'], ['s', "if (/^SNYPD\\b/.test(first)) note", 'note'], ['s', 'if (sends >= MAX_SENDS || (told && !list.length)) return;', 'if (told && !list.length) return;'],
  ['s', 'if (kinds >= MAX_KINDS) return; ', ''], ['s', 'var t = token(); if (!t) return;', "var t = token() || 'none';"], ['s', '&& !away) body.drawn', ') body.drawn'], ['s', "window.addEventListener('pagehide', send);", ''],
  ['s', 'if (list.length && !bad)', 'if (list.length)'], ['s', ".replace(/@/g, '')", ''], ['s', 'GAP = 20000, LATE = 15000', 'GAP = 20000, LATE = 1500'], ['s', "if (e.filename.indexOf(location.origin + '/') !== 0) return;", ''], ['s', '.then(function () {}, function () {});', ';'], ['s', ".replace(/\\S+@\\S+/g, '<mail>')", ''],
  ['s', ".replace(/\"[^\"]*\"?/g, '<text>')", ''], ['s', "if (el && el.tagName === 'SCRIPT') {", 'if (false) {'], ['s', "? 'dashboard-next' : 'dashboard'", "? 'dashboard' : 'dashboard'"], ['s', '  plan();\n})();', '})();'],
  ['s', 'if (faults[k]) { faults[k].n++; }', 'if (faults[k]) { }'], ['s', 'if (!told) setTimeout(send, 0);', ''],
];

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  let code = 0;
  try {
    if (process.argv[2] !== 'breaks') {
      const r = await suite(browser, PAGE, SCREEN), bad = r.filter(x => !x[1]);
      console.log(`checks ${r.length - bad.length} of ${r.length}`); bad.forEach(x => console.log('  FAILED ' + x[0])); code = bad.length ? 1 : 0;
    } else {
      const miss = [], q = BREAKS.slice();
      await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) {
        const [w, a, b] = q.shift(), src = w === 'p' ? PAGE : SCREEN;
        if (src.split(a).length !== 2) { miss.push('text not found once: ' + a); continue; }
        const r = await suite(browser, w === 'p' ? PAGE.replace(a, () => b) : PAGE, w === 's' ? SCREEN.replace(a, () => b) : SCREEN);
        if (r.every(x => x[1])) miss.push(a.trim());
      } }));
      console.log(`deliberate breaks caught ${BREAKS.length - miss.length} of ${BREAKS.length}`); miss.forEach(x => console.log('  MISSED ' + x)); code = miss.length ? 1 : 0;
    }
  } finally { await browser.close(); }
  process.exit(code);
})();
