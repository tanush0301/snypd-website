/* Old or new dashboard (27 Dec 2026). The server decides who gets the new page (dashboard_boot: "dash"); this file only
   moves people between /dashboard and /dashboard-next. Both pages load it first. Every doubt ends on the old page:
   - the new page asks the server on every visit and sends back who does not belong there;
   - when the new page does not start, this device keeps the old one for 6 hours;
   - ?old=1 keeps the old page until the tab is closed, ?new=1 asks the server for the new one.
   Links, alerts and the Home Screen app keep using /dashboard. Keep this file pure ASCII. */
(function () {
  'use strict';
  if (window.SNYPD_DASH) return;
  var NEXT = /^\/dashboard-next(\.html)?$/.test(location.pathname), HOLD = 6 * 3600000, WAIT = 20000;
  var SIDE = 'snypd_dash_side', FAIL = 'snypd_dash_fail', OLD = 'snypd_dash_old';
  var q = new URLSearchParams(location.search), old = q.get('old') === '1', wish = q.get('new') === '1', leaving = false;

  function box(name) { try { return window[name]; } catch (e) { return null; } }
  function get(name, k) { try { return box(name).getItem(k); } catch (e) { return null; } }
  function put(name, k, v) { try { if (v === null) box(name).removeItem(k); else box(name).setItem(k, v); } catch (e) { /* a private window: the address carries what matters */ } }
  function to(path, mark) {
    if (leaving) return true;
    leaving = true;
    var p = new URLSearchParams(location.search); p.delete('old'); p.delete('new'); if (mark) p.set(mark, '1');
    var s = p.toString(); location.replace(path + (s ? '?' + s : '') + location.hash); return true;
  }

  /* a choice made in an email (?pick=<words>) is kept for this tab, so it survives the sign-in and the change of page. The
     dashboard uses it once, and only when it is one of the suggestions for an own search (hunt-words.js, match) */
  if (q.has('pick')) {
    put('sessionStorage', 'snypd_pick', String(q.get('pick')).slice(0, 60)); q.delete('pick'); var rest = q.toString();
    try { history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash); } catch (e) { /* it stays in the address */ }
  }

  if (!NEXT) {
    if (old) put('sessionStorage', OLD, '1');
    if (wish) { put('sessionStorage', OLD, null); put('localStorage', FAIL, null); old = false; }
    if (old || wish) {
      q.delete('old'); q.delete('new'); var s = q.toString();
      try { history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); } catch (e) { /* the marks stay in the address */ }
    }
    var stay = function () { return old || get('sessionStorage', OLD) === '1' || Date.now() - (Number(get('localStorage', FAIL)) || 0) < HOLD; };
    /* the sign-in of Google comes back in the address: the page that receives it has to finish it */
    var signing = /access_token=|refresh_token=|error=/.test(location.hash) || q.has('code');
    window.SNYPD_DASH = {
      /* called with the first answer of the server; true = this page is being left */
      answer: function (dash, sb) {
        var d = dash || {};
        if (wish && d.choose && d.side !== 'new' && sb) {
          wish = false;
          return Promise.resolve(sb.rpc('dash_choose', { p_side: 'new' })).then(function (r) { return window.SNYPD_DASH.answer(r && r.data, sb); }, function () { return false; });
        }
        if (d.side !== 'new') { put('localStorage', SIDE, null); return false; }
        put('localStorage', SIDE, 'new');
        return stay() ? false : to('/dashboard-next');
      }
    };
    if (get('localStorage', SIDE) === 'new' && !stay() && !signing && !wish) to('/dashboard-next');
    return;
  }

  var up = false, timer = 0;
  function fail(why) {
    if (up || leaving) return;
    console.error('SNYPD next: the page did not start, back to the old one: ' + why);
    put('localStorage', FAIL, String(Date.now())); to('/dashboard', 'old');
  }
  function watch() { timer = setTimeout(function () { if (up) return; if (document.hidden || navigator.onLine === false) return watch(); fail('too slow'); }, WAIT); }
  window.SNYPD_DASH = {
    /* the page stands, or it says itself what is wrong */
    up: function () { up = true; clearTimeout(timer); put('localStorage', FAIL, null); },
    fail: fail,
    /* called with every first answer; true = this person does not belong here and is on the way back */
    check: function (dash) { if (dash && dash.side === 'new') { put('localStorage', SIDE, 'new'); return false; } put('localStorage', SIDE, null); return to('/dashboard'); },
    /* "Back to the old dashboard": the choice is kept by the server; when that fails it holds for this tab */
    leave: function (sb) { put('localStorage', 'snypd_dash_try', String(Date.now())); var go = function () { put('localStorage', SIDE, null); return to('/dashboard', 'old'); }; return Promise.resolve(sb.rpc('dash_choose', { p_side: 'old' })).then(go, go); }
  };
  if (old) { to('/dashboard', 'old'); return; }
  window.addEventListener('error', function (e) {
    var t = e.target, file = t && t !== window ? String(t.src || t.href || '') : String(e.filename || '');
    if (t && t !== window && !/^(SCRIPT|LINK)$/.test(t.tagName || '')) return;
    if (/\/assets\/(next\/|i18n|search-contract|hunt-words)|supabase-js/.test(file) || (/\/dashboard-next/.test(file) && t === window)) fail(t && t !== window ? 'a file did not load' : 'a fault in a script');
  }, true);
  watch();
})();
