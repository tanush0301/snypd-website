/* Homepage "Comet" (Dec 2026): search box, plans, reseller calculator, vote, phones, motion, statistics, consent.
   node ops/test_homepage.cjs   (serves the repo root itself; nothing outside localhost is ever contacted)
   The seven language homepages have their own test: ops/test_home_lang.cjs. */
'use strict';
const assert = require('node:assert/strict'), fs = require('node:fs'), http = require('node:http'), path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const wait = ms => new Promise(r => setTimeout(r, ms));
let passed = 0; const failed = [];
const ok = (c, m) => { if (c) passed++; else failed.push(m); };
const eq = (a, b, m) => { try { assert.deepEqual(a, b); passed++; } catch (e) { failed.push(m + ': got ' + JSON.stringify(a) + ', wanted ' + JSON.stringify(b)); } };
const html = read('index.html'), index = JSON.parse(read('assets/data/price-index.json')), plans = JSON.parse(read('ops/seo/data/plans.json'));
const price = Object.fromEntries([...plans.plans, ...plans.passes].map(p => [p.key, p.price]));
const FAST50_END = Date.UTC(2027, 0, 5, 22, 59);

function files() {
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
  const tx = JSON.parse(html.match(/\/\*tx\*\/(\{[\s\S]*?\})\/\*\/tx\*\//)[1]), words = text + ' ' + JSON.stringify(tx);
  ok(!/\b(instant(ly)?|real-time|fastest|undetectable|the only|nobody else|suspicious-photo|guarantee[sd]?)\b/i.test(words), 'no banned claim: ' + (words.match(/\b(instant(ly)?|real-time|fastest|undetectable|the only|nobody else|suspicious-photo|guarantee[sd]?)\b/i) || [])[0]);
  ok(!/seconds (after|of) (it is |being )?(posted|listed|uploaded)/i.test(words), 'alert speed is counted from the find, never from the posting');
  ok(!/\b(make|earn) (€|EUR)\s?\d|per month profit|income/i.test(words), 'no income promise');
  ok(!/\b[0-9.]+ ?(\/ ?5|out of 5|stars?)\b|aggregateRating/i.test(html), 'no review score');
  ok(/Each search is checked about every 30 seconds to a minute\./.test(text) && !/5 min/i.test(text), 'the measured checking pace, without the old "up to 5 minutes"');
  ok(/98% of push alerts sent within 5 seconds of a find/.test(text), 'the alert figure names push alerts and the find');
  for (const k of ['pass', 'solo', 'kickstart', 'pro', 'elite']) ok(html.includes('<!--plans:price:' + k + '-->&euro;' + price[k] + '<!--/plans:price:' + k + '-->'), 'price of ' + k + ' comes from plans.json (' + price[k] + ')');
  eq((html.match(/id="stat-listings"/g) || []).length + (html.match(/id="stat-listings-asof"/g) || []).length, 2, 'one listings figure and one date for prepublish.py');
  for (const m of html.matchAll(/(?:src|href)="(\/assets\/[^"?#$]+)"/g)) ok(fs.existsSync(path.join(root, m[1])), 'file exists: ' + m[1]);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { let good = true; try { JSON.parse(m[1]); } catch (e) { good = false; } ok(good, 'structured data parses'); }
  ok(/<link rel="canonical" href="https:\/\/www\.snypd\.store\/">/.test(html) && !/noindex/i.test(html), 'canonical address, not hidden from search engines');
  ok(/name="description" content="[^"]{70,160}"/.test(html), 'description of 70 to 160 characters');
  ok(!/user-scalable=no|maximum-scale/i.test(html), 'visitors can zoom');
  const d = index.items.find(i => i.id === 'nike-dunk-low');
  ok(html.includes("typical:" + d.typical + ",p25:" + d.p25 + ",p75:" + d.p75 + ",n:" + d.n), 'the item written into the page equals the price index');
  ok(new RegExp('From ' + d.n.toLocaleString('en-US') + ' asking prices on vinted\\.be').test(text), 'its number of asking prices too');
}

(async () => {
  files();
  const server = http.createServer((q, s) => {
    const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); let f = path.join(root, u);
    if (u.startsWith('/ops/')) { s.writeHead(404); return s.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); else if (!path.extname(u)) f += '.html';
    if (!f.startsWith(root) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'] });
  const open = async (q, o = {}) => {
    const ctx = await browser.createBrowserContext(), page = await ctx.newPage(), w = o.w || 1440, m = w < 900;
    page.nav = []; page.outside = []; page.errors = [];
    if (o.ua) await page.setUserAgent(o.ua); if (o.reduce) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); if (o.js === false) await page.setJavaScriptEnabled(false);
    await page.setViewport({ width: w, height: o.h || (m ? 701 : 900), isMobile: m, hasTouch: m });
    page.on('pageerror', e => page.errors.push(e.message)); page.on('response', r => { if (r.status() >= 400 && !/_vercel/.test(r.url())) page.errors.push(r.status() + ' ' + r.url()); });
    await page.setRequestInterception(true);
    page.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob):/.test(u)) { page.outside.push(u); return r.abort(); } if (!o.go && r.isNavigationRequest() && new URL(u).pathname !== '/') { page.nav.push(u.slice(base.length)); return r.abort('aborted'); } r.continue(); });
    if (o.init) await page.evaluateOnNewDocument(o.init, o.arg);
    await page.goto(base + '/' + (q || ''), { waitUntil: 'load' }); await wait(o.js === false ? 200 : 900); page.done = () => ctx.close(); return page;
  };
  const reject = p => p.evaluate(() => document.querySelector('[data-snc=reject]')?.click());
  const params = u => Object.fromEntries(new URL(u, base).searchParams);
  const type = async (p, s, v) => { await p.$eval(s, e => { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); }); if (v) await p.type(s, v); await wait(200); };
  const jobs = {
    async form() {
      const p = await open('?utm_source=chatgpt.com&r=abcd23'); await reject(p);
      const send = async (w, m) => { await type(p, '#w', w); await type(p, '#m', m); p.nav.length = 0; await p.click('#qs .btn'); await wait(250); return p.nav[0] ? params(p.nav[0]) : null; };
      const tag = { r: 'abcd23', utm_source: 'chatgpt.com', from: 'home', entry_basis: 'nav-v1' };
      eq(await send('ralph lauren jumper', '25'), { hunt: 'ralph lauren jumper', max: '25', ...tag }, 'words, limit, outreach code and campaign reach sign-up');
      eq(await send('amazon kindle', ''), { hunt: 'amazon kindle', ...tag }, 'no limit typed, no limit sent');
      eq((await send('nike dunk low under 25', '') || {}).max, '25', 'a limit typed in the words is read');
      eq(await send('jordan 1', 'abc'), null, 'a price that cannot be read stops the form');
      eq(await send('', '25'), null, 'a limit without words stops the form');
      ok(/Type what you want first/.test(await p.$eval('#tip', e => e.textContent)), 'and says why');
      const l = await send('https://www.vinted.fr/catalog?search_text=levis%20501&price_to=30', ''); ok(l && !/vinted\.fr/.test(l.hunt || ''), 'a pasted link is not sent as words: ' + JSON.stringify(l));
      ok(/levis 501/i.test(await p.$eval('#tip', e => e.textContent)), 'the page says what it read in the link');
      // every way to sign-up keeps the search, the outreach code and the campaign tag (the Google link and "Start free" lost them until 27 Dec 2026)
      await type(p, '#w', 'nike dunk low'); await type(p, '#m', '25');
      for (const [what, q] of [['Start free', 'header [data-go]'], ['Google', '#g'], ['the plan button', '#pl .act'], ['the Hunt Pass', 'a[href*="plan=pass"]']]) {
        p.nav.length = 0; const h = await p.$(q); await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await wait(200); await h.click(); await wait(250); const g = p.nav[0] ? params(p.nav[0]) : {};
        eq([g.hunt, g.max, g.r, g.utm_source, g.from, g.entry_basis], ['nike dunk low', '25', ...Object.values(tag)], what + ' keeps the search and where the visitor came from');
      }
      eq(p.errors, [], 'form: no page errors'); await p.done();
      const n = await open('', { js: false }); eq(await n.$eval('#qs', f => [f.getAttribute('action'), f.method]), ['/signup', 'get'], 'without script the form still goes to sign-up');
      ok(await n.evaluate(() => [...document.querySelectorAll('h2')].every(h => getComputedStyle(h).opacity !== '0')), 'without script every heading shows'); await n.done();
    },
    async plans() {
      const p = await open(''); await reject(p);
      const want = [['solo', 1], ['kickstart', 2], ['pro', 5], ['elite', 10]];
      for (let i = 0; i < 4; i++) { await p.evaluate(i => document.querySelectorAll('#pl-seg input')[i].click(), i); await wait(120); const s = await p.evaluate(() => [document.querySelector('#pl-fig').innerText, document.querySelectorAll('#pl-seg label')[[...document.querySelectorAll('#pl-seg input')].findIndex(x => x.checked)].innerText]); ok(s[0].includes('€' + price[want[i][0]]) && s[1].includes('€' + price[want[i][0]]), want[i][0] + ' shows its price in both places: ' + s.join(' / ')); }
      const links = await p.$$eval('a[href*="/signup"],a[href^="/plans"]', l => l.map(a => a.getAttribute('href'))); ok(links.some(x => /plan=pass/.test(x)) && links.some(x => /^\/plans/.test(x)), 'the Hunt Pass and all plans are linked');
      eq(await p.$eval('#offer', e => /FAST50/.test(e.textContent)), true, 'the offer shows while it runs'); await p.done();
      /* 28 Dec 2026: both pages start on Solo, and the code and the chosen plan go along to the plans page */
      const q = await open(''), all = () => q.$eval('#pricing .note a', x => x.getAttribute('href'));
      eq(await q.$eval('#pl-seg input:checked', i => i.value), 'solo', 'the plans start on Solo, like the plans page');
      eq(await all(), '/plans?promo=FAST50#card-solo', 'Compare all plans carries the code');
      await q.evaluate(() => document.querySelector('#pl-seg input[value=elite]').click()); eq(await all(), '/plans?promo=FAST50#card-elite', 'and opens the chosen plan'); await q.done();
      const later = await open('', { init: t => { const D = Date, off = t - D.now(); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + off); } static now() { return D.now() + off; } }; }, arg: FAST50_END + 60000 });
      ok(!/FAST50/.test(await later.evaluate(() => document.body.innerText)), 'after 5 January 22:59 UTC nothing on the page mentions FAST50'); eq(await later.$eval('#pricing .note a', x => x.getAttribute('href')), '/plans#card-solo', 'and no link carries the code');
      await later.evaluate(() => document.querySelector('#pl-seg input[value=elite]').click()); await wait(120); eq(await later.evaluate(() => [document.querySelector('#pl-fig').children[0].textContent, document.querySelector('#pricing .note a').getAttribute('href')]), ['Elite', '/plans#card-elite'], 'another plan can still be picked after the offer'); eq(later.errors, [], 'plans: no page errors'); await later.done();
    },
    async calculator() {
      const p = await open(''); await reject(p); await p.waitForSelector('#chips select');
      eq(await p.$$eval('#chips option', o => o.filter(x => x.value).length), index.items.length, 'every item of the price index can be picked');
      for (const it of index.items) for (const m of [10, 40, 70]) {
        const r = await p.evaluate(([id, m]) => { const s = document.querySelector('#chips select'); s.value = id; s.dispatchEvent(new Event('change', { bubbles: true })); const g = document.querySelector('#mg'); g.value = m; g.dispatchEvent(new Event('input', { bubbles: true })); return [document.querySelector('#pg').getAttribute('href'), document.querySelector('#pg').textContent, document.querySelector('#ps').textContent]; }, [it.id, m]);
        const cap = Math.max(1, Math.floor(it.typical * (100 - m) / 10000 + 1e-6)), q = params(r[0]);
        if (!(q.hunt === it.q && q.max === String(cap) && r[1] === 'Alert me under €' + cap && r[2].includes(it.n.toLocaleString('en-US')))) { ok(false, it.id + ' at ' + m + '%: ' + JSON.stringify(r)); break; } else passed++;
      }
      await wait(700); const last = index.items.at(-1); eq(await p.$eval('#pay', e => e.textContent), '€' + Math.max(1, Math.floor(last.typical * 30 / 10000 + 1e-6)), 'the big number lands on the last choice');
      await p.evaluate(() => document.querySelector('.dc-b button').click()); await wait(300); ok(/€13 less/.test(await p.$eval('#dc-r', e => e.innerText)) || /€13/.test(await p.$eval('#dc-r', e => e.innerText)), 'the vote answers with the difference'); eq(p.errors, [], 'calculator: no page errors'); await p.done();
    },
    // the 3D dashboard shows the real app: finds, searches, the Prices page (27 and 29 Dec 2026)
    async dashboard() {
      const look = () => { const o = q => +getComputedStyle(document.querySelector(q)).opacity, r = [...document.querySelectorAll('#rows .row')]; return { photos: r.map(e => e.querySelector('img').src.split('/').pop()), first: r[0].innerText.replace(/\s+/g, ' '), feed: o('.feed'), log: o('.log'), chart: getComputedStyle(document.querySelector('.chart')).visibility === 'hidden' ? 0 : o('.chart'), mkt: o('.mkt'), sample: o('.lv em'), toast: Math.max(o('#toast'), o('#alert2')), answer: ['mh', 'ms', 'mt', 'mv', 'mx2', 'mx3'].map(i => document.getElementById(i).textContent.replace(/\s+/g, ' ')), tabs: [...document.querySelectorAll('.tb span')].map(e => getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)'), chips: [...document.querySelectorAll('.ch .sc u')].map(e => +e.textContent), all: +document.querySelector('.ch .all u').textContent, title: parseInt(document.querySelector('.hd.ex b').textContent), n: document.querySelectorAll('.sc').length, sub: parseInt(document.querySelector('.hd.ex span').textContent), run: parseInt(document.querySelector('.lh b').textContent), lanes: [...document.querySelectorAll('.ln')].map(e => [e.querySelectorAll('.tk.on').length, parseInt(e.querySelector('.ct').textContent)]), sparks: document.querySelectorAll('.spk').length }; };
      const stops = p => p.evaluate(() => { const H = document.getElementById('how'), S = H.querySelector('.step').offsetHeight, y1 = H.getBoundingClientRect().top + scrollY, leg = (H.offsetHeight - S) / 1.52, s = window.__stops(); return innerWidth < 900 ? [y1 + leg * .4, y1 + leg * .88, y1 + leg * 1.42] : s.slice(1, 4); });
      await Promise.all([390, 1440].map(async w => {
        const p = await open('', { w }), n = w + ' px dashboard: '; await reject(p); let twice = 0; const seen = new Set();
        for (let i = 0; i < 12; i++) { await wait(900); const s = await p.evaluate(look); if (new Set(s.photos).size !== s.photos.length || s.photos.length !== 5) twice++; seen.add(s.photos[0]); }
        ok(!twice, n + 'five different photos at every moment'); ok(seen.size >= 2, n + 'new finds keep arriving: ' + [...seen]);
        const s = await p.evaluate(look); eq([s.chips.reduce((a, b) => a + b, 0), s.title, s.sub, s.run], [s.all, s.all, s.n, s.n], n + 'finds and searches add up'); ok(s.lanes.every(l => l[0] === l[1]), n + 'every line shows as many finds as it says ' + JSON.stringify(s.lanes)); eq([s.log, s.mkt, s.chart], [0, 0, 0], n + 'the first screen is the Finds page alone');
        const [a, b, c] = await stops(p), go = async y => { await p.evaluate(v => scrollTo(0, v), y); await wait(1500); return p.evaluate(look); };
        const one = await go(a); ok(one.log > .95 && one.feed < .05 && one.mkt < .05, n + 'step 1 is the Searches page ' + [one.log, one.feed, one.mkt]); if (w > 900) ok(await p.evaluate(() => getComputedStyle(document.querySelector('.tb span:nth-child(2)')).backgroundColor !== 'rgba(0, 0, 0, 0)' && getComputedStyle(document.querySelector('.tb span')).backgroundColor === 'rgba(0, 0, 0, 0)'), n + 'and its tab is the lit one');
        await wait(9500); const one2 = await p.evaluate(look); eq(one2.lanes, one.lanes, n + 'nothing comes in while nobody scrolls'); const late = await go(a + (b - a) * (w > 900 ? .3 : .1)); ok(late.lanes.every(l => l[0] === l[1] && l[0] <= 3) && late.lanes.flat().reduce((x, y) => x + y) > one.lanes.flat().reduce((x, y) => x + y), n + 'further into the night more has come in, and every line counts what it shows ' + JSON.stringify(late.lanes)); ok(one2.sparks < 12, n + 'the sparks are cleared away: ' + one2.sparks);
        // step 2 is the app's Prices page with the real numbers of the price index
        const it2 = index.items.find(i => i.id === 'nike-dunk-low'), eu = c => '\u20ac' + Math.round(c / 100), two = await go(b);
        ok(two.mkt > .95 && two.feed < .05 && two.log < .05 && two.chart < .05, n + 'step 2 is the Prices page alone ' + [two.mkt, two.feed, two.log, two.chart]); if (w > 900) { eq(two.tabs, [false, false, true, false], n + 'and its tab is the lit one'); eq(two.sample, 0, n + 'real numbers are not called sample data'); }
        ok(two.answer[0] === 'Nike Dunk Low: usually ' + eu(it2.typical) && two.answer[1].startsWith(it2.n.toLocaleString('en-GB') + ' listings on vinted.be, ') && two.answer[1].endsWith('Half of them ask ' + eu(it2.p25) + ' to ' + eu(it2.p75) + '.'), n + 'usual price, count and middle half come from the price index: ' + two.answer);
        eq(two.answer.slice(2), [eu(it2.p25), eu(it2.p25) + ': cheaper than 3 in 4 sellers', eu(it2.typical), eu(it2.p75)], n + 'the line stands at the price it talks about');
        const ink = await p.evaluate(() => { const c = document.getElementById('mc'), k = c.width / c.offsetWidth, y = Math.round((c.offsetHeight - 40) * k), L = document.querySelector('.ml').offsetLeft + 1, d = c.getContext('2d').getImageData(0, y, c.width, 1).data; let grey = [0, 0], lit = [0, 0]; for (let x = 0; x < c.width; x++) { if (d[x * 4 + 3] < 90) continue; const side = x / k < L ? 0 : 1; d[x * 4 + 2] - d[x * 4 + 1] > 60 ? lit[side]++ : grey[side]++; } return { grey, lit, page: document.querySelector('.mkt').scrollHeight - document.querySelector('.mkt').clientHeight }; });
        ok(ink.lit[1] > 40 && ink.grey[0] > 10 && ink.lit[0] <= 2 && ink.grey[1] <= 2, n + 'grey left of the line, lit right of it ' + JSON.stringify(ink)); ok(ink.page <= 0, n + 'nothing falls off the page');
        await wait(9500); eq((await p.evaluate(look)).photos, two.photos, n + 'the finds hold still while somebody reads'); const three = await go(c); ok(three.toast > .95 && three.log < .05, n + 'step 3 is the alert');
        await go(0); await wait(9500); const back = await p.evaluate(look); ok(new Set(back.photos).size === 5 && back.photos[0] !== 'knit.webp', n + 'back at the top new finds arrive again: ' + back.photos);
        await type(p, '#w', 'nike dunk low'); await wait(500); const own = await p.evaluate(() => { const v = e => e.offsetParent !== null, q = s => document.querySelector(s); return [v(q('#rows .row') || document.body), q('#q').textContent, q('#ka').textContent, [...document.querySelectorAll('.sc')].some(v), +getComputedStyle(q('.chart')).opacity]; }), it = index.items.find(i => i.id === 'nike-dunk-low'); eq(own, [false, 'Nike dunk low', '€' + it.typical / 100, false, 1], n + 'a typed search shows its own usual price and no sample items');
        const say2 = () => p.evaluate(() => document.getElementById('mh').textContent + '|' + document.getElementById('mt').textContent), tech = index.items.find(i => i.id === 'nike-tech-fleece'); await type(p, '#w', 'nike tech fleece'); await wait(300); eq(await say2(), 'Nike Tech Fleece: usually ' + eu(tech.typical) + '|' + eu(tech.p25), n + 'step 2 shows the item the visitor typed'); await type(p, '#w', 'blue teapot'); await wait(300); eq(await say2(), 'Nike Dunk Low: usually ' + eu(it2.typical) + '|' + eu(it2.p25), n + 'and the example when its price is not known'); eq(p.errors, [], n + 'no page errors'); await p.done();
      }));
    },
    async phones() {
      for (const [w, h] of [[320, 568], [360, 640], [390, 701], [430, 932], [768, 1024]]) {
        const p = await open('', { w, h }), n = w + 'x' + h + ': ';
        await p.waitForSelector('.snc-bar', { timeout: 8000 }).catch(() => {}); await wait(300);
        const s = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(); return { side: document.documentElement.scrollWidth - innerWidth, go: r('#qs .btn').bottom, bar: (document.querySelector('.snc-bar') || document.body).getBoundingClientRect().top, small: [...document.querySelectorAll('.btn,#w,#m,#mb,.dc-b button,#chips button')].filter(e => e.getBoundingClientRect().height && e.getBoundingClientRect().height < 40).map(e => e.id || e.textContent.trim()), font: parseFloat(getComputedStyle(document.querySelector('#w')).fontSize), lines: [...document.querySelectorAll('#copy>p')].filter(e => e.getBoundingClientRect().height).length, lead: document.querySelector('#copy .under').firstChild.textContent.trim().length }; });
        ok(s.side <= 0, n + 'no sideways scroll'); ok(s.go <= s.bar, n + 'the main button stays above the cookie bar (' + Math.round(s.go) + ' of ' + Math.round(s.bar) + ')'); eq(s.small, [], n + 'buttons and fields are big enough'); ok(s.font >= 16, n + 'the field does not make an iPhone zoom'); ok(s.lead <= 55 && s.lines === 1, n + 'one short line of small text on the first screen (' + s.lines + ', ' + s.lead + ' characters)');
        await p.tap('#mb'); await wait(150); eq(await p.$eval('#menu', m => !m.hidden), true, n + 'the menu opens'); eq(p.errors, [], n + 'no page errors'); await p.done();
      }
    },
    async motion() {
      const p = await open('', { reduce: true }); await reject(p); eq(await p.$eval('#pause', b => b.getAttribute('aria-pressed')), 'true', 'reduced motion: the page starts still');
      const shot = async () => (await p.screenshot({ encoding: 'base64', clip: { x: 0, y: 420, width: 1440, height: 480 } })); const a = await shot(); await wait(900); ok(a === await shot(), 'reduced motion: nothing moves by itself'); await p.done();
      const q = await open(''); await reject(q); await q.click('#pause'); await wait(1200); const s = async () => q.screenshot({ encoding: 'base64' }); const b = await s(); await wait(900); ok(b === await s(), 'the pause button stops all movement'); eq(await q.$eval('#pause', e => e.textContent), 'Play motion', 'and offers to go on'); await q.done();
    },
    // what answers the visitor: the finder in the menu, rolling prices, the plan block, the ground under the pointer, the tunnel while typing
    async motion_answers() {
      const until = async (f, good) => { let v; for (let i = 0; i < 80; i++) { v = await f(); if (good(v)) return v; await wait(50); } return v; };
      const mid = (p, s) => p.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, s);
      const p = await open(''); await reject(p); eq(await p.evaluate(() => [!!document.querySelector('header #pause,#menu #pause,#pause2'), !!document.querySelector('footer #pause')]), [false, true], 'the pause button stands in the footer, not in the menu');
      const frame = s => p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(), f = [...document.querySelectorAll('.fd')], b = f.map(e => e.getBoundingClientRect()); return [+getComputedStyle(f[0]).opacity, ...[r.left - b[0].left, b[1].right - r.right, r.left - b[2].left, b[3].right - r.right, (b[0].top + b[2].bottom - r.top - r.bottom) / 2, (b[1].top + b[3].bottom - r.top - r.bottom) / 2].map(Math.round)]; }, s), on = JSON.stringify([1, 10, 10, 10, 10, 0, 0]), same = v => JSON.stringify(v.map(x => x + 0)) === on;
      for (const s of ['nav a:nth-child(2)', 'nav a:nth-child(5)', '.login']) { await p.mouse.move(...await mid(p, s)); const v = await until(() => frame(s), same); ok(same(v), 'the four corners stand around ' + s + ': ' + v); }
      await p.mouse.move(720, 620); eq((await until(() => frame('.login'), v => !v[0]))[0], 0, 'they leave with the mouse');
      await p.focus('nav a:nth-child(3)'); await p.keyboard.press('Tab'); eq(same(await frame('nav a:nth-child(4)')), true, 'with the keyboard they are there at once'); await p.evaluate(() => document.activeElement.blur());
      await p.evaluate(() => document.querySelector('#pl-seg').scrollIntoView({ block: 'center', behavior: 'instant' })); ok(same(await until(() => frame('nav a[href="#pricing"]'), same)), 'at the plans they rest on Pricing'); await p.evaluate(() => document.querySelector('#resellers').scrollIntoView({ block: 'center', behavior: 'instant' })); const r = await until(() => frame('nav a[href="#resellers"]'), same); ok(same(r), 'they rest on the part being read: ' + r); eq(await p.$$eval('nav [aria-current]', l => l.map(a => a.getAttribute('href'))), ['#resellers'], 'and only that link is marked');
      // the slider: the price is right at once, rolls, and ends as plain text
      await p.evaluate(() => { window.__r = []; new MutationObserver(() => { const o = document.querySelector('#pay'), d = [...o.querySelectorAll('.dg')]; if (d.length) __r.push([o.textContent, d.length, d[0].classList.contains('dn')]); }).observe(document.querySelector('#pay'), { childList: true }); const m = document.querySelector('#mg'); for (const v of [45, 60, 20]) { m.value = v; m.dispatchEvent(new Event('input', { bubbles: true })); window.__now = document.querySelector('#pay').textContent; } });
      const d = index.items.find(i => i.id === 'nike-dunk-low'), top = m => '\u20ac' + Math.max(1, Math.floor(d.typical * (100 - m) / 10000 + 1e-6)); eq(await p.evaluate(() => __now), top(20), 'after three quick steps the price is the last one'); eq(await until(() => p.$eval('#pay', o => o.innerHTML), v => !/</.test(v)), top(20), 'and ends as plain text');
      // the plans: every choice, the block stands on it
      for (const i of [4, 2, 3, 1]) { await p.evaluate(i => document.querySelector('#pl-seg label:nth-child(' + i + ')').click(), i); const v = await until(() => p.evaluate(i => { const s = document.querySelector('#pl-seg'), c = getComputedStyle(s, ':before'), l = s.children[i - 1]; return [Math.round(new DOMMatrix(c.transform).e - l.offsetLeft), Math.round(parseFloat(c.width) - l.offsetWidth), document.querySelector('.pl-fig output').innerHTML === l.querySelector('span').textContent]; }, i), v => !v[0] && v[2]); eq(v, [0, 0, true], 'plan ' + i + ': the block stands on the choice and the price is its price'); }
      // the ground: the same dots with and without the mouse over them
      await p.evaluate(() => document.querySelector('#scene').scrollIntoView({ block: 'center', behavior: 'instant' })); await p.mouse.move(5, 5); await wait(700); const lift = await p.evaluate(async () => { const c = document.querySelector('#bg2'), b = c.getBoundingClientRect(), s = document.querySelector('#scene').getBoundingClientRect(), X = s.left + s.width / 2, Y = s.top + s.height * .6, at = () => { const f = feel(c); return f ? f(X - b.left, Y - b.top) : 0; }, before = at(); dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: X, clientY: Y })); let over = 0; for (let i = 0; i < 40; i++) { await new Promise(requestAnimationFrame); over = at(); } dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: 2, clientY: 2 })); for (let i = 0; i < 90; i++) { await new Promise(requestAnimationFrame); at(); } return [before, over > .6, at() < .05]; }); eq(lift, [0, true, true], 'the ground rises under the mouse and settles again');
      // the tunnel: typing adds distance, and it calms down by itself
      await p.evaluate(() => scrollTo(0, 0)); await wait(400); const gone = async () => { const a = await p.evaluate(() => __flown()); await wait(500); return ((await p.evaluate(() => __flown())) - a + 1) % 1; }; const still = await gone(); await type(p, '#w', 'nike dunk low'); const fast = await gone(); await p.evaluate(() => document.activeElement.blur()); await wait(3500); const calm = await gone(); ok(still < .002 && fast > .02 && calm < .004, 'the tunnel hurries while somebody types: ' + [still, fast, calm].map(v => v.toFixed(4))); eq(p.errors, [], 'no page errors'); await p.done();
      // a phone: the menu drops in and out, a tap sends a ring over the hills, a swipe does not
      const q = await open('', { w: 390 }); await reject(q); await q.tap('#mb'); eq(await until(() => q.$eval('#menu', m => getComputedStyle(m).opacity), v => v === '1'), '1', 'the phone menu opens'); await q.tap('#mb'); eq(await until(() => q.$eval('#menu', m => getComputedStyle(m).display), v => v === 'none'), 'none', 'and closes'); eq(await q.$$eval('.fd', l => l.filter(e => getComputedStyle(e).display !== 'none').length), 0, 'no corners without a mouse');
      const ring = await q.evaluate(async () => { const s = document.querySelector('#scene'), c = document.querySelector('#bg2'), rest = ms => new Promise(f => setTimeout(f, ms)); s.scrollIntoView({ block: 'center', behavior: 'instant' }); await rest(300); const b = s.getBoundingClientRect(), fire = (t, x, y) => s.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerType: 'touch', clientX: x, clientY: y })), X = b.left + b.width / 2, Y = b.top + b.height * .8; fire('pointerdown', X, Y); fire('pointerup', X + 60, Y); const swipe = feel(c); fire('pointerdown', X, Y); fire('pointerup', X, Y); await rest(60); const tap = !!feel(c); await rest(1400); return [swipe === null, tap, feel(c) === null]; }); eq(ring, [true, true, true], 'a tap sends a ring that fades, a swipe does nothing'); eq(q.errors, [], 'no page errors on a phone'); await q.done();
      // somebody who asked for less motion gets the same facts, standing still
      const z = await open('', { reduce: true }); await reject(z); eq(await z.evaluate(() => { const m = document.querySelector('#mg'); m.value = 60; m.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#pl-seg label:nth-child(3)').click(); return [document.querySelectorAll('.dg').length, document.querySelector('.pl-fig output').textContent, feel(document.querySelector('#bg2'))]; }), [0, '\u20ac' + price.pro, null], 'reduced motion: prices change without rolling, the ground stays still'); await z.done();
    },
    // the founder's four choices of 2 Jan 2027: pick up a find, the night goes by, your item follows you, the box carries over
    async motion_choices() {
      const until = async (f, good) => { let v; for (let i = 0; i < 80; i++) { v = await f(); if (good(v)) return v; await wait(50); } return v; };
      const face = p => p.evaluate(() => Math.round(+(document.querySelector('.pk-c').style.transform.match(/rotateY\((-?[\d.]+)deg/) || [0, 0])[1])), isOpen = p => p.evaluate(() => !document.querySelector('#pk').hidden);
      const spot = (p, i) => p.evaluate(i => { const r = document.querySelector('#rows .row:nth-child(' + i + ') .ph').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .55]; }, i);
      for (const w of [1440, 390]) {
        const p = await open('', { w, h: w < 900 ? 844 : 900, init: () => { window.__ev = []; addEventListener('snypd:track', e => __ev.push([e.detail.name, e.detail.params])); } }), n = w + ' px: ', m = w < 900; await reject(p); await wait(700);
        // ---- pick up a find
        const at = await spot(p, m ? 1 : 2), names = () => p.$$eval('#rows .row b', l => l.map(b => b.textContent)), press = (x, y) => m ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
        if (!m) { await p.mouse.move(...at); const calm = await names(); await wait(7600); eq(await names(), calm, n + 'the feed stands still under the mouse'); }
        await press(...at); const name = await p.evaluate(() => document.querySelector('.ph.out').closest('.row').querySelector('b').textContent); ok(Math.abs(await until(() => face(p), v => Math.abs(v - 180) < 16) - 180) < 16, n + 'a tapped find comes up and turns to its price');
        const c = await until(() => p.evaluate(() => [document.querySelector('.pk-b h3').textContent, document.querySelector('.pk-b output').textContent, document.querySelector('.pk-b u').textContent, document.querySelector('.pk-b small').textContent, document.activeElement === document.querySelector('.pk-b .btn'), document.querySelector('main').inert]), v => v[4]); ok(c[0] === name && /^\u20ac\d+$/.test(c[1]) && (c[0] === 'Zip track top' ? c[2] === '' : /under the usual price/.test(c[2])) && c[3] === 'Example find' && c[4] && c[5], n + 'it is that find, called an example, and the page behind it rests: ' + c);
        const shownNow = await p.$$eval('#rows .row b', l => l.map(b => b.textContent)); await wait(7600); eq(await p.$$eval('#rows .row b', l => l.map(b => b.textContent)), shownNow, n + 'the feed waits while a find is in the hand');
        await press(w / 2, m ? 250 : 260); ok(Math.abs(await until(() => face(p), v => Math.abs(v - 360) < 16) - 360) < 16, n + 'a tap turns it over to the photo'); ok(await p.evaluate(async () => { const i = document.querySelector('.pk-f img'); await i.decode(); return i.naturalWidth >= 260; }), n + 'with a photo large enough for it');
        if (m) { const t = await p.touchscreen.touchStart(300, 300); for (let i = 1; i <= 8; i++) { await t.move(300 - i * 20, 300); await wait(16); } const held = await face(p); await t.end(); await wait(900); ok(held < 325 && Math.abs(await face(p)) % 180 < 3, n + 'it follows the finger and ends on a side: ' + held + ' ' + await face(p)); }
        await p.keyboard.press('Escape'); await until(() => isOpen(p), v => !v); eq(await p.evaluate(() => [document.querySelector('#pk').hidden, document.querySelectorAll('.ph.out').length, document.querySelector('main').inert]), [true, 0, false], n + 'Escape puts it back and the page works again');
        await press(...await spot(p, 1)); await wait(900); await p.evaluate(() => document.querySelector('.pk-b .btn').click()); await wait(900); const f = await p.evaluate(() => [document.querySelector('#w').value, document.querySelector('#m').value, document.activeElement.id, document.querySelector('#pk').hidden]); ok(f[0].length > 3 && +f[1] > 0 && f[2] === 'w' && f[3], n + 'its button fills the search box: ' + f);
        const ev = await p.evaluate(() => __ev); eq([ev.filter(e => e[0] === 'home_pick').length, ev.filter(e => e[0] === 'home_pick_alert').length], [2, 1], n + 'it is counted'); 
        // ---- your item follows you
        const where = i => p.evaluate(i => { const s = window.__stops(), H = document.getElementById('how'), S = H.querySelector('.step').offsetHeight, y = H.getBoundingClientRect().top + scrollY, leg = (H.offsetHeight - S) / 1.52; scrollTo(0, innerWidth < 900 ? y + leg * [0, .3, .86, 1.34][i] : s[i]); }, i);
        const read = () => p.evaluate(() => [document.querySelector('.ln>b').textContent, document.querySelectorAll('.ln.yours').length, document.querySelector(innerWidth < 900 ? '#alert2' : '#toast').textContent, TX.tags[0], new URL(document.querySelector('#pg').href).searchParams.get('hunt')]);
        await type(p, '#w', 'nike tech fleece'); await type(p, '#m', '45'); await wait(200); await where(1); await wait(700); const r = await read(); eq([r[0], r[1], r[3], r[4]], ['Nike Tech Fleecemax \u20ac45', 1, 'Nike Tech Fleece', 'nike tech fleece'], n + 'your item stands in the searches, on the first hill and in the calculator'); ok(/Nike Tech Fleece\u20ac25\u20ac10 under the usual price$/.test(r[2]), n + 'and in the alert: ' + r[2]);
        await type(p, '#m', '\u00a325'); await type(p, '#w', 'nike dunk low'); await wait(200); const uk = await read(); ok(/\u00a325/.test(uk[0]) && /\u00a323$/.test(uk[2]), n + 'pounds stay pounds: ' + uk[0] + ' / ' + uk[2]);
        await type(p, '#m', ''); await type(p, '#w', '<i>teapot</i>'); await wait(200); const t = await read(); ok(t[0] === '<i>teapot</i>any price' && /New listing$/.test(t[2]) && !await p.$('.toast.own b i'), n + 'an unknown item works, and typed code stays text: ' + t[0] + ' / ' + t[2]); ok(!JSON.stringify(await p.evaluate(() => __ev)).includes('teapot'), n + 'what somebody typed is not in the statistics');
        await type(p, '#w', ''); await wait(200); const z = await read(); ok(z[1] === 0 && /^Cable knit jumper/i.test(z[0]) && /Cable knit jumper/.test(z[2]) && z[3] === 'Nike Dunk Low', n + 'an empty box brings the examples back: ' + z);
        // ---- the night goes by
        const look = () => p.evaluate(() => [document.querySelector('.nt-h').textContent, document.querySelectorAll('.lx .tk.on').length, +(+document.querySelector('#nt').style.opacity).toFixed(2), document.querySelector('.nt-c span').textContent]), to = u => p.evaluate(u => { const s = window.__stops(), H = document.getElementById('how'), S = H.querySelector('.step').offsetHeight, y = H.getBoundingClientRect().top + scrollY, leg = (H.offsetHeight - S) / 1.52; scrollTo(0, innerWidth < 900 ? y + leg * (.1 + .36 * u) : (v => { const i = Math.floor(v); return s[i] + (s[i + 1] - s[i]) * (v - i); })(.66 + .72 * u)); }, u);
        await to(-.02); await wait(500); const eve = await look(); ok(eve[0] === '22:00' && !eve[1] && !eve[2] && eve[3] === 'You go to sleep', n + 'the evening: ' + eve); await to(.5); await wait(500); const mid = await look(); ok(/^02:[2-3]/.test(mid[0]) && mid[1] === 7 && mid[2] > .7 && /^\d finds since 22:00$/.test(mid[3]), n + 'the middle of the night is dark: ' + mid); await to(1.02); await wait(500); const mor = await look(); ok(mor[0] === '07:00' && mor[1] === 12 && !mor[2], n + 'the morning is light again: ' + mor); await to(.5); await wait(500); eq(await look(), mid, n + 'scrolling back turns the clock back');
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), n + 'no sideways scroll'); eq(p.errors, [], n + 'no page errors'); await p.done();
      }
      // with the keyboard only
      const k = await open(''); await reject(k); await k.focus('#g'); await k.keyboard.press('Tab'); eq(await k.evaluate(() => [document.activeElement.id, document.activeElement.getBoundingClientRect().height > 40]), ['pk-k', true], 'the keyboard finds a button for it, and sees it'); await k.keyboard.press('Enter'); await until(() => k.evaluate(() => document.activeElement.textContent), v => v === 'Alert me for finds like this'); eq(await isOpen(k), true, 'Enter picks up a find'); await k.keyboard.press('Escape'); await until(() => isOpen(k), v => !v); eq(await k.evaluate(() => document.activeElement.id), 'pk-k', 'and afterwards the keyboard is where it was'); await k.done();
      // less motion: the same facts, standing still
      const q = await open('', { reduce: true }); await reject(q); await q.mouse.click(...await spot(q, 1)); await wait(120); eq([await isOpen(q), await face(q)], [true, 180], 'less motion: the price is there at once'); await q.keyboard.press('Escape'); await wait(120); eq(await isOpen(q), false, 'and gone at once'); eq(await q.evaluate(() => [document.querySelector('.nt-h').textContent, +document.querySelector('#nt').style.opacity]), ['07:00', 0], 'the night is over from the start'); await q.done();
    },
    // flaws the founder's iPhone recording of 2 Jan 2027 showed
    async motion_phone() {
      for (const [w, h] of [[390, 748], [320, 568], [1440, 900]]) {
        const p = await open('', { w, h }), n = w + ' px: ', m = w < 900, q = (f, ...a) => p.evaluate(f, ...a); await reject(p); await wait(500);
        const go = async y => { await q(v => scrollTo(0, v), y); await wait(900); }, at = await q(() => { const s = window.__stops(), H = document.getElementById('how'), S = H.querySelector('.step').offsetHeight, y = H.getBoundingClientRect().top + scrollY, l = (H.offsetHeight - S) / 1.52; return innerWidth < 900 ? [y + l * .3, y + l * .86, y + l * 1.34] : s.slice(1, 4); });
        await type(p, '#w', 'off white'); await wait(300); const seen = []; for (let y = 0; y <= at[0]; y += m ? 24 : 40) { await q(v => scrollTo(0, v), y); await wait(50); if (await q(() => document.querySelector('#rows').offsetHeight && +getComputedStyle(document.querySelector('.feed')).opacity > .03)) seen.push(Math.round(y)); } eq(seen, [], n + 'the typed item stays: no example listings come back while scrolling');
        await go(at[1]); const ex = await q(() => [document.querySelector('#me').textContent, document.querySelector('.mkt').scrollHeight <= document.querySelector('.mkt').clientHeight]); eq(ex, ['Example', true], n + 'step 2 says that it shows an example when the price is not known'); await go(0); await type(p, '#w', 'nike dunks'); await wait(300); eq(await q(() => [document.querySelector('#me').textContent, document.querySelector('#kn').textContent]), ['', 'Nike Dunk Low'], n + 'a plural is the same item, and then it is no example');
        for (const s of ['dunks', 'sambas', 'levis 501']) { await type(p, '#w', s); await wait(120); ok(/usually ask/.test(await q(() => document.querySelector('#tip').textContent)), n + 'known: ' + s); } await type(p, '#w', 'jeans'); await wait(120); eq(await q(() => document.querySelector('#tip').textContent), '', n + 'a word that fits nothing stays unknown');
        if (m) {
          const feed = () => q(() => { const f = document.querySelector('.feed'), t = document.querySelector('.tb'), c = document.querySelector('.chart'), v = getComputedStyle(c).visibility === 'hidden' || !document.querySelector('.mine'); return [f.offsetTop + f.offsetHeight <= t.offsetTop, v || f.offsetTop >= c.offsetTop + c.offsetHeight && f.offsetTop <= c.offsetTop + c.offsetHeight + 24]; });
          for (const s of ['off white', 'nike dunk low', '']) { await type(p, '#w', s); await wait(200); eq(await feed(), [true, true], n + 'nothing runs into the bottom bar or under the price card: ' + (s || 'examples')); }
          await p.tap('#w'); await wait(300); eq(await q(() => +getComputedStyle(document.querySelector('body>header')).opacity), 0, n + 'the menu bar steps aside while somebody types'); await q(() => document.activeElement.blur()); await wait(300); eq(await q(() => +getComputedStyle(document.querySelector('body>header')).opacity), 1, n + 'and comes back');
          const tops = []; for (let i = 0; i < 3; i++) { await go(at[i]); tops.push(await q(i => Math.round(document.querySelector('.step:nth-child(' + (i + 1) + ') h2').getBoundingClientRect().top), i)); if (i === 1) { const r = await q(() => { const e = document.querySelector('.mkt').getBoundingClientRect(); return [e.left, innerWidth - e.right]; }); ok(Math.min(...r) >= 3, n + 'the price page stays on the screen: ' + r.map(Math.round)); } } ok(Math.max(...tops) - Math.min(...tops) <= 2, n + 'the three step texts start at the same height: ' + tops);
          await q(() => document.querySelector('#pl-seg').scrollIntoView({ block: 'center', behavior: 'instant' })); for (const i of [1, 2, 3, 4]) { await q(i => document.querySelector('#pl-seg label:nth-child(' + i + ')').click(), i); let px = 0; for (let s = 0; s < (i > 2 ? 30 : 7); s++) { await wait(100); px = Math.max(px, await q(() => { const c = document.querySelector('#gr-plans>canvas'), t = document.querySelector('.pl-deal').getBoundingClientRect(), b = c.getBoundingClientRect(), k = c.width / b.width; if (!t.width) return 0; const d = c.getContext('2d').getImageData(Math.round((t.left - b.left) * k), Math.round((t.top - b.top) * k), Math.round(t.width * k), Math.round(t.height * k)).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return Math.round(n * 4 / k / k); })); } ok(px < 12, n + 'plan ' + i + ': no dots behind the words (' + px + ')'); }
        }
        ok(await q(() => document.documentElement.scrollWidth <= innerWidth), n + 'no sideways scroll'); eq(p.errors, [], n + 'no page errors'); await p.done();
      }
    },
    async motion_glide() {
      for (const w of [1440, 390]) for (const words of ['nike dunk low', '']) {
        const p = await open('', { w, go: true, init: () => addEventListener('pagereveal', e => { if (e.viewTransition) e.viewTransition.ready.then(() => { window.__parts = [...new Set(document.getAnimations().map(a => a.effect.pseudoElement).filter(Boolean))]; }, () => {}); }) }), n = w + ' px, ' + (words || 'empty box') + ': '; await reject(p);
        if (words) { await type(p, '#w', words); await type(p, '#m', '25'); await wait(300); } await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), p.evaluate(() => document.querySelector('#qs .btn').click())]); await wait(900);
        const r = await p.evaluate(() => [location.pathname, (window.__parts || []).some(x => x.includes('(hunt)')), (window.__parts || []).includes('::view-transition-group(hunt)'), document.querySelector('.nm b').textContent, document.querySelector('.nm .mx').textContent, !!document.querySelector('#au-form input,#au-form [data-act=mail]')]);
        eq(r, words ? ['/signup', true, true, words, 'max 25', true] : ['/signup', false, false, 'Your first search', '', true], n + (words ? 'the box glides to its place on the sign-up page' : 'nothing glides')); eq(p.errors, [], n + 'no page errors'); await p.done();
      }
    },
    async statistics() {
      const p = await open('', { init: () => { window.__ev = []; addEventListener('snypd:track', e => __ev.push([e.detail.name, e.detail.params])); } }), names = async n => (await p.evaluate(() => __ev)).filter(e => e[0] === n).map(e => e[1]);
      eq(p.outside, [], 'nothing leaves the page before a cookie choice'); await reject(p); await wait(300); eq(p.outside, [], 'nor after "reject all"');
      const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y <= H; y += 400) { await p.evaluate(v => scrollTo(0, v), y); await wait(25); } await wait(300); eq((await names('home_scroll')).map(x => x.percent), [25, 50, 75, 100], 'scroll depth: each step once');
      await p.evaluate(() => document.querySelector('#chips button:nth-child(2)').click()); await p.evaluate(() => document.querySelector('#pg').click()); await wait(200); eq([(await names('home_demo_item')).length, (await names('home_demo_alert')).length], [1, 1], 'picking an item and its alert button are counted once');
      await p.evaluate(() => { scrollTo(0, 0); }); await type(p, '#w', 'kindle'); await p.click('#qs .btn'); await wait(250); eq((await names('home_hero_submit')).at(-1), { words: 1, max: 0 }, 'the search box is counted without the typed words'); ok(!JSON.stringify(await p.evaluate(() => __ev)).includes('kindle'), 'what somebody typed is never in the statistics'); await p.done();
    },
    async arrivals() {
      const s = await open('', { init: () => { localStorage.setItem('sb-igbuqanjocfmahlzzupc-auth-token', JSON.stringify({ access_token: 'x' })); } }); ok(s.nav.some(u => u.startsWith('/dashboard')), 'a signed-in visitor goes to the dashboard: ' + s.nav); await s.done();
      for (const w of [390, 1440]) for (const k of ['how', 'pricing']) { const a = await open('#' + k, { w }); await wait(500); const t = await a.evaluate(() => [...document.querySelectorAll('h2')].filter(x => { const r = x.getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight && +getComputedStyle(x).opacity > .3; }).map(x => x.textContent)); ok(t.includes(k === 'how' ? 'Checked all day and all night' : 'How many things are you hunting?'), w + ' px: a link to /#' + k + ' lands on its text: ' + t); await a.done(); }
      const i = await open('?ref=ab23cd', { w: 390 }); await wait(400); const m = await i.evaluate(() => { const b = document.querySelector('#snypd-refer-bar'), h = document.querySelector('body>header').getBoundingClientRect(), r = b && b.getBoundingClientRect(); return b && { top: r.top, bottom: r.bottom, head: h.top, first: document.querySelector('h1').getBoundingClientRect().top - h.bottom }; }); ok(m && m.head >= m.bottom - 1 && m.first > 0, 'the invite bar sits above the menu, not under it: ' + JSON.stringify(m)); await i.done();
      const t = await open('', { ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 350.0.0.0', w: 390 }); eq(await t.$eval('#g', a => getComputedStyle(a).display), 'none', 'inside Instagram the Google link is hidden'); await t.done();
    },
  };
  const names = process.argv[2] ? process.argv[2].split(',') : Object.keys(jobs);
  // the timing-sensitive parts run alone, the rest together
  await Promise.all(names.filter(n => !/motion|statistics|dashboard/.test(n)).map(n => jobs[n]().catch(e => failed.push(n + ' stopped: ' + e.message)))); for (const n of names.filter(n => /motion|statistics|dashboard/.test(n))) await jobs[n]().catch(e => failed.push(n + ' stopped: ' + e.message));
  await browser.close(); server.close();
  for (const f of failed) console.log('FAIL', f);
  console.log((failed.length ? 'FAILED ' + failed.length + ', passed ' : 'PASS: ') + passed + ' homepage checks'); process.exit(failed.length ? 1 : 0);
})();
