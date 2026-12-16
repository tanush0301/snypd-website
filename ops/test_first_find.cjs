/*
 * First find on a cold start (16 Dec 2026): the first /feed/wait answer reloads the feed when the server held it
 * (a find arrived after the page asked); an immediate first answer (an older marker) stays a starting point.
 *   node ops/test_first_find.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
 * The REAL dashboard.html in headless Chrome with ops/qa_mock.js. DASHBOARD_FILE = another copy (deliberate breaks).
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const DASH = process.env.DASHBOARD_FILE || path.join(root, 'dashboard.html');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const swap = html => html.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2[^"]*"><\/script>/, '<script src="/__stock_engine.js"></script><script src="/__qa_mock.js"></script>');
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = (body, type) => { res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
  try {
    if (p === '/__qa_mock.js') return send(fs.readFileSync(path.join(root, 'ops/qa_mock.js')), 'application/javascript');
    if (p === '/__stock_engine.js') return send(fs.readFileSync(path.join(root, 'ops/stock_engine.js')), 'application/javascript');
    if (p === '/dashboard.html') return send(swap(fs.readFileSync(DASH, 'utf8')), 'text/html; charset=utf-8');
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
  async function open(q) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    await page.waitForFunction(() => (window.__fwRequests || []).length >= 1, { timeout: 20000 });
    return page;
  }
  // a find is saved and the server-side marker moves, as the scraper does
  const arrive = page => page.evaluate(() => {
    const DB = window.__qaDB, uid = (DB.users[0] || {}).id;
    window.__seq = (window.__seq || 0);
    const t = Date.now() - 1000, id = 7000 + (window.__seq++);
    const tpl = {};
    // the feed only shows rows stamped for an active search (same signature as ops/qa_mock.js ?broad=1)
    const hunt = DB.user_searches.find(x => x.is_active) || DB.user_searches[0];
    const u = new URL(hunt.vinted_url);
    const pairs = Array.from(u.searchParams).filter(x => ['page', 'per_page', 'order', 'time', 'search_id'].indexOf(x[0]) < 0 && x[1]).sort();
    const sig = JSON.stringify([u.hostname.toLowerCase(), u.pathname.replace(/\/+$/, '') || '/', pairs]);
    DB.current_ads.push(Object.assign({}, tpl, {
      'item_box->snypd_filter_contract->>version': '1',
      listing_id: id, user_id: tpl.user_id || uid, title: 'Fresh arrival ' + id,
      price: { amount: 30, currency_code: 'EUR' }, total_item_price: { amount: 32.2, currency_code: 'EUR' },
      brand_title: 'Nike', size_title: 'M', url: 'https://www.vinted.be/items/' + id, status: 'Very good',
      content_source: 'search', image_url: '', item_box: { snypd_filter_contract: { version: 1, search: sig } }, is_visible: true, promoted: false,
      favourite_count: 0, view_count: 0, is_suspicious: false,
      fetched_at: new Date(t).toISOString(), created_at: new Date(t).toISOString(),
      uploaded_ts: Math.floor(t / 1000), uploaded_at_ts: new Date(t).toISOString() }));
    window.__feedTick = Date.now();
  });
  const state = page => page.evaluate(() => ({
    reqs: (window.__fwRequests || []).length,
    sinces: (window.__fwRequests || []).map(r => r.since),
    loads: window.__feedWaitLoads || 0,
    fresh: Array.from(document.querySelectorAll('#list .card .t')).filter(e => /Fresh arrival/.test(e.textContent)).length,
    cards: document.querySelectorAll('#list .card').length,
  }));
  const freshShown = (page, n, ms) => page.waitForFunction(n => Array.from(document.querySelectorAll('#list .card .t')).filter(e => /Fresh arrival/.test(e.textContent)).length === n, { timeout: ms }, n);

  // 1. Cold start, empty feed: the server holds the first request; the first find shows at once.
  let p = await open('feed=empty&fwh=25000');
  await wait(3000);
  let s = await state(p);
  ok(s.reqs === 1 && s.sinces[0] === 0, 'one held request since 0, got ' + s.reqs);
  ok(s.cards === 0 && s.loads === 0, 'empty feed, no reload yet');
  let t0 = Date.now();
  await arrive(p);
  await freshShown(p, 1, 6000);
  let took = Date.now() - t0;
  s = await state(p);
  ok(took < 3000, 'first find shown fast on a cold start: ' + took + ' ms');
  ok(s.loads === 1, 'exactly one reload from the first answer, got ' + s.loads);
  await wait(2500);
  s = await state(p);
  ok(s.loads === 1, 'no repeat reload for the same marker');
  ok(s.reqs === 2 && s.sinces[1] > 0, 'the next request waits from that marker');
  // the second find still works, with the 5 s gap respected
  await wait(3000);
  await arrive(p);
  await freshShown(p, 2, 6000);
  s = await state(p);
  ok(s.loads === 2, 'second find: second reload, got ' + s.loads);

  // 2. Cold start with listings already in the feed.
  p = await open('broad=1&fwh=25000');
  await p.waitForFunction(() => document.querySelectorAll('#list .card').length > 0, { timeout: 20000 });
  await wait(3000);
  s = await state(p);
  ok(s.loads === 0 && s.fresh === 0, 'feed with listings: no reload before a find');
  t0 = Date.now();
  await arrive(p);
  await freshShown(p, 1, 6000);
  took = Date.now() - t0;
  s = await state(p);
  ok(took < 3000 && s.loads === 1, 'feed with listings: first find fast, one reload (' + took + ' ms, loads ' + s.loads + ')');

  // 3. A marker older than the page: the first answer comes at once and is only a starting point.
  p = await open('broad=1&fwt=old&fwh=25000');
  await p.waitForFunction(() => document.querySelectorAll('#list .card').length > 0, { timeout: 20000 });
  await wait(3000);
  s = await state(p);
  ok(s.loads === 0, 'old marker: no reload at start, got ' + s.loads);
  ok(s.reqs === 2 && s.sinces[1] > 0, 'old marker: then waits from it (requests ' + s.reqs + ')');
  await arrive(p);
  await freshShown(p, 1, 6000);
  s = await state(p);
  ok(s.loads === 1, 'old marker: the next find reloads once');

  // 4. No find while the first request is held: unchanged answer, then a find reloads as before.
  p = await open('feed=empty');
  await wait(3500);
  s = await state(p);
  ok(s.reqs >= 2 && s.loads === 0, 'no find: requests go on, no reload (requests ' + s.reqs + ')');
  await arrive(p);
  await freshShown(p, 1, 6000);
  s = await state(p);
  ok(s.loads === 1, 'later find: one reload');

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('first find: ' + passed + ' checks passed');
  process.exit(0);
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
