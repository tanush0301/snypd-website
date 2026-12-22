/*
 * Browser test for the Market price fix (Session 66): the REAL dashboard.html in headless Chrome, ops/qa_mock.js standing
 * in for Supabase and api.snypd.store (?pr=1 seeds rated Feed cards; the mock's market/snapshot returns search + source).
 *   node ops/test_market_fix.cjs   (needs Google Chrome at CHROME_PATH or the default Windows path)
 * Checks: one tap on a Feed card opens the answer in a sheet (no tab switch) with brand + title sent and the card's condition
 * used; three asking prices + max buy price (40% default, editable, remembered); "Compared on" / ignored chips add a word
 * back; "Try without" re-runs without it; source line; Escape closes; Free keeps the old locked path with no request;
 * French; 390 px without horizontal overflow; no page errors.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');

const root = path.join(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const swap = html => html.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2[^"]*"><\/script>/, '<script src="/__stock_engine.js"></script><script src="/__qa_mock.js"></script>');
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = (body, type) => { res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
  try {
    if (p === '/__qa_mock.js') return send(fs.readFileSync(path.join(root, 'ops/qa_mock.js')), 'application/javascript');
    if (p === '/__stock_engine.js') return send(fs.readFileSync(path.join(root, 'ops/stock_engine.js')), 'application/javascript');
    if (p === '/dashboard.html') return send(swap(fs.readFileSync(path.join(root, 'dashboard.html'), 'utf8')), 'text/html; charset=utf-8');
    if (p === '/plans') return send('<!doctype html>plans', 'text/html');
    const f = path.join(root, p); if (!f.startsWith(root) || p.startsWith('/ops/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nope'); }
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
  async function open(q, vp) {
    const page = await browser.newPage();
    await page.setViewport(vp || { width: 1280, height: 900 });
    page.on('pageerror', e => errors.push(q + ': ' + e.message));
    await page.evaluateOnNewDocument(() => { try { localStorage.removeItem('snypd_mr_margin'); } catch (e) {} });
    await page.goto(base + '/dashboard.html?' + q, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
    await page.waitForSelector('#list .card .mkt-check', { timeout: 10000 });
    await page.evaluate(() => {
      window.__mk = [];
      const f = window.fetch;
      window.fetch = (u, o) => { if (String(u).includes('/market/snapshot')) window.__mk.push(JSON.parse((o && o.body) || '{}')); return f(u, o); };
    });
    return page;
  }
  const sheetText = p => p.$eval('.mr-sheet .mr-sheet__bd', e => e.innerText);
  const waitAnswer = p => p.waitForFunction(() => { const b = document.querySelector('.mr-sheet.on .mr-sheet__bd'); return b && !b.querySelector('.mr-loading') && b.innerText.length > 20; }, { timeout: 8000 });

  // ---- 1. Pro: one tap on a Feed card
  let page = await open('plan=elite&pr=1');
  const card = await page.$eval('#list .card .mkt-check', b => ({ t: b.dataset.marketCheck, brand: b.dataset.marketBrand, cond: b.dataset.marketCond }));
  ok(card.brand === 'Ralph Lauren' && card.cond === 'Very good', 'card button carries brand + condition: ' + JSON.stringify(card));
  await page.click('#list .card .mkt-check');
  await waitAnswer(page);
  let st = await page.evaluate(() => ({
    sheet: document.querySelector('.mr-sheet').classList.contains('on'),
    marketShown: getComputedStyle(document.getElementById('market-panel')).display !== 'none',
    req: window.__mk.slice(),
    tiles: [...document.querySelectorAll('.mr-sheet .mr-3 .v')].map(e => e.textContent),
    labels: [...document.querySelectorAll('.mr-sheet .mr-3 .l')].map(e => e.textContent),
    max: (document.querySelector('.mr-sheet [data-mr-max]') || {}).textContent,
    margin: (document.querySelector('.mr-sheet [data-mr-margin]') || {}).value,
    mine: [...document.querySelectorAll('.mr-sheet .mr-cond-row.is-mine .mr-cond-name')].map(e => e.innerText),
  }));
  eq([st.sheet, st.marketShown], [true, false], 'answer opens in a sheet over the Feed, no tab switch');
  // Card title check (15 Nov 2026): a card tap tells the backend the search is a listing title and passes the brand;
  // typed searches in the panel (checked below) still send only q + keep.
  eq(st.req, [{ q: 'Ralph Lauren ' + card.t, keep: [], from_title: true, brand: 'Ralph Lauren' }], 'brand is put in front of the title, nothing typed; the request says it is a listing title');
  eq(st.labels, ['Quick sale', 'Typical', 'Patient'], 'three labelled asking prices');
  eq(st.tiles, ['\u20AC35', '\u20AC42', '\u20AC50'], 'prices are the card condition (Very good) row, not the overall');
  eq([st.max, st.margin], ['\u20AC25.20', '40'], 'max buy price = typical x (100 - 40%)');
  ok(st.mine.length === 1 && /Very good/.test(st.mine[0]) && /this item/.test(st.mine[0]), 'the item own condition is marked in the ladder');
  let txt = await sheetText(page);
  ok(/Asking prices, not sold prices\./.test(txt), 'says asking, not sold');
  ok(/Asking prices on vinted\.be \(EU listings\), in EUR, last 14 days\./.test(txt), 'source line');
  ok(/Compared on: /.test(txt), 'compared-on line');
  // margin edit
  await page.$eval('.mr-sheet [data-mr-margin]', e => { e.value = '30'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  eq(await page.$eval('.mr-sheet [data-mr-max]', e => e.textContent), '\u20AC29.40', 'margin 30% -> max buy updates in place');
  eq(await page.evaluate(() => localStorage.getItem('snypd_mr_margin')), '30', 'margin remembered');
  await page.keyboard.press('Escape');
  ok(!(await page.$eval('.mr-sheet', e => e.classList.contains('on'))), 'Escape closes the sheet');
  // reopen: remembered margin used
  await page.evaluate(() => { window.__mk.length = 0; });
  await page.click('#list .card .mkt-check');
  await waitAnswer(page);
  eq(await page.$eval('.mr-sheet [data-mr-margin]', e => e.value), '30', 'reopened answer uses the remembered margin');
  await page.click('.mr-sheet .mr-sheet__x');
  ok(!(await page.$eval('.mr-sheet', e => e.classList.contains('on'))), 'close button closes the sheet');

  // ---- 2. Market panel: ignored words + add back + try without
  await page.evaluate(() => { document.querySelector('[data-view="market"]').click(); });
  await page.waitForFunction(() => getComputedStyle(document.getElementById('market-panel')).display !== 'none', { timeout: 5000 });
  await page.$eval('#mr-query', e => { e.value = 'nike p6000 size 8'; });
  await page.evaluate(() => { window.__mk.length = 0; });
  await page.$eval('#mr-go', e => e.scrollIntoView({ block: 'center' })); await page.click('#mr-go');
  await page.waitForSelector('#mr-result [data-mr-keep]', { timeout: 6000 });
  st = await page.evaluate(() => ({ chips: [...document.querySelectorAll('#mr-result [data-mr-keep]')].map(b => b.innerText.replace(/\s+/g, ' ')),
    on: (document.querySelector('#mr-result .mr-cmp b') || {}).textContent, req: window.__mk.slice() }));
  eq(st.on, 'nike p6000', 'compared on the cleaned words');
  eq(st.chips, ['+ size size', '+ 8 size'].map(s => s.replace('+ ', '')), 'ignored words shown with the reason');
  await page.click('#mr-result [data-mr-keep="8"]');
  await page.waitForFunction(() => window.__mk.length === 2 && !document.querySelector('#mr-result .mr-loading'), { timeout: 6000 });
  st = await page.evaluate(() => ({ req: window.__mk[1], on: (document.querySelector('#mr-result .mr-cmp b') || {}).textContent }));
  eq(st.req, { q: 'nike p6000 size 8', keep: ['8'] }, 'tap on an ignored word re-runs with it kept');
  eq(st.on, 'nike p6000 8', 'the kept word is now compared on');
  await page.$eval('#mr-query', e => { e.value = 'jordan 1 travis'; });
  await page.$eval('#mr-go', e => e.scrollIntoView({ block: 'center' })); await page.click('#mr-go');
  await page.waitForSelector('#mr-result [data-mr-drop="travis"]', { timeout: 6000 });
  txt = await page.$eval('#mr-result', e => e.innerText);
  ok(/Try without:/.test(txt), 'thin answer offers "Try without"');
  await page.click('#mr-result [data-mr-drop="travis"]');
  await page.waitForFunction(() => !document.querySelector('#mr-result .mr-loading') && document.querySelector('#mr-result .mr-3'), { timeout: 6000 });
  eq(await page.$eval('#mr-query', e => e.value), 'jordan 1', 'try without updates the search box');
  eq(await page.evaluate(() => window.__mk[window.__mk.length - 1]), { q: 'jordan 1', keep: [] }, 'and re-runs without the word');
  // ---- 2b. review fixes
  // #14: the panel keeps its own search while the sheet runs another one
  await page.$eval('#mr-query', e => { e.value = 'nike p6000 size 8'; });
  await page.$eval('#mr-go', e => e.scrollIntoView({ block: 'center' })); await page.click('#mr-go');
  await page.waitForSelector('#mr-result [data-mr-keep="8"]', { timeout: 6000 });
  await page.evaluate(() => window.SNYPD.marketCheckCard({ title: 'fast shirt' }));
  await waitAnswer(page);
  await page.click('.mr-sheet .mr-sheet__x');
  await page.evaluate(() => { window.__mk.length = 0; });
  await page.click('#mr-result [data-mr-keep="8"]');
  await page.waitForFunction(() => window.__mk.length === 1 && !document.querySelector('#mr-result .mr-loading'), { timeout: 6000 });
  eq(await page.evaluate(() => window.__mk[0]), { q: 'nike p6000 size 8', keep: ['8'] }, 'a panel chip re-runs the panel search, not the last sheet one');
  eq(await page.$eval('#mr-result .mr-cmp b', e => e.textContent), 'nike p6000 8', '... and answers in the panel');
  // #2: two quick taps -> the sheet shows the SECOND item, never the slow first answer
  await page.evaluate(() => { window.SNYPD.marketCheckCard({ title: 'slowq jacket' }); });
  await wait(150);
  await page.evaluate(() => { window.SNYPD.marketCheckCard({ title: 'fast shirt' }); });
  await wait(1800);
  txt = await sheetText(page);
  ok(/Compared on: fast shirt/.test(txt) && !/999/.test(txt), 'second tap wins, the slow first answer never lands: ' + txt.slice(0, 120));
  await page.click('.mr-sheet .mr-sheet__x');
  // #5: a word no listing has is called out above the price
  await page.evaluate(() => window.SNYPD.marketCheckCard({ title: 'tahari cashmere sweater' }));
  await waitAnswer(page);
  txt = await sheetText(page);
  ok(/^Not found in any listing of the last 14 days, so left out of this price: tahari/m.test(txt), 'not-found note above the price: ' + txt.slice(0, 120));
  await page.click('.mr-sheet .mr-sheet__x');
  // #13: a thin (provisional) price is marked as a rough guide
  await page.evaluate(() => window.SNYPD.marketCheckCard({ title: 'thinq vase' }));
  await waitAnswer(page);
  st = await page.evaluate(() => ({ tiles: [...document.querySelectorAll('.mr-sheet .mr-3 .v')].map(e => e.textContent),
    max: document.querySelector('.mr-sheet [data-mr-max]').textContent, txt: document.querySelector('.mr-sheet .mr-sheet__bd').innerText }));
  ok(st.tiles.length === 3 && st.tiles.every(t => t.charAt(0) === '~') && st.max.charAt(0) === '~' && /Few listings: a rough guide\./.test(st.txt), 'provisional price marked ~ + rough guide: ' + JSON.stringify(st.tiles) + ' ' + st.max);
  await page.$eval('.mr-sheet [data-mr-margin]', e => { e.value = '50'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  ok((await page.$eval('.mr-sheet [data-mr-max]', e => e.textContent)).charAt(0) === '~', 'margin edit keeps the ~ mark');
  await page.$eval('.mr-sheet [data-mr-margin]', e => { e.value = '30'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.click('.mr-sheet .mr-sheet__x');
  // #11: "try without" a part of a hyphenated word (backend splits P-6000 into p + 6000)
  await page.$eval('#mr-query', e => { e.value = 'nike P-6000'; });
  await page.$eval('#mr-go', e => e.scrollIntoView({ block: 'center' })); await page.click('#mr-go');
  await page.waitForSelector('#mr-result [data-mr-drop="6000"]', { timeout: 6000 });
  await page.evaluate(() => { window.__mk.length = 0; });
  await page.click('#mr-result [data-mr-drop="6000"]');
  await page.waitForFunction(() => window.__mk.length === 1, { timeout: 6000 });
  eq(await page.evaluate(() => window.__mk[0]), { q: 'nike p', keep: [] }, 'try without 6000 on "P-6000" really removes it');
  await page.close();

  // ---- 3. Free: old path, no request, locked panel
  page = await open('plan=free&pr=1');
  await page.click('#list .card .mkt-check');
  await wait(600);
  st = await page.evaluate(() => ({ sheet: !!document.querySelector('.mr-sheet.on'), req: window.__mk.length,
    locked: getComputedStyle(document.getElementById('mr-locked')).display !== 'none',
    marketShown: getComputedStyle(document.getElementById('market-panel')).display !== 'none' }));
  eq(st, { sheet: false, req: 0, locked: true, marketShown: true }, 'Free: no sheet, no request, the locked Market panel as before');
  await page.close();

  // ---- 3b. Product block (16 Nov 2026): AI-suggested name + variants our listings contain
  page = await open('plan=elite&pr=1');
  await page.evaluate(() => { document.querySelector('[data-view="market"]').click(); });
  await page.waitForFunction(() => getComputedStyle(document.getElementById('market-panel')).display !== 'none', { timeout: 5000 });
  const ask = async (q) => {
    await page.$eval('#mr-query', (e, q) => { e.value = q; }, q);
    await page.evaluate(() => { window.__mk.length = 0; });
    await page.$eval('#mr-go', e => e.scrollIntoView({ block: 'center' })); await page.click('#mr-go');
    await page.waitForFunction(() => window.__mk.length >= 1 && !document.querySelector('#mr-result .mr-loading') && document.querySelector('#mr-result .mr-cmp, #mr-result .mr-3'), { timeout: 6000 });
    await wait(300);
  };
  await ask('prodq obsidian');
  st = await page.evaluate(() => { const b = document.querySelector('#mr-result [data-mr-product]'); return b ? { t: b.innerText.replace(/\s+/g, ' ').trim(), n: b.querySelectorAll('[data-mr-variant]').length } : null; });
  ok(st && /^SNYPD AI Looks like: Air Jordan 1 Retro High OG "Obsidian"/.test(st.t), 'product name shown: ' + JSON.stringify(st));
  eq(st.n, 0, 'no variant buttons for a single product');
  ok(/suggested by AI, checked against our Vinted listings\. It can be wrong\./.test(st.t), 'AI note shown');
  ok(!/retail|sold/i.test(st.t), 'no retail figure, never "sold"');
  await ask('varq tech');
  st = await page.evaluate(() => { const b = document.querySelector('#mr-result [data-mr-product]'); return {
    t: b.innerText.replace(/\s+/g, ' ').trim(), injected: b.querySelectorAll('b b').length,
    vs: [...b.querySelectorAll('[data-mr-variant]')].map(x => [x.getAttribute('data-mr-variant'), x.innerText.replace(/\s+/g, ' ').trim()]) }; });
  ok(st.injected === 0 && /^SNYPD AI Several products match/.test(st.t) && !/Looks like/.test(st.t), 'several products: box title, no single name above a price for all of them: ' + st.t.slice(0, 80));
  eq(st.vs, [['nike tech fleece jacket', 'Nike Tech Fleece Jacket 332 listings'], ['varq tech hoodie', 'Nike Tech Fleece Hoodie 284 listings'],
    ['nike tech fleece pants', 'Nike Tech Fleece Pants']], 'variants with our listing counts; malformed entry ignored');
  ok(/Several products match these words\. Pick one for a sharper price:/.test(st.t), 'choice line shown');
  await page.evaluate(() => { window.__mk.length = 0; });
  await page.click('#mr-result [data-mr-variant="varq tech hoodie"]');
  await page.waitForFunction(() => window.__mk.length === 1 && !document.querySelector('#mr-result .mr-loading'), { timeout: 6000 });
  eq(await page.evaluate(() => window.__mk[0]), { q: 'varq tech hoodie', keep: [] }, 'tap on a variant re-runs the price check on it');
  eq(await page.$eval('#mr-query', e => e.value), 'varq tech hoodie', 'and updates the search box');
  await wait(300);
  st = await page.evaluate(() => { const b = document.querySelector('#mr-result [data-mr-product]'); return b ? { t: b.innerText.replace(/\s+/g, ' ').trim(), injected: b.querySelectorAll('b b').length, n: b.querySelectorAll('[data-mr-variant]').length } : null; });
  ok(st && st.n === 0 && !/Pick one/.test(st.t), 'after a pick: no second round of choices: ' + JSON.stringify(st));
  ok(st && st.injected === 0 && st.t.includes('Looks like: Nike Tech <b>Fleece</b>'), 'after a pick the name is shown, HTML as text');
  await ask('varq tech hoodie');
  eq(await page.$$eval('#mr-result [data-mr-variant]', x => x.length), 3, 'the same search typed by hand still offers the choices');
  await ask('nike p6000 size 8');
  ok(!(await page.$('#mr-result [data-mr-product]')), 'no product block when the answer carries none');
  await page.close();

  // ---- 4. French + phone
  page = await open('plan=elite&pr=1&lang=fr', { width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.$eval('#list .card .mkt-check', e => e.scrollIntoView({ block: 'center' })); await page.click('#list .card .mkt-check');
  await waitAnswer(page);
  await wait(500);
  txt = await sheetText(page);
  ok(/Vente rapide/i.test(txt) && /Typique/i.test(txt) && /Comparé sur/i.test(txt) && /Prix demandés sur vinted\.be \(annonces UE\), en EUR, 14 derniers jours\./.test(txt), 'French answer: ' + txt.slice(0, 160));
  ok(/Paie au maximum/i.test(txt) && /cet article/i.test(txt), 'French max-buy line + this-item mark');
  ok(!/prix de vente/i.test(txt), 'French never says "prix de vente"');
  ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, '390 px: no horizontal overflow with the sheet open');
  const box = await page.$eval('.mr-sheet__box', e => { const r = e.getBoundingClientRect(); return { w: r.width, b: r.bottom }; });
  ok(box.w <= 390 && box.b <= 845, '390 px: sheet fits the screen as a bottom sheet ' + JSON.stringify(box));
  await page.close();

  // ---- 5. Product block in French on a phone
  page = await open('plan=elite&pr=1&lang=fr', { width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.evaluate(() => { document.querySelector('[data-view="market"]').click(); });
  await page.waitForFunction(() => getComputedStyle(document.getElementById('market-panel')).display !== 'none', { timeout: 5000 });
  await ask('varq tech');
  await wait(500);
  txt = await page.$eval('#mr-result [data-mr-product]', e => e.innerText.replace(/\s+/g, ' '));
  ok(/SNYPD AI/.test(txt) && !/On dirait/.test(txt) && /Choisis-en un pour un prix plus précis/.test(txt) && /Il peut être faux\./.test(txt) && /332 annonces/.test(txt), 'French product block: ' + txt.slice(0, 200));
  ok(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, '390 px: no horizontal overflow with the product block');
  await page.close();

  // ---- 6. "Did this price check help?" (16 Nov 2026, feedback question PC, migration 089)
  const ALLQ = 'A,B1,C,B2,D,D_text,E1,E2,G,F,H,I';   // every popup question answered, so no popup interferes
  const openMarket = async (q) => {
    const p = await open(q + '&lang=en');   // section 5 left French behind in this browser's storage
    await p.evaluate(() => { document.querySelector('[data-view="market"]').click(); });
    await p.waitForFunction(() => getComputedStyle(document.getElementById('market-panel')).display !== 'none', { timeout: 5000 });
    return p;
  };
  page = await openMarket('plan=elite&pr=1');
  await ask('prodq obsidian');
  ok(!(await page.$('#mr-result [data-mr-ask]')), 'no question when the account has no feedback list (migration not live)');
  await page.close();
  page = await openMarket('plan=elite&pr=1&boot=1&fbdone=' + ALLQ + ',PC');
  await ask('prodq obsidian');
  ok(!(await page.$('#mr-result [data-mr-ask]')), 'no question once it has been answered');
  await page.close();
  page = await openMarket('plan=elite&pr=1&boot=1&fbdone=' + ALLQ);
  await ask('prodq obsidian');
  st = await page.$eval('#mr-result [data-mr-ask]', e => ({ t: e.innerText.replace(/\s+/g, ' ').trim(), a: [...e.querySelectorAll('[data-mr-ask-a]')].map(b => b.getAttribute('data-mr-ask-a')) }));
  ok(/^Did this price check help\?/.test(st.t), 'question shown under the answer: ' + st.t);
  eq(st.a, ['yes', 'partly', 'no'], 'three answers');
  await page.click('#mr-result [data-mr-ask-a="partly"]');
  ok(await page.$('#mr-result [data-mr-ask] textarea') && /How should it work\? \(optional\)/.test(await page.$eval('#mr-result [data-mr-ask]', e => e.innerText)), 'a tap opens the optional text box');
  eq(await page.evaluate(() => (window.__fbRpc || []).length), 0, 'nothing saved before Send');
  await page.$eval('#mr-result [data-mr-ask] textarea', e => { e.value = '  show me sold items too  '; });
  await page.click('#mr-result [data-mr-ask-send]');
  await page.waitForFunction(() => /Thank you/.test(document.querySelector('#mr-result [data-mr-ask]').innerText), { timeout: 5000 });
  eq(await page.evaluate(() => window.__fbRpc), [{ p_question: 'PC', p_answer: 'partly', p_detail: 'show me sold items too', p_skipped: false, p_source: 'dashboard' }], 'answer + text saved once through feedback_submit');
  await ask('varq tech');
  ok(!(await page.$('#mr-result [data-mr-ask]')), 'not asked again on the next price check');
  await page.close();
  page = await openMarket('plan=elite&pr=1&boot=1&fbrpc=error&fbdone=' + ALLQ);
  await ask('prodq obsidian');
  await page.click('#mr-result [data-mr-ask-a="yes"]');
  await page.click('#mr-result [data-mr-ask-send]');
  await page.waitForFunction(() => /Could not save\. Try again\./.test(document.querySelector('#mr-result [data-mr-ask]').innerText), { timeout: 5000 });
  ok(!(await page.$eval('#mr-result [data-mr-ask-send]', e => e.disabled)), 'failed save: error shown, Send usable again');
  await page.close();

  eq(errors.filter(e => !/feedback save failed/.test(e)), [], 'no page errors');
  await browser.close(); server.close();
  console.log('all ' + passed + ' market-fix checks pass');
})().catch(e => { console.error('FAIL:', e.message); process.exit(1); });
