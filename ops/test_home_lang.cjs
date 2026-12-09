// Browser checks of the language homepages (built by ops/seo/gen_home_lang.py).
// node ops/test_home_lang.cjs   (serves the repo root itself; no network beyond localhost)
'use strict';
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const ROOT = path.resolve(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
const wait = ms => new Promise(r => setTimeout(r, ms));
let n = 0, failed = 0;
function ok(cond, what) { n++; if (!cond) { failed++; console.log('FAIL: ' + what); } }

function serve() {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.startsWith('/ops/') || p.startsWith('/_vercel/')) { res.writeHead(404); return res.end(''); }
    if (p.endsWith('/')) p += 'index.html';
    let f = path.join(ROOT, p);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');   // /fr -> fr/index.html, as cleanUrls does
    if (!fs.existsSync(f)) f = path.join(ROOT, p + '.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(''); }
    res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => server.listen(0, '127.0.0.1', () => r(server)));
}

const LANGS = [{
  lang: 'fr', path: '/fr', asof: /^Au \d/, appLang: true,
  h1: /Les nouvelles annonces Vinted/, nav: 'ESSAI GRATUIT', watch: /SURVEILLE/, cookie: /TOUT ACCEPTER/,
  money: /^\d+(,\d{2})?\u00a0€$/, meta: /annonces · vinted\.be · du \d+ \S+ au \d+ \S+ \d{4}/,
  english: [/\bSTART FREE\b/, /\bLOG IN\b/, /\bWATCH IT\b/, /Cheaper than/, /\bPRICING\b/, /Pick how long/, /Before you start/, /No card/, /\bAs of\b/, /listings matched/],
}, {
  // the cookie bar and the app are English for German visitors (no German app yet)
  lang: 'de', path: '/de', asof: /^Stand: \d+\. /, appLang: false,
  h1: /Neue Vinted-Anzeigen/, nav: 'GRATIS TESTEN', watch: /BEOBACHTEN/, cookie: /ACCEPT ALL/,
  money: /^\d+(,\d{2})?\u00a0€$/, meta: /Anzeigen · vinted\.be · \d+\. \S+ bis \d+\. \S+ \d{4}/,
  english: [/\bSTART FREE\b/, /\bLOG IN\b/, /\bWATCH IT\b/, /Cheaper than/, /\bPRICING\b/, /Pick how long/, /Before you start/, /No card/, /\bAs of\b/, /listings matched/],
}, {
  // the cookie bar and the app are English for Dutch visitors (no Dutch app yet)
  lang: 'nl', path: '/nl', asof: /^Per \d/, appLang: false,
  h1: /Nieuwe Vinted-artikelen/, nav: 'GRATIS START', watch: /VOLGEN/, cookie: /ACCEPT ALL/,
  money: /^€\u00a0\d+(,\d{2})?$/, meta: /artikelen · vinted\.be · \d+ \S+ t\/m \d+ \S+ \d{4}/,
  english: [/\bSTART FREE\b/, /\bLOG IN\b/, /\bWATCH IT\b/, /Cheaper than/, /\bPRICING\b/, /Pick how long/, /Before you start/, /No card/, /\bAs of\b/, /listings matched/],
}, {
  // English cookie bar and app; the price guide has no Italian page per item, so the demo links to the English guide
  lang: 'it', path: '/it', asof: /^Al \d/, appLang: false, guide: false,
  h1: /I nuovi annunci Vinted/, nav: 'PROVA GRATIS', watch: /SEGUI/, cookie: /ACCEPT ALL/,
  money: /^\d+(,\d{2})?\u00a0€$/, meta: /annunci · vinted\.be · \d+ \S+ - \d+ \S+ \d{4}/,
  english: [/\bSTART FREE\b/, /\bLOG IN\b/, /\bWATCH IT\b/, /Cheaper than/, /\bPRICING\b/, /Pick how long/, /Before you start/, /No card/, /\bAs of\b/, /listings matched/],
}, {
  // English cookie bar and app; there is no Spanish price guide, so the demo links to the English guide
  lang: 'es', path: '/es', asof: /^Datos del \d/, appLang: false, guide: false,
  h1: /Los anuncios nuevos de Vinted/, nav: 'PRUEBA GRATIS', watch: /VIGILAR/, cookie: /ACCEPT ALL/,
  money: /^\d+(,\d{2})?\u00a0€$/, meta: /anuncios · vinted\.be · \d+ \S+ - \d+ \S+ \d{4}/,
  english: [/\bSTART FREE\b/, /\bLOG IN\b/, /\bWATCH IT\b/, /Cheaper than/, /\bPRICING\b/, /Pick how long/, /Before you start/, /No card/, /\bAs of\b/, /listings matched/],
}, {
  // English cookie bar and app; there is no Polish price guide, so the demo links to the English guide
  lang: 'pl', path: '/pl', asof: /^Stan na \d/, appLang: false, guide: false,
  h1: /Nowe ogłoszenia Vinted/, nav: 'ZA DARMO', watch: /PILNUJ/, cookie: /ACCEPT ALL/,
  money: /^\d+(,\d{2})?\u00a0€$/, meta: /ogłoszeń · vinted\.be · \d+ \S+ - \d+ \S+ \d{4}/,
  english: [/\bSTART FREE\b/, /\bLOG IN\b/, /\bWATCH IT\b/, /Cheaper than/, /\bPRICING\b/, /Pick how long/, /Before you start/, /No card/, /\bAs of\b/, /listings matched/],
}, {
  // English cookie bar and app; there is no Swedish price guide, so the demo links to the English guide
  lang: 'sv', path: '/sv', asof: /^Uppdaterad \d/, appLang: false, guide: false,
  h1: /Nya Vinted-annonser/, nav: 'TESTA GRATIS', watch: /BEVAKA/, cookie: /ACCEPT ALL/,
  money: /^\d+(,\d{2})?\u00a0€$/, meta: /annonser · vinted\.be · \d+ \S+ - \d+ \S+ \d{4}/,
  english: [/\bSTART FREE\b/, /\bLOG IN\b/, /\bWATCH IT\b/, /Cheaper than/, /\bPRICING\b/, /Pick how long/, /Before you start/, /No card/, /\bAs of\b/, /listings matched/],
}];

