/*
 * Phone first screen (16 Dec 2026): on phones the optional cards and the claim hint sit below the feed, the alerts
 * card and the plan banner are compact, and the Filters button sits in the header row. Wider screens are unchanged.
 *   node ops/test_phone_first.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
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
  const PHONE = { width: 390, height: 664, isMobile: true, hasTouch: true };
  const SMALL = { width: 320, height: 568, isMobile: true, hasTouch: true };
  const DESK = { width: 1280, height: 900 };
  async function open(q, vp) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp);
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    await wait(7000);
    return page;
  }
  const state = p => p.evaluate(() => {
    const el = id => document.getElementById(id);
    const vis = e => !!e && e.getClientRects().length > 0;
    const top = e => Math.round(e.getBoundingClientRect().top + scrollY);
    const list = el('list'), first = document.querySelector('#list .card'), pill = el('filter-pill');
    const after = id => { const e = el(id); return !!e && !!(list.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING); };
    const banner = el('elite-banner');
    const bannerText = banner ? banner.querySelector(':scope > div > .elite-banner__text') : null;
    const pr = pill.getBoundingClientRect(), stop = el('btn-stop').getBoundingClientRect();
    return {
      phone: document.body.getAttribute('data-phone-first'),
      firstTop: first ? top(first) : null, screen: innerHeight,
      after: { email: after('email-optin-card'), fb: after('fb-elite-card'), dc: after('dc-join'), hint: after('claim-hint'), stats: after('stats-note'), alerts: after('alerts-setup-card'), banner: after('elite-banner') },
      hintShown: vis(el('claim-hint')), hintTop: vis(el('claim-hint')) ? top(el('claim-hint')) : null,
      emailShown: vis(el('email-optin-card')), emailTop: vis(el('email-optin-card')) ? top(el('email-optin-card')) : null,
      statusChip: vis(el('status-chip')), topbarStatus: (el('topbar-status-text') || {}).textContent || '',
      hdH: Math.round(document.querySelector('#dashboard-panel .hd').getBoundingClientRect().height),
      pillPos: getComputedStyle(pill).position, pillInControls: !!pill.closest('#dashboard-panel .controls'),
      pillSameLine: Math.abs(pr.top - stop.top) < 12, pillRight: Math.round(pr.right), pillH: Math.round(pr.height),
      alertsShown: vis(el('alerts-setup-card')), alertsText: vis(el('alerts-setup-text')),
      bannerShown: vis(banner), bannerText: vis(bannerText), bannerTitle: banner ? banner.querySelector('.elite-banner__title').textContent : '',
      offer: banner ? banner.getAttribute('data-offer') : null,
      statsShown: vis(el('stats-note')),
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });

  // 1. Running trial, ordinary search: the first listing is on the first screen.
  let p = await open('plan=free&trial=1&broad=1&joined=new&seedcalm=1', PHONE);
  let s = await state(p);
  ok(s.phone === '1', 'phone layout is on');
  ok(s.firstTop !== null && s.firstTop < s.screen - 60, 'first listing starts on the first screen, above the bottom bar: ' + s.firstTop);
  ok(s.firstTop <= 420, 'first listing at most 420 px down, got ' + s.firstTop);
  ok(s.after.email && s.after.fb && s.after.dc && s.after.hint, 'email, feedback, Discord and claim hint sit after the feed: ' + JSON.stringify(s.after));
  ok(!s.after.stats && !s.after.alerts && !s.after.banner, 'statistics note, alerts card and plan banner stay before the feed');
  ok(s.emailShown && s.emailTop > s.firstTop, 'the email question still shows, below the first listing');
  ok(s.hintShown && s.hintTop > s.firstTop, 'the claim hint still shows, below the first listing');
  ok(!s.statusChip && /running/i.test(s.topbarStatus), 'duplicate status chip hidden, the top bar still says Running');
  ok(s.hdH <= 64, 'header row is one line: ' + s.hdH + ' px');
  ok(s.pillPos === 'static' && s.pillInControls, 'Filters button sits in the header row, not floating (' + s.pillPos + ')');
  ok(s.pillSameLine, 'Filters button on the same line as Stop');
  ok(s.pillRight <= 390 && s.pillH >= 32, 'Filters button inside the screen and tappable (right ' + s.pillRight + ', height ' + s.pillH + ')');
  ok(s.alertsShown && !s.alertsText, 'alerts card shows without its second line');
  ok(s.bannerShown && !s.bannerText && /trial/i.test(s.bannerTitle), 'trial banner shows its title only: ' + s.bannerTitle);
  ok(s.overflow <= 0, 'no sideways scroll');
  // the Filters button still opens the sheet, and the alerts card's button is still there
  await p.click('#filter-pill');
  await wait(600);
  ok(await p.evaluate(() => { const o = document.getElementById('filter-sheet-overlay'); return !!o && o.getClientRects().length > 0; }), 'Filters button opens the filter sheet');
  ok(await p.evaluate(() => { const b = document.getElementById('alerts-setup-resume'); return !!b && b.getClientRects().length > 0; }), 'Set up alerts button present');

  // 2. Free account after the offer: compact banner, statistics note still before the feed.
  p = await open('plan=free&trial=old&broad=1&seedcalm=1', PHONE);
  s = await state(p);
  ok(s.bannerShown && !s.bannerText && s.bannerTitle === 'Free checks only while this page is open', 'Free banner shows its title only: ' + s.bannerTitle);
  ok(s.offer === null, 'no offer marker outside the 72 h offer');
  ok(s.statsShown && !s.after.stats, 'statistics note shown before the feed');
  ok(s.firstTop <= 700, 'first listing at most 700 px down with the statistics note, got ' + s.firstTop);

  // 3. The 72 h offer keeps its text (it carries the prices and the end time).
  p = await open('plan=free&trial=ended&broad=1&seedcalm=1', PHONE);
  s = await state(p);
  ok(s.offer === '1', 'offer banner is marked');
  ok(s.bannerShown && s.bannerText && /50%/.test(s.bannerTitle), 'offer banner keeps its text: ' + s.bannerTitle);

  // 4. Paid account.
  p = await open('plan=elite&broad=1&seedcalm=1', PHONE);
  s = await state(p);
  ok(!s.bannerShown, 'no plan banner on Elite');
  ok(s.firstTop <= 580 && s.overflow <= 0, 'paid: first listing at ' + s.firstTop + ', no sideways scroll');

  // 5. Small phone.
  p = await open('plan=free&trial=1&broad=1&joined=new&seedcalm=1', SMALL);
  s = await state(p);
  ok(s.phone === '1' && s.overflow <= 0, 'small phone: layout on, no sideways scroll (overflow ' + s.overflow + ')');
  ok(s.pillRight <= 320 && s.pillInControls, 'small phone: Filters button inside the screen (right ' + s.pillRight + ')');
  ok(s.hdH <= 110, 'small phone: header at most two lines: ' + s.hdH + ' px');

  // 6. Wider screens: the phone-only parts stay off (compact cards, hidden status chip). Since the computer first
  // screen change (16 Dec 2026, ops/test_desk_first.cjs) the card order and the Filters button follow the phone.
  p = await open('plan=free&trial=1&broad=1&joined=new&seedcalm=1', DESK);
  s = await state(p);
  ok(s.phone === null, 'desktop: phone layout off');
  ok(s.pillPos === 'static' && s.pillInControls, 'desktop: Filters button sits in the header row');
  ok(s.statusChip, 'desktop: status chip shown');
  ok(s.bannerShown && s.bannerText, 'desktop: banner keeps its text');
  ok(s.alertsShown ? s.alertsText : true, 'desktop: alerts card keeps its text');
  ok(s.after.email && s.after.hint, 'desktop: email question and claim hint sit after the feed');
  ok(s.overflow <= 0, 'desktop: no sideways scroll');

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('phone first screen: ' + passed + ' checks passed');
  process.exit(0);
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
