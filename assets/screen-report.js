/* Screen faults (27 Dec 2026). Until now an error on someone's screen stayed in their own browser and nobody saw it.
   This page tells our server three things per visit: it opened, how long until the finds were drawn, and which of our
   own fixed error texts came up. Never sent: account, email, search words, links, listing numbers. The sign-in is used
   only so that strangers cannot send reports. At most 4 small requests per visit; a failed one is dropped in silence.
   Loaded first, so faults in the other scripts are seen too. Keep this file pure ASCII. */
(function () {
  'use strict';
  if (window.SNYPD_SCREEN) return;
  var API = 'https://api.snypd.store/api/v1/screen-report';
  var PAGE = /^\/dashboard-next(\.html)?$/.test(location.pathname) ? 'dashboard-next' : 'dashboard';
  var MAX_SENDS = 4, MAX_KINDS = 8, GAP = 20000, LATE = 15000;
  var faults = {}, kinds = 0, sends = 0, lastSend = 0, timer = 0, told = false, bad = false, drawn = null, away = document.hidden, busy = false;
  var real = window.console && console.error;

  function clean(x) {
    return String(x == null ? '' : x).slice(0, 600)
      .replace(/https?:\/\/\S+/g, '<link>').replace(/\S+@\S+/g, '<mail>').replace(/"[^"]*"?/g, '<text>')
      .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi, '<id>').replace(/\d{3,}/g, '<n>')
      .replace(/[^\x20-\x7e]/g, '?').replace(/\s+/g, ' ').trim().slice(0, 120);
  }
  function codeOf(e) {
    var c = e && typeof e === 'object' ? (e.code || (e.name && e.name !== 'Error' ? e.name : '') || e.status || '') : '';
    return String(c).replace(/[^A-Za-z0-9_]/g, '').slice(0, 24);
  }
  function token() {
    try {
      var k = Object.keys(localStorage).filter(function (x) { return x.indexOf('sb-') === 0 && /-auth-token$/.test(x); })[0];
      var s = k && JSON.parse(localStorage.getItem(k) || 'null');
      return (s && s.access_token) || null;
    } catch (e) { return null; }
  }
  function note(what, code) {
    what = clean(what); if (!what) return;
    var k = what + '|' + (code || '');
    if (faults[k]) { faults[k].n++; }
    else { if (kinds >= MAX_KINDS) return; kinds++; faults[k] = { w: what, c: code || '', n: 1 }; }
    plan();
  }
  function plan() {
    if (timer || sends >= MAX_SENDS) return;
    timer = setTimeout(function () { timer = 0; send(); }, told ? Math.max(1000, GAP - (Date.now() - lastSend)) : LATE);
  }
  function send() {
    var list = Object.keys(faults).map(function (k) { return faults[k]; });
    if (sends >= MAX_SENDS || (told && !list.length)) return;
    var t = token(); if (!t) return;
    var body = { page: PAGE, open: !told, faults: list };
    if (!told && drawn != null && !away) body.drawn = drawn;
    if (list.length && !bad) { body.first = true; bad = true; }
    told = true; faults = {}; kinds = 0; sends++; lastSend = Date.now();
    if (timer) { clearTimeout(timer); timer = 0; }
    try {
      fetch(API, { method: 'POST', keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) })
        .then(function () {}, function () {});
    } catch (e) {}
  }

  if (real) {
    console.error = function (first, second) {
      if (!busy) {
        busy = true;
        try {
          if (typeof first === 'string') { if (/^SNYPD\b/.test(first)) note(first, codeOf(second)); }
          else if (first && first.message) note('Fault: ' + first.message, codeOf(first));
        } catch (e) {}
        busy = false;
      }
      return real.apply(console, arguments);
    };
  }
  window.addEventListener('error', function (e) {
    var el = e && e.target;
    if (el && el.tagName === 'SCRIPT') { note('Script did not load: ' + String(el.src || '').replace(/^https?:\/\//, '').split('?')[0].replace(/@/g, ''), ''); return; }
    if (!e || !e.message || !e.filename) return;                       /* a photo that did not load, or a fault without a source */
    if (e.filename.indexOf(location.origin + '/') !== 0) return;       /* browser extensions and other people's scripts */
    note('Fault: ' + e.message, codeOf(e.error));
  }, true);
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason; note('Fault, not caught: ' + ((r && r.message) || r || 'unknown'), codeOf(r));
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (drawn == null) away = true; send(); } });
  window.addEventListener('pagehide', send);

  window.SNYPD_SCREEN = {
    /* The page calls this when the finds, or the message that there are none, are on the screen. Only the first call counts. */
    drawn: function () {
      if (drawn != null) return;
      drawn = Math.round(window.performance && performance.now ? performance.now() : 0);
      if (!told) setTimeout(send, 0);
    },
    clean: clean
  };
  plan();
})();
