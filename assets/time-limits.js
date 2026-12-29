/* Time limits (29 Dec 2026). A browser waits without end for an answer that never comes: a phone that changes network or
   wakes up can leave a request hanging, and the dashboard stood still until someone refreshed it. Both dashboards load
   this file before the sign-in library:
   - within(promise, ms)  fails after ms, with the words browsers use for a lost connection;
   - twice(make, ms)      asks again once when the connection was lost (only for questions, never for saving something);
   - fetch                for the library: the sign-in server and plain reads get a limit. Saving has none, because a save
                          that was cut off may have arrived all the same;
   - slow(...)            tells the page that someone has been looking at an unfinished screen for a while.
   The server stops a question itself after 8 seconds, so a longer wait brings nothing. Keep this file pure ASCII. */
(function () {
  'use strict';
  if (window.SNYPD_NET) return;
  var SIGN_IN = 8000, READ = 10000, LATE = 10000, real = window.fetch;

  function lost(e) { return !!e && !e.code && /Load failed|Failed to fetch|NetworkError/i.test(String(e.message || e)); }
  function within(p, ms) {
    return new Promise(function (ok, no) {
      var t = setTimeout(function () { no(new TypeError('Failed to fetch: no answer in time')); }, ms);
      Promise.resolve(p).then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); no(e); });
    });
  }
  function twice(make, ms) {
    function ask() { return within(make(), ms).then(function (r) { if (r && lost(r.error)) throw r.error; return r; }); }
    return ask().catch(function (e) {
      if (!lost(e)) throw e;
      return new Promise(function (r) { setTimeout(r, 600); }).then(ask);
    });
  }
  function limited(input, init) {
    var url = String((input && input.url) || input), how = String((init && init.method) || (input && input.method) || 'GET').toUpperCase(), read = how === 'GET' || how === 'HEAD';
    var ms = /\/auth\/v1\//.test(url) ? SIGN_IN : read && /\/rest\/v1\//.test(url) ? READ : 0;
    if (!ms || !window.AbortController) return real.call(window, input, init);
    var stop = new AbortController(), o = Object.assign({}, init), own = o.signal;
    if (own) { if (own.aborted) stop.abort(); else own.addEventListener('abort', function () { stop.abort(); }); }
    o.signal = stop.signal;
    /* the answer counts when all of it is here: the text can hang as well */
    return within(real.call(window, input, o).then(function (r) {
      return r.arrayBuffer().then(function (b) {
        return new Response(how === 'HEAD' || r.status === 204 || r.status === 205 || r.status === 304 ? null : b, { status: r.status, statusText: r.statusText, headers: r.headers });
      });
    }), ms).catch(function (e) { stop.abort(); throw e; });
  }
  /* waiting() = the screen is not finished. Only time on screen counts. done() runs once, when it was late and then came */
  function slow(waiting, show, done, ms) {
    var seen = 0, on = false, t = setInterval(function () {
      if (document.hidden) return;
      if (!waiting()) { clearInterval(t); if (on) done(); return; }
      seen += 250; if (!on && seen >= (ms || LATE)) { on = true; show(); }
    }, 250);
  }
  /* the library itself hangs, so the page cannot be drawn at all: load the page again, once */
  setTimeout(function () {
    try {
      if (window.supabase) { sessionStorage.removeItem('snypd_reloaded'); return; }
      if (document.readyState !== 'loading' || sessionStorage.getItem('snypd_reloaded')) return;
      sessionStorage.setItem('snypd_reloaded', '1');
    } catch (e) { return; }
    location.reload();
  }, LATE);
  window.SNYPD_NET = { lost: lost, within: within, twice: twice, fetch: limited, slow: slow };
})();
