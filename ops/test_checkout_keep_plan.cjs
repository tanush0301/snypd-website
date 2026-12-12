/*
 * Keep the chosen plan after a closed checkout + real source + form load time (12 Dec 2026).
 *   node ops/test_checkout_keep_plan.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path;
 *   in a fresh worktree set NODE_PATH to the main checkout's node_modules)
 * Serves the repo's own files. supabase-js and Whop's elements.js are replaced by small fakes; every other request
 * to another host is blocked, so nothing reaches production, no account is used and nothing is paid.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const R = require(path.join(root, 'assets', 'checkout-record.js'));
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  let f = path.join(root, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(root, p + '.html');
  if (!f.startsWith(root) || p.startsWith('/ops/') || !fs.existsSync(f)) { res.writeHead(404); return res.end('nope'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  res.end(fs.readFileSync(f));
});

const FAKE_SUPABASE = `(function () {
  var S = window.__SB || { signedIn: false };
  S.updates = [];
  S.meta = S.meta || {};
  function user() { return { id: 'test-account', email: 'test@example.invalid', created_at: '2026-11-01T00:00:00Z',
    user_metadata: JSON.parse(JSON.stringify(S.meta)) }; }
  function q(row) { var o = { select: function () { return o; }, eq: function () { return o; },
    maybeSingle: function () { return Promise.resolve({ data: row, error: null }); } }; return o; }
  window.supabase = { createClient: function () { return {
    auth: {
      getSession: function () { return Promise.resolve({ data: { session: S.signedIn ? { user: user() } : null }, error: null }); },
      getUser: function () { return Promise.resolve({ data: { user: S.signedIn ? user() : null }, error: null }); },
      updateUser: function (p) {
        S.updates.push(JSON.parse(JSON.stringify(p)));
        if (p && p.data) for (var k in p.data) S.meta[k] = p.data[k];
        return Promise.resolve({ data: { user: user() }, error: null });
      },
      onAuthStateChange: function () { return { data: { subscription: { unsubscribe: function () {} } } }; }
    },
    from: function (t) {
      if (t === 'users') return q({ subscription_plan: S.plan || 'free', sub_status: S.status || '', whop_manage_url: null,
        whop_product_id: S.product || null, pass_expires_at: null });
      return q({ value: 1234 });
    },
    rpc: function () { return Promise.resolve({ data: null, error: null }); }
  }; } };
})();`;

const FAKE_WHOP = `window.WhopElements = function () { return { checkout: { create: function (opts) {
  (window.__whop = window.__whop || []).push(opts);
  return { create: function () { return { mount: function () {
    setTimeout(function () { if (opts.onLoadingChange) { opts.onLoadingChange(true); setTimeout(function () { opts.onLoadingChange(false); }, 120); } }, 10);
  } }; } };
} } }; };`;

let passed = 0;
const ok = (c, m) => { assert(c, m); passed++; };
const eq = (a, b, m) => { assert.deepEqual(a, b, m); passed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  // ---- recorder core (no browser) ----
  eq(R.source('?checkout=pass&via=claim', '', 'https://x'), 'dash:claim', 'claim receipt link is its own source');
  eq(R.source('?checkout=solo&via=ffp', '', 'https://x'), 'dash:ffp', 'first-find card link is its own source');
  eq(R.source('?checkout=solo&via=recap', '', 'https://x'), 'dash:recap', 'trial recap link is its own source');
  eq(R.source('?checkout=pro&via=intent', '', 'https://x'), 'dash:intent', 'plan picked at sign-up is its own source');
  eq(R.source('?checkout=pro', '', 'https://x'), 'signup', 'an untagged link stays "signup"');
  eq(R.source('?checkout=pro&via=evil', '', 'https://x'), 'signup', 'an unknown tag is not stored');
  eq(R.source('?checkout=pro&via=__proto__', '', 'https://x'), 'signup', 'an object key is not a tag');
  eq(R.source('?checkout=pro&status=failed&via=claim', 'https://x/dashboard', 'https://x'), 'dash', 'a return from the bank page is not a tagged open');
  eq(R.source('?promo=ABC&checkout=pro&via=claim', '', 'https://x'), 'email', 'an email link stays "email"');
  let co = R.merge(null, { k: 'open', plan: 'pass', src: 'dash:claim' }, 't1');
  eq([co.src, co.src1], ['dash:claim', 'dash:claim'], 'tagged source is kept in the record');
  co = R.merge(co, { k: 'load', ms: 2345.6 }, 't2');
  eq([co.ld, co.lm], [1, 2346], 'load time stored in whole milliseconds');
  eq(R.merge(co, { k: 'load', ms: 999999 }, 't3').lm, 60000, 'load time is capped at a minute');
  eq(R.merge(co, { k: 'load', ms: -5 }, 't3').lm, 2346, 'a negative load time is ignored');
  eq(R.merge(co, { k: 'load' }, 't3').lm, 2346, 'a load without a time keeps the last one');
  eq(R.merge(co, { k: 'load', ms: 'abc' }, 't3').lm, 2346, 'a non-number load time is ignored');
  co = R.merge(co, { k: 'open', plan: 'pass', src: 'keep' }, 't4');
  eq([co.src, co.src1, co.o], ['keep', 'dash:claim', 2], 'a reopen from the keep line is "keep", first source kept');
  eq(R.merge(null, { k: 'open', plan: 'pass', src: 'dash:other' }, 't1').src, undefined, 'an unknown dashboard source is refused');

  // ---- dashboard links ----
  const dash = fs.readFileSync(path.join(root, 'dashboard.html'), 'utf8');
  const links = dash.match(/\/plans\?checkout=[^"'<\s]*/g) || [];
  eq(links.filter(l => !/via=|' \+ intent\.plan/.test(l) && l !== "/plans?checkout=").length, 0, 'no untagged plan link left in the dashboard');
  eq((dash.match(/via=ffp/g) || []).length, 2, 'first-find card: 2 tagged links');
  eq((dash.match(/via=recap/g) || []).length, 2, 'trial recap: 2 tagged links');
  eq((dash.match(/via=claim/g) || []).length, 2, 'claim receipt: 2 tagged links');
  ok(dash.includes("'/plans?checkout=' + intent.plan + '&via=intent'"), 'plan picked at sign-up: tagged link');

  // ---- the real page ----
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  async function open(url, sb, pre) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport({ width: 390, height: 664, isMobile: true, hasTouch: true });
    page.on('pageerror', e => errors.push(url + ': ' + e.message));
    page.__outside = [];
    await page.evaluateOnNewDocument((s, pre) => {
      window.__SB = s;
      if (pre && !sessionStorage.getItem('__pre')) { sessionStorage.setItem('__pre', '1'); sessionStorage.setItem('snypd_keep_plan', pre); }
    }, sb, pre || null);
    await page.setRequestInterception(true);
    page.on('request', r => {
      const u = r.url();
      if (u.startsWith(base) || u.startsWith('data:')) return r.continue();
      if (/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js/.test(u)) return r.respond({ status: 200, contentType: 'application/javascript', body: FAKE_SUPABASE });
      if (/cdn\.whop\.com\/elements/.test(u)) return r.respond({ status: 200, contentType: 'application/javascript', body: FAKE_WHOP });
      page.__outside.push(u);
      return r.abort();
    });
    await page.goto(base + url, { waitUntil: 'domcontentloaded' });
    return { page, ctx };
  }
  const overlayOpen = (page, k) => page.evaluate(k => { const o = document.querySelector('[data-whop-embed-overlay="' + k + '"]'); return !!o && !o.hidden; }, k);
  const anyOverlay = page => page.evaluate(() => !!document.querySelector('[data-whop-embed-overlay]:not([hidden])'));
  const waitOpen = async (page, k) => { for (let i = 0; i < 80 && !(await overlayOpen(page, k)); i++) await wait(50); };
  const keep = page => page.evaluate(() => {
    const b = document.getElementById('keep-plan'), a = document.getElementById('keep-plan-open');
    const r = b.getBoundingClientRect();
    return { shown: !b.hidden && b.getClientRects().length > 0, text: document.getElementById('keep-plan-text').textContent,
      link: a.textContent, plan: a.getAttribute('data-keep'), href: a.getAttribute('href'),
      kept: [...document.querySelectorAll('[data-plan-card][data-kept]')].map(c => c.getAttribute('data-plan-card')),
      inView: r.top >= 0 && r.bottom <= window.innerHeight, overflow: document.documentElement.scrollWidth - window.innerWidth,
      stored: sessionStorage.getItem('snypd_keep_plan'), bodyLocked: document.body.style.overflow };
  });
  const lastCo = async page => { const u = await page.evaluate(() => window.__SB.updates); return u.length ? u[u.length - 1].data.co : null; };

  // 1. Claim receipt -> Hunt Pass: form opens by itself (unchanged), close it, the plan stays.
  let { page, ctx } = await open('/plans?checkout=pass&via=claim', { signedIn: true });
  await waitOpen(page, 'pass');
  ok(await overlayOpen(page, 'pass'), 'a chosen plan still opens its checkout (unchanged)');
  let k0 = await keep(page);
  ok(!k0.shown, 'no keep line while the checkout is open');
  await wait(400);
  await page.evaluate(() => document.querySelector('[data-whop-embed-overlay="pass"] [data-whop-embed-close]').click());
  await wait(300);
  ok(!(await anyOverlay(page)), 'the close button closes it');
  let k1 = await keep(page);
  ok(k1.shown, 'keep line shows after the close');
  ok(k1.text.includes('HUNT PASS') && k1.text.includes('3.99'), 'it names the plan and its price: ' + k1.text);
  ok(k1.text.includes('once, no subscription.'), 'Hunt Pass is described as one payment');
  ok(!/a month/.test(k1.text), 'Hunt Pass is never described as monthly');
  ok(k1.text.includes('Nothing was charged.'), 'it says nothing was charged');
  ok(/^Continue to payment/.test(k1.link), 'the link says what it does');
  eq(k1.plan, 'pass', 'the link reopens the same plan');
  ok(/^https:\/\/whop\.com\/checkout\/plan_/.test(k1.href), 'the link has a hosted fallback address');
  eq(k1.kept, ['pass'], 'only the Hunt Pass card is marked');
  ok(k1.inView, 'the line is inside the phone screen after the close');
  ok(k1.overflow <= 0, 'no sideways scroll at 390 px');
  eq(k1.bodyLocked, '', 'page scrolling is released');
  ok(k1.stored && JSON.parse(k1.stored).k === 'pass', 'the plan is remembered for this tab');
  await wait(2200);
  co = await lastCo(page);
  eq([co.src, co.src1, co.p, co.o, co.c, co.ld], ['dash:claim', 'dash:claim', 'pass', 1, 1, 1], 'record: Hunt Pass from the claim receipt, loaded, closed');
  ok(Number.isInteger(co.lm) && co.lm >= 100 && co.lm < 5000, 'form load time recorded: ' + co.lm);

  // 2. Tap the keep line: the same checkout reopens, recorded as "keep".
  await page.evaluate(() => document.getElementById('keep-plan-open').click());
  await waitOpen(page, 'pass');
  ok(await overlayOpen(page, 'pass'), 'the keep line reopens the checkout');
  eq(await page.evaluate(() => location.pathname), '/plans', 'the tap does not leave the page');
  await wait(2200);
  co = await lastCo(page);
  eq([co.src, co.src1, co.o], ['keep', 'dash:claim', 2], 'record: second open came from the keep line');

  // 3. Close again, reload: the line is still there, nothing opens by itself.
  await page.keyboard.press('Escape');
  await wait(300);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await wait(1500);
  ok(!(await anyOverlay(page)), 'a reload never opens a checkout by itself');
  let k3 = await keep(page);
  ok(k3.shown && k3.plan === 'pass', 'the keep line survives a reload');
  eq(k3.kept, ['pass'], 'the card is marked again after a reload');

  // 4. Pay: the line goes away for good.
  await page.evaluate(() => document.getElementById('keep-plan-open').click());
  await waitOpen(page, 'pass');
  await wait(300);
  await page.evaluate(() => { const o = window.__whop[window.__whop.length - 1]; o.onComplete({ result: 'payment' }); });
  await wait(200);
  let k4 = await keep(page);
  ok(!k4.shown, 'keep line hidden after a payment');
  eq(k4.stored, null, 'the remembered plan is cleared after a payment');
  await page.keyboard.press('Escape');
  await wait(300);
  ok(!(await keep(page)).shown, 'closing a paid checkout does not bring the line back');
  eq(page.__outside.filter(u => !/fonts\.|gstatic/.test(u)).length, 0, 'no request to another host: ' + page.__outside.slice(0, 3).join(' '));
  await ctx.close();

  // 5. Untagged link (homepage plan button -> sign-up): Solo, monthly wording, source "signup".
  ({ page, ctx } = await open('/plans?checkout=solo', { signedIn: true }));
  await waitOpen(page, 'solo');
  await wait(300);
  await page.keyboard.press('Escape');
  await wait(300);
  let k5 = await keep(page);
  ok(k5.shown && k5.text.includes('SOLO') && k5.text.includes('5.99'), 'Solo: plan and price named: ' + k5.text);
  ok(k5.text.includes('a month, cancel any time.'), 'Solo is described as monthly');
  ok(!/once/.test(k5.text), 'Solo is never described as one payment');
  eq(k5.kept, ['solo'], 'the Solo card is marked');
  await wait(2200);
  eq((await lastCo(page)).src, 'signup', 'an untagged open is still "signup"');
  // a button on a card: the mark moves with the last closed plan
  await page.$eval('a[data-cta="pro"][data-act="checkout"]', a => a.click());
  await waitOpen(page, 'pro');
  await wait(300);
  await page.keyboard.press('Escape');
  await wait(300);
  let k5b = await keep(page);
  ok(k5b.text.includes('PRO') && k5b.plan === 'pro', 'the line follows the last closed plan');
  eq(k5b.kept, ['pro'], 'only one card is marked at a time');
  await ctx.close();

  // 6. A remembered plan older than 30 minutes is dropped.
  ({ page, ctx } = await open('/plans', { signedIn: true }, JSON.stringify({ k: 'pass', t: Date.now() - 31 * 60 * 1000 })));
  await wait(1500);
  let k6 = await keep(page);
  ok(!k6.shown, 'a 31-minute-old plan is not shown');
  eq(k6.stored, null, 'and it is removed');
  await ctx.close();

  // 7. A fresh remembered plan with junk in it shows nothing.
  ({ page, ctx } = await open('/plans', { signedIn: true }, JSON.stringify({ k: '<img src=x>', t: Date.now() })));
  await wait(1500);
  ok(!(await keep(page)).shown, 'an unknown plan name is never shown');
  await ctx.close();
  ({ page, ctx } = await open('/plans', { signedIn: true }, 'not json'));
  await wait(1500);
  ok(!(await keep(page)).shown, 'unreadable storage shows nothing');
  await ctx.close();

  // 8. Signed out: nothing shown even with a remembered plan.
  ({ page, ctx } = await open('/plans', { signedIn: false }, JSON.stringify({ k: 'pass', t: Date.now() })));
  await wait(1500);
  ok(!(await keep(page)).shown, 'signed out: no keep line');
  await ctx.close();

  // 9. An account on an active paid plan: nothing shown.
  ({ page, ctx } = await open('/plans', { signedIn: true, plan: 'pro', status: 'active', product: 'prod_x' }, JSON.stringify({ k: 'pass', t: Date.now() })));
  await wait(1500);
  ok(!(await keep(page)).shown, 'paying account: no keep line');
  await ctx.close();

  eq(errors, [], 'no page errors');
  await browser.close();
  server.close();
  console.log('checkout keep plan: ' + passed + ' checks passed');
})().catch(e => { console.error('FAILED after ' + passed + ' checks: ' + (e && e.message)); process.exit(1); });
