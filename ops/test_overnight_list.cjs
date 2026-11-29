/*
 * Browser test for the overnight list (29 Nov 2026): the REAL dashboard.html in headless Chrome, ops/qa_mock.js
 * standing in for Supabase and api.snypd.store (/api/v1/overnight: ?on=N | 0 | error | bad | html). The page asks
 * for the list only when the link carries ?mode=quiet (the morning summary's link). Each case = own browser context.
 *   node ops/test_overnight_list.cjs              (needs Google Chrome at CHROME_PATH or the default Windows path)
 *   SHOTS=<dir> node ops/test_overnight_list.cjs  also writes screenshots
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
const swap = html => html.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2[^"]*"><\/script>/, '<script src="/__stock_engine.js"></script><script src="/__qa_mock.js"></script>');
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = (body, type) => { res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
  try {
    if (p === '/__qa_mock.js') return send(fs.readFileSync(path.join(root, 'ops/qa_mock.js')), 'application/javascript');
    if (p === '/__stock_engine.js') return send(fs.readFileSync(path.join(root, 'ops/stock_engine.js')), 'application/javascript');
    if (p === '/dashboard.html') return send(swap(fs.readFileSync(path.join(root, 'dashboard.html'), 'utf8')), 'text/html; charset=utf-8');
    const f = path.join(root, p); if (!f.startsWith(root) || p.startsWith('/ops/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nope'); }
    send(fs.readFileSync(f), MIME[path.extname(f)] || 'application/octet-stream');
  } catch (e) { res.writeHead(500); res.end(String(e)); }
});
let passed = 0;
const ok = (c, m) => { assert(c, m); passed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  const PHONE = { width: 390, height: 844, isMobile: true, hasTouch: true };
  async function open(q, vp, needRequest) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp || { width: 1280, height: 900 });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    if (needRequest !== false) await page.waitForFunction(() => (window.__onRequests || []).length >= 1, { timeout: 15000 });
    else await wait(4000);
    await wait(800);
    return page;
  }
  const state = p => p.evaluate(() => {
    const box = document.getElementById('overnight');
    const shown = !!box && box.style.display !== 'none' && box.offsetParent !== null;
    const cards = Array.from(document.querySelectorAll('#overnight-list .card'));
    return {
      shown, n: cards.length,
      titles: cards.map(c => (c.querySelector('.t') || {}).textContent || ''),
      prices: cards.map(c => (c.querySelector('.p') || {}).textContent || ''),
      links: cards.map(c => (c.querySelector('a.card-link') || {}).href || ''),
      rels: cards.map(c => (c.querySelector('a.card-link') || {}).rel || ''),
      claim: cards.filter(c => /claim|bought/i.test(c.textContent)).length,
      sub: (document.getElementById('overnight-sub') || {}).textContent || '',
      title: (document.getElementById('overnight-title') || {}).textContent || '',
      search: location.search,
      requests: (window.__onRequests || []).length,
      auth: ((window.__onRequests || [])[0] || {}).auth || null,
      xss: !!window.__xss,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      feedCards: document.querySelectorAll('#list .card').length,
      top: box ? Math.round(box.getBoundingClientRect().top + window.scrollY) : -1,
      listTop: Math.round(document.getElementById('list').getBoundingClientRect().top + window.scrollY),
    };
  });
  const shot = async (p, name) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, name + '.png') }); } };

  // 1. the morning link, desktop
  let p = await open('src=push&mode=quiet');
  let s = await state(p);
  ok(s.shown, 'block shown for mode=quiet');
  ok(s.n === 3, 'three finds shown, got ' + s.n);
  ok(s.titles[0] === 'Night jacket 1', 'server order kept (best first)');
  ok(s.prices[0] === '11.00 EUR', 'price text shown as sent');
  ok(s.links.every(l => /^https:\/\/www\.vinted\.fr\/items\/70\d\d-night-jacket$/.test(l)), 'every card opens the Vinted listing: ' + s.links[0]);
  ok(s.rels.every(r => /noopener/.test(r)), 'links are noopener');
  ok(s.claim === 0, 'no Claim button on overnight cards');
  ok(/quiet hours/i.test(s.title), 'heading names the quiet hours');
  ok(/may already be sold/i.test(s.sub), 'says some may be sold');
  ok(s.requests === 1, 'one request');
  ok(/^Bearer .+/.test(s.auth || ''), 'request is signed in');
  ok(!/mode=/.test(s.search), 'mode removed from the address: ' + s.search);
  ok(/src=push/.test(s.search), 'other parameters kept');
  ok(s.top >= 0 && s.top < s.listTop, 'block sits above the feed');
  ok(!s.overflow, 'no sideways scroll (desktop)');
  await shot(p, 'overnight-desktop');
  // Hide
  await p.click('#overnight-hide');
  await wait(200);
  s = await state(p);
  ok(!s.shown, 'Hide closes the block');
  // a reload after the tap does not ask again (parameter is gone)
  await p.reload({ waitUntil: 'domcontentloaded' });
  await wait(4000);
  s = await state(p);
  ok(!s.shown && s.requests === 0, 'reload: no block, no request');
  await p.close();

  // 2. phone
  p = await open('src=push&mode=quiet', PHONE);
  s = await state(p);
  ok(s.shown && s.n === 3, 'phone: block shown with three finds');
  ok(!s.overflow, 'phone: no sideways scroll');
  await shot(p, 'overnight-phone');
  await p.close();

  // 3. no parameter = no request, no block
  p = await open('src=push', null, false);
  s = await state(p);
  ok(!s.shown, 'no block without mode=quiet');
  ok(s.requests === 0, 'no request without mode=quiet');
  await p.close();

  // 4. another mode value = nothing
  p = await open('src=push&mode=calm', null, false);
  s = await state(p);
  ok(!s.shown && s.requests === 0, 'mode=calm: no block, no request');
  ok(/mode=calm/.test(s.search), 'mode=calm left in the address');
  await p.close();

  // 5. nothing kept: plain sentence, no cards
  p = await open('src=push&mode=quiet&on=0');
  s = await state(p);
  ok(s.shown && s.n === 0, 'empty list: block shown without cards');
  ok(/no longer listed here/i.test(s.sub), 'empty list: says so');
  await shot(p, 'overnight-empty');
  await p.close();

  // 6. server error: hidden
  p = await open('src=push&mode=quiet&on=error');
  s = await state(p);
  ok(!s.shown, 'error: block hidden');
  ok(!/mode=/.test(s.search), 'error: parameter still removed');
  await p.close();

  // 7. malformed items: only the good one, never a non-Vinted link
  p = await open('src=push&mode=quiet&on=bad');
  s = await state(p);
  ok(s.shown && s.n === 1, 'bad items: one card, got ' + s.n);
  ok(s.links[0] === 'https://www.vinted.fr/items/7001-night-jacket', 'bad items: the good link');
  await p.close();

  // 8. markup in a title is shown as text
  p = await open('src=push&mode=quiet&on=html');
  s = await state(p);
  ok(s.n === 1 && !s.xss, 'markup in a title does not run');
  ok(/<img/.test(s.titles[0]), 'markup shown as text');
  await p.close();

  // 9. cap at 50
  p = await open('src=push&mode=quiet&on=80');
  s = await state(p);
  ok(s.n === 50, 'at most 50 cards, got ' + s.n);
  await p.close();

  // 10. empty feed + overnight list together
  p = await open('src=push&mode=quiet&feed=empty', PHONE);
  s = await state(p);
  ok(s.shown && s.n === 3 && s.feedCards === 0, 'empty feed: overnight finds still shown');
  ok(!s.overflow, 'empty feed: no sideways scroll');
  await p.close();

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('overnight list: ' + passed + ' checks passed');
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
