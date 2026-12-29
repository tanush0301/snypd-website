/* Opens the real dashboard-next.html in Chrome with the fake server of ops/qa_mock.js instead of the sign-in library.
   Used by the tests of the new dashboard. NEXT_DIR=<folder> takes assets/next from a copy (the deliberate breaks). A fresh worktree has no node_modules: set NODE_PATH to the main checkout's. */
'use strict';
const fs = require('node:fs'), http = require('node:http'), path = require('node:path'), puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..'), CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const LIB = /<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2[^"]*"><\/script>/;
exports.start = async () => {
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname), send = (b, t) => { res.writeHead(200, { 'content-type': t, 'cache-control': 'no-store' }); res.end(b); };
    try {
      if (p === '/__qa_mock.js' || p === '/__stock_engine.js') return send(fs.readFileSync(path.join(root, 'ops', p === '/__qa_mock.js' ? 'qa_mock.js' : 'stock_engine.js')), MIME['.js']);
      if (process.env.NEXT_DIR && p === '/assets/hunt-words.js' && fs.existsSync(path.join(process.env.NEXT_DIR, 'hunt-words.js'))) return send(fs.readFileSync(path.join(process.env.NEXT_DIR, 'hunt-words.js')), MIME['.js']);
      if (process.env.SWITCH_FILE && p === '/assets/dash-switch.js') return send(fs.readFileSync(process.env.SWITCH_FILE), MIME['.js']);
      const M = /^\/(dashboard-next|dashboard)(\.html)?$/.exec(p); if (M) { const broken = process.env.NEXT_DIR && path.join(process.env.NEXT_DIR, M[1] + '.html'), h = fs.readFileSync(broken && fs.existsSync(broken) ? broken : path.join(root, M[1] + '.html'), 'utf8'); if (!LIB.test(h)) throw new Error('sign-in library not found in the page'); return send(h.replace(LIB, '<script src="/__stock_engine.js"></script><script src="/__qa_mock.js"></script>'), MIME['.html']); }
      const own = process.env.NEXT_DIR && p.startsWith('/assets/next/'), f = own ? path.join(process.env.NEXT_DIR, p.slice(13)) : path.join(root, p); if (!f.startsWith(own ? process.env.NEXT_DIR : root) || p.startsWith('/ops/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nope'); } send(fs.readFileSync(f), MIME[path.extname(f)] || 'application/octet-stream');
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + server.address().port, browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  return {
    base, browser, close: async () => { await browser.close(); server.close(); },
    /* o: width, height, lang, before(fn run in the page before its own scripts), hash, feedback (true = the feedback question may open),
       zone (time zone of the device), tongues (its languages, best first), page (/dashboard = the old one), swap ({ '/assets/next/x.js': text or null for 404 }) */
    open: async (q, o) => {
      o = o || {}; const ctx = await browser.createBrowserContext(), page = await ctx.newPage(), w = o.width || 390, errors = [], asked = [], seen = []; await page.setViewport({ width: w, height: o.height || (w < 800 ? 844 : 900), isMobile: w < 800, hasTouch: w < 800, deviceScaleFactor: 1 });
      page.on('pageerror', e => errors.push('page: ' + (e.stack || e.message))); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) errors.push('console: ' + m.text().slice(0, 300)); }); page.on('request', r => { if (/api\.snypd\.store/.test(r.url())) asked.push(r.method() + ' ' + r.url()); if (r.isNavigationRequest() && r.frame() === page.mainFrame()) seen.push(new URL(r.url()).pathname); });
      await page.evaluateOnNewDocument((l, f) => { try { localStorage.setItem('snypd_ui_lang', l); if (!f) sessionStorage.setItem('snypd_fb_seen', '1'); } catch (e) { /* no storage */ } }, o.lang || 'en', !!o.feedback); if (o.before) await page.evaluateOnNewDocument(o.before);
      if (o.zone) await page.emulateTimezone(o.zone); if (o.tongues) await page.evaluateOnNewDocument(t => { Object.defineProperty(Navigator.prototype, 'languages', { get: () => t }); Object.defineProperty(Navigator.prototype, 'language', { get: () => t[0] }); }, o.tongues);
      if (o.swap) { await page.setRequestInterception(true); page.on('request', r => { const k = new URL(r.url()).pathname; if (!(k in o.swap)) return r.continue(); return o.swap[k] === null ? r.respond({ status: 404, body: 'nope' }) : r.respond({ status: 200, contentType: 'application/javascript', body: o.swap[k] }); }); }
      await page.goto(base + (o.page || '/dashboard-next') + '?boot=1&' + (/(^|&)dash=/.test(q || '') ? '' : 'dash=new&') + (/(^|&)meta=/.test(q || '') ? '' : 'meta=' + encodeURIComponent('{"marketing_opt_in":false}') + '&') /* already answered the news question, unless a test says otherwise */ + (q || '') + (o.hash || ''), { waitUntil: 'load' });
      return { page, errors, asked, seen, ctx, view: () => page.evaluate(() => { const v = Object.assign({}, window.SnypdDash.view()); delete v.back; return v; }), text: s => page.evaluate(x => { const e = document.querySelector(x); return e ? e.innerText.replace(/\s+/g, ' ').trim() : null; }, s), wait: ms => new Promise(r => setTimeout(r, ms)) };
    }
  };
};
