/* Shared: glass bar on scroll, and the line of light. COMET.lane(canvas, finds, opts) draws one search line of the dashboard once; COMET.spark(host, path, ms) runs one light along a path. Nothing loops by itself. */
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, top = document.querySelector('.top');
  if (top) { const f = () => top.classList.toggle('on', scrollY > 20); addEventListener('scroll', f, { passive: true }); f(); }
  /* phones: the links of the bar and "Log in" behind a menu button, as on the homepage. Copied when it opens, so a changed or translated link is copied too */
  const bar = top && top.querySelector('.bar'), nav = bar && bar.querySelector('nav');
  if (nav) {
    const b = document.createElement('button'), m = document.createElement('div'); b.type = 'button'; b.className = 'mb'; b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'pm'); b.innerHTML = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 9h14M2 13h14"/></svg>'; m.id = m.className = 'pm'; m.hidden = true; bar.append(b); bar.after(m);
    const show = v => { if (v) m.replaceChildren(...[...nav.children, bar.querySelector('.login')].filter(Boolean).map(a => { const c = a.cloneNode(true); c.removeAttribute('class'); c.removeAttribute('data-auth-link'); return c; })); m.hidden = !v; b.setAttribute('aria-expanded', v); };
    b.onclick = () => show(m.hidden); m.addEventListener('click', e => { if (e.target.closest('a')) show(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) { show(false); b.focus(); } }); addEventListener('pointerdown', e => { if (!m.hidden && !e.target.closest('.pm,.mb')) show(false); });
  }
  function pen(c) { const q = Math.min(2, devicePixelRatio || 1), w = c.offsetWidth, h = c.offsetHeight; c.width = w * q; c.height = h * q; const x = c.getContext('2d'); x.scale(q, q); return [x, w, h]; }
  /* finds: [[minutes ago 0-30, height 0-1, grey?], ...]; opts.on = 0..1 how much of the line is lit, from the right end ("now") to the left */
  function lane(c, finds, o) {
    o = o || {}; const [x, w, h] = pen(c), y = h - 4, r = w - 6, on = o.on === undefined ? 1 : o.on; x.lineWidth = 1; x.lineCap = 'round';
    x.strokeStyle = '#a7a1b5'; x.globalAlpha = .34; x.beginPath(); x.moveTo(0, y); x.lineTo(r, y); x.stroke();
    if (on > 0) { const g = x.createLinearGradient(r, 0, 0, 0); g.addColorStop(0, '#b45cff'); g.addColorStop(1, '#b45cff33'); x.strokeStyle = g; x.lineWidth = 1.5; x.globalAlpha = 1; x.beginPath(); x.moveTo(r, y); x.lineTo(r - r * on, y); x.stroke(); }
    (finds || []).forEach(f => { const X = r - f[0] / 30 * r, H = f[1] * (h - 12), g = x.createLinearGradient(0, y, 0, y - H); g.addColorStop(0, '#8a2be0'); g.addColorStop(.55, '#c98bff'); g.addColorStop(1, '#fbf4ff'); x.globalAlpha = f[2] ? .7 : 1; x.strokeStyle = f[2] ? '#8d8799' : g; x.lineWidth = 2; x.beginPath(); x.moveTo(X, y - 1); x.lineTo(X, y - H); x.stroke(); if (!f[2]) { x.fillStyle = '#f1e2ff'; x.beginPath(); x.arc(X, y - H, 2.6, 0, 7); x.fill(); } });
    x.globalAlpha = 1; x.fillStyle = on > 0 ? '#f5f3f8' : '#77717f'; x.beginPath(); x.arc(r, y, 3, 0, 7); x.fill();
  }
  /* path(u) with u 0..1 gives [x, y] inside host (host needs position:relative) */
  function spark(host, path, ms) {
    if (calm) return Promise.resolve(); const e = document.createElement('i'); e.style.cssText = 'position:absolute;left:0;top:0;width:52px;height:2.4px;margin:-1.2px 0 0 -52px;border-radius:2px;background:linear-gradient(90deg,#f1e2ff00,#f1e2ff);transform-origin:100% 50%;pointer-events:none;opacity:0'; host.append(e); const N = 24;
    const a = e.animate(Array.from({ length: N + 1 }, (_, k) => { const t = k / N, p = path(t), q = path(Math.max(0, t - .02)), r = path(Math.min(1, t + .02)); return { transform: `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) rotate(${Math.atan2(r[1] - q[1], r[0] - q[0]).toFixed(3)}rad)`, opacity: k && k < N ? 1 : 0 }; }), { duration: ms || 900, easing: 'cubic-bezier(.45,0,.35,1)' }); const end = () => e.remove(); return a.finished.then(end, end);
  }
  window.COMET = { lane, spark, pen, calm };
})();
