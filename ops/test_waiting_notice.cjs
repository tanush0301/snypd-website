/*
 * Browser test (22 Dec 2026): the "Vinted is not letting us check these sites" notice (heartbeat "waiting")
 * and the one-time "refresh" a changed search adds to the next heartbeat. REAL dashboard.html, mocked data.
 *   node ops/test_waiting_notice.cjs   (SHOT_DIR=<folder> also saves screenshots)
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
  async function run(name, lang, width, waiting) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport({ width, height: 900 });
    page.on('pageerror', e => errors.push(name + ': ' + e.message));
    await page.evaluateOnNewDocument((lang, waiting) => {
      try { localStorage.setItem('snypd_ui_lang', lang); } catch (e) {}
      window.__hb = []; window.__waiting = waiting;
      let inner = window.fetch;
      const wrapped = function (u, o) {
        if (/heartbeat/.test(String((u && u.url) || u)) && o && o.body) {
          window.__hb.push(JSON.parse(o.body));
          const now = Math.floor(Date.now() / 1000), a = { ok: true, searches: 2, last_ok: now - 5, now };
          if (window.__waiting !== undefined && window.__waiting !== null) a.waiting = window.__waiting;
          return Promise.resolve(new Response(JSON.stringify(a), { status: 200, headers: { 'content-type': 'application/json' } }));
        }
        return inner.apply(window, arguments);
      };
      Object.defineProperty(window, 'fetch', { configurable: true, get: () => wrapped, set: f => { inner = f; } });
    }, lang, waiting);
    await page.goto(base + '/dashboard.html?broad=1', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.querySelectorAll('#list .card').length > 0, { timeout: 20000 });
    await page.waitForFunction(() => window.__hb.length > 0, { timeout: 15000 });
    await wait(800);
    return page;
  }
  const read = page => page.evaluate(() => {
    const e = document.getElementById('vinted-waiting'), b = e.getBoundingClientRect();
    return { shown: !e.hidden && b.height > 0, text: e.innerText.replace(/\s+/g, ' ').trim(), raw: e.textContent,
      left: b.left, right: b.right, vw: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth };
  });
  const cases = [['en-phone', 'en', 390], ['fr-phone', 'fr', 390], ['en-desk', 'en', 1440], ['fr-desk', 'fr', 1440]];
  await Promise.all(cases.map(async ([name, lang, width]) => {
    const page = await run(name, lang, width, ['ie', 'co.uk']);
    const s = await read(page);
    ok(s.shown, name + ': notice shown');
    ok(s.text.includes(lang === 'fr' ? 'Vinted ne nous laisse pas v\u00e9rifier ces sites' : 'Vinted is not letting us check these sites right now.'), name + ': right language: ' + s.text);
    ok(/vinted\.ie, vinted\.co\.uk$/.test(s.text), name + ': names both sites: ' + s.text);
    ok(s.left >= 0 && s.right <= s.vw && !s.overflow, name + ': fits the screen');
    if (lang === 'fr') ok(s.raw.includes('essayer\u00a0;') && s.raw.includes('seules\u00a0:'), name + ': no-break spaces');
    if (process.env.SHOT_DIR) { await page.evaluate(() => document.getElementById('vinted-waiting').scrollIntoView({ block: 'center' })); await wait(300); await page.screenshot({ path: path.join(process.env.SHOT_DIR, name + '.png') }); }
  }));
  await Promise.all([['absent', null], ['empty', []], ['not a list', 'ie'], ['bad values', ['<b>x</b>', 'IE!', 7]]].map(async ([name, w]) => {
    ok(!(await read(await run(name, 'en', 1280, w))).shown, name + ': notice hidden');
  }));
  const p = await run('refresh', 'en', 1280, ['ie']);
  ok((await p.evaluate(() => window.__hb.every(b => !('refresh' in b)))), 'an ordinary heartbeat asks for no refresh');
  const n = await p.evaluate(() => { const n = window.__hb.length; window.__waiting = []; window.dispatchEvent(new Event('snypd:hunts-changed')); return n; });
  await wait(700);
  const after = await p.evaluate(n => window.__hb.slice(n), n);
  ok(after.length === 1 && after[0].refresh === true && !!after[0].user_id, 'a changed search sends one refresh: ' + JSON.stringify(after));
  ok(!(await read(p)).shown, 'the notice goes away when the site answers again');
  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('PASS: ' + passed + ' waiting-notice browser checks.');
})().catch(e => { console.error(e); process.exit(1); });
