/* Customers tab on /admin, in a real browser against a made-up server (no network, no customer data).
 *   node ops/test_admin_customers.cjs            the checks, then the deliberate breaks
 *   node ops/test_admin_customers.cjs shots <answer.json> <folder>   pictures of all tabs with a saved server answer
 * NODE_PATH or the main checkout must have puppeteer-core. */
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm'), ROOT = path.join(__dirname, '..');
let pp; try { pp = require('puppeteer-core'); } catch (e) { pp = require('C:/Users/Tanus/.gemini/antigravity/scratch/snypd-website/node_modules/puppeteer-core'); }
const JS = '/assets/admin-customers.js', read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const ago = d => new Date(Date.now() - d * 864e5).toISOString(), EVIL = '<img src=x onerror="window.hacked=1"><script>window.hacked=1</script>', wait = ms => new Promise(r => setTimeout(r, ms));
const SET = { refresh_seconds: 30, settings: [{ key: 'scraping_paused', label: 'Pause everything', description: 'Stops all checks.', type: 'bool', value: false, danger: true, from_db: true }, { key: 'poll', label: 'Seconds between checks', description: '', type: 'int', value: 60, min: 10, max: 600, from_db: false }] };
const N = i => '00000000-0000-4000-8000-00000000000' + i;
function sample() {
  const rows = []; let p = 0; const put = (q, a, skip, plan, d, words, site, src) => rows.push([++p, q, a, skip, src || 'dashboard', plan, site || 'fr', ago(d), words || null, words ? N(p % 10) : null]);
  for (let i = 0; i < 24; i++) put('A', 'reselling', false, 'free', 40); for (let i = 0; i < 12; i++) put('A', 'deals', false, 'free', 3); for (let i = 0; i < 5; i++) put('A', null, true, 'free', 3);
  for (let i = 0; i < 6; i++) put('E1', 'speed', false, i < 4 ? 'solo' : 'free', 2); put('E1', 'price_check', false, 'pro', 20);
  put('C', 'too_expensive', false, 'free', 1, EVIL, 'co.uk', 'email'); put('C', 'brand_new_code', false, 'free', 50); put('D_text', null, false, 'solo', 1, 'good finds', 'de'); put('ZZ', EVIL, false, 'free', 1); put('N1', 'love', false, 'free', 0.2);
  const said = rows.filter(r => !r[3]);
  return { totals: { rows: rows.length, answered: said.length, closed: rows.length - said.length, people: said.length }, rows, last_visit: ago(2.5), survey_sent: 502,
    stops: [['technical_issues', EVIL, 'solo', ago(2), true], ['switching', null, 'solo', ago(6), false], ['too_expensive', null, 'pro', ago(41), true]],
    heard: [['chatgpt', ago(1), 'free'], ['chatgpt', ago(90), 'pro'], ['tiktok', ago(90), 'free']],
    notes: [{ id: N(1), at: ago(5), source: 'support', topic: 'question', body: EVIL, reply: true, done: false, contact: true, plan: 'solo' }, { id: N(2), at: ago(29), source: 'email', topic: 'delete', body: 'please delete', reply: true, done: false, contact: true, plan: 'free' },
      { id: N(3), at: ago(9), source: 'discord', topic: 'praise', body: 'super tool', reply: false, done: false, contact: false, plan: null }] };
}
function server(over) {
  return new Promise(ok => { const s = http.createServer((q, r) => { let u = q.url.split('?')[0]; if (u === '/admin') u = '/admin.html'; const f = path.join(ROOT, u);
    if (over[u] === undefined && !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': /js$/.test(u) ? 'text/javascript' : /css$/.test(u) ? 'text/css' : /html$/.test(u) ? 'text/html; charset=utf-8' : 'application/octet-stream' }); r.end(over[u] !== undefined ? over[u] : fs.readFileSync(f)); }).listen(0, '127.0.0.1', () => ok(s)); });
}
async function open(b, base, S, w, hash) {
  const ctx = await b.createBrowserContext(), p = await ctx.newPage(); p.calls = []; p.errs = []; p.open = 0; const api = r => r.url().startsWith('https://api.snypd.store'); p.on('request', r => { if (api(r)) p.open++; }); ['requestfinished', 'requestfailed'].forEach(e => p.on(e, r => { if (api(r)) p.open--; })); p.on('pageerror', e => p.errs.push(e.message)); p.on('dialog', d => d.accept());
  await p.setViewport({ width: w || 1200, height: 900, isMobile: w < 700, hasTouch: w < 700 });
  await p.evaluateOnNewDocument(o => { let n = 0; window.SNYPD = { supabase: { auth: { getSession: async () => ({ data: { session: o ? null : { access_token: 'key' + (++n) } } }) } } }; }, !!S.out);
  await p.setRequestInterception(true);
  p.on('request', r => { const u = new URL(r.url()); if (u.host !== 'api.snypd.store') return u.host.startsWith('127.') || u.protocol === 'data:' ? r.continue() : r.abort(); const H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (r.method() === 'OPTIONS') return r.respond({ status: 204, headers: H }); const c = { m: r.method(), p: u.pathname + u.search, key: r.headers().authorization, b: r.postData() ? JSON.parse(r.postData()) : null }; p.calls.push(c);
    let st = 200, body = {}; const at = u.pathname.replace('/api/v1/admin/', '');
    if (at === 'config') { st = S.config || 200; body = SET; } else if (at === 'searches') body = { stats: { polled_searches: 2, user_searches: 3 }, searches: [{ url: 'https://www.vinted.fr/' + 'x'.repeat(90), is_polling: true, shard: 1, idle_seconds: 5, subscriber_count: 1 }] };
    else if (at === 'customers') { st = S.fail ? 502 : 200; body = S.data; } else if (at === 'customers/contact') body = { contact: 'who@secret.test' }; else if (at === 'customers/notes') { st = S.addStatus || 200; body = st === 200 ? { id: N(9) } : { detail: 'that is not an email address' }; } else if (at.startsWith('customers/notes/')) { st = S.setStatus || 200; body = { changed: 1 }; } else st = 404;
    r.respond({ status: st, headers: H, contentType: 'application/json', body: JSON.stringify(body) }); });
  await p.goto(base + '/admin' + (hash || ''), { waitUntil: 'load' });
  await p.waitForFunction(() => document.querySelector('#stateLoading.hidden') && !/^Loading/.test((document.querySelector('#customersRoot .cv-sub') || {}).textContent || ''), { timeout: 6000 }).catch(() => {});
  /* until nothing is under way and the page has drawn twice since */
  p.calm = async () => { for (let quiet = 0, i = 0; quiet < 3 && i < 200; i++) { await wait(20); quiet = p.open ? 0 : quiet + 1; } await p.evaluate(() => new Promise(r => requestAnimationFrame(() => setTimeout(r, 20)))); };
  p.t = s => p.evaluate(s => { const e = document.querySelector(s); return e ? e.textContent : ''; }, s); p.has = s => p.evaluate(s => !!document.querySelector(s), s);
  p.tap = async (scope, text) => { const ok = await p.evaluate((s, t) => { const x = [...document.querySelectorAll(s + ' button')].find(x => x.textContent.startsWith(t)); if (x) x.click(); return !!x; }, scope, text); await p.calm(); return ok; };
  p.done = () => ctx.close(); return p;
}
function wording(js) {
  const bad = [], w = { document: { getElementById() { return null; } } }; vm.runInNewContext(js, { window: w, document: w.document }); const mine = w.SnypdCustomers.questions, old = require(path.join(ROOT, 'assets/feedback.js')).questions, app = read('assets/next/app.js');
  Object.keys(old).forEach(k => { if (!mine[k] || mine[k][0] !== old[k].t || JSON.stringify(mine[k][1]) !== JSON.stringify(old[k].a || [])) bad.push('wording of ' + k); });
  const a = app.indexOf("const PARTS = [["), b = app.indexOf('\n  };', a) >= 0 ? app.indexOf('\n  };', a) + 5 : -1; const ASK = vm.runInNewContext(app.slice(a, b).replace('const PARTS', 'var PARTS') + ';ASK', {});
  Object.keys(ASK).forEach(k => { if (!mine[k] || mine[k][0] !== ASK[k][0] || JSON.stringify(mine[k][1]) !== JSON.stringify(ASK[k][1])) bad.push('wording of ' + k); });
  return bad;
}
async function suite(b, over) {
  const s = await server(over), base = 'http://127.0.0.1:' + s.address().port, bad = []; let n = 0; const ck = (name, ok) => { n++; if (!ok) bad.push(name); };
  const js = over[JS] || read(JS), html = over['/admin.html'] || read('admin.html');
  ck('wording equals both dashboards', !wording(js).length); ck('nothing private in the public files', /^[\x00-\x7f]*$/.test(js) && !/0323ce1f|tanush|@gmail/i.test(js + html));
  const ends = await Promise.allSettled([
    (async () => { const p = await open(b, base, { data: sample() }), t = s => p.t(s), q = (id, x) => t('[data-q="' + id + '"] ' + (x || 'summary'));
      ck('totals', /^48 answers from 48 people\. 5 times someone closed/.test(await t('.cv-sub'))); ck('new since last visit', /10 new answers since your last visit/.test(await t('.cv-sub'))); ck('no mismatch warning', !(await p.has('#cvMismatch')));
      ck('customer text never runs', !(await p.evaluate(() => window.hacked)) && !(await p.has('#customersRoot img, #customersRoot script')) && (await t('#cvWords')).includes(EVIL) && (await t('#cvWait')).includes(EVIL));
      ck('share only from 30 answers', /24 of 36 \(67%\)/.test(await q('A', '.cv-bars')) && !/%/.test(await q('E1', '.cv-bars')) && /Too few/.test(await q('E1', '.cv-warn')) && !(await p.has('[data-q="A"] .cv-warn')));
      ck('bar length is the share', await p.evaluate(() => document.querySelector('[data-q="A"] .cv-t i').style.width.startsWith('66.6')));
      ck('unknown answer and question still show', /brand_new_code/.test(await q('C', '.cv-bars')) && (await p.has('[data-q="ZZ"]'))); ck('by email', /2 answered, 0 closed it, 1 by email/.test(await q('C')));
      ck('new per question', /6 new/.test(await q('E1')) && !/new/.test(await q('G'))); ck('stopped and stayed', /^.*2 people, 1 more changed their mind and stayed/.test(await q('stop')) && /1 of 2/.test(await q('stop', '.cv-bars')));
      ck('heard', /ChatGPT2 of 3/.test(await q('heard', '.cv-bars'))); ck('facts', /Alert speed6 of 7/.test(await t('.cv-facts')) && /Only 2 answers/.test(await t('.cv-facts')));
      ck('words name plan, country and question', /Free, UK, by email/.test(await t('#cvWords')) && /Solo, Germany/.test(await t('#cvWords')) && /upgraded\? Too expensive/.test(await t('#cvWords')));
      ck('oldest waits first, with its deadline', (await t('#cvWait .cv-card')).startsWith('Wants their account deleted') && /delete before/.test(await t('#cvWait .cv-card')) && /5 days ago/.test(await t('#cvWait'))); ck('a message that needs nothing is not waiting', !/super tool/.test(await t('#cvWait')) && /super tool/.test(await t('#cvWords')));
      ck('no address before a tap', !/secret/.test(await t('body')) && !p.calls.some(c => /contact/.test(c.p))); await p.tap('#cvWait', 'Show address'); ck('address after a tap', (await p.evaluate(() => document.querySelector('#cvWait a').href)) === 'mailto:who@secret.test' && p.calls.some(c => c.p.endsWith('contact?kind=note&id=' + N(2))));
      await p.tap('#cvWait', 'Done'); let c = p.calls[p.calls.length - 1]; ck('done is saved', c.m === 'PUT' && c.p.endsWith('/notes/' + N(2)) && c.b.action === 'done' && !/please delete/.test(await t('#cvWait')) && /please delete/.test(await t('#cvWords')));
      await p.tap('#cvWords', 'Not done yet'); ck('back on the list', p.calls[p.calls.length - 1].b.action === 'open' && /please delete/.test(await t('#cvWait'))); await p.tap('#cvWords', 'Remove'); ck('removed', p.calls[p.calls.length - 1].b.action === 'remove' && !/super tool/.test(await t('body')));
      await p.tap('.cv-filters', '7 days'); ck('7 days', /^22 answers from 22 people\. 5 times/.test(await t('.cv-sub')) && /12 of 12/.test(await q('A', '.cv-bars')) && /1 person, 1 more/.test(await q('stop')) && /^.*1 answer/.test(await q('heard'))); await p.tap('.cv-filters', 'Paid'); ck('paid', /^5 answers/.test(await t('.cv-sub'))); ck('someone waiting never hides behind a filter', /please delete/.test(await t('#cvWait')));
      ck('a fresh login key each time', new Set(p.calls.map(c => c.key)).size === p.calls.length && p.calls.every(c => /^Bearer key/.test(c.key))); ck('searches load only when opened', !p.calls.some(c => /searches/.test(c.p)));
      const vis = () => p.evaluate(() => [...document.querySelectorAll('[data-pane]')].filter(x => x.offsetParent).map(x => x.dataset.pane).join()); ck('opens on customers', (await vis()) === 'customers'); await p.tap('#tabs', 'Settings'); ck('settings tab', (await vis()) === 'settings' && /Pause everything/.test(await t('#settingList')) && p.url().endsWith('#settings')); await p.tap('#tabs', 'Searches'); await wait(60); ck('searches tab', (await vis()) === 'searches' && /2 searches are followed, for 3/.test(await t('#smStats'))); await p.tap('#tabs', 'Prices'); ck('prices tab', (await vis()) === 'prices');
      ck('no script errors', !p.errs.length); await p.done(); })(),
    (async () => { const d = sample(); d.totals.rows++; d.last_visit = null; const S = { data: d, setStatus: 502, addStatus: 400 }, p = await open(b, base, S); ck('mismatch is said', /53 here, 54 there/.test(await p.t('#cvMismatch'))); ck('first visit marks nothing new', !(await p.has('.cv-new')));
      await p.tap('#cvWait', 'Done'); ck('a failed save stays on the list', /please delete/.test(await p.t('#cvWait')) && /Not saved/.test(await p.t('#toast')));
      await p.tap('#cvWait', 'Add something'); const k = p.calls.length; await p.tap('.cv-form', 'Save'); ck('empty is not sent', p.calls.length === k && /Write what/.test(await p.t('#toast'))); await p.type('.cv-form textarea', 'hello'); await p.type('.cv-form [name=contact]', 'x'); await p.tap('.cv-form', 'Save'); ck('the reason is shown and the text stays', /That is not an email address/.test(await p.t('#toast')) && (await p.evaluate(() => document.querySelector('.cv-form textarea').value)) === 'hello');
      S.addStatus = 200; await p.select('.cv-form [name=topic]', 'refund'); await p.select('.cv-form [name=source]', 'discord'); await p.tap('.cv-form', 'Save'); await wait(120); const c = p.calls.filter(c => c.m === 'POST').pop(); ck('add sends everything', c.b.body === 'hello' && c.b.topic === 'refund' && c.b.source === 'discord' && c.b.reply === true && /^\d{4}-\d\d-\d\d$/.test(c.b.date) && c.b.contact === 'x' && !(await p.has('.cv-form')) && p.calls[p.calls.length - 1].p.endsWith('/customers')); await p.done(); })(),
    (async () => { const S = { data: sample(), fail: true }, p = await open(b, base, S); ck('failure is said', /could not be loaded/.test(await p.t('#customersRoot'))); S.fail = false; await p.tap('#customersRoot', 'Try again'); await wait(120); ck('try again works', /48 answers/.test(await p.t('.cv-sub'))); await p.done(); })(),
    ...[[404, '#stateDenied'], [401, '#stateSignedOut'], [503, '#stateError'], [0, '#stateSignedOut']].map(async ([st, sel]) => { const p = await open(b, base, { data: sample(), config: st || 200, out: !st }); ck('closed for ' + (st || 'signed out'), (await p.evaluate(s => !!document.querySelector(s).offsetParent && !document.querySelector('#tabs').offsetParent && !document.querySelector('#stateOk').offsetParent, sel)) && !p.calls.some(c => /customers/.test(c.p))); await p.done(); }),
    ...[360, 390, 768, 1440].map(async w => { const p = await open(b, base, { data: sample() }, w); await p.tap('#cvWait', 'Add something');
      const m = await p.evaluate(() => { const y = s => document.querySelector(s).getBoundingClientRect().top; return { order: y('#cvWait') < y('.cv-o2') && y('.cv-o2') < y('#cvWords') && y('#cvWords') < y('#cvQuestions'), small: [...document.querySelectorAll('.cv button, .cv summary, .tabs button')].filter(x => x.getBoundingClientRect().height < 43.9).map(x => x.textContent.slice(0, 20) + ' ' + x.getBoundingClientRect().height), zoom: [...document.querySelectorAll('.cv-form input:not([type=checkbox]), .cv-form select, .cv-form textarea')].some(x => parseFloat(getComputedStyle(x).fontSize) < 16) }; });
      ck('order at ' + w, w >= 960 || m.order); ck('tap size at ' + w + ' ' + m.small.slice(0, 3) + (m.zoom ? ' zoom' : ''), !m.small.length && !m.zoom); let side = []; for (const t of ['Customers', 'Searches', 'Settings', 'Prices']) { await p.tap('#tabs', t); const out = await p.evaluate(() => { const own = x => { for (let y = x.parentElement; y && y !== document.body; y = y.parentElement) if (/auto|scroll/.test(getComputedStyle(y).overflowX)) return true; return false; }; const x = [...document.querySelectorAll('.wrap, .wrap *')].find(x => x.offsetParent && x.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !own(x)); return x ? x.tagName + '.' + x.className : ''; }); if (out) side.push(t + ' ' + out); } ck('nothing runs off the side at ' + w + ' ' + side, !side.length); await p.done(); })
  ]);
  ends.forEach(e => { if (e.status === 'rejected') bad.push('stopped: ' + String(e.reason && e.reason.message).slice(0, 90)); });
  s.close(); return { n, bad };
}
const BREAKS = [[JS, 'if (text !== null && text !== undefined) { e.textContent = text; }', 'if (text !== null && text !== undefined) { e.innerHTML = text; }'], [JS, "['speed', 'Alert speed']", "['speed', 'Speed']"], [JS, "'Alerts on Telegram'", "'Telegram'"], [JS, 'total ? 100 * x[1] / total : 0', '100 * x[1] / list[0][1]'], [JS, 'total >= ENOUGH ?', 'total ?'],
  [JS, "if (!known.some(function (a) { return a[0] === k; })) { out.push([k, c[k]]); }", ''], [JS, "Object.keys(extra).length ? [['Other questions', Object.keys(extra)]] : []", '[]'], [JS, 'stops.filter(function (x) { return x[4]; }), stay', 'stops.filter(function (x) { return x; }), stay'], [JS, 'return n.reply && !n.done; }).sort', 'return n.reply; }).sort'], [JS, 'return a.at < b.at ? -1 : 1;', 'return a.at < b.at ? 1 : -1;'],
  [JS, 'if (t.rows !== all.length || t.answered !== sum)', 'if (false)'], [JS, 'return !!data.last_visit && ', 'return '], [JS, 'if (r.status !== 200 && r.status !== 410) { throw new Error(r.status); }', ''], [JS, 'if (r.length < FACT_MIN)', 'if (!r.length)'], [JS, 'font-size:16px;line-height:1.4;font-family:inherit;color', 'font-size:13px;color'], [JS, 'min-height:44px;padding:0 14px', 'min-height:32px;padding:0 14px'], [JS, '.cv-o1{order:1}', '.cv-o1{order:5}'],
  ['/admin.html', 'token = fresh.access_token;', ''], ['/admin.html', "name = 'customers';", "name = 'settings';"], ['/admin.html', "if (res.status === 404) { show('stateDenied'); return; }", ''], ['/admin.html', "if (name === 'searches') { loadSearchMonitor(); }", ''], ['/admin.html', 'overflow-x: hidden;', 'overflow-x: hidden; min-width: 420px;']];
(async () => {
  const b = await pp.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  try {
    if (process.argv[2] === 'shots') { const s = await server({}), base = 'http://127.0.0.1:' + s.address().port, data = JSON.parse(fs.readFileSync(process.argv[3])), out = process.argv[4];
      for (const [w, h] of [[390, 1500], [1440, 1300]]) { const p = await open(b, base, { data }, w); await p.setViewport({ width: w, height: h }); await wait(200); await p.screenshot({ path: path.join(out, 'built-' + w + '.png') }); if (w === 390) { await p.evaluate(() => scrollTo(0, 1450)); await wait(150); await p.screenshot({ path: path.join(out, 'built-390-2.png') }); await p.evaluate(() => scrollTo(0, 0)); await p.tap('#tabs', 'Settings'); await p.setViewport({ width: w, height: 700 }); await p.screenshot({ path: path.join(out, 'built-390-settings.png') }); } console.log(w, await p.t('.cv-sub'), '| errors', p.errs.length); await p.done(); } s.close(); return; }
    const r = await suite(b, {}); console.log('checks: ' + (r.n - r.bad.length) + ' of ' + r.n, r.bad.length ? r.bad : ''); if (r.bad.length) { process.exitCode = 1; return; }
    let caught = 0; const list = BREAKS.map((x, i) => i); await Promise.all([0, 1, 2].map(async () => { while (list.length) { const [f, a, z] = BREAKS[list.shift()], src = read(f); if (src.split(a).length !== 2) { console.log('break not found once:', a.slice(0, 60)); continue; } const x = await suite(b, { [f]: src.replace(a, () => z) }); if (x.bad.length) caught++; else console.log('NOT CAUGHT:', a.slice(0, 80)); } }));
    console.log('deliberate breaks caught: ' + caught + ' of ' + BREAKS.length); if (caught !== BREAKS.length) process.exitCode = 1;
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exit(1); });