(async () => {
  const server = await serve();
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  for (const L of LANGS) {
    for (const [w, h] of [[320, 568], [375, 667], [390, 844], [1440, 900]]) {
      const tag = L.lang + ' ' + w + 'px: ';
      const ctx = await browser.createBrowserContext();
      const page = await ctx.newPage();
      const errors = [], external = [], nav = [];
      page.on('pageerror', e => errors.push(String(e.message)));
      await page.setRequestInterception(true);
      page.on('request', r => {
        const u = r.url();
        if (!u.startsWith(base) && !u.startsWith('data:')) { external.push(u); return r.abort(); }
        if (r.isNavigationRequest() && r.frame() === page.mainFrame() && !new URL(u).pathname.startsWith(L.path)) { nav.push(u.slice(base.length)); return r.abort(); }
        r.continue();
      });
      await page.setViewport({ width: w, height: h, isMobile: w < 600, hasTouch: w < 600 });
      await page.goto(base + L.path, { waitUntil: 'domcontentloaded' });
      await wait(2000);
      const s = await page.evaluate(() => {
        const vis = e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
        const navEls = [...document.querySelectorAll('#site-nav a, #site-nav button')].filter(vis);
        const q = id => (document.getElementById(id) || {}).textContent || '';
        return {
          lang: document.documentElement.lang, text: document.body.innerText,
          h1: document.querySelector('h1').innerText.replace(/\s+/g, ' '),
          canonical: (document.querySelector('link[rel=canonical]') || {}).href,
          alts: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => l.hreflang),
          sideways: document.documentElement.scrollWidth - innerWidth,
          navRight: Math.max(...navEls.map(e => e.getBoundingClientRect().right)), navText: navEls.map(e => e.innerText.trim()),
          broken: [...document.images].filter(i => i.complete && !i.naturalWidth).length,
          clipped: [...document.querySelectorAll('a, button, h1, h2, h3, summary')].filter(e => vis(e) && e.scrollWidth > e.clientWidth + 2).length,
          pay: q('pc-pay'), lo: q('pc-lo'), meta: q('pc-meta'), count: q('pc-count'), asof: q('stat-listings-asof'),
          more: (document.getElementById('pc-more') || {}).getAttribute ? document.getElementById('pc-more').getAttribute('href') : '',
          options: document.querySelectorAll('#pc-item option').length,
          ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(x => { try { JSON.parse(x.textContent); return true; } catch (e) { return false; } }),
          selfLinks: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(x => x === '/').length,
        };
      });
      ok(errors.length === 0, tag + 'page errors ' + errors.join(' | '));
      ok(external.filter(u => !/supabase\.co/.test(u)).length === 0, tag + 'requests to other sites before a cookie choice: ' + external.join(' '));
      ok(s.lang === L.lang, tag + 'html lang is ' + s.lang);
      ok(L.h1.test(s.h1), tag + 'headline: ' + s.h1);
      ok(s.canonical === 'https://www.snypd.store' + L.path, tag + 'canonical ' + s.canonical);
      ok(['en', L.lang, 'x-default'].every(x => s.alts.includes(x)), tag + 'alternates ' + s.alts);
      ok(s.sideways <= 0, tag + 'sideways scroll ' + s.sideways);
      ok(s.navRight <= w, tag + 'navigation bar ends at ' + s.navRight);
      ok(w < 340 || s.navText.includes(L.nav), tag + 'nav button text ' + s.navText);
      ok(s.broken === 0, tag + 'broken images ' + s.broken);
      ok(s.clipped === 0, tag + 'clipped labels ' + s.clipped);
      ok(L.cookie.test(s.text), tag + 'cookie bar not in ' + L.lang);
      for (const re of L.english) ok(!re.test(s.text), tag + 'English left on the page: ' + re);
      ok(L.money.test(s.pay) && L.money.test(s.lo), tag + 'money format: ' + s.pay + ' / ' + s.lo);
      ok(L.meta.test(s.meta), tag + 'demo line: ' + s.meta);
      ok(s.options >= 30 && /\d+/.test(s.count) && !/This demo/.test(s.count), tag + 'demo list: ' + s.options + ' / ' + s.count);
      ok(s.more.startsWith((L.guide === false ? '' : L.path) + '/'), tag + 'demo guide link ' + s.more);
      ok(L.asof.test(s.asof), tag + 'counter date ' + s.asof);
      ok(s.ld.length > 0 && s.ld.every(Boolean), tag + 'structured data does not parse');
      ok(s.selfLinks === 0, tag + 'links back to the English homepage: ' + s.selfLinks);
      // typed search -> sign-up with the words, the price and the language
      await page.evaluate(() => { const b = document.querySelector('#cc-reject, [data-cc="reject"]'); if (b) b.click(); [...document.querySelectorAll('button')].filter(x => /TOUT REFUSER|REJECT ALL/.test(x.innerText)).forEach(x => x.click()); });
      await page.type('#qs-words', 'nike dunk');
      if (w >= 600) await page.type('#qs-max', '40');
      await page.keyboard.press('Enter');
      await wait(800);
      const to = nav[nav.length - 1] || '';
      ok(/^\/signup\?/.test(to) && /hunt=nike\+dunk/.test(to), tag + 'search box went to ' + to);
      ok(!L.appLang || /lang=fr/.test(to), tag + 'sign-up link lost the language: ' + to);
      ok(w < 600 || /max=40/.test(to), tag + 'max price lost: ' + to);
      await ctx.close();
    }
  }
  // the English page: language links present, nothing else changed in its wording
  const page = await browser.newPage();
  await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
  const en = await page.evaluate(() => ({ lang: document.documentElement.lang, h1: document.querySelector('h1').innerText, alts: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => l.hreflang + '=' + l.href) }));
  ok(en.lang === 'en' && /New Vinted listings/.test(en.h1), 'English homepage changed: ' + en.h1);
  ok(en.alts.includes('fr=https://www.snypd.store/fr') && en.alts.includes('de=https://www.snypd.store/de') && en.alts.includes('nl=https://www.snypd.store/nl') && en.alts.includes('it=https://www.snypd.store/it') && en.alts.includes('es=https://www.snypd.store/es') && en.alts.includes('pl=https://www.snypd.store/pl') && en.alts.includes('sv=https://www.snypd.store/sv') && en.alts.includes('x-default=https://www.snypd.store/'), 'English alternates ' + en.alts);
  await browser.close(); server.close();
  console.log(failed ? 'FAILED ' + failed + ' of ' + n : 'PASS: ' + n + ' language homepage checks.');
  process.exit(failed ? 1 : 0);
})();
