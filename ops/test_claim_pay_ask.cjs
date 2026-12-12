/*
 * Pay ask on the claim receipt, on the REAL dashboard.html (7 Dec 2026).
 *   node ops/test_claim_pay_ask.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
 * dashboard.html in headless Chrome with ops/qa_mock.js. No production request.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const swap = html => html.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2[^"]*"><\/script>/, '<script src="/__stock_engine.js"></script><script src="/__qa_mock.js"></script>');
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = (body, type) => { res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
  try {
    if (p === '/__qa_mock.js') return send(fs.readFileSync(path.join(root, 'ops/qa_mock.js')), 'application/javascript');
    if (p === '/__stock_engine.js') return send(fs.readFileSync(path.join(root, 'ops/stock_engine.js')), 'application/javascript');
    if (p === '/dashboard.html') return send(swap(fs.readFileSync(path.join(root, 'dashboard.html'), 'utf8')), 'text/html; charset=utf-8');
    const f = path.join(root, p);
    if (!f.startsWith(root) || p.startsWith('/ops/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nope'); }
    send(fs.readFileSync(f), MIME[path.extname(f)] || 'application/octet-stream');
  } catch (e) { res.writeHead(500); res.end(String(e)); }
});
let passed = 0;
const ok = (c, m) => { assert(c, m); passed++; };
const eq = (a, b, m) => { assert.deepEqual(a, b, m); passed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  async function open(q, vp, ctx) {
    ctx = ctx || await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(vp || { width: 1280, height: 900 });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.setRequestInterception(true);
    page.on('request', r => (r.url().startsWith(base) || r.url().startsWith('data:') ? r.continue() : r.abort()));
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    await wait(3000);
    return { page, ctx };
  }
  const vis = (p, sel) => p.$eval(sel, e => !e.hidden && e.getClientRects().length > 0).catch(() => false);
  // Tap the first real Claim button of the feed (a DOM click: the button may sit below the fold).
  async function claim(page) {
    const n = await page.$$eval('.claim-btn:not([disabled])', l => l.length);
    assert(n > 0, 'the feed has a Claim button to tap');
    await page.$eval('.claim-btn:not([disabled])', b => b.click());
    await wait(1500);
    assert(await vis(page, '#claim-receipt-overlay'), 'the claim receipt opened');
  }
  const done = async page => { await page.$eval('#claim-receipt-done', b => b.click()); await wait(300); };
  const block = p => p.evaluate(() => {
    const b = document.getElementById('claim-plan');
    return { lead: b.getAttribute('data-lead'), text: b.innerText,
      buttons: [...b.querySelectorAll('a.btn')].map(x => [x.getAttribute('data-cpl'), x.getAttribute('href')]) };
  });
  // sellers=1 seeds 9 fresh feed listings (the mock's default rows are outside the feed window).
  const FREE = 'plan=free&refcode=1&sellers=1';

  // ---- 1. Free accounts see it: trial running, trial ended, never had a trial ----
  for (const [q, why] of [[FREE + '&trial=1', 'running trial'], [FREE + '&trial=ended', 'trial ended'], [FREE, 'no trial']]) {
    const { page, ctx } = await open(q);
    await claim(page);
    ok(await vis(page, '#claim-plan'), 'plan block shown on the receipt: ' + why);
    const b = await block(page);
    ok(/5\.99/.test(b.text) && /3\.99/.test(b.text), 'both prices shown (' + why + ')');
    ok(!(await vis(page, '#claim-referral')), 'the referral box waits while the plan block shows (' + why + ')');
    ok(await vis(page, '#claim-review'), 'the review link is still shown to everyone (' + why + ')');
    ok(await vis(page, '#claim-receipt-done'), 'Done button still there (' + why + ')');
    await ctx.close();
  }

  // ---- 2. Lead plan follows the first search's site ----
  for (const [site, lead] of [['co.uk', 'solo'], ['com', 'solo'], ['fr', 'pass'], ['de', 'pass']]) {
    const { page, ctx } = await open(FREE + '&trial=1&firstsite=' + site);
    await claim(page);
    const b = await block(page);
    eq(b.lead, lead, 'lead plan on vinted.' + site);
    eq(b.buttons, lead === 'solo'
      ? [['solo', '/plans?checkout=solo&via=claim'], ['pass', '/plans?checkout=pass&via=claim']]
      : [['pass', '/plans?checkout=pass&via=claim'], ['solo', '/plans?checkout=solo&via=claim']], 'button order and links on vinted.' + site);
    await ctx.close();
  }

  // ---- 3. Paying accounts never see it and keep the referral box ----
  for (const q of ['plan=elite&refcode=1&sellers=1', 'plan=pro&active=1&refcode=1&sellers=1', 'plan=solo&active=1&refcode=1&sellers=1']) {
    const { page, ctx } = await open(q);
    await claim(page);
    ok(!(await vis(page, '#claim-plan')), 'hidden for ' + q);
    ok(await vis(page, '#claim-referral'), 'referral box shown as before for ' + q);
    await ctx.close();
  }

  // ---- 3b. A lapsed paid plan counts as Free and sees it ----
  {
    const { page, ctx } = await open('plan=pro&refcode=1&sellers=1');
    await claim(page);
    ok(await vis(page, '#claim-plan'), 'shown for a lapsed paid plan (treated as Free)');
    await ctx.close();
  }

  // ---- 4. One main button on the receipt: Done ----
  for (const site of ['co.uk', 'fr']) {
    const { page, ctx } = await open(FREE + '&trial=1&firstsite=' + site);
    await claim(page);
    const prims = await page.$$eval('#claim-receipt-overlay .btn-prim', l => l.filter(e => e.getClientRects().length > 0).map(e => e.id));
    eq(prims, ['claim-receipt-done'], 'Done is the only main button; plan buttons are quiet (vinted.' + site + ')');
    await ctx.close();
  }

  // ---- 5. Two closes without a tap: hidden for 30 days on this device, referral box returns ----
  {
    const { page, ctx } = await open(FREE + '&trial=1');
    await claim(page); ok(await vis(page, '#claim-plan'), 'first claim: shown');
    await done(page);
    ok(!(await vis(page, '#claim-receipt-overlay')), 'receipt closed');
    await claim(page); ok(await vis(page, '#claim-plan'), 'second claim: shown again');
    await done(page);
    eq(await page.evaluate(() => JSON.parse(localStorage.getItem('snypd_claim_plan')).n), 2, 'two closes counted');
    await claim(page);
    ok(!(await vis(page, '#claim-plan')), 'third claim: hidden');
    ok(await vis(page, '#claim-referral'), 'third claim: the referral box is back');
    await done(page);
    // an old count (over 30 days) no longer mutes
    await page.evaluate(() => localStorage.setItem('snypd_claim_plan', JSON.stringify({ n: 2, t: Date.now() - 31 * 864e5 })));
    await claim(page);
    ok(await vis(page, '#claim-plan'), 'shown again after 30 days');
    await done(page);
    eq(await page.evaluate(() => JSON.parse(localStorage.getItem('snypd_claim_plan')).n), 1, 'the count starts again after 30 days');
    await ctx.close();
  }

  // ---- 6. A broken stored value never breaks the receipt ----
  {
    const { page, ctx } = await open(FREE + '&trial=1');
    await page.evaluate(() => localStorage.setItem('snypd_claim_plan', '{not json'));
    await claim(page);
    ok(await vis(page, '#claim-plan'), 'shown with a broken stored value');
    await ctx.close();
  }

  // ---- 7. Phone width and French ----
  {
    const { page, ctx } = await open(FREE + '&trial=1&firstsite=co.uk', { width: 390, height: 664, isMobile: true, hasTouch: true });
    await claim(page);
    ok(await vis(page, '#claim-plan'), 'shown at 390 px');
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no sideways overflow at 390 px');
    const r = await page.$$eval('#claim-plan a.btn', l => l.map(e => Math.round(e.getBoundingClientRect().right)));
    ok(r.every(x => x <= 390), 'plan buttons inside the screen: ' + JSON.stringify(r));
    const d = await page.$eval('#claim-receipt-done', e => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; });
    ok(d[0] >= 0 && d[1] <= 664, 'Done button on the phone screen without scrolling: ' + JSON.stringify(d));
    if (process.env.CLAIM_PAY_SHOT) await page.screenshot({ path: process.env.CLAIM_PAY_SHOT });
    await ctx.close();
  }
  {
    const { page, ctx } = await open(FREE + '&trial=1&lang=fr', { width: 390, height: 664, isMobile: true, hasTouch: true });
    await claim(page);
    const t = (await block(page)).text;
    ok(/Tu as trouv/.test(t), 'French headline: ' + t.replace(/\s+/g, ' ').slice(0, 80));
    ok(/Pass 30 jours/.test(t) && /Solo/.test(t), 'French plan names');
    ok(!/Keep the next one|Hunt Pass runs/.test(t), 'no English left in the block');
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no sideways overflow in French');
    await ctx.close();
  }

  eq(errors, [], 'no page errors');
  await browser.close(); server.close();
  console.log('PASS: ' + passed + ' claim pay-ask checks.');
})().catch(e => { console.error('FAIL after ' + passed + ' checks: ' + (e && e.message)); process.exit(1); });
