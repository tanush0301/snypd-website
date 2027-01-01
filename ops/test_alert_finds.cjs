/*
 * Browser test for the alert list (19 Dec 2026): the REAL dashboard.html in headless Chrome, ops/qa_mock.js
 * standing in for Supabase and api.snypd.store (/api/v1/alert-finds: ?af=N | 0 | error | bad | html). The page asks
 * for the list only when the link carries ?alert=<id> (the link of a push for 2+ finds). Each case = own context.
 *   node ops/test_alert_finds.cjs              (needs Google Chrome at CHROME_PATH or the default Windows path)
 *   SHOTS=<dir> node ops/test_alert_finds.cjs  also writes screenshots
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SHOTS = process.env.SHOTS || '';
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const swap = html => html.replace(/<script src="\/assets\/vendor\/supabase-js-2[^"]*"><\/script>/, '<script src="/__stock_engine.js"></script><script src="/__qa_mock.js"></script>');
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = (body, type) => { res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
  try {
    if (p === '/__qa_mock.js') return send(fs.readFileSync(path.join(root, 'ops/qa_mock.js')), 'application/javascript');
    if (p === '/__stock_engine.js') return send(fs.readFileSync(path.join(root, 'ops/stock_engine.js')), 'application/javascript');
    // DASHBOARD_FILE = a copy to test instead (deliberate-break runs never touch the real file)
    if (p === '/dashboard.html') return send(swap(fs.readFileSync(process.env.DASHBOARD_FILE || path.join(root, 'dashboard.html'), 'utf8')), 'text/html; charset=utf-8');
    const f = path.join(root, p); if (!f.startsWith(root) || p.startsWith('/ops/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nope'); }
    send(fs.readFileSync(f), MIME[path.extname(f)] || 'application/octet-stream');
  } catch (e) { res.writeHead(500); res.end(String(e)); }
});
let passed = 0;
const ok = (c, m) => { assert(c, m); passed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const ID = 'AbCd_1234-xyZ';
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  const PHONE = { width: 390, height: 844, isMobile: true, hasTouch: true };
  async function open(q, vp, needRequest, standalone) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp || { width: 1280, height: 900 });
    if (standalone) await page.evaluateOnNewDocument(() => { Object.defineProperty(navigator, 'standalone', { get: () => true }); });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    if (needRequest !== false) await page.waitForFunction(() => (window.__afRequests || []).length >= 1, { timeout: 15000 });
    else await wait(4000);
    await wait(800);
    return page;
  }
  const state = p => p.evaluate(() => {
    const box = document.getElementById('alert-finds');
    const shown = !!box && box.style.display !== 'none' && box.offsetParent !== null;
    const cards = Array.from(document.querySelectorAll('#alert-finds-list .card'));
    const night = document.getElementById('overnight');
    return {
      shown, n: cards.length,
      titles: cards.map(c => (c.querySelector('.t') || {}).textContent || ''),
      prices: cards.map(c => (c.querySelector('.p') || {}).textContent || ''),
      links: cards.map(c => (c.querySelector('a.card-link') || {}).href || ''),
      rels: cards.map(c => (c.querySelector('a.card-link') || {}).rel || ''),
      targets: cards.map(c => (c.querySelector('a.card-link') || {}).target || ''),
      metas: cards.map(c => (c.querySelector('.muted') || {}).textContent || ''),
      claim: cards.filter(c => /claim|bought/i.test(c.textContent)).length,
      sub: (document.getElementById('alert-finds-sub') || {}).textContent || '',
      title: (document.getElementById('alert-finds-title') || {}).textContent || '',
      search: location.search,
      requests: (window.__afRequests || []).length,
      reqId: ((window.__afRequests || [])[0] || {}).id || null,
      auth: ((window.__afRequests || [])[0] || {}).auth || null,
      nightShown: !!night && night.style.display !== 'none' && night.offsetParent !== null,
      nightRequests: (window.__onRequests || []).length,
      xss: !!window.__xss,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      feedCards: document.querySelectorAll('#list .card').length,
      top: box ? Math.round(box.getBoundingClientRect().top + window.scrollY) : -1,
      listTop: Math.round(document.getElementById('list').getBoundingClientRect().top + window.scrollY),
    };
  });
  const shot = async (p, name) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, name + '.png') }); } };

  // 1. the link of a grouped alert, desktop
  let p = await open('src=push&alert=' + ID);
  let s = await state(p);
  ok(s.shown, 'block shown for alert=<id>');
  ok(s.n === 3, 'three finds shown, got ' + s.n);
  ok(s.titles[0] === 'Alert bag 1' && s.titles[2] === 'Alert bag 3', 'server order kept');
  ok(s.prices[0] === '21.00 EUR', 'price text shown as sent');
  ok(s.links.every(l => /^https:\/\/www\.vinted\.fr\/items\/80\d\d-alert-bag$/.test(l)), 'every card opens the Vinted listing: ' + s.links[0]);
  ok(s.rels.every(r => /noopener/.test(r)), 'links are noopener');
  ok(s.targets.every(t => t === '_blank'), 'in a browser tab the links open a new tab');
  ok(s.metas.every(m => /Longchamp/.test(m) && /Good/.test(m)), 'brand and condition shown: ' + s.metas[0]);
  ok(s.metas.every(m => /\d+m ago/.test(m)), 'each card says how long ago the alert was sent: ' + s.metas[0]);
  ok(s.claim === 0, 'no Claim button on alert cards');
  ok(/from this alert/i.test(s.title), 'heading names the alert');
  ok(/may already be sold/i.test(s.sub), 'says some may be sold');
  ok(s.requests === 1, 'one request');
  ok(s.reqId === ID, 'request carries the id from the link: ' + s.reqId);
  ok(/^Bearer .+/.test(s.auth || ''), 'request is signed in');
  ok(!/alert=/.test(s.search), 'alert removed from the address: ' + s.search);
  ok(/src=push/.test(s.search), 'other parameters kept');
  ok(s.top >= 0 && s.top < s.listTop, 'block sits above the feed');
  ok(!s.nightShown && s.nightRequests === 0, 'the overnight block is not involved');
  ok(!s.overflow, 'no sideways scroll (desktop)');
  await shot(p, 'alert-finds-desktop');
  await p.click('#alert-finds-hide');
  await wait(200);
  s = await state(p);
  ok(!s.shown, 'Hide closes the block');
  await p.reload({ waitUntil: 'domcontentloaded' });
  await wait(4000);
  s = await state(p);
  ok(!s.shown && s.requests === 0, 'reload: no block, no request');
  await p.close();

  // 2. phone, as the Home Screen app: links stay in the same window (the tap that reaches the Vinted app on iPhone)
  p = await open('src=push&alert=' + ID, PHONE, true, true);
  s = await state(p);
  ok(s.shown && s.n === 3, 'phone: block shown with three finds');
  ok(s.targets.every(t => t === '_self'), 'Home Screen app: links open in the same window: ' + s.targets.join(','));
  ok(!s.overflow, 'phone: no sideways scroll');
  await shot(p, 'alert-finds-phone');
  await p.close();

  // 3. no parameter = no request, no block
  p = await open('src=push', null, false);
  s = await state(p);
  ok(!s.shown && s.requests === 0, 'no block and no request without alert=');
  await p.close();

  // 4. ids that cannot be ours: no request, parameter still removed
  for (const bad of ['short', 'x'.repeat(25), 'abc%3Adefgh1', 'abcd%2Fefgh1', '..%2F..%2Fetc12', 'abcdefg*hij']) {
    p = await open('src=push&alert=' + bad, null, false);
    s = await state(p);
    ok(!s.shown && s.requests === 0, 'bad id ' + bad + ': no block, no request');
    ok(!/alert=/.test(s.search), 'bad id ' + bad + ': parameter removed');
    await p.close();
  }

  // 5. nothing kept any more (older than a day): plain sentence, no cards
  p = await open('src=push&alert=' + ID + '&af=0');
  s = await state(p);
  ok(s.shown && s.n === 0, 'empty list: block shown without cards');
  ok(/no longer listed here/i.test(s.sub), 'empty list: says so');
  await shot(p, 'alert-finds-empty');
  await p.close();

  // 6. server error: hidden
  p = await open('src=push&alert=' + ID + '&af=error');
  s = await state(p);
  ok(!s.shown, 'error: block hidden');
  ok(!/alert=/.test(s.search), 'error: parameter still removed');
  await p.close();

  // 7. malformed items: only the good one, never a non-Vinted link
  p = await open('src=push&alert=' + ID + '&af=bad');
  s = await state(p);
  ok(s.shown && s.n === 1, 'bad items: one card, got ' + s.n);
  ok(s.links[0] === 'https://www.vinted.fr/items/8001-alert-bag', 'bad items: the good link');
  await p.close();

  // 8. markup in a title is shown as text
  p = await open('src=push&alert=' + ID + '&af=html');
  s = await state(p);
  ok(s.n === 1 && !s.xss, 'markup in a title does not run');
  ok(/<img/.test(s.titles[0]), 'markup shown as text');
  await p.close();

  // 9. a busy alert: every find of it, at most 50 (the server keeps that many)
  p = await open('src=push&alert=' + ID + '&af=16', PHONE);
  s = await state(p);
  ok(s.n === 16, 'all 16 cards, got ' + s.n);
  ok(!s.overflow, '16 cards: no sideways scroll');
  await p.close();
  p = await open('src=push&alert=' + ID + '&af=60');
  s = await state(p);
  ok(s.n === 50, 'at most 50 cards, got ' + s.n);
  await p.close();

  // 10. empty feed + alert list together
  p = await open('src=push&alert=' + ID + '&feed=empty', PHONE);
  s = await state(p);
  ok(s.shown && s.n === 3 && s.feedCards === 0, 'empty feed: alert finds still shown');
  ok(!s.overflow, 'empty feed: no sideways scroll');
  await p.close();

  // 11. the morning summary still works on its own
  p = await open('src=push&mode=quiet', null, false);
  s = await state(p);
  ok(s.nightShown && !s.shown && s.requests === 0, 'mode=quiet: overnight block only');
  await p.close();

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('alert finds: ' + passed + ' checks passed');
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
