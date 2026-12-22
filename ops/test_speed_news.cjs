/*
 * Browser test (22 Dec 2026): the news popup #speed-pop (who sees it, when it stays away, with or without the code)
 * and the live moment #first-check ("done" only when the new search was really answered). REAL dashboard.html.
 *   node ops/test_speed_news.cjs   (SHOT_DIR=<folder> also saves screenshots)
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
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
  async function run(name, q, lang, width, counts, extra) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport({ width, height: 900 });
    page.on('pageerror', e => errors.push(name + ': ' + e.message));
    await page.evaluateOnNewDocument((lang, counts) => {
      try { localStorage.setItem('snypd_ui_lang', lang); } catch (e) {}
      window.__hb = 0; window.__counts = counts;
      let inner = window.fetch;
      const wrapped = function (u, o) {
        if (/heartbeat/.test(String((u && u.url) || u)) && o && o.body) {
          window.__hb++;
          const now = Math.floor(Date.now() / 1000);
          return Promise.resolve(new Response(JSON.stringify(Object.assign({ status: 'ok', last_ok: now - 5, now }, window.__counts)), { status: 200, headers: { 'content-type': 'application/json' } }));
        }
        return inner.apply(window, arguments);
      };
      Object.defineProperty(window, 'fetch', { configurable: true, get: () => wrapped, set: f => { inner = f; } });
    }, lang, counts);
    if (extra) await page.evaluateOnNewDocument(extra);
    await page.goto(base + '/dashboard.html?speedpop=1&' + q, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__hb > 0, { timeout: 20000 });
    await wait(2500);
    return page;
  }
  const pop = page => page.evaluate(() => {
    const e = document.getElementById('speed-pop'), h = id => document.getElementById(id).getBoundingClientRect().height > 0, b = e.querySelector('.filter-sheet').getBoundingClientRect();
    return { shown: b.height > 0, title: document.getElementById('speed-pop-title').textContent.trim(), text: document.getElementById('speed-pop-text').textContent.trim(), code: h('speed-pop-offer'), plans: h('speed-pop-plans'),
      href: document.getElementById('speed-pop-plans').getAttribute('href'), fits: b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight + 1, locked: document.body.style.overflow === 'hidden', seen: !!localStorage.getItem('snypd_speed_pop_v1') };
  });
  const shot = async (page, name, id) => { if (!process.env.SHOT_DIR) return; await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await wait(250); await page.screenshot({ path: path.join(process.env.SHOT_DIR, name + '.png') }); };
  const C = { searches: 2, answered: 2 };
  await Promise.all([
    ['paid', 'plan=elite', 'en', 1280, false, /^Your searches now start in seconds/],
    ['trial', 'plan=free&trial=1', 'en', 390, true, /^Your searches now start in seconds/],
    ['free', 'plan=free&trial=old', 'en', 390, true, /^On paid plans/],
    ['free-fr', 'plan=free&trial=old', 'fr', 390, true, /^Avec un abonnement payant/],
    ['paid-fr', 'plan=elite', 'fr', 390, false, /^Tes recherches/],
  ].map(async ([name, q, lang, w, code, re]) => {
    const p = await run(name, q, lang, w, C);
    await p.bringToFront();
    await p.waitForFunction(() => document.getElementById('speed-pop').style.display === 'flex', { timeout: 20000 });
    const s = await pop(p);
    console.log(name, JSON.stringify(s));
    ok(s.shown && s.fits && s.locked && s.seen, name + ': visible, fits, page locked, remembered');
    ok(re.test(s.title), name + ': right title');
    ok(s.code === code && s.plans === code && s.href === '/plans?promo=FAST50', name + ': code only for Free accounts');
    if (process.env.SHOT_DIR) await p.screenshot({ path: path.join(process.env.SHOT_DIR, name + '.png') });
    if (name === 'trial') await p.keyboard.press('Escape'); else await p.evaluate(() => document.getElementById('speed-pop-no').click());
    await wait(200);
    ok(!(await pop(p)).shown && await p.evaluate(() => document.body.style.overflow !== 'hidden'), name + ': closes and unlocks the page');
    if (name === 'paid') {
      await p.reload({ waitUntil: 'domcontentloaded' }); await wait(8000);
      ok(!(await pop(p)).shown, 'never a second time on this device');
    }
  }));
  await Promise.all([
    ['fresh account', 'plan=free&trial=1&joined=fresh'], ['from an alert', 'plan=elite&src=push&alert=x'], ['after a payment', 'plan=elite&activated=pro'],
  ].map(async ([name, q]) => {
    const p = await run(name, q, 'en', 390, C); await wait(6000);
    ok(!(await pop(p)).shown, name + ': stays away');
  }));
  const busy = await run('already tapping', 'plan=elite', 'en', 390, C, () => {
    document.addEventListener('DOMContentLoaded', () => setTimeout(() => document.body.click(), 300));
  });
  await wait(6000);
  const b = await pop(busy);
  ok(!b.shown && !b.seen, 'someone already tapping is not interrupted and gets it next visit');
  const over = await run('other popup', 'plan=elite', 'en', 390, C, () => {
    document.addEventListener('DOMContentLoaded', () => { document.getElementById('ios-guide').style.display = 'flex'; });
  });
  await wait(5000);
  ok(!(await pop(over)).shown, 'never over another popup');
  await over.evaluate(() => { document.getElementById('ios-guide').style.display = 'none'; });
  await wait(5000);
  ok((await pop(over)).shown, 'comes once the other popup is closed');

  const moment = page => page.evaluate(() => { const e = document.getElementById('first-check'); const v = n => !e.querySelector('[data-fc="' + n + '"]').hidden; return { shown: e.getBoundingClientRect().height > 0, done: v(3), slow: v(4) }; });
  const p = await run('moment', 'plan=elite', 'en', 390, C);
  await p.evaluate(() => { window.__counts = { searches: 3, answered: 2 }; window.dispatchEvent(new Event('snypd:hunt-added')); });
  await wait(4000);
  let m = await moment(p);
  ok(m.shown && !m.done, 'not done while only the old searches have an answer');
  await shot(p, 'moment-checking', 'first-check');
  await p.evaluate(() => { window.__counts = { searches: 3, answered: 3 }; });
  await wait(3500);
  m = await moment(p);
  ok(m.shown && m.done, 'done once the new search is answered');
  await shot(p, 'moment-done', 'first-check');
  await wait(8500);
  ok(!(await moment(p)).shown, 'goes away by itself');
  const old = await run('older server', 'plan=elite', 'en', 390, { searches: 2 });
  await old.evaluate(() => window.dispatchEvent(new Event('snypd:hunt-added')));
  await wait(3500);
  ok(!(await moment(old)).shown, 'older server without the count: nothing is claimed');
  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('PASS: ' + passed + ' speed-news browser checks.');
})().catch(e => { console.error(String(e.message || e)); process.exit(1); });
