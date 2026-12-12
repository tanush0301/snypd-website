/*
 * Refused notifications on computer and Android (12 Dec 2026): a closed browser question is not a block, a blocked
 * browser gets the steps to re-allow plus Discord, and the two cases are recorded apart.
 *   node ops/test_alerts_refused.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
 * The REAL dashboard.html in headless Chrome with ops/qa_mock.js; only the browser's notification permission and
 * push subscription are stubbed. window.__perm(v) sets the permission, window.__grant(v) sets what the question answers.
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
const ANDROID = 'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36';
const PHONE = { width: 390, height: 844, isMobile: true, hasTouch: true };

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  // pr: { ua, vp, perm: permission at load, grant: what the browser's question answers }
  async function open(pr, q) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    if (pr.ua) await page.setUserAgent(pr.ua);
    await page.setViewport(pr.vp || { width: 1280, height: 900 });
    await page.emulateTimezone('Europe/Brussels');
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.setRequestInterception(true);
    page.on('request', r => (r.url().startsWith(base) || r.url().startsWith('data:') ? r.continue() : r.abort()));
    await page.evaluateOnNewDocument((perm0, grant0) => {
      let perm = perm0, grant = grant0, sub = null;
      window.__perm = v => { perm = v; };
      window.__grant = v => { grant = v; };
      window.__asked = 0;
      Object.defineProperty(Notification, 'permission', { configurable: true, get: () => perm });
      Notification.requestPermission = async () => { window.__asked++; perm = grant; return perm; };
      const mk = () => ({ endpoint: 'https://push.example/qa', toJSON() { return { endpoint: this.endpoint, keys: { p256dh: 'a', auth: 'b' } }; }, unsubscribe: async () => { sub = null; return true; } });
      PushManager.prototype.getSubscription = async function () { return sub; };
      PushManager.prototype.subscribe = async function () { if (perm !== 'granted') throw new DOMException('denied', 'NotAllowedError'); sub = mk(); return sub; };
      ServiceWorkerRegistration.prototype.showNotification = async function () {};
    }, pr.perm || 'default', pr.grant || 'default');
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    await page.waitForFunction(() => window.SNYPD && window.SNYPD.alertsStatus, { timeout: 15000 });
    await page.evaluate(() => window.SNYPD.alertsStatus());
    await wait(2500);
    return { page, ctx };
  }
  const vis = (p, sel) => p.$eval(sel, e => !e.hidden && e.getClientRects().length > 0).catch(() => false);
  const text = (p, sel) => p.$eval(sel, e => e.textContent.trim()).catch(() => null);
  const status = p => p.evaluate(() => window.SNYPD.alertsStatus());
  const sent = p => p.evaluate(() => (window.__qa_auth_updates || []).filter(u => u && u.data && u.data.fs).map(u => u.data.fs));
  async function toAlertsStep(page) {
    ok(await vis(page, '#wiz-step-1'), 'the wizard opens for an account without a hunt');
    await page.type('#wiz-q-words', 'levis 501');
    await page.type('#wiz-q-max', '20');
    await page.click('#wiz-q-save'); await wait(1500);
    ok(await vis(page, '#wiz-step-2'), 'alerts step shown');
  }
  const NEW = 'plan=free&hunts=0&boot=1&joined=fresh';
  const HAS_HUNT = 'plan=elite&pr=1';

  // ---- 1. Wizard, computer: the browser's question is closed without an answer ------------------------------
  {
    const { page, ctx } = await open({ grant: 'default' }, NEW);
    await toAlertsStep(page);
    await page.click('#wiz-enable-alerts'); await wait(3200);
    const res = await text(page, '#wiz-alert-result');
    ok(/question was closed/.test(res) && /choose Allow/.test(res), 'closed question: says so and how to go on, got: ' + res);
    ok(!/blocked/i.test(res), 'closed question is not called blocked');
    eq(await text(page, '#wiz-enable-alerts'), 'Try again', 'closed question: Try again (it can work)');
    ok(await vis(page, '#wiz-overlay'), 'the wizard stays open');
    let st = await status(page);
    eq([st.state, st.dismissed, st.ready], ['off', true, true], 'state stays off, flagged dismissed');
    ok(!(await vis(page, '#alerts-chip')), 'no "blocked" chip for a closed question');
    await wait(3800);
    let last = (await sent(page)).pop();
    eq([last.al, last.al_try], ['dismissed', 1], 'recorded as dismissed, not as a refusal');
    // second try: the browser asks again and the user allows
    await page.evaluate(() => window.__grant('granted'));
    await page.click('#wiz-enable-alerts'); await wait(3200);
    eq(await page.evaluate(() => window.__asked), 2, 'the browser was asked a second time');
    st = await status(page);
    eq([st.state, st.dismissed], ['on', false], 'alerts on after the second try');
    ok(!(await vis(page, '#wiz-overlay')), 'the wizard closes once alerts are on');
    await wait(3800);
    last = (await sent(page)).pop();
    eq([last.al, last.al_try], ['on', 2], 'then recorded as on');
    await ctx.close();
  }

  // ---- 2. Wizard, Android: blocked by the browser ------------------------------------------------------------
  {
    const { page, ctx } = await open({ ua: ANDROID, vp: PHONE, grant: 'denied' }, NEW);
    await toAlertsStep(page);
    eq(await page.$eval('#wiz-discord-btn', e => e.className), 'btn btn-ghost', 'Discord button is secondary before a refusal');
    await page.click('#wiz-enable-alerts'); await wait(3200);
    const res = await text(page, '#wiz-alert-result');
    ok(/has blocked notifications for snypd\.store/.test(res) && /will not ask again/.test(res), 'blocked: says so, got: ' + res);
    ok(/site settings/.test(res) && /set Notifications to Allow/.test(res), 'blocked: the steps to re-allow');
    ok(/Or get your alerts in Discord instead\./.test(res), 'blocked: Discord is put forward');
    ok(/Your hunt keeps running/.test(res), 'blocked: the hunt keeps running');
    eq(await text(page, '#wiz-enable-alerts'), 'I allowed them, try again', 'no bare "Try again" when blocked');
    ok(await vis(page, '#wiz-discord-btn'), 'Discord button visible');
    eq(await page.$eval('#wiz-discord-btn', e => e.className), 'btn btn-prim', 'Discord button becomes the main one');
    eq((await status(page)).state, 'denied', 'state denied');
    ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0), 'phone: no sideways scroll');
    await wait(3800);
    const last = (await sent(page)).pop();
    eq([last.al, last.al_try], ['denied', 1], 'a block is still recorded as denied');
    // still blocked: the retry says the same, does not close
    await page.click('#wiz-enable-alerts'); await wait(1500);
    ok(await vis(page, '#wiz-overlay') && /has blocked notifications/.test(await text(page, '#wiz-alert-result')), 'retry while still blocked: stays, same steps');
    // re-allowed in the browser settings: the retry turns alerts on in that one tap
    await page.evaluate(() => window.__perm('granted'));
    await page.click('#wiz-enable-alerts'); await wait(3200);
    eq((await status(page)).state, 'on', 're-allowed: alerts on with one tap');
    ok(!(await vis(page, '#wiz-overlay')), 'the wizard closes');
    await ctx.close();
  }

  // ---- 3. Wizard, blocked, Discord already connected: no Discord offer ----------------------------------------
  {
    const { page, ctx } = await open({ grant: 'denied' }, NEW + '&dc=linked');
    await toAlertsStep(page);
    await page.click('#wiz-enable-alerts'); await wait(3200);
    const res = await text(page, '#wiz-alert-result');
    ok(/has blocked notifications/.test(res) && !/Discord/.test(res), 'linked: steps without a Discord offer, got: ' + res);
    await ctx.close();
  }

  // ---- 4. Dashboard, computer, browser already blocked at load ----------------------------------------------
  {
    const { page, ctx } = await open({ perm: 'denied' }, HAS_HUNT);
    ok(await vis(page, '#alerts-setup-card'), 'blocked: the card is shown, not only the chip');
    eq(await page.$eval('#alerts-setup-card', e => e.dataset.kind), 'blocked', 'card kind');
    eq(await text(page, '#alerts-setup-title'), 'Notifications are blocked in this browser', 'card title');
    const t = await text(page, '#alerts-setup-text');
    ok(/^Your browser will not ask again\./.test(t) && /site settings/.test(t) && /Or get your alerts in Discord instead\./.test(t), 'card text: steps + Discord, got: ' + t);
    eq(await text(page, '#alerts-setup-resume'), 'I allowed them', 'main button');
    ok(await vis(page, '#alerts-setup-discord'), 'Discord button on the card');
    ok(await vis(page, '#alerts-chip'), 'the chip stays');
    ok(!(await vis(page, '#wiz-overlay')), 'no wizard yet');
    // still blocked
    await page.click('#alerts-setup-resume'); await wait(1500);
    ok(!(await vis(page, '#wiz-overlay')), 'the button does not open the wizard when blocked');
    ok(/^Still blocked\. /.test(await text(page, '#alerts-setup-text')), 'still blocked: the card says so');
    eq(await page.evaluate(() => window.__asked), 0, 'the browser is never asked while blocked');
    // re-allowed
    await page.evaluate(() => window.__perm('granted'));
    await page.click('#alerts-setup-resume'); await wait(3200);
    eq((await status(page)).state, 'on', 're-allowed: alerts on with one tap');
    ok(!(await vis(page, '#alerts-setup-card')), 'card gone once alerts are on');
    eq(await text(page, '#alerts-chip'), 'Alerts on', 'chip says on');
    await ctx.close();
  }

  // ---- 5. Dashboard, blocked: the Discord button starts the Discord connection ------------------------------
  {
    const { page, ctx } = await open({ perm: 'denied' }, HAS_HUNT);
    await page.click('#alerts-setup-discord'); await wait(1200);
    eq(await page.evaluate(() => window.__dcCalls || []), ['/api/v1/discord/code'], 'a link code is requested');
    eq(await text(page, '#prof-discord-code'), 'QA7K2M', 'the code is shown in Profile');
    ok(await vis(page, '#prof-discord-row'), 'Profile row visible');
    await ctx.close();
  }

  // ---- 6. Dashboard, blocked, Discord already connected: no card ---------------------------------------------
  {
    const { page, ctx } = await open({ perm: 'denied' }, HAS_HUNT + '&dc=linked');
    ok(!(await vis(page, '#alerts-setup-card')), 'linked: no card');
    ok(await vis(page, '#alerts-chip'), 'linked: the chip still says blocked');
    await ctx.close();
  }

  // ---- 7. Dashboard, not blocked: the card is as before ------------------------------------------------------
  {
    const { page, ctx } = await open({ perm: 'default' }, HAS_HUNT);
    ok(await vis(page, '#alerts-setup-card'), 'off: card shown');
    eq([await text(page, '#alerts-setup-title'), await text(page, '#alerts-setup-resume'), await page.$eval('#alerts-setup-card', e => e.dataset.kind)],
      ['Finish setting up alerts on this device', 'Set up alerts', 'setup'], 'off: unchanged wording');
    ok(!(await vis(page, '#alerts-setup-discord')), 'off: no Discord button on the card');
    await page.click('#alerts-setup-resume'); await wait(800);
    ok(await vis(page, '#wiz-step-2'), 'off: the button opens the alerts step as before');
    await ctx.close();
  }

  // ---- 8. Blocked + "Not now": the card stays away -----------------------------------------------------------
  {
    const { page, ctx } = await open({ perm: 'denied' }, HAS_HUNT);
    await page.click('#alerts-setup-later'); await wait(300);
    ok(!(await vis(page, '#alerts-setup-card')), 'Not now hides the blocked card');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.SNYPD && window.SNYPD.alertsStatus, { timeout: 15000 });
    await wait(2500);
    ok(!(await vis(page, '#alerts-setup-card')), 'and it stays hidden after a reload');
    await ctx.close();
  }

  // ---- 9. Android phone in its first days, blocked: the steps are readable ------------------------------------
  {
    const { page, ctx } = await open({ ua: ANDROID, vp: PHONE, perm: 'denied' }, 'plan=free&trial=1&boot=1&joined=fresh');
    ok(await page.evaluate(() => document.body.hasAttribute('data-first-days')), 'first-days layout is on');
    ok(await vis(page, '#alerts-setup-card'), 'phone: blocked card shown');
    ok(await vis(page, '#alerts-setup-text'), 'phone: the steps are not hidden in the compact layout');
    ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0), 'phone: no sideways scroll');
    await ctx.close();
  }

  eq(errors, [], 'no page errors');
  await browser.close(); server.close();
  console.log('all ' + passed + ' refused-alerts checks pass');
})().catch(e => { console.error('FAIL:', e.message); process.exit(1); });
