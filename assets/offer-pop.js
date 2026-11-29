/* SNYPD offer pop-up, HUNTERS50 (29 Nov 2026, founder-approved).
 *
 * 50% off the first 3 payments of Kickstart, Pro or Elite. The Whop code expires
 * 9 Dec 2026 23:59 Brussels time (22:59 UTC); everything here stops at that moment
 * by itself. The date is fixed and the same for every visitor: never extend it,
 * never make the countdown per-visitor (UK DMCC Act 2024 Sch. 20 para. 7, EU UCPD).
 *
 * Loaded by assets/consent.js on public pages and by dashboard.html for Free
 * accounts (window.SNYPD_OFFER = { dash: true, fr: bool }).
 *
 * Pattern (research 29 Nov 2026: Wisepops 1B displays, Popupsmart 3,034 pop-ups,
 * NN/g, W3C dialog pattern, Google interstitial guidance):
 *   - phone: bottom sheet (centred box while the cookie bar is still open, so the
 *     two never stack); desktop: centred box, 420 px
 *   - shown 7 s after load, or 1.5 s on a second page view; never while the visitor
 *     is typing or a dashboard set-up step is open
 *   - entrance 300 ms ease-out (slide-up 24 px on phone, scale .96 on desktop),
 *     exit 200 ms ease-in; prefers-reduced-motion: opacity only, 150 ms
 *   - countdown to the real deadline as text, refreshed once a minute
 *   - after closing, a small pill stays so the offer can be reopened; the pill's
 *     own X removes the offer for good
 *   - dialog: role, aria-modal, focus moved inside, Tab kept inside, Escape closes,
 *     focus returned
 * No spin-to-win, bounce, shake or confetti: they raise clicks, not buyers.
 * This file must stay pure ASCII (French via \u escapes). Text via textContent only.
 */
