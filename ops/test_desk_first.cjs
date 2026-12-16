/*
 * Computer first screen (16 Dec 2026): on every screen width the optional cards and the claim hint sit below the
 * feed, the Filters button sits in the header row beside Stop, and on wide screens the statistics note is one row.
 *   node ops/test_desk_first.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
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
  const LAPTOP = { width: 1280, height: 720 };
  const WIDE = { width: 1440, height: 900 };
  const TABLET = { width: 768, height: 1024 };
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
    const list = el('list'), first = document.querySelector('#list .card'), pill = el('filter-pill'), empty = el('empty');
    const after = id => { const e = el(id); return !!e && !!(list.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING); };
    const banner = el('elite-banner');
    const bannerText = banner ? banner.querySelector(':scope > div > .elite-banner__text') : null;
    const pr = pill.getBoundingClientRect(), stop = el('btn-stop').getBoundingClientRect();
    const hit = e => { if (!vis(e)) return false; const r = e.getBoundingClientRect(); return !(pr.right <= r.left || pr.left >= r.right || pr.bottom <= r.top || pr.top >= r.bottom); };
    const covered = [];
    document.querySelectorAll('#dashboard-panel button, #dashboard-panel a, #empty, #examples, #claim-hint, #dashboard-panel .elite-banner__text, #dashboard-panel .elite-banner__title').forEach(e => {
      if (e !== pill && !pill.contains(e) && hit(e)) covered.push(e.id || e.className);
    });
    const stats = el('stats-note');
    const sb = stats ? Array.from(stats.querySelectorAll('.email-optin__actions > *')) : [];
    const sbTops = sb.filter(vis).map(e => Math.round(e.getBoundingClientRect().top));
    const st = stats ? stats.querySelector('.elite-banner__text') : null;
    return {
      feedFirst: document.body.getAttribute('data-feed-first'), phone: document.body.getAttribute('data-phone-first'),
      firstTop: first ? top(first) : null, emptyTop: vis(empty) ? top(empty) : null, screen: innerHeight, width: innerWidth,
      after: { email: after('email-optin-card'), fb: after('fb-elite-card'), dc: after('dc-join'), hint: after('claim-hint'), stats: after('stats-note'), alerts: after('alerts-setup-card'), banner: after('elite-banner') },
      hintShown: vis(el('claim-hint')), emailShown: vis(el('email-optin-card')), fbShown: vis(el('fb-elite-card')),
      statusChip: vis(el('status-chip')),
      pillPos: getComputedStyle(pill).position, pillInControls: !!pill.closest('#dashboard-panel .controls'),
      pillSameLine: Math.abs(pr.top - stop.top) < 12, pillRight: Math.round(pr.right), pillH: Math.round(pr.height), pillShown: vis(pill),
      covered,
      alertsShown: vis(el('alerts-setup-card')), alertsText: vis(el('alerts-setup-text')),
      bannerShown: vis(banner), bannerText: vis(bannerText), offer: banner ? banner.getAttribute('data-offer') : null,
      statsShown: vis(stats), statsH: vis(stats) ? Math.round(stats.getBoundingClientRect().height) : null,
      statsButtons: sbTops.length, statsOneRow: sbTops.length > 0 && Math.max(...sbTops) - Math.min(...sbTops) < 6,
      statsText: vis(st), statsRight: vis(stats) ? Math.round(Math.max(...sb.filter(vis).map(e => e.getBoundingClientRect().right))) : null,
      statsBoxRight: vis(stats) ? Math.round(stats.getBoundingClientRect().right) : null,
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });

  // 1. Running trial on a laptop screen: listings on the first screen, Filters in the header row.
  let p = await open('plan=free&trial=1&broad=1&joined=new&seedcalm=1', LAPTOP);
  let s = await state(p);
  ok(s.feedFirst === '1' && s.phone === null, 'feed-first layout on, phone layout off');
  ok(s.firstTop !== null && s.firstTop <= 470, 'trial: first listing at most 470 px down, got ' + s.firstTop);
  ok(s.firstTop < s.screen - 150, 'trial: first listing well inside a 720 px screen');
  ok(s.after.email && s.after.fb && s.after.dc && s.after.hint, 'email, feedback, Discord and claim hint sit after the feed: ' + JSON.stringify(s.after));
  ok(!s.after.stats && !s.after.alerts && !s.after.banner, 'statistics note, alerts card and plan banner stay before the feed');
  ok(s.emailShown && s.hintShown, 'the email question and the claim hint still show (below the feed)');
  ok(s.pillPos === 'static' && s.pillInControls, 'Filters button sits in the header row, not floating (' + s.pillPos + ')');
  ok(s.pillSameLine, 'Filters button on the same line as Stop');
  ok(s.pillShown && s.pillRight <= s.width && s.pillH >= 32, 'Filters button inside the screen (right ' + s.pillRight + ', height ' + s.pillH + ')');
  ok(s.covered.length === 0, 'Filters button covers nothing: ' + s.covered.join(','));
  ok(s.statusChip, 'status chip still shown on a computer');
  ok(s.bannerShown && s.bannerText, 'plan banner keeps its text on a computer');
  ok(s.alertsShown && s.alertsText, 'alerts card keeps its text on a computer');
  ok(s.overflow <= 0, 'no sideways scroll');
  await p.click('#filter-pill');
  await wait(600);
  ok(await p.evaluate(() => { const o = document.getElementById('filter-sheet-overlay'); return !!o && o.getClientRects().length > 0; }), 'Filters button opens the filter sheet');

  // 2. Old Free account on a laptop: three notices, statistics note in one row.
  p = await open('plan=free&trial=old&broad=1&seedcalm=1', LAPTOP);
  s = await state(p);
  ok(s.firstTop !== null && s.firstTop <= 590 && s.firstTop < s.screen, 'old Free: first listing on the first screen, got ' + s.firstTop);
  ok(s.statsShown && s.statsText && s.statsButtons === 3, 'statistics note keeps its text and three buttons');
  ok(s.statsOneRow && s.statsH <= 110, 'statistics note is one row, ' + s.statsH + ' px');
  ok(s.statsRight <= s.statsBoxRight, 'statistics buttons stay inside the note');
  ok(s.covered.length === 0 && s.overflow <= 0, 'old Free: nothing covered, no sideways scroll');
  // OK still closes the note
  await p.click('#stats-note-ok');
  await wait(500);
  ok(!(await state(p)).statsShown, 'OK closes the statistics note');

  // 3. Wide screen.
  p = await open('plan=free&trial=old&broad=1&seedcalm=1', WIDE);
  s = await state(p);
  ok(s.firstTop <= 570 && s.statsH <= 95 && s.statsOneRow, 'wide: first listing at ' + s.firstTop + ', statistics note ' + s.statsH + ' px');
  ok(s.pillInControls && s.pillRight <= s.width && s.covered.length === 0, 'wide: Filters in the header row, covers nothing');

  // 4. Paid account.
  p = await open('plan=elite&broad=1&seedcalm=1', LAPTOP);
  s = await state(p);
  ok(!s.bannerShown && s.firstTop <= 500, 'paid: no plan banner, first listing at ' + s.firstTop);

  // 5. Empty feed: the wait text is on the first screen and nothing sits on top of it.
  p = await open('plan=free&trial=old&feed=empty', LAPTOP);
  s = await state(p);
  ok(s.emptyTop !== null && s.emptyTop < s.screen - 100, 'empty feed: wait text on the first screen, at ' + s.emptyTop);
  ok(s.covered.length === 0, 'empty feed: Filters button covers nothing: ' + s.covered.join(','));
  ok(!s.fbShown, 'empty feed: no feedback offer');

  // 6. The 72 h offer keeps its full text.
  p = await open('plan=free&trial=ended&broad=1&seedcalm=1', LAPTOP);
  s = await state(p);
  ok(s.offer === '1' && s.bannerShown && s.bannerText, 'offer banner keeps its text');
  ok(s.covered.length === 0 && s.overflow <= 0, 'offer: nothing covered, no sideways scroll');

  // 6b. Shorter 72 h offer (16 Dec 2026), recent account (no statistics note): listings on a 720 px screen, the
  // banner's button right of the text, the summary's plan buttons beside its price line. Same texts and links.
  p = await open('plan=free&trial=ended&broad=1&seedcalm=1&joined=new', LAPTOP);
  s = await state(p);
  const o = await p.evaluate(() => {
    const vis = e => !!e && e.getClientRects().length > 0;
    const b = document.getElementById('elite-banner'), rc = document.getElementById('trial-recap');
    const br = b.getBoundingClientRect();
    const see = b.querySelector(':scope > a.btn'), sr = see.getBoundingClientRect();
    const txt = b.querySelector(':scope > div > .elite-banner__text'), tr = txt.getBoundingClientRect();
    const acts = rc.querySelector('.trial-recap__a'), ar = vis(acts) ? acts.getBoundingClientRect() : null;
    const price = rc.querySelector('.trial-recap__p'), pr = vis(price) ? price.getBoundingClientRect() : null;
    const links = Array.from(rc.querySelectorAll('.trial-recap__a a')).map(a => a.getAttribute('href'));
    return { h: Math.round(br.height), seeShown: vis(see), seeHref: see.getAttribute('href'), seeRightOfText: sr.left >= tr.right - 1 || sr.left > br.left + br.width * 0.7,
      seeInside: sr.right <= br.right && sr.bottom <= br.bottom + 1 && sr.top >= br.top - 1,
      recapShown: vis(rc), actsBeside: !!(ar && pr) && ar.left >= pr.right - 1 && ar.top < pr.bottom + 60 && ar.bottom > pr.top - 60,
      actsInside: !!ar && ar.right <= br.right && ar.bottom <= br.bottom, actsClearOfSee: !!ar && ar.right <= sr.left,
      links, text: txt.textContent, refLine: /invite a friend/i.test(rc.textContent), typical: /Typical asking price/.test(rc.textContent) };
  });
  ok(s.statsShown === false, 'recent account in the offer window has no statistics note');
  ok(s.firstTop !== null && s.firstTop <= 620 && s.firstTop < s.screen - 80, 'offer, recent account: first listing on a 720 px screen, got ' + s.firstTop);
  ok(o.h <= 245, 'offer banner at most 245 px tall, got ' + o.h);
  ok(o.seeShown && o.seeRightOfText && o.seeInside, 'See plans sits right of the offer text, inside the banner');
  ok(o.seeHref === '/plans?promo=STAY50', 'See plans keeps the offer link: ' + o.seeHref);
  ok(o.recapShown && o.typical && o.refLine, 'trial summary keeps its price line and the invite line');
  ok(o.actsBeside && o.actsInside && o.actsClearOfSee, 'plan buttons sit beside the price line, inside the banner, clear of See plans');
  ok(o.links.join(' ') === '/plans?checkout=solo&via=recap /plans?checkout=pass&via=recap', 'plan buttons keep their links: ' + o.links.join(' '));
  ok(/STAY50/.test(o.text) && /2\.99/.test(o.text) && /3\.99/.test(o.text), 'offer text keeps the prices and the code');
  ok(s.covered.length === 0 && s.overflow <= 0, 'offer, recent account: nothing covered, no sideways scroll');
  // tablet width: the offer may stack, nothing overflows
  p = await open('plan=free&trial=ended&broad=1&seedcalm=1&joined=new', TABLET);
  s = await state(p);
  ok(s.bannerShown && s.bannerText && s.overflow <= 0, 'offer on a tablet: text kept, no sideways scroll (overflow ' + s.overflow + ')');

  // 7. Tablet width: the statistics note may wrap, nothing overflows.
  p = await open('plan=free&trial=old&broad=1&seedcalm=1', TABLET);
  s = await state(p);
  ok(s.feedFirst === '1' && s.phone === null && s.overflow <= 0, 'tablet: layout on, no sideways scroll (overflow ' + s.overflow + ')');
  ok(s.pillInControls && s.pillRight <= s.width && s.covered.length === 0, 'tablet: Filters in the header row, covers nothing');
  ok(s.statsShown && s.statsRight <= s.statsBoxRight, 'tablet: statistics buttons inside the note');
  ok(s.after.email && s.after.hint && !s.after.stats, 'tablet: optional cards after the feed');

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('computer first screen: ' + passed + ' checks passed');
  process.exit(0);
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
