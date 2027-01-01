/* The talking part of the new dashboard (27 Dec 2026, website outreach/83 step 2): sign-in, first answer, finds, searches
   and the rhythm of the checks. It shows nothing itself: the pages listen with SnypdDash.on(name, fn).
   The rules are those of dashboard.html (30-minute window, filter contract, 30 s heartbeat, 5 minutes idle): change both
   together until the old page is gone. Every failed save throws, so the page can put things back. Keep this file pure ASCII. */
(function () {
  'use strict';
  const API = 'https://api.snypd.store', WINDOW = 30 * 60000, PAGE = 60, STALE = 15 * 60000, IDLE = 5 * 60000;
  const PAID = ['solo', 'kickstart', 'pro', 'elite'], ALIVE = ['active', 'trialing', 'past_due', 'unpaid'];
  /* same figures as ops/seo/data/plans.json (checked by ops/test_dash_next_data.cjs) */
  const PLAN = { free: { n: 'Free', max: 1, fee: 0 }, solo: { n: 'Solo', max: 1, fee: 5.99 }, kickstart: { n: 'Kickstart', max: 2, fee: 14.99 }, pro: { n: 'Pro', max: 5, fee: 24.99 }, elite: { n: 'Elite', max: 10, fee: 34.99 } };
  const HOSTS = /^(www\.)?vinted\.(be|fr|nl|de|it|es|pt|at|lu|ie|co\.uk|com|pl|cz|sk|lt|lv|ee|fi|se|dk|hu|ro|hr|si|gr)$/;
  const sb = window.SNYPD && window.SNYPD.supabase, heard = {}, low = v => String(v || '').toLowerCase().trim(), when = v => Date.parse(v || '');
  const NET = window.SNYPD_NET || { within: p => p, twice: f => f() };   /* assets/time-limits.js: no answer is a lost connection */
  const D = { uid: '', email: '', user: null, joined: 0, boot: null, plan: null, searches: [], claimed: new Set(), hidden: new Map(), running: false, paused: false, lastCheck: 0, waiting: [], down: '', PLAN };
  D.on = (name, fn) => { (heard[name] = heard[name] || []).push(fn); };
  const tell = (name, x) => (heard[name] || []).forEach(fn => { try { fn(x); } catch (e) { console.error('SNYPD next: could not show ' + name, e); } });
  D.tell = tell; D.sb = sb;
  const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private window */ } return null; };
  D.keep = keep;

  /* ---------- our own server ---------- */
  D.token = async () => { const r = await sb.auth.getSession(), s = r && r.data && r.data.session; return s ? s.access_token : null; };
  D.call = async (path, body, method) => {
    const t = await D.token(); if (!t) throw new Error('not signed in');
    const o = { method: method || (body ? 'POST' : 'GET'), headers: { Authorization: 'Bearer ' + t } };
    if (body) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); }
    const r = await fetch(API + path, o); let j = null; try { j = await r.json(); } catch (e) { /* an answer without a body */ }
    return { ok: r.ok, status: r.status, body: j, retry: Number(r.headers.get('Retry-After')) || 0 };
  };

  /* ---------- who is this, and what do they pay for ---------- */
  D.planOf = (p, now) => {
    p = p || {}; const t = now || Date.now(), raw = low(p.subscription_plan), paid = PAID.includes(raw) && ALIVE.includes(low(p.sub_status)) && !!String(p.whop_product_id || '').trim(), key = paid ? raw : 'free';
    const start = when(p.free_trial_started_at), own = when(p.trial_ends_at), end = Number.isFinite(own) ? own : start + 7 * 864e5, bonusEnd = when(p.referral_bonus_until), passEnd = when(p.pass_expires_at);
    const trial = !paid && Number.isFinite(start) && end > t, bonus = !paid && bonusEnd > t;
    return Object.assign({}, PLAN[key], {
      key, paid, trial: trial || bonus, bonus: bonus && !trial, fresh: !paid && !Number.isFinite(start) && !bonus, over: !paid && Number.isFinite(start) && !trial && !bonus,
      until: Math.max(trial ? end : 0, bonus ? bonusEnd : 0), pass: key === 'solo' && passEnd > t, passUntil: passEnd || 0,
      prices: paid || trial || bonus,                                      /* the usual price on finds */
      market: key === 'pro' || key === 'elite' || trial || bonus,          /* checking any item on Prices */
      founding: p.is_founding_member === true ? p.founding_number || true : 0, manage: String(p.whop_manage_url || '')
    });
  };
  function take(data) {
    if (!data || !Array.isArray(data.searches) || !Array.isArray(data.claims)) throw new Error('the first answer is not complete');
    D.boot = data; D.plan = D.planOf(data.profile); const q = Array.isArray(data.quota) ? data.quota[0] : data.quota || {}, n = Number(q.quota_limit ?? q.plan_limit ?? q.filter_limit ?? q.max_filters ?? q.limit ?? q.max_active_filters);
    if (Number.isFinite(n) && n >= 0) D.plan.max = n;
    D.searches = data.searches.map(D.searchOf); data.claims.forEach(c => { if (c.listing_id != null) D.claimed.add(String(c.listing_id)); });
  }
  D.refresh = async () => { const b = await NET.twice(() => sb.rpc('dashboard_boot'), 8000); if (b.error) throw b.error; take(b.data); tell('account'); };
  /* false = not signed in, the page is on its way to the log-in screen */
  D.open = async () => {
    if (!sb) throw new Error('the sign-in library did not load');
    const { data, error } = await NET.within(sb.auth.getSession(), 15000); if (error) throw error; const u = data && data.session && data.session.user;
    if (!u) { location.replace(keep('snypd_last_email') ? '/login?reason=expired' : '/login'); return false; }
    D.uid = u.id; D.user = u; D.email = u.email || ''; D.joined = when(u.created_at) || 0; if (D.email) keep('snypd_last_email', D.email); D.paused = keep('snypd_manual_paused') === 'true';
    await D.refresh(); if (window.SNYPD_DASH && window.SNYPD_DASH.check(D.boot.dash)) return false; return true;
  };

  /* ---------- searches ---------- */
  D.sign = link => {
    try {
      const u = new URL(link), skip = ['page', 'per_page', 'order', 'time', 'search_id'];
      const l = [...u.searchParams].filter(([k, v]) => !skip.includes(k) && v).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0);
      return JSON.stringify([u.hostname.toLowerCase(), u.pathname.replace(/\/+$/, '') || '/', l]);
    } catch (e) { return null; }
  };
  const priceIn = v => { const n = Number(String(v || '').replace(',', '.')); return n > 0 && Number.isFinite(n) ? n : 0; };
  D.searchOf = r => {
    let u = null; try { u = new URL(r.vinted_url); } catch (e) { /* a broken link is shown as such */ } const q = u ? u.searchParams : new URLSearchParams();
    return { id: String(r.id), name: r.search_name || q.get('search_text') || 'Vinted search', words: q.get('search_text') || '', site: u ? u.hostname.toLowerCase().replace(/^www\./, '') : '', min: priceIn(q.get('price_from')), max: priceIn(q.get('price_to')),
      link: r.vinted_url || '', on: r.is_active === true, mode: r.push_mode === 'calm' || r.push_mode === 'cheap' ? r.push_mode : 'every', calm: Number(r.push_calm_minutes) || 15, all: r.show_all_results !== false, sig: D.sign(r.vinted_url), at: when(r.created_at) || 0, row: r };
  };
  const COLS = { name: 'search_name', link: 'vinted_url', on: 'is_active', all: 'show_all_results', mode: 'push_mode', calm: 'push_calm_minutes' };
  const toRow = v => { const o = {}; Object.keys(COLS).forEach(k => { if (v[k] !== undefined) o[COLS[k]] = v[k]; }); return o; };
  function changed(quick) { tell('searches'); if (D.running) { if (quick) beat(true); D.feed(); } }
  D.add = async v => {
    const r = await sb.from('user_searches').insert(Object.assign({ user_id: D.uid, is_active: true }, toRow(v))).select('*').single();
    if (r.error || !r.data) { console.error('SNYPD next: could not save a search', r.error); throw r.error || new Error('not saved'); }
    const s = D.searchOf(r.data); D.searches.unshift(s); changed(true); return s;
  };
  D.change = async (id, v) => {
    const r = await sb.from('user_searches').update(toRow(v)).eq('id', id).eq('user_id', D.uid).select('*');
    if (r.error || !r.data || r.data.length !== 1) { console.error('SNYPD next: could not change a search', r.error); throw r.error || new Error('not changed'); }
    const i = D.searches.findIndex(s => s.id === id), s = D.searchOf(r.data[0]); if (i >= 0) D.searches[i] = s; changed(v.link !== undefined || v.on !== undefined || v.all !== undefined); return s;
  };
  D.remove = async id => {
    const s = D.searches.find(x => x.id === id), r = await sb.from('user_searches').delete().eq('id', id).eq('user_id', D.uid).select('id');
    if (r.error || !r.data || r.data.length !== 1) { console.error('SNYPD next: could not delete a search', r.error); throw r.error || new Error('not deleted'); }
    D.searches = D.searches.filter(x => x.id !== id); changed(true); return s;
  };
  /* undo of a delete: the same search in its old place, with its old alert setting */
  D.restore = async s => {
    const o = { id: s.row.id, user_id: D.uid, created_at: s.row.created_at }; Object.values(COLS).forEach(c => { if (s.row[c] !== undefined && s.row[c] !== null) o[c] = s.row[c]; });
    const r = await sb.from('user_searches').insert(o).select('*').single(); if (r.error || !r.data) { console.error('SNYPD next: could not save a search again', r.error); throw r.error || new Error('not saved'); }
    D.searches.push(D.searchOf(r.data)); D.searches.sort((a, b) => b.at - a.at); changed(true);
  };

  /* ---------- finds ---------- */
  const amount = p => { const v = p && typeof p === 'object' ? p.amount : p; return v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) ? null : Number(v); };
  const picture = r => {
    const web = v => typeof v === 'string' && /^https:\/\//i.test(v) ? v : '', b = r.item_box || {}, at = (o, ...k) => k.reduce((a, x) => a == null ? a : a[x], o);
    return web(r.image_url) || web(at(r.photo, 'url')) || [['image_url'], ['photo', 'url'], ['photo', 'full_url'], ['photos', 0, 'url'], ['photos', 0, 'full_url'], ['images', 0, 'url'], ['image', 'url']].map(k => web(at(b, ...k))).find(Boolean) || '';
  };
  D.listing = r => {
    try { const u = new URL(r.url || '/items/' + r.listing_id, 'https://www.vinted.be'); if (u.protocol === 'https:' && !u.username && !u.password && !u.port && HOSTS.test(u.hostname) && /^\/items\/[0-9]+(?:-|$)/.test(u.pathname)) return u.href; } catch (e) { /* below */ }
    return 'https://www.vinted.be/items/' + encodeURIComponent(r.listing_id);
  };
  D.findOf = (r, by, first) => {
    const box = r.item_box || {}, c = box.snypd_filter_contract, sp = box.snypd_price, sl = box.snypd_seller, price = amount(r.price) ?? amount(r.total_item_price), src = r.price && typeof r.price === 'object' ? r.price : r.total_item_price || {};
    const ok = sp && Number.isInteger(sp.p) && sp.p >= 0 && sp.p <= 100 && Number.isInteger(sp.n) && sp.n >= 30, was = first && first.get(String(r.listing_id));
    const up = when(r.uploaded_at_ts) || Number(r.uploaded_ts) * 1000 || when(r.created_at) || Date.now();
    return { id: String(r.listing_id), s: c && c.version === 1 ? by.get(c.search) || '' : '', title: r.title || r.brand_title || 'Vinted listing', brand: r.brand_title || '', size: r.size_title || '', cond: r.status || '', price, cur: src.currency_code || src.currency || 'EUR',
      usual: ok && Number.isInteger(sp.m) && sp.m > 0 ? sp.m / 100 : null, p: ok ? sp.p : null, n: ok ? sp.n : 0, img: picture(r), at: up, found: when(r.created_at) || up, url: D.listing(r), gone: r.is_visible === false, was: was > price && price > 0 ? was : 0,
      seller: sl && Number.isSafeInteger(sl.i) && sl.i > 0 ? String(sl.i) : '', login: sl && typeof sl.l === 'string' ? sl.l : '', boosted: !!(r.promoted || r.content_source === 'search_promoted_items'), row: r };
  };
  let sigs = [], limit = PAGE, rpcOff = 0, loading = null, again = false;
  const wanted = () => [...new Set(D.searches.filter(s => s.on && s.sig).map(s => s.sig))].sort();
  async function viaRpc() {
    let d = {}; sigs = wanted();
    for (let i = 0; i < 2; i++) {
      const r = await sb.rpc('dashboard_feed', { p_searches: sigs, p_limit: limit }); if (r.error) throw r.error; d = r.data || {};
      const l = [...new Set((Array.isArray(d.hunts) ? d.hunts : []).map(D.sign).filter(Boolean))].sort(), same = l.length === sigs.length && l.every((x, k) => x === sigs[k]); sigs = l; if (same) break;
      /* a search was added, changed or paused on another device: read them again so names and lines are right */
      if (!i) { const s = await sb.from('user_searches').select('*').eq('user_id', D.uid).order('created_at', { ascending: false }); if (!s.error && s.data) { D.searches = s.data.map(D.searchOf); tell('searches'); } }
    }
    return { rows: Array.isArray(d.rows) ? d.rows : [], count: Number(d.count) || 0, first: Array.isArray(d.first_seen) ? d.first_seen : [], last: when(d.last_match_ts) || 0, newest: when(d.newest_fetched_at) || 0 };
  }
  async function viaRest() {
    const r = await sb.from('current_ads').select('listing_id,title,price,brand_title,size_title,url,status,content_source,item_box,image_url,photo,fetched_at,created_at,uploaded_ts,uploaded_at_ts,is_visible,promoted,total_item_price')
      .eq('user_id', D.uid).eq('item_box->snypd_filter_contract->>version', '1').gte('uploaded_at_ts', new Date(Date.now() - WINDOW).toISOString()).order('uploaded_at_ts', { ascending: false, nullsFirst: false }).limit(limit);
    if (r.error) throw r.error; const rows = r.data || []; return { rows, count: rows.length, first: [], last: 0, newest: rows.reduce((a, x) => Math.max(a, when(x.fetched_at) || 0), 0) };
  }
  const lost = e => !(e && e.code) && /Load failed|Failed to fetch|NetworkError/i.test(String((e && e.message) || e));
  async function pull() {
    let d = null, silent = null;
    /* no connection for a moment (a phone that wakes up): ask once more instead of taking the slow road for 10 minutes */
    for (let i = 0; i < 2 && !d && Date.now() >= rpcOff; i++) { try { d = await NET.within(viaRpc(), 10000); } catch (e) { silent = lost(e) ? e : null; if (silent) { if (!i) await sleep(1500); } else { rpcOff = Date.now() + 600000; console.error('SNYPD: dashboard_feed RPC failed, using the REST path for 10 min', e); } } }
    try { if (!d && silent) throw silent; if (!d) d = await NET.within(viaRest(), 15000); } catch (e) { console.error('SNYPD next: finds could not be read', e); D.down = 'us'; tell('state'); return null; }
    const by = new Map(D.searches.filter(s => s.on && s.sig).map(s => [s.sig, s.id])), first = new Map(d.first.map(x => [String(x.listing_id), amount(x.first_seen_price)])), cut = Date.now() - WINDOW;
    const finds = d.rows.map(r => D.findOf(r, by, first)).filter(f => f.s && f.at >= cut && !D.claimed.has(f.id) && !(f.seller && D.hidden.has(f.seller))).sort((a, b) => b.at - a.at || Number(b.id) - Number(a.id));
    judge(d.newest); const out = { finds, count: Math.max(d.count, finds.length), more: d.count > limit, last: d.last }; tell('finds', out); return out;
  }
  D.feed = () => { if (loading) { again = true; return loading; } loading = pull().finally(() => { loading = null; if (again) { again = false; D.feed(); } }); return loading; };
  D.more = () => { limit += PAGE; return D.feed(); };

  /* ---------- hidden sellers ---------- */
  function sellers(j) { if (!j || !Array.isArray(j.sellers)) return false; D.hidden.clear(); j.sellers.forEach(s => { if (s && typeof s.id === 'string' && /^[0-9]{1,18}$/.test(s.id)) D.hidden.set(s.id, typeof s.login === 'string' ? s.login : ''); }); tell('sellers'); return true; }
  D.loadSellers = async () => { try { const r = await D.call('/api/v1/blocked-sellers'); if (r.ok) sellers(r.body); } catch (e) { console.warn('SNYPD next: hidden sellers not loaded', e); } };
  D.hide = async (id, login) => { const r = await D.call('/api/v1/blocked-sellers', { seller_id: id, login: login || '' }); if (!r.ok || !sellers(r.body) || !D.hidden.has(id)) { console.error('SNYPD next: could not save a hidden seller', { status: r.status }); throw new Error('not hidden'); } };
  D.unhide = async id => { const r = await D.call('/api/v1/blocked-sellers/remove', { seller_id: id }); if (!r.ok || !sellers(r.body)) { console.error('SNYPD next: could not remove a hidden seller', { status: r.status }); throw new Error('still hidden'); } D.feed(); };

  /* ---------- the rhythm: a heartbeat keeps the checks going, a waiting request brings finds at once ---------- */
  let hbTimer = 0, feedTimer = 0, run = 0, misses = 0, beaten = false, knows = false, okAt = 0, noneSince = 0, seen = Date.now(), away = 0, tick = null, waitOn = false, lastPull = 0, owed = false;
  D.counts = null;
  function judge(newest) {
    let v = false; if (D.running) { if (knows) v = okAt ? Date.now() - okAt > STALE : noneSince > 0 && Date.now() - noneSince > STALE; else if (newest && beaten) v = Date.now() - newest > STALE; }
    const was = D.down; D.down = v ? 'vinted' : ''; if (was !== D.down) tell('state');
  }
  const cut = e => !!e && e.name === 'TypeError';   /* no answer at all: the connection, not a refusal */
  const checkIn = quick => NET.within(fetch(API + '/api/v1/heartbeat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(quick ? { user_id: D.uid, refresh: true } : { user_id: D.uid }) }), 8000);
  async function beat(quick) {
    const id = run;
    try {
      /* one lost request is a phone that wakes up or changes network: ask once more before it counts */
      let r; try { r = await checkIn(quick); } catch (e) { if (!cut(e) || !shown()) throw e; await sleep(1500); if (!D.running || id !== run) return; r = await checkIn(quick); }
      if (!r.ok) throw new Error('Heartbeat HTTP ' + r.status); misses = 0; owed = false; beaten = true; const j = await NET.within(r.json(), 8000).catch(() => null);
      D.waiting = (j && Array.isArray(j.waiting) ? j.waiting : []).filter(m => /^[a-z.]{2,6}$/.test(String(m))).map(m => 'vinted.' + m); knows = !!j && typeof j.searches === 'number';
      D.counts = knows && typeof j.answered === 'number' ? { searches: j.searches, answered: j.answered } : null;
      if (knows) { if (typeof j.last_ok === 'number' && typeof j.now === 'number') { okAt = Date.now() - Math.max(0, j.now - j.last_ok) * 1000; noneSince = 0; D.lastCheck = okAt; } else { okAt = 0; noneSince = j.searches > 0 ? noneSince || Date.now() : 0; } }
      judge(0); tell('beat', j);
    } catch (e) {
      if (cut(e) && !shown()) { owed = true; return; }   /* nobody looks: made up for as soon as the page is back on the screen */
      misses++; beaten = true; if (navigator.onLine !== false) console.error('SNYPD next: heartbeat failed', e); if (misses > 1) { D.down = 'us'; tell('state'); }
    }
  }
  /* saved -> checking -> first check done. "Done" only when the server counts one more search and Vinted answered for all */
  D.firstCheck = async (before, step) => {
    const t0 = Date.now(), id = run; while (D.running && id === run && Date.now() - t0 < 90000) {
      await new Promise(r => setTimeout(r, Date.now() - t0 < 20000 ? 2500 : 10000)); await beat(false); const c = D.counts;
      if (c && c.searches > before && c.answered === c.searches) { await D.feed(); return true; } if (step && Date.now() - t0 > 12000) step();
    } return false;
  };
  const sleep = ms => new Promise(r => setTimeout(r, ms)), shown = () => document.visibilityState === 'visible';
  async function wait() {
    if (waitOn) return; waitOn = true;
    try {
      while (D.running) {
        if (!shown()) { await sleep(2000); continue; } let pause = 0;
        try {
          const t = await D.token(); if (!t) pause = 60000; else {
            const asked = Date.now(), r = await fetch(API + '/api/v1/feed/wait?since=' + (tick || 0), { headers: { Authorization: 'Bearer ' + t } }), held = Date.now() - asked;
            if (!r.ok) pause = r.status === 404 ? 600000 : 60000; else {
              const j = await r.json(), first = tick === null; if (j && typeof j.tick === 'number' && j.tick > (tick || 0)) tick = j.tick; else if (first) tick = 0;
              if (j && j.changed === true && (!first || held >= 1000) && D.running && shown()) { const gap = 5000 - (Date.now() - lastPull); if (gap > 0) await sleep(gap); if (D.running && shown()) { lastPull = Date.now(); await D.feed(); } }
              pause = j && typeof j.retry === 'number' ? Math.max(5, Math.min(600, j.retry)) * 1000 : !j || j.changed !== true ? 250 : 0;
            }
          }
        } catch (e) { pause = 30000; } if (pause) await sleep(pause);
      }
    } finally { waitOn = false; }
  }
  async function start() {
    if (D.running || D.paused) return; D.running = true; const id = ++run; tell('state'); await Promise.race([beat(false), sleep(2500)]); /* the finds do not wait for a slow check-in */ if (!D.running || id !== run) return;
    hbTimer = setInterval(() => beat(false), 30000); await D.feed(); if (!D.running || id !== run) return; feedTimer = setInterval(() => { if (shown()) D.feed(); }, 20000); wait().catch(() => {});
  }
  function stop() { if (!D.running) return; D.running = false; run++; clearInterval(hbTimer); clearInterval(feedTimer); tell('state'); fetch(API + '/api/v1/stop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user_id: D.uid }), keepalive: true }).catch(() => {}); }
  D.setPaused = on => { D.paused = on; keep('snypd_manual_paused', on ? 'true' : 'false'); if (on) stop(); else { seen = Date.now(); start(); } tell('state'); };
  function active() { seen = Date.now(); if (!D.running && !D.paused && shown() && D.uid) start(); }
  D.begin = () => {
    ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'].forEach(n => addEventListener(n, active, { passive: true }));
    document.addEventListener('visibilitychange', () => { if (shown()) { away = 0; const was = D.running; active(); if (was) { if (owed) beat(false); D.feed(); } } else away = Date.now(); });
    addEventListener('pageshow', e => { if (e.persisted) { active(); D.feed(); } });
    setInterval(() => { if (D.paused || !D.running) return; const now = Date.now(); if (!shown() ? away && now - away >= IDLE : now - seen >= IDLE) stop(); }, 5000);
    addEventListener('beforeunload', () => { try { navigator.sendBeacon(API + '/api/v1/stop', new Blob([JSON.stringify({ user_id: D.uid })], { type: 'application/json' })); } catch (e) { /* closing anyway */ } });
    D.loadSellers(); if (shown() && !D.paused) return start(); return D.feed(); /* on hold: no checks, but the finds that are there */
  };
  window.SnypdDash = D;
})();
