/*
 * Discord corner card (19 Dec 2026): assets/discord-card.js + its loader in assets/consent.js.
 * The REAL pages in headless Chrome from a local static server; outside requests are blocked.
 *   node ops/test_discord_card.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  try {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const base = path.join(root, p);
    const hit = [base, base + '.html', path.join(base, 'index.html')].find(f => f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile());
    if (!hit || p.startsWith('/ops/')) { res.writeHead(404); return res.end('nope'); }
    res.writeHead(200, { 'content-type': MIME[path.extname(hit)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(fs.readFileSync(hit));
  } catch (e) { res.writeHead(500); res.end(String(e)); }
});
let passed = 0;
const ok = (c, m) => { assert(c, m); passed++; };
const eq = (a, b, m) => { assert.deepEqual(a, b, m); passed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const KEY = 'snypd_dc_card';
const SRC = '/assets/discord-card.js';

(async () => {
  for (const f of ['assets/discord-card.js', 'assets/consent.js']) {
    const b = fs.readFileSync(path.join(root, f));
    ok(!b.some(x => x > 126 || (x < 32 && x !== 9 && x !== 10 && x !== 13)), f + ' is pure ASCII');
  }
  const src = fs.readFileSync(path.join(root, 'assets/discord-card.js'), 'utf8');
  ok(!/sold prices? (are|is)|instant|real-time|fastest|undetectable/i.test(src), 'no forbidden claim in the card');

  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  async function open(p, vp) {
    const page = await browser.newPage();
    await page.setViewport(vp || { width: 1440, height: 900 });
    await page.setRequestInterception(true);
    page.on('request', r => (r.url().startsWith(base) ? r.continue() : r.abort()));
    // Outside requests are blocked here, so pages that load the Supabase library from its CDN
    // (/account, /affiliate) report it missing; that is this test's doing, not a page fault.
    page.on('pageerror', e => { if (!/supabase is not defined/.test(e.message)) errors.push(p + ': ' + e.message); });
    await page.goto(base + p, { waitUntil: 'domcontentloaded' });
    await wait(700);
    return page;
  }
  const scroll = (page, f) => page.evaluate(f => { const d = document.documentElement; window.scrollTo(0, (d.scrollHeight - innerHeight) * f); }, f);
  const st = page => page.evaluate((k, s) => {
    const c = document.getElementById('snypd-dc-card'), a = document.getElementById('snypd-dc-join');
    const r = c ? c.getBoundingClientRect() : null;
    return { loaded: !!document.querySelector('script[src="' + s + '"]'), card: !!c, bar: !!document.querySelector('.snc-bar'),
      title: c ? c.querySelector('b').textContent : '', btn: a ? a.textContent : '', href: a ? a.getAttribute('href') : '', rel: a ? a.getAttribute('rel') : '',
      stored: localStorage.getItem(k) || '', sw: document.documentElement.scrollWidth, vw: innerWidth,
      inside: r ? r.left >= 0 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 && r.top >= 0 : null };
  }, KEY, SRC);
  const clear = page => page.evaluate(k => localStorage.removeItem(k), KEY);
  const LONG = 10500;

  // 1. guide page, cookie bar open: loaded, but the card waits for the bar
  let page = await open('/vinted-saved-searches');
  let s = await st(page);
  ok(s.loaded, 'guide page loads the card script');
  ok(s.bar, 'cookie bar is open on a first visit');
  await scroll(page, 0.6);
  await wait(LONG);
  s = await st(page);
  ok(!s.card, 'no card while the cookie bar is open');
  eq(s.stored, '', 'nothing stored while waiting');
  await page.click('[data-snc="reject"]');
  await wait(2500);
  s = await st(page);
  ok(!s.bar && s.card, 'card appears once the cookie bar is answered');
  eq(s.title, 'Free Vinted deals, sorted by brand.', 'English title');
  eq([s.btn, s.href, s.rel], ['JOIN THE DISCORD', 'https://discord.gg/FkrGdMD6M4', 'noopener'], 'button, tracked invite, noopener');
  ok(/^s\d+$/.test(s.stored), 'marked as seen');
  ok(s.inside && s.sw <= s.vw, 'card inside the screen at 1440, no sideways scroll');

  // 2. close: gone, remembered, stays away
  await page.click('#snypd-dc-close');
  s = await st(page);
  ok(!s.card && /^x\d+$/.test(s.stored), 'Close removes the card and remembers it');
  await page.close();
  page = await open('/vinted-saved-searches');
  await scroll(page, 0.6);
  await wait(LONG);
  s = await st(page);
  ok(!s.card, 'closed card does not return');

  // 3. seen recently: quiet; seen 31 days ago: shown again
  await page.evaluate(k => localStorage.setItem(k, 's' + Date.now()), KEY);
  await page.close();
  page = await open('/vinted-fees');
  await scroll(page, 0.6);
  await wait(LONG);
  ok(!(await st(page)).card, 'seen today: not shown again');
  await page.evaluate(k => localStorage.setItem(k, 's' + (Date.now() - 31 * 864e5)), KEY);
  await page.close();
  page = await open('/vinted-fees');
  await scroll(page, 0.6);
  await wait(LONG);
  ok((await st(page)).card, 'seen 31 days ago: shown again');
  await clear(page);
  await page.close();

  // 4. no scrolling, or too early: nothing
  page = await open('/vinted-monitor');
  await wait(LONG);
  ok(!(await st(page)).card, 'no card without scrolling');
  await page.close();
  page = await open('/vinted-monitor');
  await scroll(page, 0.6);
  await wait(4000);
  ok(!(await st(page)).card, 'no card in the first seconds');
  await page.close();

  // 5. French page, phone width; Join is remembered
  page = await open('/fr/frais-vinted', { width: 390, height: 844 });
  await scroll(page, 0.6);
  await wait(LONG);
  s = await st(page);
  ok(s.card, 'French guide at 390: card shown');
  eq([s.title, s.btn], ['Bonnes affaires Vinted, gratuites, par marque.', 'REJOINDRE LE DISCORD'], 'French wording');
  ok(s.inside && s.sw <= s.vw, 'card inside the screen at 390, no sideways scroll');
  await page.$eval('#snypd-dc-join', a => { a.addEventListener('click', e => e.preventDefault()); a.click(); });
  ok(/^j\d+$/.test((await st(page)).stored), 'Join is remembered');
  await clear(page);
  await page.close();

  // 6. price page: loaded and shown; other languages: never shown
  page = await open('/vinted-price-guide/adidas-samba');
  await scroll(page, 0.6);
  await wait(LONG);
  s = await st(page);
  ok(s.loaded && s.card, 'price page: card shown');
  await clear(page);
  await page.close();
  page = await open('/de/vinted-gespeicherte-suchen');
  await scroll(page, 0.6);
  await wait(LONG);
  s = await st(page);
  ok(!s.card && s.stored === '', 'German page: no card, nothing stored');
  await page.close();

  // 7. pages that never load it
  for (const p of ['/', '/index.html', '/fr', '/fr/', '/de', '/plans', '/plans.html', '/signup', '/login', '/account', '/reset-password',
    '/privacy', '/terms', '/cookies', '/support', '/fr/support', '/start', '/fr/start', '/affiliate', '/vinted-bot', '/vinted-bot.html', '/fr/bot-vinted']) {
    page = await open(p);
    s = await st(page);
    ok(!s.loaded, p + ': card script not loaded');
    await page.close();
  }
  // 8. pages that do
  for (const p of ['/vinted-price-guide', '/fr/guide-prix-vinted', '/vinted-bot-comparison', '/faq', '/vinted-bot-uk']) {
    page = await open(p);
    ok((await st(page)).loaded, p + ': card script loaded');
    await page.close();
  }

  eq(errors, [], 'no page errors');
  await browser.close();
  server.close();
  console.log('discord corner card: ' + passed + ' checks passed');
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
