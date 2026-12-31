/* Every English text of the new dashboard that has no French yet, and every fault a button causes on the way.
   Opens the page in French in many states, presses each kind of button once (also inside the sheets) and asks the
   translator what it could not translate. Run: node ops/i18n/collect_dash_next.cjs [out.json]
   Texts that need a rare moment are also searched in the source: see "only in the source" at the end. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), H = require('../next_harness.cjs');
const nap = ms => new Promise(r => setTimeout(r, ms)), OUT = process.argv[2] || '';
const FEED = '&feedrpc=1&i18n_collect=1', VIEWS = ['finds', 'searches', 'prices', 'bought', 'numbers', 'profile'];
const STATES = [
  ['real price', 'plan=elite&pr=1&rp=1&rpurl=' + encodeURIComponent('https://www.vinted.fr/catalog?search_text=carhartt+detroit&price_to=25')], ['real price, doubt', 'plan=elite&pr=1&rp=two&rpurl=' + encodeURIComponent('https://www.vinted.be/catalog?search_text=jordan+travis+scott')],
  ['paid', 'plan=elite&pr=1&hours=1&days=0110111&streak=3&best=9&refcode=1'], ['sellers', 'plan=elite&sellers=1&devs=2&dc=linked'], ['phone elsewhere', 'plan=elite&devs=1&devkind=phone&dc=off'],
  ['trial', 'plan=free&trial=1&pr=1&tfound=12&trial_used=3'], ['last day', 'plan=free&trial=ending&pr=1'], ['free', 'plan=free&trial=old&pr=1&tfound=40'], ['just ended', 'plan=free&trial=ended&tfound=9'], ['new', 'plan=free&hunts=0&joined=fresh'],
  ['never asked about news', 'plan=free&trial=old&meta=%7B%7D'], ['pass', 'plan=solo&active=1&pass=1'], ['ending plan', 'plan=pro&active=1&keep=cost'], ['kickstart', 'plan=kickstart&active=1&badhunt=list'], ['busy search', 'plan=elite&broad=1&broadpr=1&coach=busy'], ['quiet search', 'plan=elite&coach=quiet&feed=empty'], ['paid now', 'plan=pro&active=1&activated=pro'], ['payment waits', 'plan=free&trial=1&activated=pro'],
  ['alert list', 'plan=elite&src=push&alert=abc12345&af=3'], ['empty alert', 'plan=elite&src=push&alert=abc12345&af=0'], ['night', 'plan=elite&mode=quiet&on=3'], ['empty night', 'plan=elite&mode=quiet&on=0'], ['stock off', 'plan=elite&stock_hidden=1'], ['nothing bought', 'plan=elite&stock_claims=0'], ['discord back', 'plan=elite&discord=taken'], ['refused site', 'plan=elite&firstsite=co.uk']
];
const missing = new Map(), done = new Set(), faults = new Set();
const inPage = {
  sigs: () => {
    const box = document.getElementById('sheet').open ? document.getElementById('sheet') : document.querySelector('.view:not([hidden])'), out = [];
    const sig = e => (box.id === 'sheet' ? 'sheet ' : box.id + ' ') + (e.id || '') + ' ' + Object.keys(e.dataset).filter(k => !/^(sig|h|i18n)/i.test(k)).map(k => k + (/^(me|sw|a|b|look|sort|sb|range|bell|cond|hush|idea)$/.test(k) ? '=' + e.dataset[k] : '')).join(',') + (e.type === 'submit' ? ' submit ' + (e.form ? e.form.id || 'form' : '') : '') + ' ' + [...e.classList].filter(c => !/^(on|sm|q|w|wide)$/.test(c)).join('.');
    [...box.querySelectorAll('button')].forEach(e => { if (e.disabled || !e.getClientRects().length || e.closest('#stock-panel,[inert]')) return; const s = sig(e); if (/me=(bye|old|login|copy)|lang|share/.test(s)) return; if (!out.includes(s)) out.push(s); }); window.__sig = sig; return out;
  },
  press: s => { const box = document.getElementById('sheet').open ? document.getElementById('sheet') : document.querySelector('.view:not([hidden])'), e = [...box.querySelectorAll('button')].find(x => !x.disabled && x.getClientRects().length && window.__sig(x) === s); if (!e) return false; e.click(); return true; },
  open: () => document.getElementById('sheet').open && !document.getElementById('sheet').classList.contains('bye') ? document.getElementById('sh-title').textContent : '',
  shut: () => { const d = document.getElementById('sheet'); if (d.open) d.close(); d.classList.remove('bye'); },
  left: () => window.SNYPD_I18N.missing()
};
(async () => {
  const h = await H.start(), queue = STATES.slice(); let clicks = 0;
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (queue.length) {
      const [name, q] = queue.shift(); let p = null;
      const take = async () => { try { (await p.page.evaluate(inPage.left)).forEach(t => { if (!missing.has(t)) missing.set(t, name); }); } catch (e) { /* the page moved on */ } };
      try {
        p = await h.open(q + FEED, { width: 390, lang: 'fr' }); await nap(1800); await take();
        for (const v of VIEWS) {
          await p.page.evaluate(x => { location.hash = '#' + x; }, v); await nap(v === 'prices' ? 900 : 350); await take(); const list = await p.page.evaluate(inPage.sigs);
          for (const s of list) {
            if (done.has(s)) continue; done.add(s); if (!await p.page.evaluate(inPage.press, s)) continue; clicks++; await nap(260); await take(); const title = await p.page.evaluate(inPage.open);
            if (title) {
              const inner = await p.page.evaluate(inPage.sigs);
              for (const t of inner) { const k = title.replace(/[0-9]+/g, '#').slice(0, 40) + ' > ' + t; if (done.has(k)) continue; done.add(k); if (!await p.page.evaluate(inPage.open)) { await p.page.evaluate(inPage.shut); await p.page.evaluate(x => { location.hash = '#' + x; }, v); await nap(120); if (!await p.page.evaluate(inPage.sigs).then(l => l.includes(s)) || !await p.page.evaluate(inPage.press, s)) break; await nap(260); } await p.page.evaluate(inPage.sigs); if (!await p.page.evaluate(inPage.press, t)) continue; clicks++; await nap(320); await take(); }
            }
            await p.page.evaluate(inPage.shut); if (await p.page.evaluate(x => location.hash !== '#' + x, v)) { await p.page.evaluate(x => { location.hash = '#' + x; }, v); await nap(250); }
          }
        }
        /* the advice under a new search */
        if (name === 'paid') { await p.page.evaluate(() => { location.hash = '#searches'; }); await nap(300); for (const w of ['nike', 'nike, adidas, puma', 'ralph loren pull', 'vintage blue nike windbreaker jacket mens large', 'https://www.vinted.be/catalog?search_text=nike&not_known=7', 'https://example.com/x', 'https://www.vinted.be/catalog?brand_ids[]=88', 'https://www.vinted.be/catalog?search_text=nike&brand_ids[]=53&size_ids[]=208&price_to=40', 'https://www.vinted.be/items/123']) { await p.page.evaluate(x => { const i = document.getElementById('q2'); i.value = x; i.dispatchEvent(new Event('input')); }, w); await nap(950); await take(); await p.page.evaluate(() => { const b = document.querySelector('[data-unlink]'); if (b) b.click(); const i = document.getElementById('q2'); i.value = ''; i.dispatchEvent(new Event('input')); }); } }
        [...new Set(p.errors)].forEach(e => { if (!/push:|could not turn alerts/.test(e)) faults.add(name + ': ' + e.slice(0, 260)); });
      } catch (e) { faults.add(name + ' stopped: ' + String(e.message || e).slice(0, 200)); }
      if (p) await p.ctx.close().catch(() => {});
    }
  })); await h.close();
  const l = [...missing.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1); if (OUT) fs.writeFileSync(path.resolve(OUT), JSON.stringify(l, null, 1)); console.log(l.length + ' texts without French, ' + clicks + ' buttons pressed, ' + faults.size + ' faults'); [...faults].forEach(f => console.log('FAULT ' + f)); if (!OUT) l.forEach(x => console.log(x[0]));
})().catch(e => { console.log('COLLECTOR STOPPED', e); process.exit(1); });
