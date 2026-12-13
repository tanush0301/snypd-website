/*
 * One notice at a time on phones (12 Dec 2026): the hunter-statistics note, the email question and the feedback offer.
 *   node ops/test_one_notice.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
 * The REAL dashboard.html in headless Chrome with ops/qa_mock.js. The mock account joined 40 days ago, so all three
 * notices are due; ?meta={"marketing_opt_in":false} = the email question was already answered.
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
const eq = (a, b, m) => { assert.deepEqual(a, b, m); passed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const PHONE = { width: 390, height: 844, isMobile: true, hasTouch: true };
const IDS = ['stats-note', 'email-optin-card', 'fb-elite-card'];

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  async function open(vp, q) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp);
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(Notification, 'permission', { configurable: true, get: () => 'granted' });
      const sub = { endpoint: 'https://push.example/qa', toJSON() { return { endpoint: this.endpoint, keys: { p256dh: 'a', auth: 'b' } }; }, unsubscribe: async () => true };
      PushManager.prototype.getSubscription = async function () { return sub; };
    });
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    await page.waitForSelector('#list .card', { timeout: 15000 });
    await wait(2500);
    return { page, ctx };
  }
  // which of the three notices are on screen, in page order
  const shown = p => p.evaluate(ids => ids.filter(i => { const e = document.getElementById(i); return !!e && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0; }), IDS);
  const layout = p => p.evaluate(() => ({ first: Math.round(document.querySelector('#list .card').getBoundingClientRect().top),
    bar: Math.round(document.getElementById('bottombar').getBoundingClientRect().top), overflow: document.documentElement.scrollWidth - innerWidth }));
  const Q = 'plan=elite&pr=1';

  // ---- 1. Phone, all three due: one at a time, in order; each answer reveals the next
  {
    const { page, ctx } = await open(PHONE, Q);
    eq(await shown(page), ['stats-note'], 'phone: only the statistics note at first');
    let l = await layout(page);
    ok(l.first < l.bar, 'phone: the first listing is above the bottom bar (' + l.first + ' < ' + l.bar + ')');
    ok(l.overflow <= 0, 'phone: no sideways scroll');
    await page.click('#stats-note-ok'); await wait(300);
    eq(await shown(page), ['email-optin-card'], 'after OK: only the email question');
    l = await layout(page);
    ok(l.first < l.bar, 'email question: first listing above the bottom bar (' + l.first + ')');
    await page.click('#email-optin-no'); await wait(600);
    eq(await shown(page), ['fb-elite-card'], 'after the email answer: only the feedback offer');
    l = await layout(page);
    ok(l.first < l.bar, 'feedback offer: first listing above the bottom bar (' + l.first + ')');
    await page.click('#fb-elite-no'); await wait(300);
    eq(await shown(page), [], 'after No thanks: none of the three');
    eq(await page.evaluate(() => [!!localStorage.getItem('snypd_stats_note_v1'), !!localStorage.getItem('snypd_fb_elite_20261207')]), [true, true], 'each answer was remembered as before');
    await ctx.close();
  }

  // ---- 2. Phone, email already answered: statistics note, then the feedback offer
  {
    const { page, ctx } = await open(PHONE, Q + '&meta=' + encodeURIComponent(JSON.stringify({ marketing_opt_in: false })));
    eq(await shown(page), ['stats-note'], 'phone, email answered: only the statistics note');
    await page.click('#stats-note-ok'); await wait(300);
    eq(await shown(page), ['fb-elite-card'], 'then the feedback offer');
    await ctx.close();
  }

  // ---- 3. Phone, statistics note already seen: the email question, feedback offer waits
  {
    const { page, ctx } = await open(PHONE, Q);
    await page.evaluate(() => localStorage.setItem('snypd_stats_note_v1', '1'));
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#list .card', { timeout: 15000 });
    await wait(2500);
    eq(await shown(page), ['email-optin-card'], 'phone, note seen: only the email question');
    await ctx.close();
  }

  // ---- 4. Wider screens: unchanged, all three
  for (const [name, vp] of [['tablet 768', { width: 768, height: 1024 }], ['desktop 1280', { width: 1280, height: 900 }]]) {
    const { page, ctx } = await open(vp, Q);
    eq(await shown(page), ['email-optin-card', 'fb-elite-card', 'stats-note'].filter(i => IDS.includes(i)).sort((a, b) => IDS.indexOf(a) - IDS.indexOf(b)), name + ': all three shown as before');
    await ctx.close();
  }

  // ---- 5. Shared slot for all five optional cards (12 Dec 2026): free account in its trial with a referral code
  const IDS5 = ['stats-note', 'email-optin-card', 'fb-elite-card', 'ref-announce-card', 'dc-join'];
  const shown5 = p => p.evaluate(ids => ids.filter(i => { const e = document.getElementById(i); return !!e && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0; }), IDS5);
  const refSeen = p => p.evaluate(() => !!localStorage.getItem('snypd_ref_announce_v1'));
  const Q5 = 'plan=free&trial=1&pr=1&refcode=1';
  {
    const { page, ctx } = await open(PHONE, Q5);
    await wait(2500);                                   // the referral card's own 1.5 s delay and its code lookup
    eq(await shown5(page), ['stats-note'], 'phone, five due: only the statistics note');
    eq(await refSeen(page), false, 'the waiting referral card is not marked as seen');
    eq(await page.$eval('#ref-announce-card', e => e.style.display), 'none', 'the waiting referral card is not switched on');
    await page.click('#stats-note-ok'); await wait(300);
    eq(await shown5(page), ['email-optin-card'], 'then only the email question');
    eq(await refSeen(page), false, 'referral card still not marked as seen');
    await page.click('#email-optin-no'); await wait(600);
    eq(await shown5(page), ['fb-elite-card'], 'then only the feedback offer');
    eq(await refSeen(page), false, 'referral card still not marked as seen behind the feedback offer');
    await page.click('#fb-elite-no'); await wait(400);
    eq(await shown5(page), ['ref-announce-card'], 'then only the referral announcement');
    eq(await refSeen(page), true, 'the referral card is marked as seen once it is on screen');
    await page.click('#ref-announce-close'); await wait(300);
    eq(await shown5(page), ['dc-join'], 'then only the Discord invite');
    await page.click('#dc-join-no'); await wait(300);
    eq(await shown5(page), [], 'then none of the five');
    await ctx.close();
  }

  // ---- 6. Phone, nothing ahead of it: the referral card shows at once, the Discord invite waits behind it
  {
    const { page, ctx } = await open(PHONE, Q5 + '&meta=' + encodeURIComponent(JSON.stringify({ marketing_opt_in: false })));
    await page.evaluate(() => { localStorage.setItem('snypd_stats_note_v1', '1'); localStorage.setItem('snypd_fb_elite_20261207', '1'); localStorage.removeItem('snypd_ref_announce_v1'); });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#list .card', { timeout: 15000 });
    await wait(5000);
    eq(await shown5(page), ['ref-announce-card'], 'phone, nothing ahead: the referral announcement, Discord invite behind it');
    eq(await refSeen(page), true, 'and it is marked as seen');
    await ctx.close();
  }

  // ---- 6b. Phone, only two due: the Discord invite waits behind the statistics note alone, and behind the email question alone
  {
    const { page, ctx } = await open(PHONE, Q5 + '&meta=' + encodeURIComponent(JSON.stringify({ marketing_opt_in: false })));
    await page.evaluate(() => { localStorage.setItem('snypd_fb_elite_20261207', '1'); localStorage.setItem('snypd_ref_announce_v1', '1'); });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#list .card', { timeout: 15000 });
    await wait(4000);
    eq(await shown5(page), ['stats-note'], 'phone, statistics note + Discord invite due: only the statistics note');
    await page.click('#stats-note-ok'); await wait(300);
    eq(await shown5(page), ['dc-join'], 'then the Discord invite');
    await ctx.close();
  }
  {
    const { page, ctx } = await open(PHONE, Q5);
    await page.evaluate(() => { localStorage.setItem('snypd_stats_note_v1', '1'); localStorage.setItem('snypd_fb_elite_20261207', '1'); localStorage.setItem('snypd_ref_announce_v1', '1'); });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#list .card', { timeout: 15000 });
    await wait(4000);
    eq(await shown5(page), ['email-optin-card'], 'phone, email question + Discord invite due: only the email question');
    await page.click('#email-optin-no'); await wait(600);
    eq(await shown5(page), ['dc-join'], 'then the Discord invite');
    await ctx.close();
  }

  // ---- 6c. Phone, slow email lookup (13 Dec 2026): the referral card waits for the email card's decision
  {
    const { page, ctx } = await open(PHONE, Q5 + '&slowuser=6000');
    await page.evaluate(() => { localStorage.setItem('snypd_stats_note_v1', '1'); localStorage.setItem('snypd_fb_elite_20261207', '1'); localStorage.removeItem('snypd_ref_announce_v1'); });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#list .card', { timeout: 15000 });
    await wait(2500);                                   // past the referral card's own 1.5 s delay, before the lookup answers
    ok(!(await shown5(page)).includes('ref-announce-card'), 'slow email lookup: the referral card is not shown while the lookup runs');
    eq(await refSeen(page), false, 'slow email lookup: the referral card is not marked as seen while it waits');
    await wait(6000);
    eq(await shown5(page), ['email-optin-card'], 'slow email lookup: only the email question once the lookup answered');
    eq(await refSeen(page), false, 'slow email lookup: referral card still not marked as seen behind the email question');
    await page.click('#email-optin-no'); await wait(600);
    eq(await shown5(page), ['ref-announce-card'], 'then the referral announcement');
    eq(await refSeen(page), true, 'and now it is marked as seen');
    await ctx.close();
  }

  // ---- 6d. Phone, email lookup that does not answer in time: the referral card gives up waiting after 6 s
  {
    const { page, ctx } = await open(PHONE, Q5 + '&slowuser=60000');
    await page.evaluate(() => { localStorage.setItem('snypd_stats_note_v1', '1'); localStorage.setItem('snypd_fb_elite_20261207', '1'); localStorage.removeItem('snypd_ref_announce_v1'); });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#list .card', { timeout: 15000 });
    await wait(3000);
    eq(await refSeen(page), false, 'unanswered lookup: the referral card first waits');
    await wait(7500);
    eq(await shown5(page), ['ref-announce-card'], 'unanswered lookup: the referral card shows after giving up waiting');
    eq(await refSeen(page), true, 'unanswered lookup: and is marked as seen');
    await ctx.close();
  }

  // ---- 7. Desktop: all five shown at once, as before
  {
    const { page, ctx } = await open({ width: 1280, height: 900 }, Q5);
    await wait(2500);
    eq(await shown5(page), IDS5, 'desktop: all five shown as before');
    eq(await refSeen(page), true, 'desktop: the referral card is marked as seen at once, as before');
    await ctx.close();
  }

  eq(errors, [], 'no page errors');
  await browser.close(); server.close();
  console.log('all ' + passed + ' one-notice checks pass');
})().catch(e => { console.error('FAIL:', e.message); process.exit(1); });