(function () {
  if (window.__snypdOfferPop) return;
  window.__snypdOfferPop = 1;

  var END = 1796857140000; /* = 9 Dec 2026 22:59:00 UTC */
  var KEY = 'snypd_offer_hunters50_closed'; /* absent = not seen, 't...' = closed, pill stays, anything else = gone */
  if (Date.now() >= END) return;

  var cfg = window.SNYPD_OFFER || {};
  var dash = !!cfg.dash;
  var fr = typeof cfg.fr === 'boolean' ? cfg.fr : /^fr/.test(document.documentElement.getAttribute('lang') || '');
  var Z = dash ? 400 : 2147482000; /* below the dashboard's set-up overlays (500) and the cookie bar (2147483000) */

  function state() {
    var v = null;
    try { v = localStorage.getItem(KEY); } catch (e) {}
    return !v ? 'new' : (String(v).charAt(0) === 't' ? 'pill' : 'gone');
  }
  function save(v) { try { localStorage.setItem(KEY, v + Date.now()); } catch (e) {} }
  if (state() === 'gone') return;

  var T = fr ? {
    kicker: 'Presque 1\u00a0000 chasseurs sur SNYPD',
    title: '-50\u00a0% sur tes 3 premiers mois',
    price: 'Pro\u00a0: 12,49\u00a0\u20ac/mois pendant 3 mois, puis 24,99\u00a0\u20ac. Aussi sur Kickstart et Elite.',
    ends: 'Fin le 9 d\u00e9cembre \u00b7 encore ',
    endsAfter: '',
    cta: 'Je prends mes -50\u00a0%',
    no: 'Non merci',
    fine: 'Code HUNTERS50 appliqu\u00e9 automatiquement. R\u00e9siliable \u00e0 tout moment.',
    close: 'Fermer',
    pill: '-50\u00a0% jusqu\u2019au 9 d\u00e9c.',
    pillOpen: 'Voir l\u2019offre',
    pillClose: 'Masquer l\u2019offre'
  } : {
    kicker: 'Almost 1,000 hunters on SNYPD',
    title: '50% off your first 3 months',
    price: 'Pro: \u20ac12.49/mo for 3 months, then \u20ac24.99. Also on Kickstart and Elite.',
    ends: 'Ends 9 December \u00b7 ',
    endsAfter: ' left',
    cta: 'Get my 50% off',
    no: 'No thanks',
    fine: 'Code HUNTERS50 applied automatically. Cancel any time.',
    close: 'Close',
    pill: '-50% until 9 Dec',
    pillOpen: 'See the offer',
    pillClose: 'Hide the offer'
  };
  var HREF = '/plans?promo=HUNTERS50' + (fr ? '&lang=fr' : '') + '#plans';
  var FONT = '"DM Mono",ui-monospace,SFMono-Regular,Menlo,monospace';

  function left() {
    var ms = END - Date.now();
    if (ms <= 0) return '';
    var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
    if (fr) return d > 0 ? d + '\u00a0j ' + h + '\u00a0h' : h + '\u00a0h ' + mm + '\u00a0min';
    return d > 0 ? d + 'd ' + h + 'h' : h + 'h ' + mm + 'm';
  }

  var styled = false;
  function style() {
    if (styled) return;
    styled = true;
    var css =
      '.sno-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:' + Z + ';background:rgba(0,0,0,.72);display:flex;align-items:center;' +
        'justify-content:center;padding:16px;box-sizing:border-box;animation:sno-fade .3s ease-out both;}' +
      '.sno-ov.sno-sheet{align-items:flex-end;padding:0;background:rgba(0,0,0,.5);}' +
      '.sno-box{position:relative;width:100%;max-width:420px;box-sizing:border-box;background:#0C0C0D;border:1px solid #00E5A0;' +
        'padding:30px 22px 18px;color:#E8EAEB;text-align:center;font-family:' + FONT + ';outline:none;' +
        'animation:sno-pop .3s cubic-bezier(.16,1,.3,1) both;}' +
      '.sno-sheet .sno-box{max-width:none;border-width:1px 0 0 0;padding:26px 18px calc(14px + env(safe-area-inset-bottom));animation-name:sno-up;}' +
      '.sno-x{position:absolute;right:4px;top:4px;background:none;border:0;color:#8B9094;font-size:24px;line-height:1;min-width:44px;' +
        'min-height:44px;cursor:pointer;font-family:inherit;}' +
      '.sno-k{font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#00E5A0;margin:0 0 10px;}' +
      '.sno-h{font-size:24px;line-height:1.2;font-weight:700;margin:0 0 10px;}' +
      '.sno-p{font-size:13px;line-height:1.55;color:#B9BEC2;margin:0 0 10px;}' +
      '.sno-e{display:inline-block;font-size:12.5px;line-height:1.4;color:#E8EAEB;border:1px solid #26262A;padding:6px 10px;margin:0 0 16px;}' +
      '.sno-cta{display:block;background:#00E5A0;color:#0C0C0D;text-decoration:none;font-weight:700;font-size:14px;padding:14px 16px;margin:0 0 6px;}' +
      '.sno-no{background:none;border:0;color:#8B9094;font-size:12.5px;text-decoration:underline;cursor:pointer;min-height:40px;' +
        'padding:0 12px;font-family:inherit;}' +
      '.sno-f{font-size:11.5px;line-height:1.5;color:#6E7377;margin:2px 0 0;}' +
      '.sno-ov.sno-out{animation:sno-fadeout .2s ease-in both;}' +
      '.sno-out .sno-box{animation:sno-down .2s ease-in both;}' +
      '.sno-pill{position:fixed;right:12px;bottom:12px;z-index:' + (Z - 1) + ';display:flex;align-items:stretch;background:#0C0C0D;' +
        'border:1px solid #00E5A0;font-family:' + FONT + ';animation:sno-up .3s cubic-bezier(.16,1,.3,1) both;}' +
      '.sno-pill button{background:none;border:0;cursor:pointer;font-family:inherit;min-height:40px;}' +
      '.sno-pill-o{color:#00E5A0;font-size:12.5px;font-weight:700;padding:0 6px 0 12px;}' +
      '.sno-pill-x{color:#8B9094;font-size:18px;line-height:1;min-width:36px;}' +
      '@keyframes sno-fade{from{opacity:0}to{opacity:1}}' +
      '@keyframes sno-fadeout{from{opacity:1}to{opacity:0}}' +
      '@keyframes sno-pop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}' +
      '@keyframes sno-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}' +
      '@keyframes sno-down{from{opacity:1;transform:none}to{opacity:0;transform:translateY(12px)}}' +
      '@media (prefers-reduced-motion: reduce){' +
        '.sno-ov,.sno-box,.sno-sheet .sno-box,.sno-pill{animation-name:sno-fade!important;animation-duration:.15s!important;}' +
        '.sno-ov.sno-out,.sno-out .sno-box{animation-name:sno-fadeout!important;}' +
      '}';
    var s = document.createElement('style');
    s.setAttribute('data-snypd-offer', '');
    s.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(s);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function cookieBar() { return document.querySelector('.snc-bar'); }

  var ov = null, pill = null, pillTimer = null;

  function removePill() {
    if (pillTimer) { clearInterval(pillTimer); pillTimer = null; }
    if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
    pill = null;
  }
  function placePill() {
    if (!pill) return;
    if (Date.now() >= END) { removePill(); return; }
    var base = dash && window.innerWidth < 760 ? 84 : 12; /* above the dashboard's phone bar */
    var c = cookieBar();
    if (c) { try { base = Math.max(base, Math.round(c.getBoundingClientRect().height) + 12); } catch (e) {} }
    pill.style.bottom = 'calc(' + base + 'px + env(safe-area-inset-bottom))';
  }
  function showPill() {
    if (pill || ov || Date.now() >= END || !document.body) return;
    style();
    pill = el('div', 'sno-pill');
    pill.id = 'snypd-offer-pill';
    var o = el('button', 'sno-pill-o', T.pill);
    o.type = 'button';
    o.setAttribute('aria-label', T.pillOpen + ': ' + T.pill);
    var x = el('button', 'sno-pill-x', '\u00d7');
    x.type = 'button';
    x.setAttribute('aria-label', T.pillClose);
    o.addEventListener('click', function () { removePill(); open(o); });
    x.addEventListener('click', function () { save('x'); removePill(); });
    pill.appendChild(o);
    pill.appendChild(x);
    document.body.appendChild(pill);
    placePill();
    pillTimer = setInterval(placePill, 1500);
  }

  function open(invoker) {
    if (ov || Date.now() >= END || !document.body) return;
    style();
    var back = invoker || document.activeElement;
    var sheet = window.innerWidth < 600 && !cookieBar();
    ov = el('div', 'sno-ov' + (sheet ? ' sno-sheet' : ''));
    ov.id = 'snypd-offer-pop';
    var box = el('div', 'sno-box');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'sno-title');
    box.setAttribute('tabindex', '-1');
    var x = el('button', 'sno-x', '\u00d7');
    x.type = 'button';
    x.setAttribute('aria-label', T.close);
    var h = el('div', 'sno-h', T.title);
    h.id = 'sno-title';
    var e = el('div', 'sno-e');
    var a = el('a', 'sno-cta', T.cta + ' \u2192');
    a.href = HREF;
    var no = el('button', 'sno-no', T.no);
    no.type = 'button';
    function tick() {
      var l = left();
      if (!l) { shut(false); return; }
      e.textContent = T.ends + l + T.endsAfter;
    }
    var timer = setInterval(tick, 60000);
    function onKey(ev) {
      if (!ev) return;
      if (ev.key === 'Escape') { shut(true); return; }
      if (ev.key !== 'Tab') return;
      var f = [x, a, no], i = f.indexOf(document.activeElement);
      if (ev.shiftKey && i <= 0) { ev.preventDefault(); no.focus(); }
      else if (!ev.shiftKey && (i === -1 || i === f.length - 1)) { ev.preventDefault(); x.focus(); }
    }
    function shut(withPill) {
      if (!ov) return;
      var gone = ov;
      ov = null;
      clearInterval(timer);
      document.removeEventListener('keydown', onKey, true);
      if (state() === 'new') save('t');
      gone.className += ' sno-out';
      setTimeout(function () {
        if (gone.parentNode) gone.parentNode.removeChild(gone);
        if (withPill && state() === 'pill') showPill();
        try { if (back && back.focus && document.contains(back)) back.focus(); } catch (err) {}
      }, 210);
    }
    x.addEventListener('click', function () { shut(true); });
    no.addEventListener('click', function () { shut(true); });
    a.addEventListener('click', function () { if (state() === 'new') save('t'); });
    ov.addEventListener('click', function (ev) { if (ev && ev.target === ov) shut(true); });
    document.addEventListener('keydown', onKey, true);
    box.appendChild(x);
    box.appendChild(el('div', 'sno-k', T.kicker));
    box.appendChild(h);
    box.appendChild(el('div', 'sno-p', T.price));
    box.appendChild(e);
    box.appendChild(a);
    box.appendChild(no);
    box.appendChild(el('div', 'sno-f', T.fine));
    ov.appendChild(box);
    tick();
    if (!ov) return;
    document.body.appendChild(ov);
    try { box.focus({ preventScroll: true }); } catch (err) {}
  }

  /* A dashboard set-up step (first-search wizard, iPhone guide) is open. */
  function busy() {
    if (!dash) return false;
    var o = document.querySelectorAll('.wiz-overlay');
    for (var i = 0; i < o.length; i++) {
      try { if (getComputedStyle(o[i]).display !== 'none') return true; } catch (e) {}
    }
    return false;
  }

  function start() {
    if (state() === 'pill') { showPill(); return; }
    /* Never interrupt: someone who types or picks something (the homepage search box, the price
       demo) gets the pop-up on their next page instead; after a tap or click it waits until the
       visitor has been idle for 4 s; and it never covers a playing video. */
    var used = false, last = 0;
    function onUse() { used = true; }
    function onTap() { last = Date.now(); }
    ['input', 'change', 'keydown'].forEach(function (t) { document.addEventListener(t, onUse, true); });
    ['pointerdown', 'click', 'touchstart'].forEach(function (t) { document.addEventListener(t, onTap, true); });
    /* A playing video is never covered, with one exception: a video that plays by itself (the
       homepage hero, which autoplays twice) stops counting once it has played through once and the
       visitor has not tapped anything. A video the visitor started always counts. */
    var endedOnce = false;
    document.addEventListener('ended', function () { endedOnce = true; }, true);
    function playing() {
      var v = document.querySelectorAll('video');
      for (var i = 0; i < v.length; i++) {
        if (v[i].paused || v[i].ended) continue;
        if (endedOnce && !last) continue;
        return true;
      }
      return false;
    }
    var views = 1;
    try {
      views = (parseInt(sessionStorage.getItem('snypd_offer_pv') || '0', 10) || 0) + 1;
      sessionStorage.setItem('snypd_offer_pv', String(views));
    } catch (e) {}
    var tries = 0;
    function attempt() {
      if (used || ov || state() !== 'new' || Date.now() >= END) return;
      if (busy() || playing() || Date.now() - last < 4000) { if (++tries < 60) setTimeout(attempt, 1500); return; }
      try { open(null); } catch (e) {}
    }
    setTimeout(attempt, views > 1 ? 4000 : 7000);
  }

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
