/* The check-in of the new dashboard (1 Jan 2027): one lost request is a phone that wakes up or changes network. It is asked
   again before it counts as a fault; a server that is really away is still said and still counted.
   node ops/test_checkin.cjs [part of a name]   (NEXT_DIR=<folder> tests a copy of assets/next; a fresh worktree has no node_modules: set NODE_PATH) */
'use strict';
const ONLY = process.argv[2] || '', nap = ms => new Promise(r => setTimeout(r, ms)), EVERY = 4000;
let good = 0, bad = 0; const say = (n, ok, more) => { ok ? good++ : bad++; if (!ok || process.env.LOUD) console.log((ok ? 'ok   ' : 'FAIL ') + n + (more === undefined ? '' : '  [' + JSON.stringify(more) + ']')); };

/* what the next check-ins meet: ok, lost (the connection went), never (no answer), 500. The 30 s rhythm runs at 4 s */
const before = '(' + (every => {
  window.__next = []; window.__rest = 'ok'; window.__beats = []; let inner = null, hid = false, off = false; const first = window.fetch, tick = window.setInterval;
  const mine = function (u, o) {
    if (!/\/heartbeat/.test(String(u))) return inner.apply(window, arguments);
    const how = window.__next.length ? window.__next.shift() : window.__rest; window.__beats.push({ t: Date.now(), how, fresh: /"refresh":true/.test(String(o && o.body)) });
    if (how === 'lost') return Promise.reject(new TypeError('Load failed')); if (how === 'never') return new Promise(() => {}); if (how === '500') return Promise.resolve(new Response('{}', { status: 500 }));
    return inner.apply(window, arguments);
  };
  Object.defineProperty(window, 'fetch', { configurable: true, get: () => inner ? mine : first, set: v => { inner = v; } });
  window.setInterval = (f, ms, ...a) => tick(f, ms === 30000 ? every : ms, ...a);
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => hid ? 'hidden' : 'visible' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => hid }); Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => !off });
  window.__hide = v => { hid = v; document.dispatchEvent(new Event('visibilitychange')); }; window.__off = v => { off = v; };
}).toString() + ')(' + EVERY + ')';

const faults = p => p.errors.filter(e => /heartbeat failed/.test(e)).length, beats = p => p.page.evaluate(() => window.__beats), sub = p => p.text('#w-sub'), AWAY = /cannot reach our server/;
const until = async (p, f, ms, a) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await p.page.evaluate(f, a)) return Date.now() - t0 || 1; } catch (e) { /* the page is changing */ } await nap(60); } return 0; };
const count = (p, n, ms) => until(p, x => window.__beats.length >= x, ms, n);
/* sets what comes next right after a check-in, so the next one of the rhythm meets it; answers how many there were */
const next = async (p, l, rest) => { const n = (await beats(p)).length; await count(p, n + 1, EVERY + 1500); return p.page.evaluate((x, r) => { window.__next = x; if (r) window.__rest = r; return window.__beats.length; }, l, rest); };

