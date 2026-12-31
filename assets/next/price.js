/* The real market price on a find (31 Dec 2026, website outreach/84): what others ask for the same search WITHOUT the
   person's own price limits, in the same condition. The server answers only for accounts on its list
   (GET /api/v1/real-prices, {"on": false} for everybody else, asked once per visit); without it nothing changes here.
   Asking prices, never sold prices. app.js hands over its drawing tools with SnypdDash.real.use(). Keep this file pure ASCII. */
(function () {
  'use strict';
  const D = window.SnypdDash; if (!D) return;
  const EVERY = 600000, SHIP = 4, FEE = 0.7, PCT = 1.05;                     /* Vinted's buyer fee on euro sites: 5% + 0.70; 4 euro shipping is our estimate */
  /* names that are copied often (founder, 28 Dec 2026). Only together with a price under half the usual one */
  const COPIED = /travis\s*scott|canada\s*goose|louis\s*vuitton|moncler|stone\s*island/i;
  const R = D.real = { on: false }, low = v => String(v || '').trim().toLowerCase(), whole = v => Number.isInteger(v) && v > 0;
  let by = {}, busy = null, shut = false, askedFor = '', A = null, earn = null, cur = null;

  /* ---------- the answer of the server ---------- */
  const mine = () => D.searches.filter(s => s.on).map(s => s.id + ' ' + s.link).sort().join('\n');
  function clean(c) {
    if (!c || c.s !== 'ok') return { s: c && c.s === 'mixed' ? 'mixed' : 'few' };
    const p = Array.isArray(c.p) ? c.p.filter(whole).sort((a, b) => a - b) : []; if (!whole(c.u) || !whole(c.n) || c.n < 30 || p.length < 30) return { s: 'few' };
    const two = Array.isArray(c.two) && c.two.length === 2 && c.two.every(whole) && c.two[0] < c.two[1] ? c.two.map(v => v / 100) : null; return { s: 'ok', n: c.n, u: c.u / 100, p: p.map(v => v / 100), two };
  }
  function take(j) {
    if (!j || j.on !== true) { shut = true; const was = R.on; R.on = false; by = {}; if (was) D.tell('real'); return; }
    const next = {}; Object.keys(j.searches || {}).forEach(id => { const x = j.searches[id] || {}, conds = {}; Object.keys(x.conds || {}).forEach(k => { conds[low(k)] = clean(x.conds[k]); }); next[id] = { broad: x.broad === true, conds }; });
    by = next; R.on = true; D.tell('real');
  }
  R.load = () => busy || (busy = (async () => {
    askedFor = mine(); try { const r = await D.call('/api/v1/real-prices'); if (r.ok) take(r.body); else if (r.status === 404) shut = true; } catch (e) { console.warn('SNYPD next: the real prices were not read', e); }
  })().finally(() => { busy = null; }));
  R.start = () => { D.on('searches', () => { if (R.on && !busy && mine() !== askedFor) R.load(); }); setInterval(() => { if (!shut && document.visibilityState === 'visible') R.load(); }, EVERY); return R.load(); };

  /* ---------- one find ---------- */
  /* the real price when there is one. Without it: today's price, but only for a search without a maximum of its own (a
     maximum keeps the dear ones out, so that price is too low), and never when one price says nothing */
  R.fit = f => {
    if (!f.today) f.today = { usual: f.usual, p: f.p, n: f.n }; Object.assign(f, f.today); f.real = null; if (!R.on) return f;
    const x = by[f.s], c = x && !x.broad ? x.conds[low(f.cond)] : null, s = D.searches.find(y => y.id === f.s);
    if (c && c.s === 'ok') { f.real = c; f.usual = c.u; f.n = c.n; f.p = f.price === null ? null : Math.round(100 * c.p.filter(v => v > f.price).length / c.p.length); }
    else if (!s || s.max || (x && x.broad) || (c && c.s === 'mixed')) { f.usual = null; f.p = null; f.n = 0; }
    return f;
  };
  R.doubt = f => { if (!f.real || f.price === null || f.price >= f.real.u / 2) return false; const s = D.searches.find(y => y.id === f.s); return COPIED.test([f.title, f.brand, s ? s.words : ''].join(' ')); };

  /* ---------- the sheet behind the green line ---------- */
  const q = (p, f) => { const x = (p.length - 1) * f, i = Math.floor(x); return p[i] + (p[Math.min(i + 1, p.length - 1)] - p[i]) * (x - i); };
  const steps = u => u < 60 ? [5, 10, 20] : u < 200 ? [10, 25, 50] : [25, 50, 100], most = (u, e) => Math.floor((u - SHIP - FEE - e) / PCT);
  const near = v => Math.round(v >= 100 ? v / 10 : v) * (v >= 100 ? 10 : 1);

  /* every dot stands for listings at the price they ask, stacked where many ask the same */
  function chart(c, me, m) {
    const p = c.p, each = c.n / p.length, W = 340, step = 8, top = Math.max(q(p, 0.93), me * 1.2, c.u * 1.45), n = Math.floor(W / step), at = v => Math.max(0, Math.min(n - 1, Math.floor(v / top * n))), cols = Array.from({ length: n }, () => []), over = Math.round(p.filter(v => v > top).length * each);
    p.filter(v => v <= top).forEach(v => cols[at(v)].push(v)); const high = Math.max(...cols.map(x => x.length)), per = Math.max(1, Math.ceil(high / 12)), rows = Math.max(5, Math.ceil(high / per)), base = rows * step + 20, x = i => i * step + step / 2, dot = Math.round(per * each); let s = '';
    cols.forEach((l, i) => { for (let k = 0; k < Math.ceil(l.length / per); k++) { const v = l[Math.min(k * per, l.length - 1)]; s += '<circle class="' + (v < me ? 'pz-less' : 'pz-more') + '" cx="' + x(i) + '" cy="' + (base - k * step - 4) + '" r="3"/>'; } });
    const ux = x(at(c.u)), mx = x(at(me)), close = Math.abs(ux - mx) < 118, end = v => v < 46 ? 'start' : v > W - 46 ? 'end' : 'middle', px = v => v < 46 ? Math.max(2, v - 6) : v > W - 46 ? Math.min(W - 2, v + 6) : v;
    s += '<path class="pz-ax" d="M0 ' + (base + 3) + 'H' + W + '"/><path class="pz-us" d="M' + ux + ' 14V' + (base + 3) + '"/><text x="' + px(ux) + '" y="' + (base + 21) + '" text-anchor="' + end(ux) + '">' + m(c.u) + ' usual</text><circle class="pz-me" cx="' + mx + '" cy="' + (base + 3) + '" r="8"/><text class="pz-mt" x="' + px(mx) + '" y="' + (base + (close ? 41 : 25)) + '" text-anchor="' + end(mx) + '">' + m(me) + ' this one</text>';
    return '<svg class="dots-c" viewBox="0 0 ' + W + ' ' + (base + (close ? 47 : 31)) + '" role="img" aria-label="This find ' + m(me) + ', usual ' + m(c.u) + '">' + s + '</svg><p class="fine">' + (dot > 1 ? 'Every dot is about ' + dot + ' listings' : 'Every dot is one listing') + ': grey asks less than this one, purple asks more.' + (over ? ' ' + over + ' more ask over ' + m(top) + '.' : '') + '</p>';
  }
  /* counted in euros only: the buyer fee of the other countries was not checked */
  function pay(f, s, m) {
    const u = f.real.u, l = steps(u); if (!l.includes(earn)) earn = l[1]; const v = most(u, earn), ok = v >= f.price, cap = s && s.max ? s.max : 0;
    return '<div class="most"><b>Most to pay</b><span class="num' + (ok ? ' good' : '') + '">' + (v > 0 ? m(v) : 'Too little') + '</span></div><p>' + (v <= 0 ? 'At this price there is not that much to earn.' : ok ? 'Sold for ' + m(u) + ', you keep ' + m(earn) + ' or more. Buyer fee and about ' + m(SHIP) + ' shipping are counted.' : 'This one costs more than that, so it leaves you less than ' + m(earn) + '.') + '</p>'
      + '<div class="seg" role="group" aria-label="What you want to earn">' + l.map(e => '<button type="button" data-earn="' + e + '" aria-pressed="' + (e === earn) + '">Earn ' + m(e) + '</button>').join('') + '</div>'
      + (cap && v > cap + 1 ? '<div class="raise"><p>Your search stops at ' + m(cap) + '. Finds up to ' + m(v) + ' still leave you ' + m(earn) + '.</p><button type="button" class="btn q sm" data-raise="' + v + '">Raise it to ' + m(v) + '</button></div>' : '');
  }
  R.open = f => {
    const s = D.searches.find(y => y.id === f.s), c = f.real, m = v => A.sum(Math.round(v), f.cur), d = Math.round(c.u - f.price), w = R.doubt(f), cheap = c.two && f.price < Math.sqrt(c.two[0] * c.two[1]); cur = [f, s, m];
    A.sheet('Is it a good price?', '<div class="pz-h">' + A.pic(f.img) + '<div><b data-i18n-skip>' + A.esc(f.title) + '</b><span data-i18n-skip>' + A.esc([f.cond, f.size].filter(Boolean).join(', ')) + '</span><span class="fig">' + A.sum(f.price, f.cur) + '</span></div></div>'
      + '<p class="pp-u' + (w ? ' warnt' : d > 0 ? ' good' : '') + '">' + (w ? 'Less than half the usual price' : d > 0 ? m(d) + ' under the usual price' : d < 0 ? m(-d) + ' over the usual price' : 'The usual price') + '</p><p>Others in the same condition ask about ' + m(c.u) + '.</p>' + chart(c, f.price, m)
      + (w ? '<div class="careful">' + A.icon('search') + '<div><b>Check that it is real</b>' + (cheap ? '<p>Prices fall into two groups, around ' + m(near(c.two[0])) + ' and around ' + m(near(c.two[1])) + '. This one is in the cheap group.</p>' : '') + '<p>It can be a lucky find, or a copy. Look at the label, the photos and the receipt before you pay.</p></div></div>' : f.cur === 'EUR' ? '<div id="pz-pay" class="pz-pay">' + pay(f, s, m) + '</div>' : '')
      + '<a class="btn" ' + A.out(f) + '>Open on Vinted</a><p class="fine end">' + c.n + ' listings on ' + (s ? A.esc(s.site) : 'Vinted') + ', same condition. Asking prices, not sold prices.</p>');
  };
  /* app.js: { sum, esc, icon, pic, out, sheet, raise(search, max) } */
  R.use = app => { A = app; };
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-earn],[data-raise]'), box = document.getElementById('pz-pay'); if (!b || !box || !cur) return;
    if (b.dataset.earn) { earn = Number(b.dataset.earn); box.innerHTML = pay(...cur); box.querySelector('[data-earn="' + earn + '"]').focus({ preventScroll: true }); return; }
    b.disabled = true; const s = await A.raise(cur[1], Number(b.dataset.raise)); b.disabled = false; if (s && document.contains(box)) { cur[1] = s; box.innerHTML = pay(...cur); }
  });
})();
