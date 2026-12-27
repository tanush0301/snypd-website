/* What an item is worth (27 Dec 2026, website outreach/83 step 2): the price check, the Market board and the week of your own
   searches, turned into the few shapes the Prices page draws. Every number comes from our server; nothing is worked out
   or guessed here. Asking prices, never sold prices. Keep this file pure ASCII. */
(function () {
  'use strict';
  const D = window.SnypdDash, W = D.worth = { left: null, limit: null, per: '', board: null, own: [] };
  const euro = c => c === null || c === undefined || c === '' || !Number.isFinite(Number(c)) ? null : Number(c) / 100, int = v => Math.max(0, Math.round(Number(v) || 0)), list = v => Array.isArray(v) ? v : [], text = v => typeof v === 'string' ? v : '';

  /* a condition: [name, listings, usual, quarter below, quarter above, how sure]. 1 = a price, 2 = rough, 0 = too few or not to be trusted */
  function condOf(c) {
    const r = c.range_cents || {}, t = euro(c.typical_cents), lo = euro(r.low), hi = euro(r.high), whole = t !== null && lo !== null && hi !== null;
    return [text(c.condition_label), int(c.sample_size), t, lo, hi, whole && c.verdict === 'ok' ? 1 : whole && c.provisional === true ? 2 : 0];
  }
  /* the answer of the server in one of these ways: ok | few (a rough price) | thin (seen, but too few) | none | mixed (several
     things share the words) | one (one seller sets the price) | used (free checks gone) | locked | wait | signin | error */
  W.read = (r, q) => {
    const b = r && r.body || {}, no = b.detail, said = typeof no === 'string' ? no : no && typeof no.message === 'string' ? no.message : ''; count(b);
    if (r.status === 403) { if (no && no.error === 'trial_checks_used') { W.left = 0; W.limit = int(no.trial && no.trial.limit) || 10; W.per = 'trial'; return { mode: 'used' }; } return { mode: 'locked' }; }
    if (r.status === 429) return { mode: 'wait', said }; if (r.status === 401) return { mode: 'signin' }; if (r.status === 503 || r.status === 400) return { mode: 'mixed', what: q, list: [], said }; if (r.status !== 200 || !r.body) return { mode: 'error' };
    const s = b.search || {}, p = b.product && typeof b.product === 'object' ? b.product : null, n = int(b.sample_size), t = euro(b.typical_cents), g = b.range_cents || {}, lo = euro(g.low), hi = euro(g.high), c = list(b.by_condition).filter(x => x && x.condition_label).map(condOf), words = list(s.compared_on).filter(x => typeof x === 'string');
    const a = { mode: 'none', q, n, sellers: int(b.distinct_sellers), words, skip: list(s.ignored).filter(x => x && text(x.word)).map(x => ({ w: x.word, why: text(x.why) })), drop: list(s.offer_drop).filter(x => typeof x === 'string' && x), warn: list(b.flags).map(f => ({ code: text(f && f.code), said: text(f && f.message) })).filter(f => f.said),
      site: text(b.source && b.source.site) || 'vinted.be', days: int(b.source && b.source.window_days) || 14, drift: text(b.price_drift && b.price_drift.message), top: int(b.top_seller_pct), low: euro(b.observed_cents && b.observed_cents.low), high: euro(b.observed_cents && b.observed_cents.high), list: p && p.needs_choice ? list(p.variants).filter(v => v && text(v.name) && text(v.search)).slice(0, 5).map(v => ({ name: v.name, q: v.search })) : [], watching: !!(b.tracking && b.tracking.tracked) };
    if (n && b.show_headline === true && t !== null && lo !== null && hi !== null) { a.mode = b.provisional ? 'few' : 'ok'; a.it = { id: 'q:' + (words.join(' ') || q), name: text(p && p.name) || words.join(' ') || q, q: words.join(' ') || q, t, lo, hi, n, s: a.sellers, c }; return a; }
    if (!n) return a; const v = b.display_verdict; a.mode = v === 'one_seller_dominates' ? 'one' : v === 'too_broad' || a.list.length ? 'mixed' : 'thin'; a.what = q; return a;
  };
  function count(b) { if (b.trial && typeof b.trial.remaining === 'number') { W.left = Math.max(0, b.trial.remaining); W.limit = int(b.trial.limit) || 10; W.per = 'trial'; } else if (b.quota && typeof b.quota.hour_remaining === 'number') { W.left = Math.max(0, b.quota.hour_remaining); W.limit = typeof b.quota.hour_limit === 'number' ? b.quota.hour_limit : null; W.per = 'hour'; } }
  /* keep = words the person wants counted after all; title = pasted from a listing, so sizes and filler may be left out */
  W.check = async (q, o) => {
    o = o || {}; const keep = list(o.keep).slice(0, 12); let r; try { r = await D.call('/api/v1/market/snapshot', o.title ? { q, keep, from_title: true, brand: String(o.brand || '').slice(0, 60) } : { q, keep }); } catch (e) { console.error('SNYPD next: price check failed', e); return { mode: 'error' }; }
    const a = W.read(r, q); if (a.mode === 'error') console.error('SNYPD next: price check refused', { status: r.status }); return a;
  };

  /* what is moving. The server decides who sees how much: tier full or teaser (one rising, one falling) */
  const move = i => { const y = list(i.series && i.series.typical).map(euro); return { id: 'm:' + i.q, name: text(i.name), fr: text(i.name_fr), q: text(i.q), ch: Number(i.change_pct) || 0, was: euro(i.before_cents), now: euro(i.now_cents), t: euro(i.typical_cents), lo: euro(i.low_cents), hi: euro(i.high_cents), n: int(i.listings), s: int(i.sellers), cat: text(i.cat), signal: text(i.signal), d: y, c: [] }; };
  let asked = 0; W.loadBoard = async () => {
    if (W.board && Date.now() - asked < 1800000) return W.board; try { const r = await D.call('/api/v1/market-board'), b = r.body; if (!r.ok || !b || (b.tier !== 'full' && b.tier !== 'teaser')) return W.board; asked = Date.now(); const up = b.tier === 'full' ? null : list(b.rising), down = b.tier === 'full' ? null : list(b.falling);
      W.board = { full: b.tier === 'full', asof: b.asof || '', tracked: int(b.counts && b.counts.tracked), rising: int(b.counts && b.counts.rising), falling: int(b.counts && b.counts.falling), items: (up ? up.concat(down) : list(b.items)).filter(i => i && text(i.name) && text(i.q)).map(move) }; return W.board; } catch (e) { console.warn('SNYPD next: Market board not loaded', e); return W.board; }
  };

  /* the last 7 days of someone's own searches. The server gives a price per condition, not one for all: so neither do we */
  const COND = { status: { ok: 1 } };
  let week = 0; W.loadOwn = async () => {
    if (week && Date.now() - week < 300000) return W.own; try { const r = await D.call('/api/v1/hunt-report'), b = r.body; if (!r.ok || !b) return W.own; week = Date.now(); if (b.tier !== 'full') { W.own = []; return W.own; }
      W.own = list(b.hunts).map(h => { const c = list(h.conditions).map(x => { const t = euro(x.typical_cents), lo = euro(x.low_cents), hi = euro(x.high_cents); return { row: [text(x.condition), int(x.finds), t, lo, hi, COND.status[x.status] && t !== null && lo !== null && hi !== null ? 1 : 0], w: Number.isFinite(Number(x.typical_change_pct)) && x.typical_change_pct !== null ? Number(x.typical_change_pct) : null }; }), best = c.filter(x => x.row[5]).sort((a, b2) => b2.row[1] - a.row[1])[0];
        return best ? { id: 's:' + (h.id || h.name), own: h.id ? String(h.id) : '', name: text(h.name), q: text(h.name), cur: text(h.currency) || 'EUR', t: best.row[2], lo: best.row[3], hi: best.row[4], n: int(h.finds), s: 0, c: c.map(x => x.row), main: c.indexOf(best) + 1, w: best.w } : null; }).filter(Boolean); return W.own; } catch (e) { console.warn('SNYPD next: own searches of this week not loaded', e); return W.own; }
  };
})();
