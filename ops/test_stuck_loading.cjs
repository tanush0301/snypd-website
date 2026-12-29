/* Requests that never get an answer, on both dashboards (29 Dec 2026): the page asks again by itself, says so after 10 seconds and
   offers a button that can really be tapped. Also: a page on hold still shows its finds.
   node ops/test_stuck_loading.cjs [unit|new|old] [part of a name]   (a fresh worktree has no node_modules: set NODE_PATH to the main checkout's) */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), ONLY = process.argv[2] || '', FEED = '&feedrpc=1', nap = ms => new Promise(r => setTimeout(r, ms));
let good = 0, bad = 0; const say = (n, ok, more) => { ok ? good++ : bad++; if (!ok || process.env.LOUD) console.log((ok ? 'ok   ' : 'FAIL ') + n + (more === undefined ? '' : '  [' + JSON.stringify(more) + ']')); };

/* the first n questions of a kind stay without an answer: { boot, feed, beat, session } */
const hang = (w, hold, stale) => '(() => { const left = ' + JSON.stringify(w) + ', never = () => new Promise(() => {}); window.__asked = {}; ' + (hold ? 'localStorage.setItem("snypd_manual_paused", "true"); ' : '')
  + 'const hit = k => { window.__asked[k] = (window.__asked[k] || 0) + 1; if (left[k] > 0) { left[k]--; return true; } return false; }; let lib, inner = null; const first = window.fetch;'
  + 'Object.defineProperty(window, "supabase", { configurable: true, get: () => lib, set: v => { lib = { createClient: function () { const c = v.createClient.apply(v, arguments), rpc = c.rpc, gs = c.auth.getSession;'
  + 'c.rpc = function (n) { const k = n === "dashboard_boot" ? "boot" : n === "dashboard_feed" ? "feed" : ""; if (k && hit(k)) return never(); const r = rpc.apply(c, arguments); return ' + (stale ? 'k === "feed" ? Promise.resolve(r).then(x => { if (x.data) x.data.newest_fetched_at = new Date(Date.now() - 40 * 60000).toISOString(); return x; }) : ' : '') + 'r; };'
  + 'c.auth.getSession = function () { return hit("session") ? never() : gs.apply(c.auth, arguments); }; return c; } }; } });'
  + 'const mine = function (u) { return /heartbeat/.test(String(u)) && hit("beat") ? never() : inner.apply(window, arguments); }; Object.defineProperty(window, "fetch", { configurable: true, get: () => inner ? mine : first, set: v => { inner = v; } }); })();';

async function unit() {
  const quick = 100, calls = [], ctx = { console, URL, Response, AbortController, Promise, TypeError, setTimeout: (f, ms) => setTimeout(f, ms / quick), clearTimeout, setInterval, clearInterval, document: { hidden: false } }; let answer = null;
  ctx.window = ctx; ctx.fetch = (u, o) => { calls.push({ u: String(u), o: o || {} }); return answer(u, o); }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'assets', 'time-limits.js'), 'utf8'), ctx); const N = ctx.SNYPD_NET, never = () => new Promise(() => {});
  const ends = async p => { const r = await Promise.race([Promise.resolve(p).then(v => ({ v }), e => ({ e })), nap(400).then(() => ({ open: true }))]); return r; }, B = 'https://x.supabase.co';
  answer = never; let r = await ends(N.fetch(B + '/auth/v1/token?grant_type=refresh_token', { method: 'POST' })); say('renewing the sign-in gets a limit', !!r.e && N.lost(r.e)); say('and is really cut off', calls[0].o.signal.aborted);
  r = await ends(N.fetch(B + '/rest/v1/user_searches?select=*')); say('a read gets a limit', !!r.e && N.lost(r.e));
  for (const m of ['POST', 'PATCH', 'DELETE']) { r = await ends(N.fetch(B + '/rest/v1/user_searches', { method: m })); say(m + ' is never cut off', !!r.open); } say('and is passed on untouched', !calls[calls.length - 1].o.signal);
  answer = () => Promise.resolve({ status: 200, statusText: '', headers: {}, arrayBuffer: never }); r = await ends(N.fetch(B + '/rest/v1/users')); say('a text that hangs halfway counts as lost', !!r.e && N.lost(r.e));
  answer = () => Promise.resolve(new Response('{"a":1}', { status: 201, headers: { 'x-a': 'b' } })); r = await N.fetch(B + '/rest/v1/users'); say('an answer comes through whole', r.status === 201 && r.headers.get('x-a') === 'b' && (await r.json()).a === 1);
  answer = () => Promise.resolve(new Response(null, { status: 204 })); r = await ends(N.fetch(B + '/auth/v1/logout', { method: 'POST' })); say('an answer without text too', r.v && r.v.status === 204, r.e && String(r.e));
  let n = 0; r = await ends(N.twice(() => { n++; return n === 1 ? never() : Promise.resolve({ data: 7, error: null }); }, 800)); say('no answer: asked again once', n === 2 && r.v && r.v.data === 7, n);
  n = 0; r = await ends(N.twice(() => { n++; return Promise.resolve({ data: null, error: { message: 'TypeError: Load failed', code: '' } }); }, 800)); say('twice lost: it says so', n === 2 && !!r.e, n);
  n = 0; r = await ends(N.twice(() => { n++; return Promise.resolve({ data: null, error: { message: 'canceling statement', code: '57014' } }); }, 800)); say('a refusal by the server is not asked again', n === 1 && r.v && r.v.error.code === '57014', n);
  /* the library hangs: the page is loaded again once, not for ever */
  const kept = {}; let loads = 0; const visit = async o => { const c = Object.assign({ console, URL, Promise, TypeError, setTimeout: (f, ms) => setTimeout(f, ms / quick), clearTimeout, setInterval, clearInterval, fetch: never, document: { hidden: false, readyState: 'loading' }, location: { reload: () => { loads++; } }, sessionStorage: { getItem: k => kept[k] || null, setItem: (k, v) => { kept[k] = v; }, removeItem: k => { delete kept[k]; } } }, o); c.window = c; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'assets', 'time-limits.js'), 'utf8'), c); await nap(200); };
  await visit({}); say('a library that hangs: loaded again', loads === 1, loads); await visit({}); say('but only once', loads === 1, loads); await visit({ supabase: {} }); say('a library that came: left alone', loads === 1 && !kept.snypd_reloaded, loads); await visit({ document: { hidden: false, readyState: 'complete' } }); say('a page that stands: left alone', loads === 1, loads);
}

