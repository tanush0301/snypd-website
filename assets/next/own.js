/* What someone bought, sold and saved (27 Dec 2026, website outreach/83 step 2). "I bought it" writes a row in user_claims,
   as on dashboard.html; a trigger in the database copies it to Stock (stock_items). Selling, prices and removing go
   through Stock's own functions, because Stock never writes back to user_claims: reading claims alone would miss every
   item sold there. The usual price lives only on the claim. Like data.js this shows nothing itself: listen with
   SnypdDash.on('bought', fn). Every failed save throws, so the page can put things back. Keep this file pure ASCII. */
(function () {
  'use strict';
  const D = window.SnypdDash, sb = D.sb, DAY = 864e5, HELD = ['stock', 'listed', 'reserved', 'returned'];
  const B = D.bought = { known: false, items: [], cur: 'EUR' }, MONEY = { 'vinted.co.uk': 'GBP', 'vinted.com': 'USD', 'vinted.pl': 'PLN', 'vinted.cz': 'CZK', 'vinted.se': 'SEK', 'vinted.dk': 'DKK', 'vinted.hu': 'HUF', 'vinted.ro': 'RON' };
  const today = () => Math.floor(Date.now() / DAY), dayOf = v => v ? Math.floor(Date.parse(String(v).slice(0, 10) + 'T00:00:00Z') / DAY) : null, web = v => typeof v === 'string' && /^https:\/\//i.test(v) ? v : '';
  const oops = (what, e) => { console.error('SNYPD next: could not ' + what, e); return e instanceof Error ? e : new Error((e && e.message) || what); };

  /* one item the way the page uses it. days = how long it was with them, out = days since it was sold, all in UTC days
     like the database. price or usual null = not known, and the page must say so instead of counting it as nothing */
  function itemOf(r, c) {
    const sold = r.status === 'sold', inn = dayOf(r.bought_on), end = sold ? dayOf(r.sold_on) : today(), paid = r.buy_cents == null ? null : (Number(r.buy_cents) + Number(r.extra_cents || 0)) / 100;
    const under = c && Number.isInteger(c.under_market_cents) && c.bought_price_cents != null ? (c.bought_price_cents + c.under_market_cents) / 100 : null;
    return { id: r.claim_id || r.id, stock: r.id, claim: r.claim_id || '', listing: c && c.listing_id != null ? String(c.listing_id) : '', title: r.title, brand: r.brand || '', size: r.size || '', img: web(c && c.image_url), link: web(r.link) || web(c && c.vinted_url), price: paid, usual: under > 0 ? under : null,
      st: sold ? 'sold' : 'with', sold: sold && r.sold_cents != null ? Number(r.sold_cents) / 100 : null, costs: sold ? (Number(r.fee_cents || 0) + Number(r.ship_paid_cents || 0)) / 100 : 0, days: Math.max(0, end - inn), out: sold ? Math.max(0, today() - end) : 0, at: inn, since: c && c.claimed_at ? Date.parse(c.claimed_at) : inn * DAY };
  }
  /* the server hands out 1,000 rows at a time at most; 5,000 items is Stock's own limit per account */
  async function every(table, cols, order, narrow) {
    const out = []; for (let i = 0; i < 6; i++) { const q = narrow(sb.from(table).select(cols).eq('user_id', D.uid)), r = await q.order(order, { ascending: false }).order('id', { ascending: false }).range(i * 1000, i * 1000 + 999); if (r.error) throw r.error; const l = r.data || []; out.push(...l); if (l.length < 1000) break; } return out;
  }
  let busy = null;
  B.load = () => busy || (busy = (async () => {
    try {
      const [rows, claims, own] = await Promise.all([
        every('stock_items', 'id,claim_id,title,brand,size,buy_cents,extra_cents,sold_cents,fee_cents,ship_paid_cents,bought_on,sold_on,status,link', 'bought_on', q => q.is('deleted_at', null).in('status', HELD.concat('sold'))),
        every('user_claims', 'id,listing_id,image_url,vinted_url,bought_price_cents,under_market_cents,claimed_at', 'claimed_at', q => q),
        sb.from('stock_settings').select('currency').eq('user_id', D.uid).maybeSingle()]);
      /* amounts carry no currency of their own: the one chosen in Stock, else that of the oldest search, as stock_boot() does */
      const first = D.searches.slice().sort((a, b) => a.at - b.at)[0]; B.cur = (own && !own.error && own.data && own.data.currency) || (first && MONEY[first.site]) || 'EUR';
      const by = new Map(claims.map(c => [c.id, c])); B.items = rows.map(r => itemOf(r, by.get(r.claim_id))).sort((a, b) => b.since - a.since); B.known = true; D.tell('bought', B); return B.items;
    } catch (e) { throw oops('read the bought items', e); }
  })().finally(() => { busy = null; }));

  /* ---------- "I bought it" ---------- */
  B.add = async f => {
    const row = f.row, cents = f.price == null ? null : Math.round(f.price * 100), sp = row.item_box && row.item_box.snypd_price, mine = () => sb.from('user_claims').select('id').eq('user_id', D.uid).eq('listing_id', Number(f.id) || -1).limit(1);
    /* another tab or device may have it already: a second row would count the same item twice */
    const had = await mine(); if (had.error) throw oops('check for an earlier purchase', had.error); if (had.data && had.data.length) { D.claimed.add(f.id); return { again: true }; }
    /* the usual price at the moment of buying, kept as the difference: above 0 = under the usual price, below 0 = over it,
       null = not known. Finds do not stay in the database, so it cannot be added later. Same rule as dashboard.html;
       with the real price on (price.js) it is the price the find showed */
    const usual = D.real && D.real.on ? Math.round((f.usual || 0) * 100) : sp && Number.isInteger(sp.m) && Number.isInteger(sp.n) && sp.n >= 30 ? sp.m : 0, under = cents > 0 && usual > 0 ? usual - cents : null;
    const r = await sb.from('user_claims').insert({ user_id: D.uid, listing_id: Number(f.id) || null, title: row.title || null, brand_title: row.brand_title || null, size_title: row.size_title || null, image_url: f.img || null, vinted_url: f.url, bought_price_cents: cents, under_market_cents: under, status: 'holding' }).select('id').single();
    if (r.error || !r.data) throw oops('save a purchase', r.error); D.claimed.add(f.id);
    const it = { id: r.data.id, stock: '', claim: r.data.id, listing: f.id, title: row.title || 'Vinted listing', brand: row.brand_title || '', size: row.size_title || '', img: f.img || '', link: f.url, price: f.price, usual: under === null ? null : (cents + under) / 100, st: 'with', sold: null, costs: 0, days: 0, out: 0, at: today(), since: Date.now() };
    B.items.unshift(it); D.tell('bought', B); claimPoints(it).catch(e => console.error('SNYPD XP: could not record a purchase', e)); return { item: it };
  };
  /* "I did not buy it": the claim goes, the trigger takes the Stock item with it, the find may come back */
  B.unbuy = async it => {
    const r = await sb.from('user_claims').delete().eq('id', it.claim).eq('user_id', D.uid).select('id'); if (r.error || !r.data || r.data.length !== 1) throw oops('take back a purchase', r.error || new Error('no row removed'));
    B.items = B.items.filter(x => x !== it); if (it.listing) D.claimed.delete(it.listing); D.tell('bought', B); if (D.running) D.feed(); takeBack(it).catch(e => console.error('SNYPD XP: could not reverse claim award', e));
  };

  /* ---------- sold, price changed, back again, removed ---------- */
  async function stockId(it) {
    if (it.stock) return it.stock; const r = await sb.from('stock_items').select('id').eq('user_id', D.uid).eq('claim_id', it.claim).maybeSingle(); if (r.error || !r.data) throw oops('find an item in Stock', r.error || new Error('no Stock item for this purchase')); return (it.stock = r.data.id);
  }
  async function stock(fn, args, what) { const r = await sb.rpc(fn, args); if (r.error) throw oops(what, r.error); D.tell('bought', B); return r.data; }
  const cents = v => v == null ? null : Math.round(v * 100);
  B.sell = async (it, v) => { const id = await stockId(it), r = await stock('stock_mark_sold', { p_id: id, p_sold_cents: cents(v) }, 'mark an item as sold'); Object.assign(it, { st: 'sold', sold: v == null ? null : v, costs: 0, out: 0, days: r && Number.isInteger(r.days) ? r.days : it.days }); D.tell('bought', B); };
  B.price = async (it, v) => { await stock('stock_edit_item', { p_id: await stockId(it), p_patch: { sold_cents: cents(v) } }, 'change a sold price'); it.sold = v == null ? null : v; D.tell('bought', B); };
  /* "It is still with me": Stock knows this as a return with the full amount given back, so sale and return add up to nothing */
  B.back = async it => { await stock('stock_mark_returned', { p_id: await stockId(it) }, 'put an item back'); Object.assign(it, { st: 'with', sold: null, costs: 0, out: 0, days: Math.max(0, today() - it.at) }); D.tell('bought', B); };
  B.remove = async it => { await stock('stock_delete_item', { p_id: await stockId(it) }, 'remove an item'); B.items = B.items.filter(x => x !== it); D.tell('bought', B); };
  /* takes back the last sale or removal. The database allows it for 15 seconds and only for the very last action, so the
     page offers it only as long as its own message is on screen; afterwards the list is read again to be sure */
  B.undo = async () => { await stock('stock_undo', {}, 'undo'); await B.load(); };

  /* ---------- day by day: opened, finds, streak (migration 094). The rule of the streak lives in the database only ---------- */
  D.days = async () => {
    const r = await sb.rpc('my_days'); if (r.error || !r.data || !Array.isArray(r.data.days)) throw oops('read the daily log', r.error); const d = r.data;
    return { list: d.days.map(x => ({ day: String(x.day), opened: x.opened === true, finds: Number(x.finds) || 0 })), today: String(d.today), first: d.first_day ? String(d.first_day) : '', total: Number(d.finds_total) || 0, opened: Number(d.days_opened) || 0, streak: Number(d.streak) || 0, best: Number(d.best) || 0, rest: d.rest_day ? String(d.rest_day) : '' };
  };

  /* when finds came in, per half hour of the person's own day, over the last 7 days (migration 096). Not there yet or empty = null */
  D.hours = async () => { try { const r = await sb.rpc('my_hours'), l = !r.error && r.data && Array.isArray(r.data.halves) && r.data.halves.length === 48 ? r.data.halves.map(n => Math.max(0, Number(n) || 0)) : null; if (!l) return null; const sum = a => a.reduce((x, y) => x + y, 0); return { n: l, all: sum(l), night: sum(l.slice(0, 16)) + sum(l.slice(46)) }; } catch (e) { return null; } };

  /* ---------- the finds of one alert, and those of the last quiet hours: kept by the server for 24 hours ---------- */
  function pack(j, max) {
    if (!j || !Array.isArray(j.items)) return null; const at = typeof j.ts === 'number' && j.ts > 0 ? j.ts : 0, out = [];
    for (const it of j.items) {
      if (!it || typeof it !== 'object' || typeof it.url !== 'string') continue; const url = D.listing({ url: it.url, listing_id: '' }), id = (/\/items\/([0-9]+)/.exec(url) || [])[1]; if (!id || url.indexOf(it.url.split('?')[0]) !== 0) continue; const ts = typeof it.ts === 'number' && it.ts > 0 ? it.ts : at, s = v => typeof v === 'string' ? v : '', m = /^(\d+(?:\.\d+)?) ?([A-Z]{3})$/.exec(s(it.price));
      out.push({ id, title: s(it.title) || 'Vinted listing', brand: s(it.brand), size: s(it.size), cond: s(it.status), price: m ? Number(m[1]) : null, cur: m ? m[2] : 'EUR', priceText: m ? '' : s(it.price), img: web(it.image), url, at: ts ? ts * 1000 : 0 }); if (out.length >= max) break;
    } return out;
  }
  const listOf = async (path, max) => { try { const r = await D.call(path); return r.ok ? pack(r.body, max) : null; } catch (e) { console.warn('SNYPD next: kept finds not loaded', e); return null; } };
  D.alertFinds = id => /^[A-Za-z0-9_-]{8,24}$/.test(String(id || '')) ? listOf('/api/v1/alert-finds?id=' + encodeURIComponent(id), 50) : Promise.resolve(null);
  D.nightFinds = () => listOf('/api/v1/overnight', 50);
  /* older listings of someone's own searches, for when nothing new came in: shown as older, never sent as an alert */
  D.examples = async () => { try { const r = await D.call('/api/v1/hunt-examples'), l = r.ok && r.body && Array.isArray(r.body.examples) ? r.body.examples : []; return l.filter(x => x && x.listing_id !== null && x.listing_id !== undefined && typeof x.uploaded_ts === 'number').slice(0, 10).map(x => Object.assign(D.findOf(x, new Map(), null), { old: true })); } catch (e) { console.warn('SNYPD next: older listings not loaded', e); return []; } };

  /* ---------- search ideas: someone describes it, the server answers with searches our own listings contain ---------- */
  D.suggest = async ask => {
    try {
      const r = await D.call('/api/v1/hunt-ai', ask), b = r.body || {}, f = b.followups || {}, k = b.picked || {}; if (r.status === 429) return { ok: false, wait: true }; if (r.status !== 200 || !b.available || !Array.isArray(b.options)) return { ok: false };
      return { ok: true, ideas: b.kind === 'ideas', list: b.options.filter(x => x && typeof x.words === 'string' && x.words).slice(0, 4).map(x => ({ words: x.words, max: Number(x.max) > 0 ? Number(x.max) : 0, n: Number.isInteger(x.listings) ? x.listings : null, busy: x.busy === true, up: x.why === 'rising' })), cats: (Array.isArray(f.cats) ? f.cats : []).filter(c => c && typeof c.key === 'string' && typeof c.label === 'string').slice(0, 8), budgets: (Array.isArray(f.budgets) ? f.budgets : []).filter(Number.isInteger).slice(0, 4), cat: typeof k.cat === 'string' ? k.cat : '', budget: Number.isInteger(k.budget) ? k.budget : null };
    } catch (e) { console.warn('SNYPD next: no search ideas', e); return { ok: false }; }
  };

  /* ---------- what the free days brought, advice per search, a question about prices ---------- */
  D.trial = async () => { try { const r = await sb.rpc('my_trial_stats'), t = r.error ? null : r.data; if (!t || !t.trial_started_at) return null; return { found: Number(t.found_trial) || 0, extended: t.extended === true, paused: t.paused ? Number(t.paused.new_count) || 0 : 0, capped: !!(t.paused && t.paused.capped) }; } catch (e) { return null; } };
  D.coach = async () => { try { const r = await D.call('/api/v1/hunt-coach'); return r.ok && r.body && Array.isArray(r.body.hunts) ? r.body.hunts.filter(a => a && a.id !== null && a.id !== undefined && (a.verdict === 'busy' || a.verdict === 'quiet')) : []; } catch (e) { console.warn('SNYPD next: no advice', e); return []; } };
  const asks = []; D.askPrice = async t => { try { const r = await D.call('/api/v1/market/chat', { text: t, history: asks.slice(-4).map(x => ({ text: x })), site: '' }); asks.push(t); return { status: r.status, body: r.body || {} }; } catch (e) { console.warn('SNYPD next: question not answered', e); return { status: 0, body: {} }; } };
  /* after paying: one small question every few seconds instead of the whole first answer */
  D.paidYet = async () => { const r = await sb.from('users').select('subscription_plan,sub_status').eq('id', D.uid).maybeSingle(), d = r.data || {}; return !r.error && ['solo', 'kickstart', 'pro', 'elite'].includes(String(d.subscription_plan || '').toLowerCase()) && ['active', 'trialing', 'past_due', 'unpaid'].includes(String(d.sub_status || '').toLowerCase()); };

  /* ---------- the invite link; no code = no link on the page ---------- */
  let code = null; D.invite = async () => { if (code) return code; try { const r = await sb.rpc('my_referral_code'); if (r.error || !/^[a-z2-9]{6}$/.test(String(r.data || ''))) return ''; return (code = 'https://www.snypd.store/invite?ref=' + r.data); } catch (e) { return ''; } };
  D.inviteCount = (event, src) => { try { sb.rpc('referral_track', { p_event: event, p_src: src }).then(() => {}, () => {}); } catch (e) { /* only a count */ } };

  /* ---------- points of the old page: kept up quietly, so someone who goes back misses nothing ---------- */
  const CEIL = 200, midnight = () => new Date(today() * DAY).toISOString();
  async function points(rows) {
    const r = await sb.from('xp_events').select('event_type,xp').eq('user_id', D.uid).gte('created_at', midnight()); if (r.error) throw r.error; const l = r.data || []; let left = CEIL - l.reduce((a, x) => a + (Number(x.xp) || 0), 0);
    const out = rows(l).map(x => { const xp = Math.max(0, Math.min(x.xp, left)); left -= xp; return Object.assign({ user_id: D.uid, item_id: null, meta: null }, x, { xp }); }).filter(x => x.xp > 0); if (!out.length) return; const w = await sb.from('xp_events').insert(out); if (w.error) throw w.error;
  }
  const ever = async type => { const r = await sb.from('xp_events').select('id').eq('user_id', D.uid).eq('event_type', type).limit(1); if (r.error) throw r.error; return (r.data || []).length > 0; };
  async function claimPoints(it) { const before = await ever('claim'); await points(l => [].concat(l.filter(x => x.event_type === 'claim').length < 4 ? { event_type: 'claim', xp: 25, item_id: it.claim, meta: { listing_id: it.listing } } : [], before ? [] : { event_type: 'first_claim', xp: 25, item_id: it.claim, meta: {} })); }
  async function takeBack(it) {
    if (Date.now() - it.since > DAY) return; const r = await sb.from('xp_events').select('xp').eq('user_id', D.uid).in('event_type', ['claim', 'deal_quality_bonus', 'first_claim', 'unclaim_reversal', 'reconcile']).eq('item_id', it.claim); if (r.error) throw r.error;
    const n = (r.data || []).reduce((a, x) => a + (Number(x.xp) || 0), 0); if (n > 0) { const w = await sb.from('xp_events').insert({ user_id: D.uid, event_type: 'unclaim_reversal', xp: -n, item_id: it.claim, meta: null }); if (w.error) throw w.error; }
  }
  D.xpOnce = async (type, xp) => { try { if (!await ever(type)) await points(() => [{ event_type: type, xp, meta: {} }]); } catch (e) { console.error('SNYPD XP: ' + type + ' not recorded', e); } };
})();
