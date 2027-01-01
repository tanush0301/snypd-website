/* Where finds go, and the choices on Profile (27 Dec 2026, website outreach/83 step 2): alerts on this device, Discord,
   quiet hours, statistics, product news, a plan that is about to end. Like data.js it shows nothing itself: the pages listen
   with SnypdDash.on('push' | 'discord' | 'prefs', fn) and write the words. The rules are those of dashboard.html: change
   both together until the old page is gone. Keep this file pure ASCII. */
(function () {
  'use strict';
  const D = window.SnypdDash, sb = D.sb, API = 'https://api.snypd.store', nav = navigator;

  /* ---------- what kind of device is this ---------- */
  const ios = () => /iPad|iPhone|iPod/.test(nav.userAgent) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
  /* Instagram, TikTok and the like open links in their own browser: no Home Screen on iPhone, no alerts on Android */
  const inApp = () => /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|GSA\/|LinkedInApp|Pinterest|Line\//.test(nav.userAgent);
  const installed = () => nav.standalone === true || !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  D.device = { ios, inApp, installed };
  /* a listing opens in the Vinted app only from a direct tap in the same window when SNYPD runs from the iPhone Home Screen */
  D.linkTarget = () => nav.standalone === true ? '_self' : '_blank';

  /* ---------- alerts on this device ----------
     pending | off | on | denied | ios-install | in-app | unsupported | unavailable | error. "on" is said only after the
     server confirmed this device for this account: a permission in the browser alone proves nothing.
     One lost request is a phone that wakes up or changes network. Every step is asked once more before it counts; that is
     safe, the server keeps one row per device. Lost again = nobody knows, so the state stays "pending" and nobody reads
     that alerts are off: it starts over after 30 s, and at once when the page or the connection is back. After three rounds
     the page says it did not work. An answer that refuses is final. */
  const P = D.push = { state: 'pending', why: '' }; let reg = null;
  function put(state, why) { P.state = state; P.why = why || ''; D.tell('push', P); return state; }
  const bytes = s => Uint8Array.from(atob((s + '='.repeat((4 - s.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const current = async () => { try { return reg ? await reg.pushManager.getSubscription() : null; } catch (e) { return null; } };
  /* The account's other devices, so nobody whose phone does get alerts reads that finds do not reach them. The server
     also answers an empty list when its own lookup fails, so an empty first answer is asked once more. */
  P.others = []; let twice = false;
  async function count(r) {
    const l = r && r.status === 200 && r.body && Array.isArray(r.body.devices) ? r.body.devices : null; if (!l) return;
    const sub = await current(), here = sub ? sub.endpoint : '';
    P.others = l.filter(d => d && (!here || d.endpoint !== here)).map(d => /iphone|ipad|android|mobile/i.test(d.user_agent || '') ? 'phone' : 'computer');
    if (!l.length && !twice) { twice = true; setTimeout(async () => { await ask(); if (P.others.length) D.tell('push', P); }, 4000); }
  }
  const NET = window.SNYPD_NET || { within: p => p }, LIMIT = 8000;   /* assets/time-limits.js: no answer is a lost connection */
  const lost = e => !!e && e.name === 'TypeError', shown = () => document.visibilityState === 'visible', ours = e => !lost(e) || (shown() && nav.onLine !== false);
  async function steady(make) {
    try { return await NET.within(make(), LIMIT); } catch (e) { if (!lost(e) || !shown()) throw e; await new Promise(r => setTimeout(r, 1500)); return NET.within(make(), LIMIT); }
  }
  let turn = 0, owed = false, rounds = 0, timer = 0, counted = false;
  function failed(e, text, state, why) {
    if (!lost(e)) { console.error(text, e); return put(state, why); }
    if (ours(e)) { rounds++; if (!counted) { counted = true; console.error(text, e); } }
    owed = true; clearTimeout(timer); if (rounds < 3) timer = setTimeout(again, 30000); return rounds < 3 ? put('pending', 'lost') : put(state, why);
  }
  function again() { if (!owed || !shown() || nav.onLine === false) return; owed = false; clearTimeout(timer); setUp(); }
  const status = () => steady(() => D.call('/api/v1/push/status'));
  async function ask() { try { await count(await status()); } catch (e) { if (ours(e)) console.error('SNYPD push: other devices not read', e); } }
  async function worker() { reg = await steady(() => nav.serviceWorker.register('/sw.js', { scope: '/' })); await NET.within(nav.serviceWorker.ready, LIMIT); }
  async function confirm(sub) {
    const j = sub.toJSON(), r = await steady(() => D.call('/api/v1/push/subscribe', { endpoint: j.endpoint, keys: j.keys, user_agent: nav.userAgent }));
    if (r.status !== 200) throw new Error('the server did not confirm this device (' + r.status + ')');
  }
  async function setUp() {
    /* a tap on "Turn on" takes over: what this round still finds out no longer counts */
    const id = ++turn, done = (s, w) => { if (id !== turn) return P.state; rounds = 0; return put(s, w); }, fail = (...a) => id === turn ? failed(...a) : P.state;
    if (ios() && !installed()) { await ask(); return done(inApp() ? 'in-app' : 'ios-install'); }
    if (!('serviceWorker' in nav) || !('PushManager' in window) || !('Notification' in window)) { if (ios()) console.error('SNYPD push: on the Home Screen but without alerts', { agent: nav.userAgent }); await ask(); return done(ios() ? 'unavailable' : inApp() ? 'in-app' : 'unsupported'); }
    try { await worker(); } catch (e) { return fail(e, 'SNYPD push: service worker registration failed', 'unavailable', 'worker'); }
    try { const r = await status(); await count(r); if (r.status !== 200 || !r.body || !r.body.ready) { console.error('SNYPD push: /push/status not ready', { status: r.status }); return done('unavailable', 'server'); } } catch (e) { return fail(e, 'SNYPD push: /push/status request failed', 'unavailable', 'server'); }
    if (Notification.permission === 'denied') return done('denied');
    const sub = await current(); if (!sub) return done('off');
    try { await confirm(sub); return done('on'); } catch (e) { return fail(e, 'SNYPD push: this device could not be confirmed', 'error', 'confirm'); }
  }
  const first = () => { document.addEventListener('visibilitychange', again); addEventListener('online', again); return setUp(); };
  let started = null; P.start = () => started || (started = first().catch(e => { console.error('SNYPD push: init failed', e); return put('error', 'start'); }));
  /* The browser's own question must be the first thing that waits: after a trip to the server the tap no longer counts.
     Answers the new state, or "dismissed" when the question was closed without an answer (nothing is blocked then). */
  P.on = async () => {
    const open = owed || P.why === 'lost'; if (!open && (!reg || !['off', 'on', 'denied', 'error'].includes(P.state))) return P.state;
    try {
      const ok = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
      if (ok === 'default') { put('off'); return 'dismissed'; } if (ok !== 'granted') return put('denied');
      turn++; owed = false; clearTimeout(timer); if (open) await worker();
      const key = await steady(async () => { const k = await fetch(API + '/api/v1/push/key'); if (k.status !== 200) throw new Error('alerts are not set up on the server'); return (await k.json()).key; });
      await confirm(await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) })); rounds = 0; put('on'); if (D.xpOnce) D.xpOnce('alerts_enabled', 10); return 'on';
    } catch (e) { console.error('SNYPD push: could not turn alerts on', e); owed = lost(e); return put('error', 'on'); }
  };
  P.off = async () => {
    try { const sub = await current(); if (sub) { const r = await D.call('/api/v1/push/unsubscribe', { endpoint: sub.endpoint }); if (r.status !== 200) throw new Error('not confirmed by the server'); await sub.unsubscribe(); } return put('off'); }
    catch (e) { console.error('SNYPD push: could not turn alerts off', e); throw e; }
  };
  /* shows that this device can display a message; it says nothing about our server */
  P.test = async (title, body) => {
    if (!reg || P.state !== 'on' || Notification.permission !== 'granted') return false;
    try { await reg.showNotification(title, { body, tag: 'snypd-device-test', data: { url: '/dashboard' } }); D.keep('snypd_push_tested', '1'); return true; } catch (e) { console.error('SNYPD push: the test could not be shown', e); return false; }
  };
  /* the browser may renew a device by itself; only the page can tell our server */
  if ('serviceWorker' in nav) nav.serviceWorker.addEventListener('message', e => { if (e.data && e.data.type === 'snypd-resubscribe' && 'Notification' in window && Notification.permission === 'granted') P.on(); });

  /* ---------- Discord: a private thread, joined with a 6-character code ---------- */
  const C = D.discord = { known: false, on: false, name: '' };
  C.load = async () => {
    const r = await sb.from('discord_links').select('discord_username,enabled').maybeSingle(); if (r.error) { console.error('SNYPD next: Discord state not loaded', r.error); return C.on; }
    C.known = true; C.on = !!r.data; C.name = r.data ? r.data.discord_username || 'Discord' : ''; D.tell('discord', C); return C.on;
  };
  const refuse = r => { const e = new Error('Discord answered ' + r.status); e.off = r.status === 503; return e; };
  C.code = async () => { const r = await D.call('/api/v1/discord/code', null, 'POST'); if (r.status !== 200 || !r.body || !r.body.code) throw refuse(r); return String(r.body.code); };
  C.login = async () => { const r = await D.call('/api/v1/discord/start', null, 'POST'), u = r.body && r.body.url; if (r.status !== 200 || typeof u !== 'string' || u.indexOf('https://discord.com/') !== 0) throw refuse(r); return u; };
  C.leave = async () => { const r = await D.call('/api/v1/discord/disconnect', null, 'POST'); if (r.status !== 200) throw refuse(r); C.on = false; C.name = ''; D.tell('discord', C); };
  /* waits while the code is on screen (it is valid for 10 minutes); open() says whether it still is */
  C.wait = async open => { const end = Date.now() + 600000; while (Date.now() < end) { await new Promise(r => setTimeout(r, 8000)); if (!open()) return false; if (document.visibilityState === 'visible' && await C.load()) return true; } return false; };

  /* ---------- quiet hours and statistics: columns people can read but not write, so saving goes through a function ---------- */
  const A = D.prefs = { known: false, quiet: false, tz: '', counted: true };
  const zone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } };
  A.load = async () => {
    const r = await sb.from('users').select('push_quiet_hours_start,push_quiet_tz,hunter_stats_opt_out').eq('id', D.uid).maybeSingle(); if (r.error) { console.error('SNYPD next: settings not loaded', r.error); return false; } const d = r.data || {};
    Object.assign(A, { known: true, quiet: d.push_quiet_hours_start !== null && d.push_quiet_hours_start !== undefined, tz: d.push_quiet_tz || zone(), counted: d.hunter_stats_opt_out !== true }); D.tell('prefs', A); return true;
  };
  A.setQuiet = async on => { const tz = zone(), r = await sb.rpc('set_push_quiet_hours', { p_on: on, p_tz: tz }); if (r.error) { console.error('SNYPD next: could not save quiet hours', r.error); throw r.error; } A.quiet = on; A.tz = tz; D.tell('prefs', A); };
  A.setCounted = async on => { const r = await sb.rpc('set_hunter_stats_opt_out', { p_out: !on }); if (r.error) { console.error('SNYPD next: could not save the statistics choice', r.error); throw r.error; } A.counted = on; D.tell('prefs', A); };

  /* Product news. The saved text is the proof of what someone agreed to: the page must show exactly these words next to
     the switch, and a new text needs a new version here, in dashboard.html, on the sign-up page and on /account. */
  A.NEWS = 'v2 2026-10-19: Product updates, Vinted tips and occasional offers';
  A.news = () => { const m = D.user && D.user.user_metadata; return !!m && m.marketing_opt_in === true; };
  A.newsAsked = () => { const m = D.user && D.user.user_metadata; return !!m && Object.prototype.hasOwnProperty.call(m, 'marketing_opt_in'); };
  /* true when nobody ever answered. The sign-in on this device can be older than an answer on another one, so the server is asked first; no answer = do not ask */
  A.mayAskNews = async () => { if (A.newsAsked()) return false; try { const r = await sb.auth.getUser(); if (r.error || !r.data || !r.data.user) return false; D.user = r.data.user; } catch (e) { return false; } return !A.newsAsked(); };
  A.setNews = async (on, from) => {
    const now = new Date().toISOString(), data = on ? { marketing_opt_in: true, marketing_opt_in_at: now, marketing_opt_in_source: from || 'dashboard_card', marketing_opt_in_text: A.NEWS } : { marketing_opt_in: false, marketing_opt_out_at: now, marketing_opt_in_source: from || 'dashboard_card' };
    const r = await sb.auth.updateUser({ data }); if (r.error) { console.error('SNYPD next: could not save the news choice', r.error); throw r.error; } if (r.data && r.data.user) D.user = r.data.user; D.tell('prefs', A);
  };

  /* ---------- a plan that is set to end: when, and undo it ---------- */
  D.ending = async () => {
    if (!D.plan || !D.plan.paid || D.plan.pass) return null;
    try { const r = await D.call('/api/v1/membership'), s = r.body; return r.ok && s && s.cancelling === true && D.PLAN[s.plan] && s.ends_at ? { plan: s.plan, at: Date.parse(s.ends_at), reason: s.reason || '' } : null; } catch (e) { console.warn('SNYPD next: plan end not loaded', e); return null; }
  };
  D.keepPlan = async () => { const r = await D.call('/api/v1/membership/keep', null, 'POST'); if (!r.ok || !r.body || r.body.ok !== true) { console.error('SNYPD next: could not keep the plan', { status: r.status }); throw new Error('not kept'); } };

  /* the language goes with the account, so another device starts in it too; a failure only keeps it on this device */
  D.setLang = async l => { try { await sb.auth.updateUser({ data: { ui_lang: l } }); } catch (e) { console.warn('SNYPD next: language not saved on the account', e); } };

  D.signOut = async () => { const r = await sb.auth.signOut(); if (r && r.error) throw r.error; D.keep('snypd_last_email', null); location.replace('/login'); };
})();