const until = async (p, f, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await p.page.evaluate(f)) return Date.now() - t0 || 1; } catch (e) { /* the page is changing */ } await nap(120); } return 0; };
const reach = s => '(() => { const b = document.querySelector(' + JSON.stringify(s) + '); if (!b || !b.getClientRects().length) return ""; const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e === b ? "yes" : "covered"; })()';
const L = '!!(window.SnypdDash && SnypdDash.view && SnypdDash.view().loaded)', SUB = 'document.getElementById("w-sub").innerText', LINE = '(() => { const e = document.getElementById("slow-start"); return !!e && e.getClientRects().length > 0; })()', GREY = '!document.querySelector("#list .skeleton")', DOWN = '(() => { const e = document.getElementById("offline-banner"); return !!e && e.getClientRects().length > 0; })()';

const NEW = {
  'normal': [{}, async (p, n) => { say(n + ': finds within 3 s', await until(p, L, 3000)); await nap(9500); say(n + ': no late line', !await p.page.$('#w-again') && !/longer/.test(await p.page.evaluate(SUB))); }],
  'first answer once': [{ boot: 1 }, async (p, n) => { say(n + ': repaired by itself', await until(p, L, 12000)); say(n + ': still the new page', /dashboard-next/.test(p.page.url())); say(n + ': asked twice', await p.page.evaluate('__asked.boot') === 2); }],
  'finds once': [{ feed: 1 }, async (p, n) => { say(n + ': the line comes', await until(p, '!!document.getElementById("w-again")', 11500)); say(n + ': repaired by itself', await until(p, L, 5000)); await nap(500); say(n + ': the button is gone again', !await p.page.$('#w-again')); say(n + ': no line left', !/longer/.test(await p.page.evaluate(SUB))); }],
  'check-in once': [{ beat: 1 }, async (p, n) => { const t = await until(p, L, 6000); say(n + ': finds do not wait for it', t > 0 && t < 5000, t); await nap(700); say(n + ': Vinted is not blamed', !/Vinted is not answering/.test(await p.page.evaluate(SUB)), await p.page.evaluate(SUB)); }],
  'old finds': [{ beat: 1 }, async (p, n) => { say(n + ': they come', await until(p, L, 6000)); await nap(1500); say(n + ': Vinted is not blamed before the first check-in', !/Vinted is not answering/.test(await p.page.evaluate(SUB)), await p.page.evaluate(SUB)); }, { stale: 1 }],
  'finds never': [{ feed: 99 }, async (p, n) => { say(n + ': the line comes', await until(p, '/longer than usual/.test(' + SUB + ')', 11500)); say(n + ': the button can be tapped', await p.page.evaluate(reach('#w-again')) === 'yes'); say(n + ': then it says what is wrong', await until(p, '/cannot reach our server/.test(' + SUB + ')', 14000)); const was = p.seen.length; await p.page.tap('#w-again'); await nap(1500); say(n + ': a tap loads the page again', p.seen.length > was); }],
  'first answer never': [{ boot: 99 }, async (p, n) => { say(n + ': it says so', await until(p, '/could not open/.test(document.getElementById("w-title").innerText)', 20000)); say(n + ': the button can be tapped', await p.page.evaluate(reach('#w-again')) === 'yes'); await nap(5500); say(n + ': stays on the new page', /dashboard-next/.test(p.page.url())); }],
  'sign-in never': [{ session: 99 }, async (p, n) => { say(n + ': a button within 11 s', await until(p, '!!document.getElementById("w-again")', 11500)); say(n + ': can be tapped', await p.page.evaluate(reach('#w-again')) === 'yes'); say(n + ': then it says so', await until(p, '/could not open/.test(document.getElementById("w-title").innerText)', 7000)); }],
  'on hold': [{}, async (p, n) => { say(n + ': its finds are there', await until(p, L, 4000)); say(n + ': no check-in is sent', !await p.page.evaluate('__asked.beat || 0')); say(n + ': it says so', /On hold|on hold/.test(await p.page.evaluate(SUB))); await p.page.tap('#live'); say(n + ': one tap goes on', await until(p, 'SnypdDash.running === true', 2000)); }, { hold: 1 }],
  'French': [{ feed: 99 }, async (p, n) => { say(n + ': the line', await until(p, '/plus long que d/.test(' + SUB + ')', 11500), await p.page.evaluate(SUB)); say(n + ': the button', await p.page.evaluate('document.getElementById("w-again").innerText') === 'R\u00e9essayer'); }, { lang: 'fr' }]
};
const OLDP = {
  'normal': [{}, async (p, n) => { say(n + ': finds within 3 s', await until(p, GREY, 3000)); await nap(9500); say(n + ': no late line', !await p.page.evaluate(LINE)); }],
  'first answer once': [{ boot: 1 }, async (p, n) => { say(n + ': repaired by itself', await until(p, GREY, 12000)); }],
  'finds once': [{ feed: 1 }, async (p, n) => { say(n + ': the line comes', await until(p, LINE, 11500)); say(n + ': repaired by itself', await until(p, GREY, 5000)); await nap(500); say(n + ': the line is gone again', !await p.page.evaluate(LINE)); }],
  'check-in once': [{ beat: 1 }, async (p, n) => { const t = await until(p, GREY, 6000); say(n + ': finds do not wait for it', t > 0 && t < 5000, t); await nap(700); say(n + ': Vinted is not blamed', !await p.page.evaluate(DOWN)); }],
  'old finds': [{ beat: 1 }, async (p, n) => { say(n + ': they come', await until(p, GREY, 6000)); await nap(1500); say(n + ': Vinted is not blamed before the first check-in', !await p.page.evaluate(DOWN)); }, { stale: 1 }],
  'finds never': [{ feed: 99 }, async (p, n) => { say(n + ': the line comes', await until(p, LINE, 11500)); await p.page.evaluate('document.getElementById("slow-start").scrollIntoView({ block: "center" })'); await nap(300); say(n + ': the button can be tapped', await p.page.evaluate(reach('#slow-start button')) === 'yes'); say(n + ': then it says what is wrong', await until(p, DOWN, 14000)); say(n + ': it does not blame our server', /No connection/i.test(await p.page.evaluate('document.getElementById("offline-title").textContent'))); say(n + ': one message at a time', await until(p, '!' + LINE, 1500)); say(n + ': no technical words', !/failed to fetch/i.test(await p.page.evaluate('document.body.innerText'))); }],
  'sign-in never': [{ session: 99 }, async (p, n) => { say(n + ': the line comes', await until(p, LINE, 11500)); await p.page.evaluate('document.getElementById("slow-start").scrollIntoView({ block: "center" })'); await nap(300); const was = p.seen.length; await p.page.tap('#slow-start button'); await nap(1500); say(n + ': a tap loads the page again', p.seen.length > was); }],
  'on hold': [{}, async (p, n) => { say(n + ': its finds are there', await until(p, GREY, 4000)); say(n + ': no check-in is sent', !await p.page.evaluate('__asked.beat || 0')); }, { hold: 1 }],
  'French': [{ feed: 99 }, async (p, n) => { say(n + ': the line', await until(p, LINE, 11500) && /plus long que d.habitude[\s\S]*R\u00e9essayer/i.test(await p.page.evaluate('document.getElementById("slow-start").innerText')), await p.page.evaluate('document.getElementById("slow-start").innerText')); say(n + ': no connection', await until(p, DOWN, 14000) && /Pas de connexion/i.test(await p.page.evaluate('document.getElementById("offline-banner").innerText')), await p.page.evaluate('document.getElementById("offline-banner").innerText')); }, { lang: 'fr' }]
};
async function side(which, list) {
  const h = await require('./next_harness.cjs').start();
  try {
    await Promise.all(Object.entries(list).filter(x => x[0].includes(process.argv[3] || '')).map(async ([k, [w, run, o]]) => {
      const n = which + ', ' + k; o = o || {};
      try { const p = await h.open('plan=pro' + FEED + (which === 'old' ? '&dash=old' : ''), { page: which === 'old' ? '/dashboard' : undefined, lang: o.lang, before: hang(w, o.hold, o.stale) }); await run(p, n); say(n + ': no fault in a script', !p.errors.some(e => /^page:/.test(e)), p.errors.filter(e => /^page:/.test(e))); await p.ctx.close(); }
      catch (e) { say(n + ' could run', false, e.message.slice(0, 200)); }
    }));
  } finally { await h.close(); }
}
(async () => {
  if (!ONLY || ONLY === 'unit') await unit(); if (!ONLY || ONLY === 'new') await side('new', NEW); if (!ONLY || ONLY === 'old') await side('old', OLDP);
  console.log('stuck loading ' + (ONLY || 'all') + ': ' + good + ' good, ' + bad + ' not'); process.exit(bad ? 1 : 0);
})();
