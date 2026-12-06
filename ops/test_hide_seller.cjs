/*
 * Browser test for hidden sellers (5 Dec 2026): the REAL dashboard.html in headless Chrome, ops/qa_mock.js standing
 * in for Supabase and api.snypd.store (/api/v1/blocked-sellers: ?hid=<id,id> | ?sb=error | readerror | limit;
 * ?sellers=1 = 9 listings, seller 111 x4, 222 x2, 333 x1 with markup in its name, one malformed, one without).
 * Each case = own browser context.
 *   node ops/test_hide_seller.cjs              (needs Google Chrome at CHROME_PATH or the default Windows path)
 *   SHOTS=<dir> node ops/test_hide_seller.cjs  also writes screenshots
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
const QA = ['8000', '8001', '8002', '8003', '8004', '8005', '8006', '8007', '8008'];
const OF_111 = ['8000', '8002', '8004', '8008'];
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  const PHONE = { width: 390, height: 844, isMobile: true, hasTouch: true };
  async function open(q, vp, needList) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp || { width: 1280, height: 900 });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    if (needList !== false) await page.waitForFunction(() => (window.__sbRequests || []).length >= 1, { timeout: 15000 });
    await page.waitForFunction(() => document.querySelectorAll('#list .card[data-id]').length >= 1, { timeout: 15000 }).catch(() => {});
    await wait(1200);
    return page;
  }
  const state = p => p.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('#list .card[data-id]'));
    const btns = Array.from(document.querySelectorAll('#list .seller-hide'));
    const notice = document.getElementById('seller-notice');
    const reqs = window.__sbRequests || [];
    return {
      ids: cards.map(c => c.dataset.id),
      btnSellers: btns.map(b => b.dataset.seller),
      btnTexts: btns.map(b => b.textContent),
      btnDisabled: btns.map(b => b.disabled),
      btnIn: cards.filter(c => c.querySelector('.seller-hide')).map(c => c.dataset.id),
      notice: !!notice && notice.style.display !== 'none',
      noticeText: (document.getElementById('seller-notice-text') || {}).textContent || '',
      profRows: Array.from(document.querySelectorAll('#prof-sellers-list .prof-seller-row span')).map(s => s.textContent),
      profHtml: (document.getElementById('prof-sellers-list') || {}).innerHTML || '',
      profNote: (document.getElementById('prof-sellers-note') || {}).textContent || '',
      kinds: reqs.map(r => r.kind),
      last: reqs[reqs.length - 1] || null,
      auths: reqs.map(r => r.auth),
      xss: !!window.__xss,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });
  const hide = (p, id) => p.evaluate(i => document.querySelector('#list .card[data-id="' + i + '"] .seller-hide').click(), id);
  const shot = async (p, name) => {
    if (!SHOTS) return;
    fs.mkdirSync(SHOTS, { recursive: true });
    // Bring the part under test into view: the notice when it shows, else the first card with a Hide button.
    await p.evaluate(() => {
      const n = document.getElementById('seller-notice');
      const el = (n && n.style.display !== 'none') ? n : document.querySelector('#list .seller-hide');
      if (el) el.scrollIntoView({ block: 'center' });
    });
    await wait(300);
    await p.screenshot({ path: path.join(SHOTS, name + '.png') });
    await p.evaluate(() => window.scrollTo(0, 0));
  };
  const has = (s, ids) => ids.every(i => s.ids.includes(i));
  const none = (s, ids) => ids.every(i => !s.ids.includes(i));

  // 1. listings with sellers, desktop
  let p = await open('sellers=1');
  let s = await state(p);
  ok(has(s, QA), 'all nine seller listings shown: ' + s.ids.join(','));
  ok(s.btnSellers.length === 7, 'seven Hide buttons (malformed and missing seller get none), got ' + s.btnSellers.length);
  ok(s.btnIn.join() === ['8000', '8001', '8002', '8003', '8004', '8006', '8008'].join(), 'buttons on the right cards: ' + s.btnIn.join());
  ok(s.btnTexts.every(t => t === 'Hide this seller'), 'button wording');
  ok(s.kinds.join() === 'list', 'one list read at start: ' + s.kinds.join());
  ok(/^Bearer .+/.test(s.auths[0] || ''), 'list read is signed in');
  ok(!s.notice, 'no notice before a tap');
  ok(/No hidden sellers/.test(s.profNote) && s.profRows.length === 0, 'Profile: nothing hidden yet');
  ok(!s.xss, 'markup in a seller name does not run on the card');
  ok(!s.overflow, 'no sideways scroll (desktop)');
  await shot(p, 'seller-desktop');

  // hide seller 111
  await hide(p, '8000');
  await wait(600);
  s = await state(p);
  ok(none(s, OF_111), 'all four listings of the hidden seller are gone: ' + s.ids.join(','));
  ok(has(s, ['8001', '8003', '8005', '8006', '8007']), 'other listings stay');
  ok(s.last.kind === 'add' && s.last.body.seller_id === '111' && s.last.body.login === 'bulk_seller', 'hide request carries the seller: ' + JSON.stringify(s.last.body));
  ok(/^Bearer .+/.test(s.last.auth || ''), 'hide request is signed in');
  ok(s.notice && /hidden from your feed and alerts/i.test(s.noticeText), 'notice shown: ' + s.noticeText);
  ok(s.profRows.join() === 'bulk_seller', 'Profile lists the seller: ' + s.profRows.join());
  ok(/these sellers are left out/i.test(s.profNote), 'Profile note changes');
  await shot(p, 'seller-hidden');
  // a refresh must not bring them back
  await wait(22000);
  s = await state(p);
  ok(none(s, OF_111), 'still gone after a feed refresh');
  // Undo
  await p.evaluate(() => document.getElementById('seller-notice-undo').click());
  await wait(600);
  s = await state(p);
  ok(s.last.kind === 'remove' && s.last.body.seller_id === '111', 'Undo asks to show the seller again');
  ok(!s.notice, 'notice closes after Undo');
  ok(s.profRows.length === 0, 'Profile list empty after Undo');
  await p.waitForFunction(() => !!document.querySelector('#list .card[data-id="8000"]'), { timeout: 40000 });
  s = await state(p);
  ok(has(s, OF_111), 'listings return on the next refresh after Undo');
  await p.close();

  // 2. already hidden at start + Show again from Profile
  p = await open('sellers=1&hid=111');
  s = await state(p);
  ok(none(s, OF_111) && has(s, ['8001', '8006', '8007']), 'seller hidden earlier: listings absent from the start: ' + s.ids.join(','));
  ok(s.profRows.join() === 'seller_111', 'Profile lists it');
  ok(/data-seller-show="111"/.test(s.profHtml), 'Show again button present');
  await p.evaluate(() => document.querySelector('[data-seller-show="111"]').click());
  await wait(600);
  s = await state(p);
  ok(s.last.kind === 'remove' && s.last.body.seller_id === '111', 'Show again sends the request');
  ok(s.profRows.length === 0 && /No hidden sellers/.test(s.profNote), 'Profile empty again');
  await p.close();

  // 3. backend down: nothing changes, button can be tried again
  p = await open('sellers=1&sb=error');
  s = await state(p);
  ok(has(s, QA) && s.btnSellers.length === 7, 'backend down: feed and buttons as usual');
  await hide(p, '8000');
  await wait(600);
  s = await state(p);
  ok(has(s, QA), 'failed hide: no listing removed');
  ok(!s.notice, 'failed hide: no notice');
  ok(s.btnTexts[0] === 'Could not hide. Try again' && s.btnDisabled[0] === false, 'failed hide: button says so and works again: ' + s.btnTexts[0]);
  await p.close();

  // 4. limit reached
  p = await open('sellers=1&sb=limit');
  await hide(p, '8001');
  await wait(600);
  s = await state(p);
  ok(has(s, QA) && !s.notice, 'limit: nothing removed, no notice');
  await p.close();

  // 5. list read fails, hiding still works
  p = await open('sellers=1&sb=readerror');
  s = await state(p);
  ok(has(s, QA), 'list read failed: every listing shown');
  await hide(p, '8001');
  await wait(600);
  s = await state(p);
  ok(none(s, ['8001', '8006']) && has(s, OF_111), 'hide works after a failed list read');
  await p.close();

  // 6. markup in a seller name
  p = await open('sellers=1');
  await hide(p, '8003');
  await wait(600);
  s = await state(p);
  ok(none(s, ['8003']), 'seller with markup in the name hidden');
  ok(!s.xss, 'markup in a seller name does not run in Profile');
  ok(s.profRows.length === 1 && /<img/.test(s.profRows[0]), 'name shown as text: ' + s.profRows[0]);
  await p.close();

  // 7. phone
  p = await open('sellers=1', PHONE);
  s = await state(p);
  ok(s.btnSellers.length === 7, 'phone: buttons shown');
  ok(!s.overflow, 'phone: no sideways scroll');
  await shot(p, 'seller-phone');
  await hide(p, '8000');
  await wait(600);
  s = await state(p);
  ok(s.notice && !s.overflow, 'phone: notice shown without sideways scroll');
  await shot(p, 'seller-phone-hidden');
  await p.close();

  // 7b. a tap on a card far down the page: the notice must be on screen, below the header
  for (const vp of [PHONE, { width: 1280, height: 900 }]) {
    p = await open('sellers=1&broad=1', vp);
    await p.evaluate(() => { const b = document.querySelector('#list .card[data-id="8006"] .seller-hide'); b.scrollIntoView({ block: 'center' }); });
    await wait(300);
    const scrolled = await p.evaluate(() => window.scrollY || document.documentElement.scrollTop);
    await hide(p, '8006');
    await wait(600);
    const pos = await p.evaluate(() => {
      const n = document.getElementById('seller-notice');
      const r = n.getBoundingClientRect();
      const mid = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), h: window.innerHeight, shown: n.style.display !== 'none',
        onTop: !!mid && (mid === n || n.contains(mid)), y: window.scrollY || document.documentElement.scrollTop };
    });
    ok(scrolled > 400, vp.width + ' px: the page was scrolled down (' + scrolled + ')');
    ok(pos.shown && pos.top >= 0 && pos.bottom <= pos.h, vp.width + ' px: notice inside the screen after a tap far down: ' + JSON.stringify(pos));
    ok(pos.onTop, vp.width + ' px: notice not covered by the header or another bar: ' + JSON.stringify(pos));
    await shot(p, 'seller-far-' + vp.width);
    await p.close();
  }

  // 8. listings without seller data (today's rows): no button, nothing breaks
  p = await open('pr=1');
  s = await state(p);
  ok(s.ids.length >= 1 && s.btnSellers.length === 0, 'rows without a seller: no Hide button');
  ok(s.kinds.join() === 'list', 'still one list read');
  await p.close();

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('hide seller: ' + passed + ' checks passed');
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
