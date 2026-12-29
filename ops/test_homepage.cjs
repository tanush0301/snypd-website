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
    page.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob):/.test(u)) { page.outside.push(u); return r.abort(); } if (r.isNavigationRequest() && new URL(u).pathname !== '/') { page.nav.push(u.slice(base.length)); return r.abort('aborted'); } r.continue(); });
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
      const look = () => { const o = q => +getComputedStyle(document.querySelector(q)).opacity, r = [...document.querySelectorAll('#rows .row')]; return { photos: r.map(e => e.querySelector('img').src.split('/').pop()), first: r[0].innerText.replace(/\s+/g, ' '), feed: o('.feed'), log: o('.log'), chart: o('.chart'), mkt: o('.mkt'), sample: o('.lv em'), toast: Math.max(o('#toast'), o('#alert2')), answer: ['mh', 'ms', 'mt', 'mv', 'mx2', 'mx3'].map(i => document.getElementById(i).textContent.replace(/\s+/g, ' ')), tabs: [...document.querySelectorAll('.tb span')].map(e => getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)'), chips: [...document.querySelectorAll('.ch .sc u')].map(e => +e.textContent), all: +document.querySelector('.ch .all u').textContent, title: parseInt(document.querySelector('.hd.ex b').textContent), n: document.querySelectorAll('.sc').length, sub: parseInt(document.querySelector('.hd.ex span').textContent), run: parseInt(document.querySelector('.lh b').textContent), lanes: [...document.querySelectorAll('.ln')].map(e => [e.querySelectorAll('.tk').length, parseInt(e.querySelector('.ct').textContent)]), sparks: document.querySelectorAll('.spk').length }; };
      const stops = p => p.evaluate(() => { const H = document.getElementById('how'), S = H.querySelector('.step').offsetHeight, y1 = H.getBoundingClientRect().top + scrollY, leg = (H.offsetHeight - S) / 1.52, s = window.__stops(); return innerWidth < 900 ? [y1 + leg * .4, y1 + leg * .88, y1 + leg * 1.42] : s.slice(1, 4); });
      await Promise.all([390, 1440].map(async w => {
        const p = await open('', { w }), n = w + ' px dashboard: '; await reject(p); let twice = 0; const seen = new Set();
        for (let i = 0; i < 12; i++) { await wait(900); const s = await p.evaluate(look); if (new Set(s.photos).size !== s.photos.length || s.photos.length !== 5) twice++; seen.add(s.photos[0]); }
        ok(!twice, n + 'five different photos at every moment'); ok(seen.size >= 2, n + 'new finds keep arriving: ' + [...seen]);
        const s = await p.evaluate(look); eq([s.chips.reduce((a, b) => a + b, 0), s.title, s.sub, s.run], [s.all, s.all, s.n, s.n], n + 'finds and searches add up'); ok(s.lanes.every(l => l[0] === l[1]), n + 'every line shows as many finds as it says ' + JSON.stringify(s.lanes)); eq([s.log, s.mkt, s.chart], [0, 0, 0], n + 'the first screen is the Finds page alone');
        const [a, b, c] = await stops(p), go = async y => { await p.evaluate(v => scrollTo(0, v), y); await wait(1500); return p.evaluate(look); };
        const one = await go(a); ok(one.log > .95 && one.feed < .05 && one.mkt < .05, n + 'step 1 is the Searches page ' + [one.log, one.feed, one.mkt]); if (w > 900) ok(await p.evaluate(() => getComputedStyle(document.querySelector('.tb span:nth-child(2)')).backgroundColor !== 'rgba(0, 0, 0, 0)' && getComputedStyle(document.querySelector('.tb span')).backgroundColor === 'rgba(0, 0, 0, 0)'), n + 'and its tab is the lit one');
        await wait(9500); const one2 = await p.evaluate(look); ok(one2.lanes.every(l => l[0] === l[1] && l[0] <= 4) && one2.lanes.flat().reduce((x, y) => x + y) > one.lanes.flat().reduce((x, y) => x + y), n + 'a find runs into its line and is counted ' + JSON.stringify(one2.lanes)); ok(one2.sparks < 12, n + 'the sparks are cleared away: ' + one2.sparks);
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
        const s = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(); return { side: document.documentElement.scrollWidth - innerWidth, go: r('#qs .btn').bottom, bar: (document.querySelector('.snc-bar') || document.body).getBoundingClientRect().top, small: [...document.querySelectorAll('.btn,#w,#m,#mb,.dc-b button,#chips button')].filter(e => e.getBoundingClientRect().height && e.getBoundingClientRect().height < 40).map(e => e.id || e.textContent.trim()), font: parseFloat(getComputedStyle(document.querySelector('#w')).fontSize), lead: document.querySelector('.lead').textContent.length }; });
        ok(s.side <= 0, n + 'no sideways scroll'); ok(s.go <= s.bar, n + 'the main button stays above the cookie bar (' + Math.round(s.go) + ' of ' + Math.round(s.bar) + ')'); eq(s.small, [], n + 'buttons and fields are big enough'); ok(s.font >= 16, n + 'the field does not make an iPhone zoom'); ok(s.lead <= 70, n + 'the line under the headline stays short (' + s.lead + ' characters)');
        await p.tap('#mb'); await wait(150); eq(await p.$eval('#menu', m => !m.hidden), true, n + 'the menu opens'); eq(p.errors, [], n + 'no page errors'); await p.done();
      }
    },
    async motion() {
      const p = await open('', { reduce: true }); await reject(p); eq(await p.$eval('#pause', b => b.getAttribute('aria-pressed')), 'true', 'reduced motion: the page starts still');
      const shot = async () => (await p.screenshot({ encoding: 'base64', clip: { x: 0, y: 420, width: 1440, height: 480 } })); const a = await shot(); await wait(900); ok(a === await shot(), 'reduced motion: nothing moves by itself'); await p.done();
      const q = await open(''); await reject(q); await q.click('#pause'); await wait(1200); const s = async () => q.screenshot({ encoding: 'base64' }); const b = await s(); await wait(900); ok(b === await s(), 'the pause button stops all movement'); eq(await q.$eval('#pause', e => e.getAttribute('aria-label')), 'Play motion', 'and offers to go on'); await q.done();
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
