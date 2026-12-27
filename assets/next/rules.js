/* Countries, their money, and what a Vinted link may contain. The same rules as the live dashboard (26 sites, links are refused, never trimmed). */
(function () {
  const NAMES = { 'vinted.at': 'Austria', 'vinted.be': 'Belgium', 'vinted.hr': 'Croatia', 'vinted.cz': 'Czechia', 'vinted.dk': 'Denmark', 'vinted.ee': 'Estonia', 'vinted.fi': 'Finland', 'vinted.fr': 'France', 'vinted.de': 'Germany', 'vinted.gr': 'Greece', 'vinted.hu': 'Hungary', 'vinted.ie': 'Ireland', 'vinted.it': 'Italy', 'vinted.lv': 'Latvia', 'vinted.lt': 'Lithuania', 'vinted.lu': 'Luxembourg', 'vinted.nl': 'Netherlands', 'vinted.pl': 'Poland', 'vinted.pt': 'Portugal', 'vinted.ro': 'Romania', 'vinted.sk': 'Slovakia', 'vinted.si': 'Slovenia', 'vinted.es': 'Spain', 'vinted.se': 'Sweden', 'vinted.co.uk': 'United Kingdom', 'vinted.com': 'United States' };
  const MONEY = { 'vinted.co.uk': ['GBP', '\u00a3'], 'vinted.com': ['USD', '$'], 'vinted.pl': ['PLN', 'z\u0142'], 'vinted.cz': ['CZK', 'K\u010d'], 'vinted.se': ['SEK', 'kr'], 'vinted.dk': ['DKK', 'kr'], 'vinted.hu': ['HUF', 'Ft'], 'vinted.ro': ['RON', 'lei'] };
  const code = s => (MONEY[s] || ['EUR'])[0], sign = s => (MONEY[s] || ['', '\u20ac'])[1];
  const cash = (n, s) => { const v = Number.isInteger(n) ? String(n) : n.toFixed(2), g = sign(s); return /^[\u20ac\u00a3$]$/.test(g) ? g + v : v + ' ' + g; };
  const SKIP = ['page', 'per_page', 'order', 'time', 'search_id'], ONE = ['search_text', 'price_from', 'price_to', 'currency', 'catalog_from', 'search_by_image_uuid', 'search_by_image_id', 'disable_search_saving'];
  const SAY = { catalog: 'category', brand: 'brand', size: 'size', color: 'colour', status: 'condition', material: 'material', video_game_platform: 'platform' };
  const RUN = 'Run the search on Vinted and copy the address of the results page.';

  /* null = not a link. Otherwise { problem } or { site, words, min, max, kept, link } */
  function link(text) {
    let t = String(text || '').trim(); if (/\s/.test(t) || !/^(https?:\/\/|www\.|vinted\.)/i.test(t)) return null; if (!/^https?:/i.test(t)) t = 'https://' + t;
    let x; try { x = new URL(t); } catch (e) { return { problem: 'We cannot read this link. ' + RUN }; }
    const site = x.hostname.toLowerCase().replace(/^www\./, ''); if (!/(^|\.)vinted\./.test(site)) return { problem: 'This is not a Vinted link. ' + RUN };
    if (!NAMES[site]) return { problem: site + ' is not a Vinted site we watch. We watch every Vinted site in Europe and the US.' };
    if (x.pathname.replace(/\/+$/, '') !== '/catalog' || x.search.length < 2) return { problem: 'This is not a Vinted search link. ' + RUN };
    const one = {}, kept = [];
    for (const [key, value] of x.searchParams) {
      if (SKIP.includes(key) || value === '') continue; const name = key.replace(/\[\]$/, '');
      if (name === 'catalog' || /_ids$/.test(name) || name.startsWith('attribute_ids[')) { const c = name.startsWith('attribute_ids[') ? name.slice(14).replace(/\]$/, '') : name.replace(/_ids$/, ''); if (!/^[a-z][a-z0-9_]*$/.test(c) || !value.split(',').every(v => /^[0-9]+$/.test(v))) return { problem: 'We cannot read the "' + key + '" filter in this link. Remove that filter on Vinted and copy the link again.' }; const w = SAY[c] || c.replace(/_/g, ' '); if (!kept.includes(w)) kept.push(w); }
      else if (ONE.includes(key)) { if (key in one && one[key] !== value) return { problem: 'This link sets "' + key + '" twice. Copy it again from Vinted.' }; one[key] = value; }
      else return { problem: 'We cannot read the "' + key + '" filter in this link yet. Remove that filter on Vinted and copy the link again.' };
    }
    if (one.currency && one.currency !== code(site)) return { problem: 'This link is set to ' + one.currency + ', but ' + site + ' lists prices in ' + code(site) + '. Switch the currency on Vinted and copy the link again.' };
    for (const k of ['price_from', 'price_to']) if (k in one && !/^\s*([0-9]+\.?[0-9]*|\.[0-9]+)\s*$/.test(one[k])) return { problem: 'The price in this link is not a plain number. Set it again on Vinted and copy the link.' };
    const min = parseFloat(one.price_from) || 0, max = parseFloat(one.price_to) || 0; if (min && max && min > max) return { problem: 'In this link the lowest price is above the highest, so Vinted returns nothing. Fix the prices on Vinted and copy the link again.' };
    return { site, words: (one.search_text || '').trim(), min, max, kept, link: t };
  }
  function guess() {
    const l = String(navigator.language || 'en').toLowerCase(), e = { 'fr-be': 'be', 'nl-be': 'be', 'de-at': 'at', 'en-ie': 'ie', 'en-us': 'com', 'fr-lu': 'lu', 'de-lu': 'lu' }[l] || { fr: 'fr', nl: 'nl', de: 'de', it: 'it', es: 'es', pt: 'pt', pl: 'pl', cs: 'cz', sk: 'sk', lt: 'lt', lv: 'lv', et: 'ee', hr: 'hr', sl: 'si', el: 'gr', sv: 'se', da: 'dk', hu: 'hu', ro: 'ro', fi: 'fi' }[l.split('-')[0]] || 'co.uk'; return 'vinted.' + e;
  }
  const and = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
  window.searchRules = { NAMES, link, guess, cash, sign, code, and, options: s => Object.keys(NAMES).map(k => '<option value="' + k + '"' + (k === s ? ' selected' : '') + '>' + NAMES[k] + '</option>').join('') };
})();
