/* Setting up alerts on the new dashboard (1 Jan 2027): one lost request is a phone that wakes up or changes network. It is asked
   again, nobody reads "Alerts are off" while that is not known, and the page tries again by itself when it is back.
   node ops/test_alerts_setup.cjs [part of a name]   (NEXT_DIR=<folder> tests a copy of assets/next; a fresh worktree has no node_modules: set NODE_PATH) */
'use strict';
const ONLY = process.argv[2] || '', nap = ms => new Promise(r => setTimeout(r, ms)), AGAIN = 3000;
let good = 0, bad = 0; const say = (n, ok, more) => { ok ? good++ : bad++; if (!ok || process.env.LOUD) console.log((ok ? 'ok   ' : 'FAIL ') + n + (more === undefined ? '' : '  [' + JSON.stringify(more) + ']')); };

/* next = what the coming requests of a kind meet (sw, status, subscribe, key): ok, lost, never, 500; rest = what follows after that.
   has = this device already has alerts. The page's own wait of 30 s runs at 3 s */
const before = (o, again) => '(' + ((o, again) => {
  const next = window.__next = Object.assign({ sw: [], status: [], subscribe: [], key: [] }, o.next), rest = window.__rest = Object.assign({}, o.rest); window.__asks = []; window.__said = {}; let inner = null, hid = !!o.hidden, off = !!o.offline; const first = window.fetch, late = window.setTimeout;
  const meet = k => { const how = next[k].length ? next[k].shift() : rest[k] || 'ok'; window.__asks.push({ k, how, t: Date.now() }); return how; };
  const mine = function (u) {
    const m = /\/api\/v1\/push\/(status|subscribe|key)/.exec(String(u)); if (!m) return inner.apply(window, arguments); const how = meet(m[1]);
    if (how === 'lost') return Promise.reject(new TypeError('Load failed')); if (how === 'never') return new Promise(() => {}); if (how === '500') return Promise.resolve(new Response('{}', { status: 500 })); return inner.apply(window, arguments);
  };
  Object.defineProperty(window, 'fetch', { configurable: true, get: () => inner ? mine : first, set: v => { inner = v; } });
  window.setTimeout = (f, ms, ...a) => late(f, ms === 30000 ? again : ms, ...a);
  const reg = ServiceWorkerContainer.prototype.register; ServiceWorkerContainer.prototype.register = function () { const how = meet('sw'); return how === 'lost' ? Promise.reject(new TypeError('Failed to register a ServiceWorker: Load failed')) : how === 'never' ? new Promise(() => {}) : reg.apply(this, arguments); };
  const sub = { endpoint: 'https://push.example/1', toJSON: () => ({ endpoint: 'https://push.example/1', keys: { p256dh: 'a', auth: 'b' } }), unsubscribe: async () => true }; let have = !!o.has, perm = o.has ? 'granted' : 'default';
  PushManager.prototype.getSubscription = async () => have ? sub : null; PushManager.prototype.subscribe = async () => { have = true; return sub; };
  Object.defineProperty(Notification, 'permission', { configurable: true, get: () => perm }); Notification.requestPermission = async () => { window.__asks.push({ k: 'question', t: Date.now() }); perm = 'granted'; return perm; };
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => hid ? 'hidden' : 'visible' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => hid }); Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => !off });
  window.__hide = v => { hid = v; document.dispatchEvent(new Event('visibilitychange')); }; window.__off = v => { off = v; dispatchEvent(new Event(v ? 'offline' : 'online')); };
  setInterval(() => { const e = document.getElementById('notice-top'), t = e && e.textContent; if (t) window.__said[t.slice(0, 60)] = 1; const P = window.SnypdDash && SnypdDash.push; if (P) window.__said['state ' + P.state] = 1; }, 40);
}).toString() + ')(' + JSON.stringify(o) + ',' + again + ')';

