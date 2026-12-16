/*
 * Browser test for the "1 week of Elite for feedback" card (7 Dec 2026): shown to accounts older than 3 days
 * until 21 Dec 2026, hidden on this device after "No thanks" or a tap on Join Discord.
 * The REAL dashboard.html in headless Chrome with ops/qa_mock.js.
 *   node ops/test_feedback_elite_card.cjs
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
  async function open(q, vp, ctx, fakeNow) {
    ctx = ctx || await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp || { width: 1280, height: 900 });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    if (fakeNow) await page.evaluateOnNewDocument(t => { const real = Date.now.bind(Date); const off = t - real(); Date.now = () => real() + off; }, fakeNow);
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await wait(8000);
    await page.evaluate(() => document.querySelectorAll('#snypd-offer-pop, .snypd-offer-pop').forEach(e => e.remove()));
    return { page, ctx };
  }
  const state = page => page.evaluate(() => {
    const card = document.getElementById('fb-elite-card');
    const vis = !!card && getComputedStyle(card).display !== 'none' && card.getBoundingClientRect().height > 0;
    const a = document.getElementById('fb-elite-join');
    return {
      shown: vis, href: a ? a.href : '', target: a ? a.target : '', rel: a ? a.rel : '',
      title: card ? card.querySelector('.elite-banner__title').textContent : '',
      stored: localStorage.getItem('snypd_fb_elite_20261207'),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });

  // 1. Old account sees it, with the right link.
  let { page, ctx } = await open('broad=1&plan=free');
  let s = await state(page);
  ok(s.shown, 'a 40-day-old account sees the card');
  ok(/1 week of Elite/.test(s.title), 'title names the reward');
  ok(s.href === 'https://discord.gg/S6uMvsyN7', 'Join opens the Discord invite');
  ok(s.target === '_blank' && /noopener/.test(s.rel), 'link opens in a new tab with noopener');
  // 2. No thanks hides it and it stays hidden after a reload (same device).
  await page.click('#fb-elite-no');
  s = await state(page);
  ok(!s.shown && s.stored === '1', 'No thanks hides the card and remembers it');
  await page.close();
  ({ page } = await open('broad=1&plan=free', null, ctx));
  ok(!(await state(page)).shown, 'card stays hidden after a reload');
  await ctx.close();

  // 3. Tap on Join hides it too.
  ({ page, ctx } = await open('broad=1&plan=elite'));
  await page.evaluate(() => { document.getElementById('fb-elite-join').addEventListener('click', e => e.preventDefault()); });
  await page.click('#fb-elite-join'); await wait(600);
  s = await state(page);
  ok(!s.shown && s.stored === '1', 'tapping Join hides the card on this device');
  await ctx.close();

  // 4. New account (1 hour old): not shown.
  ({ page, ctx } = await open('broad=1&plan=free&joined=fresh'));
  ok(!(await state(page)).shown, 'an account younger than 3 days does not see it');
  await ctx.close();

  // 5. After the end date: not shown.
  ({ page, ctx } = await open('broad=1&plan=free', null, null, Date.parse('2026-12-22T10:00:00Z')));
  ok(!(await state(page)).shown, 'not shown after 21 Dec 2026');
  await ctx.close();

  // 6. Phone: no sideways scroll; French.
  // Since 12 Dec 2026 a phone shows one optional card at a time (ops/test_one_notice.cjs covers the order):
  // here the statistics note and the email question, which come before this card, are already answered.
  ({ page, ctx } = await open('broad=1&plan=free&meta=' + encodeURIComponent(JSON.stringify({ marketing_opt_in: false })), { width: 390, height: 664, isMobile: true, hasTouch: true }));
  await page.evaluate(() => { try { localStorage.setItem('snypd_stats_note_v1', '1'); } catch (e) {} });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await wait(8000);
  await page.evaluate(() => document.querySelectorAll('#snypd-offer-pop, .snypd-offer-pop').forEach(e => e.remove()));
  s = await state(page);
  ok(s.shown && s.overflow <= 0, 'phone: card shown, no sideways scroll');
  await ctx.close();
  ({ page, ctx } = await open('broad=1&plan=free&lang=fr'));
  await page.evaluate(() => { try { localStorage.setItem('snypd_lang', 'fr'); } catch (e) {} });
  await page.reload({ waitUntil: 'domcontentloaded' }); await wait(8000);
  s = await state(page);
  ok(/semaine d.Elite offerte/.test(s.title), 'French title shown: ' + s.title);
  await ctx.close();

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close(); server.close();
  console.log('feedback elite card: all ' + passed + ' checks pass');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
