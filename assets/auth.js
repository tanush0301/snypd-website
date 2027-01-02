/* SNYPD auth screen: /login, /signup, /reset-password.
   Implements the Claude Design component "SNYPDAuthScreen" (project
   a9271573-..., boards in "SNYPD Auth 1a States.dc.html"). Markup and inline
   styles are the design's own; the design's demo timers are replaced by the
   real Supabase calls. One view + status state machine drives everything:

     views:  login, signup, forgot, forgot-sent, verify, reset, reset-done,
             reset-expired
     status: idle, field-errors, wrong-password, not-confirmed, exists,
             exists-notice, loading, slow, network, expired, signed-in, resent
             (+ rate-limit, error: real Supabase outcomes the boards don't
             draw, shown in the same banner style)

   Google sign-in returns to /login, never straight to /dashboard: an OAuth
   error comes back in the URL, and the dashboard (no session -> /login) used
   to drop it silently. Here it is shown, and a real session is forwarded. */
(function () {
  'use strict';

  var script = document.currentScript;
  var PAGE = (script && script.getAttribute('data-page')) || 'login';
  var sb = window.SNYPD && window.SNYPD.supabase;
  var form = document.getElementById('au-form');
  if (!form) return;

  var PROD = /(^|\.)snypd\.store$/i.test(location.hostname);
  var SITE = PROD ? 'https://www.snypd.store' : location.origin;
  var RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PLAN_NAMES = { solo: 'Solo', pro: 'Pro', kickstart: 'Kickstart', elite: 'Elite', pass: 'HUNT PASS' };
  var PLAN_TERMS = {
    pass: '€3.99 once · 30 days · no automatic renewal',
    solo: '€5.99/month · renews monthly until you cancel',
    kickstart: '€14.99/month · renews monthly until you cancel',
    pro: '€24.99/month · renews monthly until you cancel',
    elite: '€34.99/month · renews monthly until you cancel'
  };
  var LAST_EMAIL_KEY = 'snypd_last_email';
  var VERIFY_EMAIL_KEY = 'snypd_verify_email';
  function pendingEmail(value) {
    try {
      if (value !== undefined) sessionStorage.setItem(VERIFY_EMAIL_KEY, value);
      return sessionStorage.getItem(VERIFY_EMAIL_KEY) || '';
    } catch (e) { return ''; }
  }
  var SLOW_MS = 8000, TIMEOUT_MS = 30000, COOLDOWN = 60;
  /* The sign-up line links /terms and /privacy. Those pages are drafted but
     not published yet (see CLAUDE.md, Session 27), so the line stays hidden
     until they are live. Flip to true in the same commit that publishes them. */
  var LEGAL_LIVE = true;

  var TITLES = {
    login: 'Log in to SNYPD', signup: 'Sign up free - SNYPD Vinted Monitor',
    forgot: 'Reset your password - SNYPD', 'forgot-sent': 'Check your inbox - SNYPD',
    verify: 'Check your email - SNYPD', reset: 'Set a new password - SNYPD',
    'reset-done': 'Password updated - SNYPD', 'reset-expired': 'Reset link expired - SNYPD'
  };

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function track(name, params) {
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {}
    /* window.fbq only exists after marketing consent (assets/consent.js). */
    try { if (name === 'sign_up' && window.fbq) window.fbq('track', 'CompleteRegistration'); } catch (e) {}
  }

  var signupEventsSent = {};
  function trackSignUp(user, method) {
    // A click or an empty SDK response is not an account creation. Keep account
    // identifiers inside this page only; never include them in analytics payloads.
    if (!user || typeof user.id !== 'string' || !user.id || signupEventsSent[user.id]) return;
    if (method === 'google') {
      var created = Date.parse(user.created_at || '');
      var signedIn = Date.parse(user.last_sign_in_at || '');
      // A returning account can log in again within the old 15-minute window.
      // Count only a first sign-in close to the server's creation timestamp.
      if (!created || !signedIn || Math.abs(signedIn - created) > 5000) return;
    }
    signupEventsSent[user.id] = true;
    track('sign_up', { method: method });
  }

  var qs = new URLSearchParams((window.SNYPD_AUTH_URL && window.SNYPD_AUTH_URL.search) || location.search);
  var hs = new URLSearchParams(((window.SNYPD_AUTH_URL && window.SNYPD_AUTH_URL.hash) || location.hash).replace(/^#/, ''));
  var plan = (qs.get('plan') || '').toLowerCase();
  // The existing dashboard flow consumes this choice after sign-in. Show the
  // same valid, recent choice when signup's "Log in" link drops the query.
  if (!PLAN_NAMES[plan] && PAGE === 'login') {
    try {
      var savedPlan = JSON.parse(lsGet('snypd_plan_intent') || 'null');
      if (savedPlan && PLAN_NAMES[savedPlan.plan] && Date.now() - Number(savedPlan.ts) >= 0
          && Date.now() - Number(savedPlan.ts) < 7 * 864e5) plan = savedPlan.plan;
    } catch (e) {}
  }

  /* A price-guide page's "alert me" button (/signup?hunt=<words>&max=<EUR>): kept for a
     day so the dashboard's first-hunt wizard opens with this search filled in
     (dashboard.html). Stored only because the visitor asked for exactly this search. */
  (function () {
    if (qs.has('site')) {
      // Explicit builder intent: preserve its marketplace and decimal bounds.
      // Reject the whole intent if the contract is unavailable or invalid.
      try {
        var intent = window.SNYPDSearch.fromParams(qs);
        intent.t = Date.now();
        lsSet('snypd_hunt_intent', JSON.stringify(intent));
      } catch (e) { try { localStorage.removeItem('snypd_hunt_intent'); } catch (ignored) {} }
      return;
    }
    var h = (qs.get('hunt') || '').trim().replace(/\s+/g, ' '), m = Number(qs.get('max'));
    if (h && h.length <= 80) lsSet('snypd_hunt_intent', JSON.stringify({ q: h, max: m > 0 ? Math.round(m) : 0, t: Date.now() }));
  })();

  var S = {
    view: PAGE === 'signup' ? 'signup' : PAGE === 'reset' ? 'reset' : 'login',
    status: 'idle', email: '', code: '', pw: '', pw2: '', show: false, errors: {},
    cooldown: 0, marketing: false, heard: '', errText: '', oauth: false, ready: PAGE !== 'reset'
  };

  /* "How did you find SNYPD?" on /signup (optional, 27 Oct 2026): AI assistants
     like Claude add no utm tag to their links, so this is the only way to count them.
     Saved as user_metadata.heard_from (the slug). */
  var HEARD = [['chatgpt', 'ChatGPT'], ['claude', 'Claude'], ['other_ai', 'Another AI assistant'], ['google', 'Google search'],
    ['tiktok', 'TikTok'], ['instagram', 'Instagram'], ['reddit', 'Reddit'], ['youtube', 'YouTube'], ['friend', 'A friend'], ['other', 'Somewhere else']];
  function heardOk(v) { return HEARD.some(function (h) { return h[0] === v; }) ? v : null; }

  /* ---------- validation (the design's own rules) ---------- */
  function validate(view, email, pw, pw2, code) {
    var e = {};
    if (view === 'login' || view === 'signup' || view === 'forgot' || view === 'verify') {
      var m = (email || '').trim();
      if (!m) e.email = 'Enter your email.';
      else if (!RE_EMAIL.test(m)) e.email = 'Enter a full email, like name@example.com.';
    }
    if (view === 'verify' && !/^\d{6,10}$/.test((code || '').replace(/\s/g, ''))) e.code = 'Enter the code from your latest confirmation email.';
    if (view === 'login' && !pw) e.pw = 'Enter your password.';
    if (view === 'signup' || view === 'reset') {
      if (!pw) e.pw = 'Choose a password (at least 6 characters).';
      else if (pw.length < 6) e.pw = 'At least 6 characters.';
    }
    if (view === 'reset' && !e.pw && pw2 !== pw) e.pw2 = "Passwords don't match.";
    return e;
  }

  /* ---------- Supabase error -> screen state ---------- */
  function classify(err) {
    if (!err) return null;
    var m = String(err.message || '').toLowerCase(), s = err.status, code = String(err.code || '');
    if (err.name === 'AuthRetryableFetchError' || /failed to fetch|load failed|networkerror|network request failed/.test(m)) return 'network';
    if (s === 429 || /rate_limit/.test(code) || /rate limit|too many/.test(m)) return 'rate-limit';
    if (code === 'invalid_credentials' || /invalid login credentials/.test(m)) return 'wrong-password';
    if (code === 'email_not_confirmed' || /email not confirmed/.test(m)) return 'not-confirmed';
    if (code === 'user_already_exists' || code === 'email_exists' || /already registered|already been registered|already exists/.test(m)) return 'exists';
    if (code === 'same_password' || /different from the old/.test(m)) return 'same-password';
    if (code === 'weak_password' || /password should|password is too/.test(m)) return 'weak-password';
    if (code === 'email_address_invalid' || /email address .*invalid|invalid email/.test(m)) return 'bad-email';
    if (err.name === 'AuthSessionMissingError' || /session missing|session_not_found/.test(m + code)) return 'no-session';
    return 'other';
  }

  /* Runs one auth request: loading -> slow after 8s -> network after 30s. */
  var slowT = null, reqId = 0;
  function run(promiseFn, onDone) {
    var id = ++reqId;
    S.errors = {}; S.status = 'loading'; render();
    clearTimeout(slowT);
    slowT = setTimeout(function () { if (id === reqId && S.status === 'loading') { S.status = 'slow'; render(); } }, SLOW_MS);
    var timer;
    var timeout = new Promise(function (res) { timer = setTimeout(function () { res({ error: { name: 'AuthRetryableFetchError', message: 'timeout' } }); }, TIMEOUT_MS); });
    var call;
    try { call = Promise.resolve(promiseFn()); } catch (e) { call = Promise.resolve({ error: e }); }
    Promise.race([call.catch(function (e) { return { error: e }; }), timeout]).then(function (r) {
      clearTimeout(timer); clearTimeout(slowT);
      if (id !== reqId) return;
      onDone(r || {});
    });
  }

  /* ---------- actions ---------- */
  function go(view, extra) {
    reqId++; clearTimeout(slowT); clearTimeout(redirectT);
    S.view = view; S.status = 'idle'; S.errors = {}; S.errText = '';
    if (extra) for (var k in extra) S[k] = extra[k];
    if (view === 'login' || view === 'signup') {
      var path = '/' + view;
      if (location.pathname !== path || location.search || location.hash) { try { history.replaceState(null, '', path); } catch (e) {} }
    }
    if (view === 'verify') {
      pendingEmail(S.email);
      try { history.replaceState(null, '', '/login?verify=1'); } catch (e) {}
    }
    render();
    window.scrollTo(0, 0); /* a new step starts at its heading */
  }

  var tick = null;
  function startCooldown() {
    S.cooldown = COOLDOWN;
    clearInterval(tick);
    tick = setInterval(function () {
      S.cooldown = Math.max(0, S.cooldown - 1);
      if (!S.cooldown) clearInterval(tick);
      render();
    }, 1000);
  }

  var redirectT = null;
  function toLoginExists() { go('login', { status: 'exists-notice', pw: '' }); focusField('pw'); }
  function openDashboard(email) {
    if (email) lsSet(LAST_EMAIL_KEY, email);
    S.view = 'login'; S.status = 'signed-in'; render();
    setTimeout(function () { location.replace('/dashboard'); }, 600);
  }

  /* Campaign tags (utm_*) from the address, e.g. from a Meta ad. Read from the URL
     only, never stored on the device; saved with the new account so sign-ups can be
     counted per ad (assets/consent.js keeps them on links between pages). */
  function campaignTags(src) {
    var out = {}, q = src || qs;
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
      var v = q.get(k);
      if (v && /^[A-Za-z0-9_.-]{1,60}$/.test(v)) out[k] = v;
    });
    return out;
  }

  /* Entry page (from=fr.bot-vinted, set by assets/consent.js on links to /signup,
     /login and /plans): the SNYPD page this visitor started on. Address only. */
  function entryPage(src) {
    var v = null;
    try { v = (src || qs).get('from'); } catch (e) {}
    return v && /^[a-z0-9.-]{1,80}$/.test(v) ? v : null;
  }

  function landingData(src) {
    var q = src || qs, ep = entryPage(q);
    // Versioned navigation chain, not a claim of a persisted browser session.
    if (!ep || !/^[a-z0-9-]+(\.[a-z0-9-]+)*$/.test(ep) || q.get('entry_basis') !== 'nav-v1') return {};
    var path = ep === 'home' ? '/' : '/' + ep.replace(/\./g, '/');
    if (/^\/(signup|login|reset-password|dashboard|account|admin|plans)(\/|$)/.test(path)) return {};
    return { landing_path: path, landing_path_basis: 'navigation_chain_v1' };
  }

  /* Whop partner code (a=<Whop username>) from a partner's link: from the address
     (assets/consent.js keeps it on links), else from this browser (snypd_aff, only
     stored with marketing consent, 30 days). Saved with the account so /plans can
     pass it to Whop's checkout after the email is confirmed, maybe in another tab. */
  function partnerCode() {
    var v = null;
    try { v = new URLSearchParams(location.search).get('a'); } catch (e) {}
    if (!v) {
      try { var s = JSON.parse(lsGet('snypd_aff') || 'null'); if (s && s.a && Date.now() - s.t < 30 * 864e5) v = s.a; } catch (e) {}
    }
    return v && /^[A-Za-z0-9_.-]{1,60}$/.test(v) ? v : null;
  }

  /* The item a price-guide page sent this visitor for (snypd_hunt_intent, set above),
     saved with the new account so sign-ups can be counted per price page. */
  function huntIntent() {
    try {
      var h = JSON.parse(lsGet('snypd_hunt_intent') || 'null');
      return h && typeof h.q === 'string' && Date.now() - Number(h.t) < 864e5 ? h.q.slice(0, 80) : null;
    } catch (e) { return null; }
  }
  /* The same stored search for the line on the sign-up page: [words, Vinted site, price bounds]. */
  function huntIntentParts() {
    try {
      var h = JSON.parse(lsGet('snypd_hunt_intent') || 'null');
      if (!h || typeof h.q !== 'string' || !h.q.trim() || !(Date.now() - Number(h.t) < 864e5)) return [];
      var parts = [h.q.trim().slice(0, 80)];
      if (typeof h.site === 'string' && /^vinted\.[a-z.]{2,6}$/.test(h.site)) parts.push(h.site);
      if (h.site && Number(h.min) > 0) parts.push('min ' + Number(h.min));
      if (Number(h.max) > 0) parts.push('max ' + Number(h.max));
      return parts;
    } catch (e) { return []; }
  }

  /* Referral code (migration 085): snypd_refer = {c, t} set by consent.js from ?ref=, read for 60 days;
     else a ?ref= on this page's own address (the Google return trip carries it, see google()). */
  function referralCode(qsArg) {
    var RE = /^[a-z2-9]{6}$/;
    try {
      var s = JSON.parse(lsGet('snypd_refer') || 'null');
      if (s && s.c && RE.test(s.c) && Date.now() - Number(s.t) < 60 * 864e5) return s.c;
    } catch (e) {}
    try {
      var v = String((qsArg || new URLSearchParams(location.search)).get('ref') || '').toLowerCase();
      if (RE.test(v)) return v;
    } catch (e) {}
    return null;
  }

  /* Placement that brought the referral (consent.js keeps it as snypd_refer.s from &src=), else src= on
     this page's address (Google return trip). Fixed list only; counted per placement in the admin metrics. */
  function referralSrc(qsArg) {
    var RE = /^(receipt|success|hub|trial|report|home|account|stock|announce|hunt|card)$/;
    try {
      var s = JSON.parse(lsGet('snypd_refer') || 'null');
      if (s && s.c && Date.now() - Number(s.t) < 60 * 864e5) return RE.test(String(s.s || '')) ? s.s : null;
    } catch (e) {}
    try {
      var v = String((qsArg || new URLSearchParams(location.search)).get('src') || '').toLowerCase();
      if (RE.test(v)) return v;
    } catch (e) {}
    return null;
  }

  function signupData() {
    var data = { marketing_opt_in: !!S.marketing };
    var tags = campaignTags();
    for (var k in tags) data[k] = tags[k];
    var aff = partnerCode();
    if (aff) data.whop_aff = aff;
    if (S.marketing) {
      data.marketing_opt_in_at = new Date().toISOString();
      data.marketing_opt_in_source = 'signup';
      // Same wording/version as the dashboard card and /account (19 Oct 2026).
      data.marketing_opt_in_text = 'v2 2026-10-19: Product updates, Vinted tips and occasional offers';
    }
    var hi = huntIntent();
    if (hi) data.entry_hunt = hi;
    var ep = entryPage();
    if (ep) data.entry_page = ep;
    var landing = landingData();
    for (var key in landing) data[key] = landing[key];
    if (heardOk(S.heard)) data.heard_from = S.heard;
    /* Outreach click code (?r=, snypd_ref, marketing consent): kept for DM attribution under its own name. */
    var oc = lsGet('snypd_ref');
    if (oc && /^[a-z2-9]{4,8}$/.test(oc)) data.outreach_code = oc;
    /* Referral code (?ref=, snypd_refer, 60 days): read by migration 085's referral_process(). */
    var rc = referralCode();
    if (rc) {
      data.ref_code = rc;
      var rs = referralSrc();
      if (rs) data.ref_src = rs;
    }
    try {
      var pi = JSON.parse(lsGet('snypd_plan_intent') || 'null');
      if (pi && pi.plan) data.plan_intent = pi.plan;
    } catch (e) {}
    return data;
  }

  function fail(kind, err) {
    if (kind === 'network' || kind === 'rate-limit') { S.status = kind; return; }
    S.status = 'error';
    S.errText = 'Something went wrong' + (err && err.message ? ': ' + err.message : '') + '. Try again.';
  }

  function submit() {
    if (S.status === 'loading' || S.status === 'slow' || S.oauth) return;
    var v = S.view, email = (S.email || '').trim();
    var errors = validate(v, S.email, S.pw, S.pw2, S.code);
    if (Object.keys(errors).length) {
      S.errors = errors; S.status = 'field-errors'; render();
      focusField(errors.email ? 'email' : errors.pw ? 'pw' : errors.code ? 'code' : 'pw2');
      return;
    }
    S.email = email;

    if (v === 'login') {
      run(function () { return sb.auth.signInWithPassword({ email: email, password: S.pw }); }, function (r) {
        if (!r.error && r.data && r.data.session) { track('login', { method: 'email' }); openDashboard(email); return; }
        var k = classify(r.error);
        if (k === 'wrong-password') { S.status = 'wrong-password'; S.pw = ''; render(); focusField('pw'); return; }
        if (k === 'not-confirmed') { go('verify', { pw: '', code: '', status: 'not-confirmed' }); return; }
        else if (k === 'bad-email') { S.status = 'field-errors'; S.errors = { email: 'Enter a full email, like name@example.com.' }; }
        else fail(k, r.error);
        render();
      });
    } else if (v === 'signup') {
      run(function () {
        return sb.auth.signUp({ email: email, password: S.pw, options: { emailRedirectTo: SITE + '/login', data: signupData() } });
      }, function (r) {
        if (!r.error) {
          var u = r.data && r.data.user;
          if (u && Array.isArray(u.identities) && u.identities.length === 0) { existsNow(); return; }
          if (r.data && r.data.session) { trackSignUp(u || r.data.session.user, 'email'); openDashboard(email); return; }
          trackSignUp(u, 'email');
          go('verify', { pw: '' }); startCooldown(); render();
          return;
        }
        var k = classify(r.error);
        if (k === 'exists') { existsNow(); return; }
        if (k === 'weak-password') { S.status = 'field-errors'; S.errors = { pw: r.error.message || 'Choose a stronger password.' }; render(); focusField('pw'); return; }
        if (k === 'bad-email') { S.status = 'field-errors'; S.errors = { email: 'Enter a full email, like name@example.com.' }; render(); focusField('email'); return; }
        fail(k, r.error); render();
      });
    } else if (v === 'verify') {
      var token = S.code.replace(/\s/g, '');
      pendingEmail(email);
      run(function () { return sb.auth.verifyOtp({ email: email, token: token, type: 'email' }); }, function (r) {
        var session = r.data && r.data.session, user = session && session.user;
        if (!r.error && user && user.email_confirmed_at && String(user.email || '').toLowerCase() === email.toLowerCase()) {
          S.code = ''; pendingEmail('');
          track('email_verified', { method: 'code' });
          openDashboard(user.email); return;
        }
        verificationFailed(r.error);
      });
    } else if (v === 'forgot') {
      run(function () { return sb.auth.resetPasswordForEmail(email, { redirectTo: SITE + '/reset-password' }); }, function (r) {
        var k = classify(r.error);
        /* Same screen whether or not the account exists; only a failure to
           send at all keeps the visitor here. */
        if (k === 'network' || k === 'rate-limit') { S.status = k; render(); return; }
        go('forgot-sent'); startCooldown(); render();
      });
    } else if (v === 'reset') {
      run(function () { return sb.auth.updateUser({ password: S.pw }); }, function (r) {
        if (!r.error) { go('reset-done', { pw: '', pw2: '' }); return; }
        var k = classify(r.error);
        if (k === 'same-password') { S.status = 'field-errors'; S.errors = { pw: 'Use a different password from your current one.' }; render(); focusField('pw'); return; }
        if (k === 'weak-password') { S.status = 'field-errors'; S.errors = { pw: r.error.message || 'Choose a stronger password.' }; render(); focusField('pw'); return; }
        if (k === 'no-session') { go('reset-expired'); return; }
        fail(k, r.error); render();
      });
    }
  }

  function existsNow() {
    S.status = 'exists'; render();
    clearTimeout(redirectT);
    redirectT = setTimeout(toLoginExists, 2500);
  }

  function verificationFailed(err) {
    var k = classify(err);
    S.status = k === 'network' || k === 'rate-limit' ? k : 'verification-error';
    S.code = ''; render();
  }

  function resendSignup() {
    if (S.cooldown > 0 || S.status === 'loading' || S.status === 'slow') return;
    var email = (S.email || '').trim();
    var errors = validate('forgot', email);
    if (Object.keys(errors).length) { S.errors = errors; S.status = 'field-errors'; render(); focusField('email'); return; }
    pendingEmail(email);
    run(function () { return sb.auth.resend({ type: 'signup', email: email, options: { emailRedirectTo: SITE + '/login' } }); }, function (r) {
      var k = classify(r.error);
      if (k === 'network' || k === 'rate-limit') S.status = k;
      else if (r.error) fail(k, r.error);
      else { S.status = 'resent'; S.code = ''; startCooldown(); }
      render();
    });
  }

  function resend() {
    if (S.cooldown > 0 || S.status === 'loading' || S.status === 'slow') return;
    if (S.view === 'verify') { resendSignup(); return; }
    var email = (S.email || '').trim();
    run(function () { return sb.auth.resetPasswordForEmail(email, { redirectTo: SITE + '/reset-password' }); }, function (r) {
      var k = classify(r.error);
      if (k === 'network' || k === 'rate-limit') S.status = k;
      else { S.status = 'resent'; startCooldown(); }
      render();
    });
  }

  function google() {
    if (S.status === 'loading' || S.status === 'slow' || S.oauth) return;
    S.oauth = true; S.errText = ''; if (S.status !== 'field-errors') S.status = 'idle'; render();
    track('login_start', { method: 'google' });
    /* Google can't carry account data, so campaign tags and the partner code ride
       on the return address and are saved on the new account back on /login. */
    var back = new URLSearchParams(campaignTags());
    var aff = partnerCode();
    if (aff) back.set('a', aff);
    var ep = entryPage();
    if (ep) back.set('from', ep);
    if (Object.keys(landingData()).length) back.set('entry_basis', 'nav-v1');
    if (heardOk(S.heard)) back.set('heard', S.heard);
    var rc = referralCode();
    if (rc) {
      back.set('ref', rc);
      var rsrc = referralSrc();
      if (rsrc) back.set('src', rsrc);
    }
    var backQs = back.toString();
    Promise.resolve().then(function () {
      return sb.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: SITE + '/login' + (backQs ? '?' + backQs : ''), queryParams: { prompt: 'select_account' } }
      });
    }).then(function (r) {
      if (r && r.error) throw r.error;
      /* The browser is now leaving for Google. If it doesn't (blocked
         navigation), give the button back after a while. */
      setTimeout(function () { S.oauth = false; render(); }, 8000);
    }).catch(function (err) {
      S.oauth = false;
      var k = classify(err);
      if (k === 'network') S.status = 'network';
      else { S.status = 'error'; S.errText = "Couldn't start Google sign-in. Try again, or use your email."; }
      render();
    });
  }

  /* ---------- banner (design copy, plus the two real outcomes it lacks) ---------- */
  function banner() {
    var st = S.status, v = S.view;
    if (st === 'network') return { tone: 'danger', text: "Couldn't reach SNYPD. Check your connection and try again." };
    if (st === 'rate-limit') return { tone: 'danger', text: 'Too many attempts in a short time. Wait a minute, then try again.' };
    if (st === 'error') return { tone: 'danger', text: S.errText };
    if (v === 'verify') {
      if (st === 'verification-error' || st === 'link-expired') return { tone: 'warn', text: 'That confirmation could not be completed. Use the code from your latest email, or request a new email below. Already confirmed? Go back to log in.' };
      if (st === 'not-confirmed') return { tone: 'info', text: 'Confirm your email to finish signing up. Enter your latest code below, or request a new email.' };
      if (st === 'resent') return { tone: 'ok', text: 'Confirmation email requested. Use only the latest email; earlier codes may no longer work.' };
    }
    if (v === 'login') {
      if (st === 'wrong-password') return { tone: 'danger', text: "That email and password don't match. Check both, or reset your password.", label: 'Reset password', act: 'forgot' };
      if (st === 'not-confirmed') return { tone: 'warn', text: 'Confirm your email first. We sent a link to ' + S.email + '.', label: 'Resend confirmation email', act: 'resend-confirm' };
      if (st === 'exists-notice') return { tone: 'info', text: 'You already have an account with ' + S.email + '. Log in below.', label: 'Forgot password?', act: 'forgot' };
      if (st === 'expired') return { tone: 'info', text: 'Your session expired. Log in to get back to your hunts.' };
      if (st === 'link-expired') return { tone: 'warn', text: 'That email link has expired or was already used. Log in below, and if your email still needs confirming we will offer a new link.' };
      if (st === 'signed-in') return { tone: 'ok', text: 'Signed in. Opening your dashboard…' };
    }
    if (v === 'signup' && st === 'exists') return { tone: 'info', text: 'This email already has an account. Taking you to log in…', label: 'Go now', act: 'exists-now' };
    if (st === 'resent') return { tone: 'ok', text: 'Sent again. It can take a minute to arrive.' };
    return null;
  }

  /* ---------- rendering: Comet style (27 Dec 2026), looks in assets/auth.css ---------- */
  var ID = 'au';
  var GOOGLE_SVG = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.150 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path></svg>';

  function attr(name, on) { return on ? ' ' + name : ''; }

  function bannerHTML(b) {
    if (!b) return '';
    var action = b.act ? '<button type="button" class="lk" data-act="' + b.act + '">' + esc(b.label) + '</button>' : '';
    return '<div role="' + (b.tone === 'danger' || b.tone === 'warn' ? 'alert' : 'status') + '" class="say' + (b.tone === 'danger' ? ' bad' : '') + '"><span>' + esc(b.text) + '</span>' + action + '</div>';
  }

  function errSpan(id, text) { return '<span id="' + id + '" class="au-err">' + esc(text) + '</span>'; }

  /* one field: label (and hint or link) above, the box, the error below */
  function field(key, name, label, type, more, right, inside, err, cls) {
    var id = ID + '-' + key;
    return '<div class="au-fbox"><div class="row"><label for="' + id + '">' + label + '</label>' + (right || '') + '</div>' +
      '<div class="inp' + (cls ? ' ' + cls : '') + (err ? ' bad' : '') + '"><input id="' + id + '" name="' + name + '" type="' + type + '" ' + more + attr('readonly', S.status === 'loading' || S.status === 'slow') + ' aria-invalid="' + (err ? 'true' : 'false') + '">' + (inside || '') + '</div>' +
      (err ? errSpan(id + 'e', err) : '') + '</div>';
  }

  function tpl() {
    var v = S.view, st = S.status, er = S.errors || {}, out = [];
    var busy = st === 'loading' || st === 'slow', lock = busy || S.oauth;
    var isLogin = v === 'login', isSignup = v === 'signup';
    /* Phones: two big buttons first, so both ways in sit above the cookie bar. The fields open on a tap. */
    var choice = isSignup && !IN_APP && window.innerWidth < 600 && !S.mail && !S.email && !busy && !Object.keys(er).length;
    var known = v === 'verify' && RE_EMAIL.test((S.email || '').trim()) && !er.email;

    if (isLogin) out.push('<h1>Log in</h1>');
    if (isSignup) out.push('<h1>Start watching in a minute</h1><p class="sub">Free for 3 days. No card.</p>');
    if (v === 'forgot') out.push('<h1>Reset your password</h1><p class="sub">Enter your account email. We\'ll send a link to set a new password.</p>');
    if (v === 'forgot-sent') out.push('<h1>Check your inbox</h1><p class="sub">If an account exists for <b>' + esc(S.email) + '</b>, we\'ve sent a password reset link.</p>');
    if (v === 'verify') out.push('<h1>Enter the code from your email</h1><p class="sub">' + (known ? '<span>We sent it to <b>' + esc(S.email) + '</b></span>' : '') + '<span>It can take a minute, and sometimes it lands in spam.</span></p>');
    if (v === 'reset') out.push('<h1>Choose a new password</h1>');
    if (v === 'reset-done') out.push('<h1>Password saved</h1><p class="sub">You\'re signed in with your new password.</p><a href="/dashboard" class="btn">Open my dashboard</a>');
    if (v === 'reset-expired') out.push('<h1>This link no longer works</h1><p class="sub">Reset links work once and expire after a while. Send yourself a new one.</p><button type="button" data-act="forgot" class="btn">Send a new link</button>');

    if ((isSignup || isLogin || v === 'verify') && PLAN_NAMES[plan]) {
      out.push('<div data-selected-offer class="offer"><b>' + (plan === 'pass' ? 'Hunt Pass' : PLAN_NAMES[plan]) + '</b><span>' + PLAN_TERMS[plan] + '</span><small>Account first, then your hunt and secure checkout. Creating your account does not take a payment.</small></div>');
    }

    out.push(bannerHTML(banner()));

    /* Instagram/Facebook/TikTok open links in their own in-app browser, and Google
       refuses sign-in there (disallowed_useragent), so there only the email form is offered. */
    if ((isLogin || isSignup) && IN_APP) {
      out.push('<div role="note" class="say">You opened this inside another app, where Google sign-in does not work. Use your email here, or open this page in your browser.</div>');
    } else if (isLogin || isSignup) {
      out.push('<button type="button" data-act="google" class="btn w"' + attr('disabled', lock) + '>' + GOOGLE_SVG + '<span>Continue with Google</span></button>');
      out.push(choice ? '<button type="button" data-act="mail" class="btn q">Continue with email</button>' : '<div class="or"><span>or with email</span></div>');
    }

    if ((isLogin || isSignup || v === 'forgot' || v === 'verify') && !choice && !known) {
      out.push(field('em', 'email', 'Email', 'email', 'autocomplete="email" autocapitalize="none" spellcheck="false" inputmode="email" data-f="email" aria-describedby="' + ID + '-eme"', '', '', er.email));
    }
    if (v === 'verify') {
      out.push(field('code', 'code', 'Code', 'text', 'inputmode="numeric" autocomplete="one-time-code" autocapitalize="none" spellcheck="false" maxlength="20" data-f="code" aria-describedby="' + ID + '-codee"', '', '', er.code, 'code'));
    }
    if ((isLogin || isSignup || v === 'reset') && !choice) {
      var hint = isSignup || v === 'reset';
      var described = [er.pw ? ID + '-pwe' : '', hint ? ID + '-pwh' : ''].filter(Boolean).join(' ');
      out.push(field('pw', 'password', v === 'reset' ? 'New password' : 'Password', S.show ? 'text' : 'password',
        'autocomplete="' + (isLogin ? 'current-password' : 'new-password') + '"' + (isLogin ? '' : ' minlength="6"') + ' data-f="pw"' + (described ? ' aria-describedby="' + described + '"' : ''),
        isLogin ? '<button type="button" data-act="forgot" class="lk">Forgot password?</button>' : '<span id="' + ID + '-pwh" class="hint">At least 6 characters</span>',
        '<button type="button" data-act="toggle-pw" class="show" aria-label="' + (S.show ? 'Hide password' : 'Show password') + '" aria-pressed="' + (S.show ? 'true' : 'false') + '" aria-controls="' + ID + '-pw">' + (S.show ? 'Hide' : 'Show') + '</button>', er.pw));
    }
    if (v === 'reset') {
      out.push(field('pw2', 'password2', 'Once more', S.show ? 'text' : 'password', 'autocomplete="new-password" minlength="6" data-f="pw2" aria-describedby="' + ID + '-pw2e"', '', '', er.pw2));
    }

    if ((isLogin || isSignup || v === 'forgot' || v === 'reset' || v === 'verify') && !choice) {
      var labels = { verify: ['Confirm', 'Checking\u2026'], login: ['Log in', 'Logging in\u2026'], signup: ['Create account', 'Creating account\u2026'], forgot: ['Send the link', 'Sending\u2026'], reset: ['Save password', 'Saving\u2026'] }[v];
      out.push('<button type="submit" class="btn"' + attr('disabled', lock) + ' aria-busy="' + (busy ? 'true' : 'false') + '">' + (busy ? labels[1] : labels[0]) + '</button>' +
        (st === 'slow' ? '<p role="status" class="small">Still working. Your connection looks slow; keep this tab open.</p>' : ''));
    }

    if (isSignup) {
      out.push('<label class="chk"><input type="checkbox" name="marketing" data-f="marketing"' + attr('checked', S.marketing) + attr('disabled', busy) + '><span>Email me product updates, Vinted tips and occasional offers.</span></label>');
      out.push('<p class="small">' + (LEGAL_LIVE ? '<span>By creating an account you agree to the <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.</span> ' : '') + '<span>SNYPD never asks for your Vinted password.</span></p>');
    }

    if (v === 'forgot-sent' || v === 'verify') {
      var cd = S.cooldown;
      if (/@(gmail|googlemail)\.com$/i.test((S.email || '').trim())) out.push('<a href="https://mail.google.com/" target="_blank" rel="noopener" class="btn q">Open Gmail</a>');
      if (v === 'forgot-sent') out.push('<p class="small">Nothing yet? Check spam or Promotions. It can take a minute.</p>');
      out.push('<div class="foot2"><button type="button" class="lk" data-act="resend"' + attr('disabled', cd > 0 || busy) + '>' + (cd > 0 ? 'Send again in ' + cd + ' s' : busy ? 'Sending\u2026' : 'Send it again') + '</button>' +
        (v === 'verify' ? '<button type="button" class="lk" data-act="signup">Use another email</button>' : '') + '<button type="button" class="lk" data-act="login">Back to log in</button></div>');
    }
    if (v === 'forgot') out.push('<div class="foot2"><button type="button" class="lk" data-act="login">Back to log in</button></div>');

    if (isLogin) out.push('<div class="foot2"><p>No account? <a class="lk" href="/signup">Create one free</a></p></div>');
    if (isSignup) out.push('<div class="foot2"><p>Already have an account? <a class="lk" href="/login">Log in</a></p><p>Questions first? <a class="lk" href="https://discord.gg/gjKD4auXhK" target="_blank" rel="noopener">Ask in the SNYPD Discord</a></p></div>');
    return out.join('');
  }

  /* the line of light beside or above the form (assets/auth-line.js) */
  function line() {
    if (window.SNYPD_LINE) window.SNYPD_LINE({ view: S.view, hunt: huntIntentParts(), email: RE_EMAIL.test((S.email || '').trim()), pw: (S.pw || '').length, code: (S.code || '').trim().length, done: S.status === 'signed-in' });
  }

  function fieldEl(f) { return document.getElementById(ID + (f === 'email' ? '-em' : f === 'pw' ? '-pw' : f === 'code' ? '-code' : '-pw2')); }
  function focusField(f) { setTimeout(function () { var el = fieldEl(f); if (el) { try { el.focus(); } catch (e) {} } }, 0); }

  var IN_APP = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Snapchat/i.test(navigator.userAgent || '');

  function render() {
    if (!S.ready) { form.innerHTML = ''; return; }
    var a = document.activeElement, inForm = a && form.contains(a), ss = null, se = null;
    var fid = inForm && a.id ? a.id : null, fact = inForm && !fid ? a.getAttribute('data-act') : null;
    if (fid) { try { ss = a.selectionStart; se = a.selectionEnd; } catch (e) {} }
    var busy = S.status === 'loading' || S.status === 'slow';
    form.setAttribute('aria-busy', busy ? 'true' : 'false');
    form.innerHTML = tpl();
    ['email', 'pw', 'pw2', 'code'].forEach(function (f) { var el = fieldEl(f); if (el) el.value = S[f] || ''; });
    if (fid) {
      var el = document.getElementById(fid);
      if (el) { try { el.focus({ preventScroll: true }); if (ss != null) el.setSelectionRange(ss, se); } catch (e) {} }
    } else if (fact) {
      var btn = form.querySelector('[data-act="' + fact + '"]');
      if (btn && !btn.disabled) { try { btn.focus({ preventScroll: true }); } catch (e) {} }
    }
    document.title = TITLES[S.view] || document.title;
    line();
  }

  /* As-you-type re-check after a failed submit, without rebuilding the
     inputs (a rebuild while typing can drop the phone keyboard). */
  function recheck() {
    var errors = validate(S.view, S.email, S.pw, S.pw2, S.code);
    S.errors = errors;
    [['email', '-eme'], ['pw', '-pwe'], ['pw2', '-pw2e'], ['code', '-codee']].forEach(function (p) {
      var el = fieldEl(p[0]); if (!el) return;
      var msg = errors[p[0]], box = el.closest('.au-fbox'), span = box && box.querySelector('.au-err');
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      var wrap = el.closest('.inp'); if (wrap) wrap.classList.toggle('bad', !!msg);
      if (msg && !span && box) box.insertAdjacentHTML('beforeend', errSpan(ID + p[1], msg));
      else if (msg && span) span.textContent = msg;
      else if (!msg && span) span.parentNode.removeChild(span);
      if (p[0] === 'pw') {
        var d = [msg ? ID + '-pwe' : '', (S.view === 'signup' || S.view === 'reset') ? ID + '-pwh' : ''].filter(Boolean).join(' ');
        if (d) el.setAttribute('aria-describedby', d); else el.removeAttribute('aria-describedby');
      }
    });
    if (!Object.keys(errors).length) S.status = 'idle';
  }

  /* ---------- events ---------- */
  form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
  form.addEventListener('input', function (e) {
    var f = e.target.getAttribute('data-f');
    if (!f || f === 'marketing' || f === 'heard') return;
    S[f] = e.target.value;
    if (S.view === 'verify' && f === 'email') {
      S.code = ''; var codeField = fieldEl('code'); if (codeField) codeField.value = '';
      pendingEmail(S.email.trim());
    }
    if (S.status === 'field-errors') recheck();
    line();
  });
  form.addEventListener('change', function (e) {
    if (e.target.getAttribute('data-f') === 'marketing') S.marketing = e.target.checked;
    if (e.target.getAttribute('data-f') === 'heard') { S.heard = heardOk(e.target.value) || ''; e.target.style.color = S.heard ? 'var(--text-primary)' : 'var(--text-muted)'; }
  });
  form.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    var act = b.getAttribute('data-act');
    if (act === 'google') google();
    else if (act === 'mail') { S.mail = true; render(); var em = fieldEl('email'); if (em) { em.focus(); em.closest('.au-fbox').scrollIntoView({ block: 'start' }); } } /* at once: an iPhone opens the keyboard only inside the tap */
    else if (act === 'toggle-pw') { S.show = !S.show; render(); }
    else if (act === 'forgot') go('forgot', { pw: '', pw2: '' });
    else if (act === 'login') go('login', { code: '', pw: '' });
    else if (act === 'signup') go('signup', { pw: '' });
    else if (act === 'resend') resend();
    else if (act === 'resend-confirm') go('verify', { pw: '', code: '' });
    else if (act === 'exists-now') { clearTimeout(redirectT); toLoginExists(); }
  });

  /* ---------- right panel: live listings figure, same source as the homepage ---------- */
  (function () {
    var num = document.getElementById('au-listings'), asof = document.getElementById('au-asof');
    if (!num || !asof || !sb) return;
    var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    try {
      sb.from('public_stats').select('value, as_of').eq('key', 'listings_matched').maybeSingle().then(function (res) {
        var row = res && res.data, when = row && new Date(row.as_of);
        if (!row || typeof row.value !== 'number' || row.value <= 0 || !when || isNaN(when.getTime())) return;
        num.textContent = String(row.value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        asof.textContent = 'As of ' + when.getUTCDate() + ' ' + MONTHS[when.getUTCMonth()] + ' ' + when.getUTCFullYear();
      }, function () {});
    } catch (e) {}
  })();

  /* ---------- boot ---------- */
  function urlError() {
    var err = hs.get('error') || qs.get('error');
    if (!err) return null;
    return { code: hs.get('error_code') || qs.get('error_code') || err, text: hs.get('error_description') || qs.get('error_description') || err };
  }
  function cleanUrl(keep) {
    try { history.replaceState(null, '', location.pathname + (keep || '')); } catch (e) {}
  }

  if (!sb) {
    S.ready = true; S.status = 'network'; render();
    return;
  }

  var uErr = urlError();

  if (PAGE === 'reset') {
    (async function () {
      var ok = false;
      if (!uErr) {
        try {
          var code = qs.get('code'), th = qs.get('token_hash');
          if (code) { var x = await sb.auth.exchangeCodeForSession(code); ok = !x.error; }
          else if (th) { var y = await sb.auth.verifyOtp({ token_hash: th, type: 'recovery' }); ok = !y.error; }
          if (!ok) { var s = await sb.auth.getSession(); ok = !!(s.data && s.data.session); }
        } catch (e) { ok = false; }
      }
      cleanUrl();
      S.ready = true; S.view = ok ? 'reset' : 'reset-expired';
      render();
    })();
    return;
  }

  // A verification intent must never fall back to an unrelated cached session.
  if (qs.get('verify') === '1' && !uErr && !qs.get('token_hash')) {
    go('verify', { email: pendingEmail(), ready: true });
    return;
  }
  S.ready = false; render();
  /* The search somebody brought along stands on the page before the page is shown for the first time:
     the search box of the homepage glides to this place (assets/auth.css, view transition "hunt"). */
  if (PAGE === 'signup' && huntIntentParts().length) line();

  (async function () {
    if (uErr) {
      cleanUrl(plan && PLAN_NAMES[plan] ? '?plan=' + plan : '');
      S.ready = true;
      if (/otp_expired|expired|token.*not.*found|invalid.*link/i.test(uErr.code + ' ' + uErr.text)) {
        go('verify', { email: pendingEmail(), code: '', status: 'link-expired' }); return;
      }
      if (S.view !== 'login') go('login');
      if (uErr.code === 'access_denied' && !/expired/i.test(uErr.text)) {
        S.status = 'error'; S.errText = 'Google sign-in was cancelled. Try again, or use your email.';
      } else {
        S.status = 'error'; S.errText = "Sign-in didn't complete (" + uErr.text.replace(/\+/g, ' ') + '). Try again, or use your email.';
      }
      render();
      return;
    }
    var th = qs.get('token_hash'), type = qs.get('type');
    var sess = null;
    if (th) {
      var result;
      try {
        if (!/^(email|signup|magiclink)$/.test(type || '')) throw new Error('Unsupported confirmation type');
        result = await sb.auth.verifyOtp({ token_hash: th, type: type });
      } catch (e) { result = { error: e }; }
      cleanUrl();
      sess = result.data && result.data.session;
      if (result.error || !sess || !sess.user || !sess.user.email_confirmed_at) {
        go('verify', { email: pendingEmail(), ready: true }); verificationFailed(result.error); return;
      }
      pendingEmail('');
    }
    var oauthReturn = /access_token/.test(hs.toString());
    if (!th) {
      try {
        var r = await sb.auth.getSession();
        if (r.error) throw r.error;
        sess = r.data && r.data.session;
      } catch (e) { S.ready = true; fail(classify(e), e); render(); cleanUrl(); return; }
    }
    S.ready = true; render();
    if (location.hash && /access_token|refresh_token/.test(location.hash)) cleanUrl();
    if (sess && sess.user) {
      /* Google sign-ups come back here from Google; count a brand-new account as a sign-up
         (email sign-ups are counted in signup()). */
      var created = Date.parse(sess.user.created_at || '');
      var firstSignIn = Date.parse(sess.user.last_sign_in_at || '');
      if (oauthReturn && created && firstSignIn && Math.abs(firstSignIn - created) <= 5000 && Date.now() - created < 15 * 60 * 1000) {
        trackSignUp(sess.user, 'google');
        /* Tags from the return address set in google(): same fields as an email sign-up. */
        var md = sess.user.user_metadata || {}, add = md.utm_source ? {} : campaignTags(qs), retAff = qs.get('a');
        var hi = huntIntent();
        if (hi && !md.entry_hunt) add.entry_hunt = hi;
        var retEp = entryPage(qs);
        if (retEp && !md.entry_page) add.entry_page = retEp;
        var landing = landingData(qs);
        if (!md.landing_path) for (var key in landing) add[key] = landing[key];
        var retHeard = heardOk(qs.get('heard'));
        if (retHeard && !md.heard_from) add.heard_from = retHeard;
        if (retAff && /^[A-Za-z0-9_.-]{1,60}$/.test(retAff) && !md.whop_aff) add.whop_aff = retAff;
        /* Referral code (085): from snypd_refer, else the ref= that rode on the return address (google()).
           The placement tag (ref_src) is saved only together with a new ref_code. */
        var retRef = referralCode(qs);
        if (retRef && !md.ref_code) {
          add.ref_code = retRef;
          var retSrc = referralSrc(qs);
          if (retSrc && !md.ref_src) add.ref_src = retSrc;
        }
        if (Object.keys(add).length) { try { await sb.auth.updateUser({ data: add }); } catch (e) {} }
      }
      if (PAGE === 'signup') { if (sess.user.email) lsSet(LAST_EMAIL_KEY, sess.user.email); location.replace('/dashboard'); return; }
      openDashboard(sess.user.email || '');
      return;
    }
    /* Homepage "Continue with Google" (/signup?with=google): start Google at once for a signed-out visitor.
       Once per browser tab, so the Back button from Google shows the form instead of looping. Never inside
       an in-app browser: Google refuses sign-in there and the form explains it. */
    if (PAGE === 'signup' && qs.get('with') === 'google' && !IN_APP) {
      var gAuto = false;
      try { gAuto = sessionStorage.getItem('snypd_g_auto') === '1'; sessionStorage.setItem('snypd_g_auto', '1'); } catch (e) { gAuto = true; }
      if (!gAuto) { google(); return; }
    }
    if (PAGE === 'login' && qs.get('reason') === 'expired') {
      S.email = lsGet(LAST_EMAIL_KEY) || '';
      S.status = 'expired'; render();
      if (S.email) focusField('pw');
    }
  })();

  /* A request that timed out on our side can still land; follow it. */
  try {
    sb.auth.onAuthStateChange(function (event, session) {
      if (event === 'SIGNED_IN' && session && PAGE !== 'reset' && S.view === 'login' && S.status !== 'signed-in' && (S.status === 'network' || S.status === 'loading' || S.status === 'slow')) {
        openDashboard(session.user && session.user.email);
      }
    });
  } catch (e) {}
})();
