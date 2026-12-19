/* Discord corner card (19 Dec 2026). Loaded by /assets/consent.js on guide and price pages only.
 *
 * A small closable card in the bottom corner that points to the free SNYPD Discord.
 *   - shows only after the visitor has been on the page 8 s AND scrolled past 40% of it
 *   - never while the cookie bar or the cookie settings are open (it waits for them)
 *   - closed or followed: never again on this device; only seen: not again for 30 days
 *   - English and French pages only (the Discord chat is in those two languages)
 * Stores one value on the device: localStorage "snypd_dc_card" ("s" seen / "x" closed / "j"
 * followed, plus the time). Nothing is sent anywhere. Keep this file pure ASCII.
 */
(function () {
  'use strict';
  var KEY = 'snypd_dc_card';
  var INVITE = 'https://discord.gg/FkrGdMD6M4'; /* tracked invite "site-card" */
  var SEEN_MUTE_MS = 30 * 24 * 3600 * 1000;
  var MIN_MS = 8000;
  var MIN_SCROLL = 0.4;

  var lang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
  var fr = /^fr/.test(lang);
  if (!fr && !/^en/.test(lang)) return;

  function muted() {
    var v = null;
    try { v = localStorage.getItem(KEY); } catch (e) { return true; } /* no storage: stay quiet */
    if (!v) return false;
    if (v.charAt(0) !== 's') return true;
    var t = parseInt(v.slice(1), 10) || 0;
    return Date.now() - t < SEEN_MUTE_MS;
  }
  function mark(kind) { try { localStorage.setItem(KEY, kind + Date.now()); } catch (e) {} }
  if (muted()) return;

  var T = fr
    ? { h: 'Bonnes affaires Vinted, gratuites, par marque.',
        p: 'Des trouvailles de marque sous le prix habituel de la recherche, sur le Discord SNYPD. Gratuit, sans compte SNYPD.',
        b: 'REJOINDRE LE DISCORD', x: 'Fermer', l: 'Discord SNYPD' }
    : { h: 'Free Vinted deals, sorted by brand.',
        p: 'Branded finds priced below what the same search usually shows, in the SNYPD Discord. Free, no SNYPD account needed.',
        b: 'JOIN THE DISCORD', x: 'Close', l: 'SNYPD Discord' };

  var CSS =
    '.sdc{position:fixed;right:16px;bottom:16px;z-index:2147482000;width:320px;max-width:calc(100vw - 24px);box-sizing:border-box;' +
    'background:#0C0C0D;border:1px solid #26262A;border-left:3px solid #00E5A0;padding:14px 40px 14px 14px;color:#EDEDED;' +
    'font-family:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:13.5px;line-height:1.5;' +
    'box-shadow:0 10px 30px rgba(0,0,0,.55);opacity:0;transform:translateY(8px);transition:opacity .25s ease,transform .25s ease;}' +
    '.sdc.sdc-on{opacity:1;transform:none;}' +
    '.sdc b{display:block;color:#fff;font-size:14px;margin:0 0 4px;}' +
    '.sdc p{margin:0 0 10px;color:#B4B8BC;}' +
    '.sdc a{display:inline-block;background:#00E5A0;color:#0C0C0D;font-weight:700;font-size:12px;letter-spacing:.06em;' +
    'padding:9px 12px;text-decoration:none;}' +
    '.sdc a:focus-visible,.sdc button:focus-visible{outline:2px solid #fff;outline-offset:2px;}' +
    '.sdc button{position:absolute;top:4px;right:4px;width:36px;height:36px;background:none;border:0;color:#8B9094;' +
    'font-size:20px;line-height:1;cursor:pointer;}' +
    '.sdc button:hover{color:#fff;}' +
    '@media (max-width:600px){.sdc{left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));width:auto;max-width:none;}}' +
    '@media (prefers-reduced-motion:reduce){.sdc{transition:none;transform:none;}}';

  var card = null, done = false, t0 = Date.now(), timer = null;

  function blocked() {
    /* cookie bar, cookie settings, the old offer pop-up, or any open dialog */
    return !!document.querySelector('.snc-bar,.snc-ov,.sno-ov,.sno-pill,dialog[open]');
  }
  function scrolledEnough() {
    var d = document.documentElement;
    var room = d.scrollHeight - window.innerHeight;
    if (room <= 0) return false; /* a page that does not scroll never shows the card */
    var y = window.pageYOffset || d.scrollTop || 0;
    return y / room >= MIN_SCROLL;
  }
  function stop() {
    done = true;
    window.removeEventListener('scroll', check);
    if (timer) { clearInterval(timer); timer = null; }
  }
  function close(kind) {
    mark(kind);
    if (card && card.parentNode) card.parentNode.removeChild(card);
    card = null;
  }
  function show() {
    if (document.getElementById('snypd-dc-card')) return;
    var st = document.createElement('style');
    st.id = 'sdc-css';
    st.textContent = CSS;
    document.head.appendChild(st);
    card = document.createElement('aside');
    card.id = 'snypd-dc-card';
    card.className = 'sdc';
    card.setAttribute('aria-label', T.l);
    var h = document.createElement('b'); h.textContent = T.h;
    var p = document.createElement('p'); p.textContent = T.p;
    var a = document.createElement('a');
    a.id = 'snypd-dc-join'; a.href = INVITE; a.rel = 'noopener'; a.textContent = T.b;
    a.addEventListener('click', function () { mark('j'); });
    var x = document.createElement('button');
    x.type = 'button'; x.id = 'snypd-dc-close'; x.setAttribute('aria-label', T.x); x.textContent = '\u00d7';
    x.addEventListener('click', function () { close('x'); });
    card.appendChild(h); card.appendChild(p); card.appendChild(a); card.appendChild(x);
    document.body.appendChild(card);
    mark('s');
    setTimeout(function () { if (card) card.className = 'sdc sdc-on'; }, 30);
  }
  function check() {
    if (done) return;
    if (Date.now() - t0 < MIN_MS) return;
    if (!scrolledEnough()) return;
    if (blocked()) return;
    if (muted()) { stop(); return; } /* another tab showed it meanwhile */
    stop();
    show();
  }

  window.addEventListener('scroll', check, { passive: true });
  timer = setInterval(check, 1500);
})();
