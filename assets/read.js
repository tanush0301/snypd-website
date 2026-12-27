/* Reading pages: the line of light in the picture, the contents list, questions opened by a link, and the search field that hands over to sign-up. */
(function () {
  const $ = id => document.getElementById(id), wide = matchMedia('(min-width:1000px)');
  const c = $('ln');
  if (c && window.COMET) {
    let w = 0; const draw = () => { if (c.offsetWidth === w) return; w = c.offsetWidth; const m = 30 * 140 / (w - 6); COMET.lane(c, [[27, .34], [20.5, .22], [m > 8 ? 5 : 13, .46], [m, 1]]); };
    draw(); addEventListener('resize', draw);
  }
  /* a link to one question (/faq#...) opens it */
  const ask = () => { let e = null; try { e = $(decodeURIComponent(location.hash.slice(1))); } catch (x) { return; } const d = e && e.closest('.qs details'); if (d) { d.open = true; d.scrollIntoView(); } };
  if (location.hash.length > 1) ask(); addEventListener('hashchange', ask);
  /* contents: open beside the text on a computer, folded on a phone; the section being read is lit */
  const toc = $('toc');
  if (toc) {
    const fit = () => { toc.open = wide.matches; }; fit(); wide.addEventListener('change', fit);
    const links = [...toc.querySelectorAll('a[href^="#"]')].filter(a => $(a.hash.slice(1))), parts = links.map(a => $(a.hash.slice(1)));
    const mark = () => { let k = 0; parts.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .35) k = i; }); if (innerHeight + scrollY > document.documentElement.scrollHeight - 4) k = parts.length - 1; links.forEach((a, i) => a.classList.toggle('on', i === k)); };
    mark(); addEventListener('scroll', mark, { passive: true }); toc.addEventListener('click', e => { if (e.target.closest('a') && !wide.matches) toc.open = false; });
  }
  /* language list: closes on a tap elsewhere or Escape */
  const l = document.querySelector('.lg-lang');
  if (l) { addEventListener('click', e => { if (!l.contains(e.target)) l.open = false; }); addEventListener('keydown', e => { if (e.key === 'Escape') l.open = false; }); }
  /* a pasted Vinted search link -> what sign-up can carry. Same reader as the homepage (index.html, readLink): change both together. null = it cannot */
  const CUR = { 'co.uk': 'GBP', com: 'USD', pl: 'PLN', cz: 'CZK', se: 'SEK', dk: 'DKK', hu: 'HUF', ro: 'RON' }, SITES = 'be co.uk com fr nl lu de at it es pt ie fi sk lt lv ee hr si gr pl cz se dk hu ro'.split(' ');
  const readLink = raw => {
    let u; try { u = new URL(/^https?:/i.test(raw) ? raw : 'https://' + raw); } catch (x) { return null; }
    const h = u.hostname.toLowerCase().match(/^(?:www\.|m\.)?vinted\.([a-z.]+)$/), p = u.pathname.match(/^\/catalog(?:\/(\d{1,12})(?:-[^/]*)?)?\/?$/); if (!h || !SITES.includes(h[1]) || !p) return null;
    const f = {}, o = { q: '', min: '', max: 0 }, put = (k, v) => { const l = f[k] = f[k] || []; if (!l.includes(v)) l.push(v); }, num = v => /^\d{1,7}([.,]\d{1,2})?$/.test(v) ? Number(v.replace(',', '.')) : NaN; if (p[1]) put('catalog', p[1]);
    for (const [k0, v] of u.searchParams) {
      const k = k0.replace(/\[\d*\]$/, ''); if (/^(page|per_page|order|time|search_id|utm_\w+)$/.test(k) || v === '') continue;
      if (k === 'search_text') o.q = v.trim().replace(/\s+/g, ' ');
      else if (k === 'price_from' || k === 'price_to') { const n = num(v); if (!(n >= 0) || n > 1e6) return null; if (k === 'price_to') o.max = n; else o.min = n || ''; }
      else if (k === 'currency') { if (v !== (CUR[h[1]] || 'EUR')) return null; }
      else if (k === 'catalog' || /^[a-z][a-z0-9_]{0,30}_ids$/.test(k)) { for (const x of v.split(',')) if (/^\d{1,12}$/.test(x)) put(k, x); else return null; }
      else return null;
    }
    if (o.min !== '' && o.max > 0 && o.min >= o.max) o.min = '';
    const s = Object.entries(f).map(([k, l]) => k + ':' + l.join(',')).join(';'); if (!o.q || o.q.length > 80 || s.length > 600 || Object.values(f).flat().length > 40) return null; return { ...o, site: 'vinted.' + h[1], f: s };
  };
  const signup = raw => {
    const v = raw.trim().replace(/\s+/g, ' '), link = /vinted\.[a-z]|https?:/i.test(v), L = link ? readLink(v) : null, q = new URLSearchParams();
    if (L) { q.set('hunt', L.q); if (L.max > 0) q.set('max', L.max); q.set('site', L.site); if (L.min !== '') q.set('min', L.min); if (L.f) q.set('f', L.f); } else if (!link && v) q.set('hunt', v.slice(0, 80));
    const s = q.toString(); return '/signup' + (s ? '?' + s : '');
  };
  /* the search field goes through a real link, so consent.js adds the page, language and partner code as on every other button */
  const f = document.querySelector('form.go');
  if (f) f.addEventListener('submit', e => { e.preventDefault(); const a = document.createElement('a'); a.href = signup(f.hunt.value); a.hidden = true; f.append(a); a.click(); a.remove(); });
})();
