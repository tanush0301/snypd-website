/* Lanes: every search has a line with its last 30 minutes. A find comes in as light from Vinted and stays as a thin line. Taller is cheaper, bright sends an alert. Nothing moves in between. */
(function () {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, SPAN = 1800000, wide = () => innerWidth >= 1000;
  const T = { level: 0.2, draw: 0.55, grow: 0.34, sweep: 0.9, gap: 0.12, speed: 1500 };
  const out = t => 1 - Math.pow(1 - t, 3), inout = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
  const near = (v, to, d) => v < to ? Math.min(to, v + d) : Math.max(to, v - d);

  window.lanes = function (host, ctx) {
    const level = new Map(), ticks = new Map(); let pulses = [], sweep = 9, follow = 0;
    /* the way in, 0 = Vinted, 1 = the "now" end of a line. Computer: from the right edge. Phone: down the right margin. */
    function way(o, r, j, i, u) {
      if (!wide()) { const X = o.W - 7, a = Math.max(0, r.top), l = Math.max(1, r.y - 14 - a), s = u * (l + 22); if (s < l) return [X, a + s]; const t = (s - l) / 22, v = 1 - t; return [v * v * X + 2 * v * t * X + t * t * r.x1, v * v * (r.y - 14) + 2 * v * t * r.y + t * t * r.y]; }
      const s = (i - 2) * 6, y0 = 108 + j * 30 + s, w = o.W + 12 - r.x1, v = 1 - u, a = [o.W + 12, y0], b = [r.x1 + w * 0.5 + s * 0.9, y0], c = [r.x1 + w * 0.56 + s * 0.9, r.y], d = [r.x1, r.y];
      return [0, 1].map(k => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k]);
    }
    const xAt = (r, at) => r.x1 - Math.min(1, Math.max(0, (Date.now() - at) / SPAN)) * (r.x1 - r.x0);
    function route(o, r, j, i, x, u) { const fan = wide() ? Math.hypot(o.W - r.x1, r.y - 108 - j * 30) : r.y - r.top + 8, all = fan + r.x1 - x, k = fan / all; return u <= k ? way(o, r, j, i, u / k) : [r.x1 - (u - k) / (1 - k || 1) * (r.x1 - x), r.y]; }
    function run(o, r, j, i, x, t, len, col, lw, al) {
      const c = o.x; c.strokeStyle = col; c.lineWidth = lw;
      for (let k = 0; k < 14; k++) { const a = t - len * (1 - k / 14), b = t - len * (1 - (k + 1) / 14); if (b <= 0 || a >= 1) continue; const p = route(o, r, j, i, x, Math.max(0, a)), q = route(o, r, j, i, x, Math.min(1, b)); c.globalAlpha = al * Math.pow((k + 1) / 14, 2); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
      if (lw > 2 && t < 1) { const h = route(o, r, j, i, x, t); c.globalAlpha = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(h[0], h[1], 2.4, 0, 7); c.fill(); }
    }
    const o = window.lightBoard(host, (o, dt) => {
      const R = ctx.rows(), c = o.x, now = Date.now(), W = wide(); let moving = follow > 0 || sweep < 1.2; follow = Math.max(0, follow - dt); sweep += dt / T.sweep; c.lineCap = 'round';
      if (W && R.length && R[0].id) { const a = R[0], z = R[R.length - 1]; c.strokeStyle = '#fff'; c.lineWidth = 1; c.globalAlpha = 0.07; [0, 1, 2].forEach(k => { const x = Math.round(a.x0 + (a.x1 - a.x0) * k / 3) + 0.5; c.beginPath(); c.moveTo(x, a.y - a.h - 10); c.lineTo(x, z.y); c.stroke(); }); }
      R.forEach((r, j) => {
        let L = level.get(r.id); if (!L) level.set(r.id, L = { v: r.on ? 1 : 0, d: 1 });
        const to = r.on ? 1 : 0; if (L.v !== to || L.d < 1) moving = true; L.v = CALM ? to : near(L.v, to, dt / T.level); L.d = CALM ? 1 : Math.min(1, L.d + dt / T.draw); const d = inout(L.d), xe = r.x1 - (r.x1 - r.x0) * d;
        /* the way in */
        for (let i = W ? 0 : 2; i < (W ? 5 : 3); i++) {
          const g = W ? c.createLinearGradient(o.W, 0, r.x1, 0) : null; if (g) { g.addColorStop(0, '#a7a1b500'); g.addColorStop(0.4, '#a7a1b5'); g.addColorStop(1, L.v > 0.5 ? '#b45cff' : '#a7a1b5'); } c.strokeStyle = g || '#a7a1b5'; c.lineWidth = 1; c.globalAlpha = (W ? 0.6 - Math.abs(i - 2) * 0.14 : j === R.length - 1 ? 0.34 : 0) * (0.3 + 0.7 * L.v);
          if (c.globalAlpha > 0.01) { c.beginPath(); for (let k = 0; k <= 30; k++) { const p = way(o, r, j, i, k / 30); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
          if (!W) { c.globalAlpha = 0.16 + 0.4 * L.v; c.beginPath(); c.moveTo(o.W - 7, r.y - 14); c.quadraticCurveTo(o.W - 7, r.y, r.x1, r.y); c.stroke(); }
        }
        /* the line */
        [['#a7a1b5', 0.34], ['#b45cff', 0.8 * L.v]].forEach(l => { const g = c.createLinearGradient(r.x1, 0, r.x0, 0); g.addColorStop(0, l[0]); g.addColorStop(1, l[0] + (l[0] === '#b45cff' ? '00' : '55')); c.strokeStyle = g; c.lineWidth = 1; c.globalAlpha = l[1]; c.beginPath(); c.moveTo(r.x1, r.y); c.lineTo(xe, r.y); c.stroke(); });
        /* the finds */
        const n = r.finds.length, lw = n > 90 ? 1.5 : 2, hot = ctx.hot(), g = c.createLinearGradient(0, r.y, 0, r.y - r.h); g.addColorStop(0, '#8a2be0'); g.addColorStop(0.55, '#c98bff'); g.addColorStop(1, '#fbf4ff');
        r.finds.forEach(f => {
          let t = ticks.get(f.id); if (!t) ticks.set(f.id, t = { g: 1, l: f.lit ? 1 : 0 }); if (t.w) return; const to = f.lit ? 1 : 0; if (t.g < 1 || t.l !== to) moving = true; t.g = CALM ? 1 : Math.min(1, t.g + dt / T.grow); t.l = CALM ? to : near(t.l, to, dt / T.level);
          const x = r.x1 - (now - f.at) / SPAN * (r.x1 - r.x0), h = Math.max(4, r.h * (0.14 + 0.86 * f.p / 97) * out(t.g)); if (x < xe - 1) return; const lit = t.l * L.v, me = f.id === hot;
          c.lineWidth = me ? 3 : lw; const line = (col, al) => { if (al < 0.01) return; c.strokeStyle = col; c.globalAlpha = al; c.beginPath(); c.moveTo(x, r.y - 1); c.lineTo(x, r.y - h); c.stroke(); };
          line('#8d8799', (me ? 1 : 0.62) * (1 - lit) * (0.5 + 0.5 * L.v)); line(me ? '#fff' : g, lit);
          if (n <= 40 && lit > 0.01) { c.globalAlpha = lit; c.fillStyle = me ? '#fff' : '#f1e2ff'; c.beginPath(); c.arc(x, r.y - h, me ? 3.5 : 2.6, 0, 7); c.fill(); }
        });
        c.globalAlpha = 1; c.fillStyle = L.v > 0.5 ? '#f5f3f8' : '#77717f'; c.beginPath(); c.arc(r.x1, r.y, 2.8, 0, 7); c.fill();
        if (sweep < 1.2 && r.on && !CALM) run(o, r, j, 2, r.x1, sweep, 0.16, '#d9d3e2', 1.2, 0.5);
      });
      pulses = pulses.filter(p => {
        const j = R.findIndex(r => r.id === p.s), r = R[j]; if (!r) return false; const x = p.at ? xAt(r, p.at) : r.x0; if (!p.d) { const fan = W ? Math.hypot(o.W - r.x1, r.y - 108) : r.y - r.top; p.d = Math.min(1, Math.max(0.55, (fan + r.x1 - x) / T.speed)); } p.a += dt / p.d; moving = true;
        if (p.a >= 1) { const t = ticks.get(p.id); if (t) { t.w = 0; t.g = 0; } if (p.at) ctx.hit(p.s); return false; } if (p.a > 0) run(o, r, j, p.i, x, inout(p.a), 0.2, '#f1e2ff', p.at ? 2.4 : 1.4, p.at ? 1 : 0.6); return true;
      });
      return moving;
    }, 10000);
    return {
      wake: o.wake, follow(s) { follow = Math.max(follow, s); o.wake(); }, check() { sweep = 0; o.wake(); },
      arrive(l) { l.forEach((f, k) => { ticks.set(f.id, { g: CALM ? 1 : 0, l: 1, w: !CALM && k < 6 ? 1 : 0 }); if (CALM) ctx.hit(f.s); else if (k < 6) pulses.push({ s: f.s, id: f.id, at: f.at, i: k % 5, a: -k * T.gap }); }); o.wake(); },
      grow(id) { level.set(id, { v: 0, d: CALM ? 1 : 0 }); o.wake(); }, on(id) { if (!CALM) pulses.push({ s: id, i: 2, a: 0 }); o.wake(); }, get draws() { return o.draws; }, get busy() { return pulses.length; }
    };
  };
})();