const until = async (p, f, ms, a) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await p.page.evaluate(f, a)) return Date.now() - t0 || 1; } catch (e) { /* the page is changing */ } await nap(50); } return 0; };
const is = (p, s, ms) => until(p, x => window.SnypdDash && SnypdDash.push && SnypdDash.push.state === x, ms || 6000, s), state = p => p.page.evaluate(() => SnypdDash.push.state + '/' + SnypdDash.push.why);
const faults = p => p.errors.filter(e => /SNYPD push:/.test(e)), asks = (p, k) => p.page.evaluate(x => window.__asks.filter(a => a.k === x), k), OFF = 'Alerts are off', said = p => p.page.evaluate(() => Object.keys(window.__said));
const neverOff = async (p, n) => { const s = await said(p); say(n + ': nobody reads that alerts are off', !s.some(x => x.includes(OFF)), s); };

const T = {
  'all is well': [{ has: 1 }, async (p, n) => { say(n + ': on', !!await is(p, 'on')); await nap(1500); say(n + ': confirmed once', (await asks(p, 'subscribe')).length === 1); say(n + ': one worker', (await asks(p, 'sw')).length === 1); say(n + ': no fault', !faults(p).length, faults(p)); await neverOff(p, n); }],
  'really off': [{}, async (p, n) => { say(n + ': off', !!await is(p, 'off')); say(n + ': and it is said', !!await until(p, x => document.getElementById('notice-top').textContent.includes(x), 7000, OFF)); }],
  'confirming lost once': [{ has: 1, next: { subscribe: ['lost'] } }, async (p, n) => { say(n + ': on all the same', !!await is(p, 'on'), await state(p)); const a = await asks(p, 'subscribe'); say(n + ': asked again within 2 s', a.length === 2 && a[1].t - a[0].t > 900 && a[1].t - a[0].t < 2000, a); await nap(300); say(n + ': no fault counted', !faults(p).length, faults(p)); await neverOff(p, n); }],
  'status lost once': [{ has: 1, next: { status: ['lost'] } }, async (p, n) => { say(n + ': on all the same', !!await is(p, 'on'), await state(p)); say(n + ': no fault counted', !faults(p).length, faults(p)); }],
  'new person, worker lost once': [{ next: { sw: ['lost'] } }, async (p, n) => { say(n + ': alerts can be turned on', !!await is(p, 'off'), await state(p)); const s = await said(p); say(n + ': never given up', !s.includes('state unavailable'), s); say(n + ': no fault counted', !faults(p).length, faults(p)); }],
  'confirming without an answer': [{ has: 1, next: { subscribe: ['never'] } }, async (p, n) => { say(n + ': on all the same', !!await is(p, 'on', 12500), await state(p)); say(n + ': no fault counted', !faults(p).length, faults(p)); }],
  'worker without an answer': [{ next: { sw: ['never'] } }, async (p, n) => { say(n + ': not waited for without end', !!await is(p, 'off', 14500), await state(p)); }],
  'confirming lost twice': [{ has: 1, next: { subscribe: ['lost', 'lost'] } }, async (p, n) => { say(n + ': counted', !!await until(p, () => window.__asks.filter(a => a.k === 'subscribe').length >= 2, 6000)); await nap(250); say(n + ': once', faults(p).length === 1, faults(p)); say(n + ': not known yet', await state(p) === 'pending/lost', await state(p)); say(n + ': repaired by itself', !!await is(p, 'on', AGAIN + 2500), await state(p)); await neverOff(p, n); }],
  'server away': [{ has: 1, rest: { subscribe: 'lost' } }, async (p, n) => { say(n + ': it is said in the end', !!await is(p, 'error', AGAIN * 2 + 12000), await state(p)); say(n + ': counted once, not every time', faults(p).length === 1, faults(p)); const k = (await asks(p, 'subscribe')).length; await p.page.evaluate(() => { window.__rest.subscribe = 'ok'; window.__hide(true); window.__hide(false); }); say(n + ': on again when the page comes back', !!await is(p, 'on', 3000), k); }],
  'a refusal': [{ has: 1, next: { subscribe: ['500'] } }, async (p, n) => { say(n + ': said at once', !!await is(p, 'error'), await state(p)); say(n + ': counted', faults(p).length === 1, faults(p)); await nap(AGAIN + 1000); say(n + ': not asked again by itself', (await asks(p, 'subscribe')).length === 1, (await asks(p, 'subscribe')).length); }],
  'nobody looking': [{ has: 1, hidden: 1, next: { subscribe: ['lost'] } }, async (p, n) => { await until(p, () => window.__asks.some(a => a.k === 'subscribe'), 6000); await nap(AGAIN + 1000); say(n + ': not asked again while away', (await asks(p, 'subscribe')).length === 1); say(n + ': no fault counted', !faults(p).length, faults(p)); await p.page.evaluate(() => window.__hide(false)); say(n + ': on when the page is back', !!await is(p, 'on', 1500), await state(p)); await neverOff(p, n); }],
  'no connection': [{ has: 1, offline: 1, next: { status: ['lost', 'lost'] } }, async (p, n) => { await until(p, () => window.__asks.filter(a => a.k === 'status').length >= 2, 6000); await nap(AGAIN + 800); say(n + ': not counted as our fault', !faults(p).length, faults(p)); say(n + ': it waits', await state(p) === 'pending/lost', await state(p)); await p.page.evaluate(() => window.__off(false)); say(n + ': on when the connection is back', !!await is(p, 'on', 1500), await state(p)); }],
  'a tap while it is not known': [{ next: { sw: ['lost', 'lost'] } }, async (p, n) => { say(n + ': not known', !!await until(p, () => SnypdDash.push.why === 'lost', 5000), await state(p)); await p.page.evaluate(() => { window.__from = window.__asks.length; return window.SNYPD.enableAlerts(); }); say(n + ': the tap works', await state(p) === 'on/', await state(p)); const a = await p.page.evaluate(() => window.__asks.slice(window.__from).map(x => x.k)); say(n + ': the question comes before any request', a[0] === 'question', a); await nap(AGAIN + 800); say(n + ': and it stays on', await state(p) === 'on/', await state(p)); }],
  'a tap during another try': [{ next: { sw: ['lost', 'lost'], status: ['never', 'lost'] } }, async (p, n) => { await until(p, () => SnypdDash.push.why === 'lost', 5000); say(n + ': another try is running', !!await until(p, () => window.__asks.some(a => a.k === 'status'), AGAIN + 2500)); await p.page.evaluate(() => window.SNYPD.enableAlerts()); say(n + ': the tap works', await state(p) === 'on/', await state(p)); await nap(10500); say(n + ': what that try finds no longer counts', await state(p) === 'on/' && faults(p).length === 1, [await state(p), faults(p)]); }],
  'turning on, one request lost': [{ next: { key: ['lost'], subscribe: ['lost'] } }, async (p, n) => { await is(p, 'off'); await p.page.evaluate(() => window.SNYPD.enableAlerts()); say(n + ': on all the same', await state(p) === 'on/', await state(p)); say(n + ': no fault counted', !faults(p).length, faults(p)); }]
};
(async () => {
  const h = await require('./next_harness.cjs').start();
  try {
    await Promise.all(Object.entries(T).filter(x => x[0].includes(ONLY)).map(async ([n, [o, run]]) => {
      try { const p = await h.open('plan=elite&devs=0&feedrpc=1', { before: before(o, AGAIN) }); await run(p, n); say(n + ': no fault in a script', !p.errors.some(e => /^page:/.test(e)), p.errors.filter(e => /^page:/.test(e))); await p.ctx.close(); }
      catch (e) { say(n + ' could run', false, e.message.slice(0, 200)); }
    }));
  } finally { await h.close(); }
  console.log('alerts set-up: ' + good + ' good, ' + bad + ' not'); process.exit(bad ? 1 : 0);
})();
