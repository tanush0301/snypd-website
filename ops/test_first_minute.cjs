/*
 * First-minute fixes (16 Dec 2026): wait text of an empty feed, example listings that arrive a few seconds late,
 * Free banner wording after the trial, no feedback offer above an empty feed.
 *   node ops/test_first_minute.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
 * The REAL dashboard.html in headless Chrome with ops/qa_mock.js.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const DASH = process.env.DASHBOARD_FILE || path.join(root, 'dashboard.html');
const SHOTS = process.env.SHOTS || '';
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
  const PHONE = { width: 390, height: 844, isMobile: true, hasTouch: true };
  async function open(q, vp) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp || { width: 1280, height: 900 });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    await wait(5000);
    return page;
  }
  const state = p => p.evaluate(() => {
    const vis = id => { const e = document.getElementById(id); return !!e && e.getClientRects().length > 0; };
    const empty = document.getElementById('empty');
    const banner = document.getElementById('elite-banner');
    return {
      emptyShown: vis('empty'), emptyText: empty ? empty.textContent.trim() : '',
      examples: vis('examples'), n: document.querySelectorAll('#examples-list .card').length,
      requests: (window.__exRequests || []).length,
      feedCards: document.querySelectorAll('#list .card').length,
      fb: vis('fb-elite-card'),
      bannerShown: vis('elite-banner'),
      bannerTitle: banner ? (banner.querySelector('.elite-banner__title') || {}).textContent || '' : '',
      bannerText: banner ? (banner.querySelector('.elite-banner__text') || {}).textContent || '' : '',
      body: document.body.innerText,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
  const FREE = 'plan=free&trial=old&';

  // 1. Free account after its trial, empty feed, examples arrive after two empty answers.
  let p = await open(FREE + 'feed=empty&ex=late2');
  let s = await state(p);
  if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'first-minute-wait-desktop.png') });
  ok(s.emptyShown, 'empty box shown');
  ok(/^Checking Vinted now\. The first check can take about a minute; new listings show here as they are posted\.$/.test(s.emptyText), 'wait text: ' + s.emptyText);
  ok(!/No results yet/.test(s.body), 'old wait text gone');
  ok(!s.examples && s.n === 0, 'no examples yet');
  ok(s.requests === 1, 'one request so far, got ' + s.requests);
  ok(!s.fb, 'feedback offer hidden above an empty feed');
  ok(s.bannerShown, 'plan banner shown');
  ok(s.bannerTitle === 'Free checks only while this page is open', 'banner title: ' + s.bannerTitle);
  ok(/^Keep this tab open to get new listings\. Solo keeps one search running 24\/7 for .5\.99\/month, or .3\.99 once for a 30-day Hunt Pass\.$/.test(s.bannerText), 'banner text: ' + s.bannerText);
  ok(!/paused/i.test(s.bannerTitle + s.bannerText), 'banner no longer says paused');
  ok(s.overflow <= 0, 'no sideways scroll');
  await wait(7000);   // 12 s in: the first retry (8 s) has been answered, still empty
  s = await state(p);
  ok(s.requests === 2 && !s.examples, 'second request after 8 s, still empty; got ' + s.requests);
  await wait(9000);   // 21 s in: the second retry brought three examples
  s = await state(p);
  if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'first-minute-examples-desktop.png') });
  ok(s.requests === 3, 'third request, got ' + s.requests);
  ok(s.examples && s.n === 3, 'three examples shown after the retry, got ' + s.n);
  ok(s.emptyShown && !s.fb, 'empty box still shown, feedback offer still hidden');
  await wait(20000);  // no further request once examples are there
  s = await state(p);
  ok(s.requests === 3 && s.n === 3, 'no request after examples arrived, got ' + s.requests);

  // 2. Never any example: 1 + 4 retries, then it stops.
  p = await open(FREE + 'feed=empty&ex=0');
  await wait(36000);  // 41 s in: retries at about 8, 16, 24, 32 s
  s = await state(p);
  ok(s.requests === 5, 'five requests in total, got ' + s.requests);
  ok(!s.examples, 'no examples box');
  await wait(10000);
  s = await state(p);
  ok(s.requests === 5, 'retries stop after four, got ' + s.requests);

  // 3. Examples at once: one request only.
  p = await open(FREE + 'feed=empty');
  await wait(10000);
  s = await state(p);
  ok(s.examples && s.n === 3 && s.requests === 1, 'examples at once, one request; got ' + s.requests);

  // 4. Route fails: retried, never an error on screen.
  p = await open(FREE + 'feed=empty&ex=error');
  await wait(6000);
  s = await state(p);
  ok(!s.examples && s.emptyShown, 'failed route: wait text stays, no examples');

  // 5. A feed with listings: the feedback offer is back, no examples request.
  p = await open(FREE + 'broad=1');
  s = await state(p);
  ok(s.feedCards > 0 && !s.emptyShown, 'feed has cards');
  // The offer itself ended on 21 Dec 2026 23:00 UTC (END in feedbackEliteCard).
  ok(s.fb === (Date.now() < Date.parse('2026-12-21T23:00:00Z')), 'feedback offer with listings only until its end date');
  ok(s.requests === 0, 'no examples request');
  ok(s.bannerTitle === 'Free checks only while this page is open', 'banner title with listings');

  // 6. Other account states keep their own banner.
  p = await open('plan=free&trial=1&feed=empty');
  s = await state(p);
  ok(s.bannerTitle !== 'Free checks only while this page is open' && !/paused/i.test(s.bannerTitle), 'running trial keeps its own title: ' + s.bannerTitle);

  // 7. Phone.
  p = await open(FREE + 'feed=empty&ex=late1', PHONE);
  s = await state(p);
  if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'first-minute-wait-phone.png') });
  ok(s.emptyShown && /^Checking Vinted now/.test(s.emptyText), 'phone: wait text');
  ok(!s.fb, 'phone: feedback offer hidden');
  ok(s.overflow <= 0, 'phone: no sideways scroll, overflow ' + s.overflow);
  await wait(8000);
  s = await state(p);
  ok(s.examples && s.n === 3 && s.requests === 2, 'phone: examples after one retry, requests ' + s.requests);
  ok(s.overflow <= 0, 'phone: no sideways scroll with examples');

  // 8. French.
  p = await open(FREE + 'feed=empty&ex=0&lang=fr');
  s = await state(p);
  ok(/^V.rification de Vinted en cours\./.test(s.emptyText), 'French wait text: ' + s.emptyText);
  ok(/^Free ne v.rifie que lorsque cette page est ouverte$/.test(s.bannerTitle), 'French banner title: ' + s.bannerTitle);
  ok(/^Garde cet onglet ouvert pour recevoir les nouvelles annonces\./.test(s.bannerText), 'French banner text: ' + s.bannerText);
  ok(!/Checking Vinted now|Keep this tab open/.test(s.body), 'no English left for the new texts');

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('first minute: ' + passed + ' checks passed');
  process.exit(0);
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