const T = {
  'all is well': async (p, n) => { await nap(EVERY * 2 + 500); const b = await beats(p); say(n + ': one check-in per round', b.length === 3, b.length); say(n + ': no fault', !faults(p)); },
  'one lost': async (p, n) => {
    const at = await next(p, ['lost']); await count(p, at + 2, EVERY * 2 + 1500); const b = await beats(p), gap = b[at + 1].t - b[at].t; say(n + ': asked again within 2 s', gap > 900 && gap < 2000, gap); await nap(400);
    say(n + ': no fault counted', faults(p) === 0, faults(p)); say(n + ': nothing said on the page', !AWAY.test(await sub(p))); say(n + ': the check-in arrived', b[at + 1].how === 'ok', b.slice(at));
  },
  'one without an answer': async (p, n) => { const at = await next(p, ['never', 'ok', 'ok', 'ok']); await nap(8000 + 1500 + 900 + EVERY); say(n + ': no fault counted', faults(p) === 0, faults(p)); say(n + ': nothing said', !AWAY.test(await sub(p))); say(n + ': it was asked', (await beats(p))[at].how === 'never'); },
  'lost twice': async (p, n) => { await next(p, ['lost', 'lost']); await nap(EVERY + 2600); say(n + ': counted once', faults(p) === 1, faults(p)); say(n + ': not said yet', !AWAY.test(await sub(p))); },
  'server away': async (p, n) => {
    await next(p, [], 'lost'); say(n + ': it is said', !!await until(p, () => /cannot reach our server/.test(document.getElementById('w-sub').innerText), EVERY * 3 + 4000)); say(n + ': and counted', faults(p) >= 2, faults(p));
    await p.page.evaluate(() => { window.__rest = 'ok'; }); say(n + ': gone when it is back', !!await until(p, () => !/cannot reach our server/.test(document.getElementById('w-sub').innerText), EVERY + 3000));
  },
  'a refusal': async (p, n) => { const at = await next(p, ['500']); await count(p, at + 2, EVERY * 2 + 1500); const b = await beats(p), gap = b[at + 1].t - b[at].t; say(n + ': not asked again at once', gap > 3000, gap); say(n + ': counted', faults(p) === 1, faults(p)); },
  'nobody looking': async (p, n) => {
    const at = await next(p, ['lost', 'lost', 'lost', 'lost']); await p.page.evaluate(() => window.__hide(true)); await count(p, at + 2, EVERY * 2 + 1500); await nap(300); say(n + ': no fault counted', faults(p) === 0, faults(p));
    await p.page.evaluate(() => { window.__next = []; window.__hide(false); window.__back = Date.now(); }); say(n + ': checked in as soon as it is back', !!await until(p, () => window.__beats.some(x => x.t >= window.__back), 700)); await nap(400); say(n + ': nothing said', !AWAY.test(await sub(p)), await sub(p));
  },
  'refused while nobody looks': async (p, n) => { const at = await next(p, ['500']); await p.page.evaluate(() => window.__hide(true)); await count(p, at + 1, EVERY + 1500); await nap(300); say(n + ': a fault of the server still counts', faults(p) === 1, faults(p)); },
  'made up for already': async (p, n) => { const was = await next(p, ['lost']); await p.page.evaluate(() => window.__hide(true)); await count(p, was + 2, EVERY * 2 + 1500); await nap(300); const at = (await beats(p)).length; await p.page.evaluate(() => window.__hide(false)); await nap(700); say(n + ': no extra check-in', (await beats(p)).length === at, (await beats(p)).length - at); },
  'no connection': async (p, n) => { await next(p, [], 'lost'); await p.page.evaluate(() => window.__off(true)); say(n + ': it is said', !!await until(p, () => /cannot reach our server/.test(document.getElementById('w-sub').innerText), EVERY * 3 + 4000)); say(n + ': not counted as our fault', faults(p) === 0, faults(p)); },
  'put on hold': async (p, n) => { const at = await next(p, ['lost']); await count(p, at + 1, EVERY + 1500); await p.page.evaluate(() => window.SnypdDash.setPaused(true)); await nap(EVERY + 1500); say(n + ': no check-in after that', (await beats(p)).length === at + 1, (await beats(p)).length - at); say(n + ': no fault counted', faults(p) === 0, faults(p)); },
  'a new search': async (p, n) => { const at = await next(p, ['lost']); await p.page.evaluate(() => { const D = window.SnypdDash; return D.change(D.searches[0].id, { on: true }); }); await count(p, at + 2, 3500); const b = (await beats(p)).slice(at, at + 2); say(n + ': both times marked as new', b.length === 2 && b.every(x => x.fresh), b); say(n + ': no fault counted', faults(p) === 0, faults(p)); }
};
(async () => {
  const h = await require('./next_harness.cjs').start();
  try {
    await Promise.all(Object.entries(T).filter(x => x[0].includes(ONLY)).map(async ([n, run]) => {
      try {
        const p = await h.open('plan=pro&feedrpc=1', { before }); if (!await until(p, () => !!(window.SnypdDash && SnypdDash.view && SnypdDash.view().loaded), 9000)) throw new Error('the page did not start');
        await run(p, n); say(n + ': no fault in a script', !p.errors.some(e => /^page:/.test(e)), p.errors.filter(e => /^page:/.test(e))); await p.ctx.close();
      } catch (e) { say(n + ' could run', false, e.message.slice(0, 200)); }
    }));
  } finally { await h.close(); }
  console.log('check-in: ' + good + ' good, ' + bad + ' not'); process.exit(bad ? 1 : 0);
})();
