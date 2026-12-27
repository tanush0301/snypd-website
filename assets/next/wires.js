/* Wiring: every search is a strand, every place that gets your finds is an end. Where a place is off the strands stop short. It moves when you switch something, then it rests. */
(function () {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = () => innerWidth >= 1000, T = { on: 0.6, off: 0.24, run: 0.9 }, inout = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2, clamp = v => Math.max(0, Math.min(1, v));

  window.wiring = function (host, ctx) {
    const lit = {}; let runs = [];
    /* one strand to one place, as points. Phone: down along the edge, then a turn to the right. Computer: a wave from left to right. */
    function strand(s, y, i) {
      const n = s.n, P = [], end = s.end;
      if (wide()) { const g = Math.min(7, 26 / n), a = s.y0 + (i - (n - 1) / 2) * g, b = y + (i - (n - 1) / 2) * Math.min(3, 10 / n), m = (end - s.x0) * 0.55; for (let k = 0; k <= 40; k++) { const t = k / 40, u = 1 - t; P.push([u * u * u * s.x0 + 3 * u * u * t * (s.x0 + m) + 3 * u * t * t * (end - m) + t * t * t * end, u * u * u * a + 3 * u * u * t * a + 3 * u * t * t * b + t * t * t * b]); } return P; }
      const x = s.x0 + i * Math.min(4, 16 / n), b = y + ((n - 1) / 2 - i) * Math.min(3, 10 / n), r = Math.min(end - x, Math.max(8, b - s.y0)) * 0.8; for (let k = 0; k <= 12; k++) P.push([x, s.y0 + (b - r - s.y0) * k / 12]); for (let k = 1; k <= 14; k++) { const t = k / 14, u = 1 - t; P.push([u * u * x + 2 * u * t * x + t * t * (x + r), u * u * (b - r) + 2 * u * t * b + t * t * b]); } P.push([end, b]); return P;
    }
    const line = (c, P, f) => { const N = (P.length - 1) * clamp(f), k = Math.floor(N), t = N - k; c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i <= k; i++) c.lineTo(P[i][0], P[i][1]); if (t && P[k + 1]) c.lineTo(P[k][0] + (P[k + 1][0] - P[k][0]) * t, P[k][1] + (P[k + 1][1] - P[k][1]) * t); c.stroke(); }, at = (P, f) => { const N = (P.length - 1) * clamp(f), k = Math.min(P.length - 2, Math.floor(N)), t = N - k; return [P[k][0] + (P[k + 1][0] - P[k][0]) * t, P[k][1] + (P[k + 1][1] - P[k][1]) * t]; };
    const o = window.lightBoard(host, (o, dt) => {
      const s = ctx.data(); if (!s) return false; const c = o.x; let moving = false; c.lineCap = 'round'; c.lineJoin = 'round'; const g = (...k) => { const l = c.createLinearGradient(s.x0, 0, s.end, 0); k.forEach(x => l.addColorStop(x[0], x[1])); return l; }, dark = g([0, '#77717f'], [0.5, '#77717f'], [0.86, '#77717f00']), glow = g([0, '#8a2be0'], [0.45, '#b45cff'], [1, '#f1e2ff']);
      s.rows.forEach(r => { const to = r.on ? 1 : 0; if (lit[r.k] === undefined || CALM) lit[r.k] = to; if (lit[r.k] !== to) { lit[r.k] = to ? Math.min(1, lit[r.k] + dt / T.on) : Math.max(0, lit[r.k] - dt / T.off); moving = moving || lit[r.k] !== to; } });
      c.lineWidth = 1.2; c.strokeStyle = dark; c.globalAlpha = 0.6; s.rows.forEach(r => { if (lit[r.k] < 1) for (let i = 0; i < s.n; i++) line(c, strand(s, r.y, i), 1); });
      c.strokeStyle = glow; c.lineWidth = 1.4; s.rows.forEach(r => { const f = inout(lit[r.k]); if (!f) return; c.globalAlpha = r.on ? 1 : f; for (let i = 0; i < s.n; i++) line(c, strand(s, r.y, i), r.on ? f : 1); });
      s.rows.forEach(r => { const on = lit[r.k] > 0.96, x = s.end + 5; c.globalAlpha = 1; c.beginPath(); c.arc(x, r.y, on ? 4 : 3.4, 0, 7); if (on) { c.fillStyle = '#fff'; c.fill(); } else { c.strokeStyle = '#8b8696'; c.lineWidth = 1.5; c.stroke(); } });
      runs = runs.filter(u => {
        const r = s.rows.find(x => x.k === u.k); if (!r) { u.done(); return false; } u.a += dt / T.run; if (u.a >= 1) { u.done(); return false; } const P = strand(s, r.y, Math.floor(s.n / 2)), t = inout(u.a); c.strokeStyle = '#fff'; c.lineWidth = 2.6; for (let k = 0; k < 14; k++) { const a = t - 0.24 * (1 - k / 14), b = t - 0.24 * (1 - (k + 1) / 14); if (b <= 0) continue; const p = at(P, a), q = at(P, b); c.globalAlpha = Math.pow((k + 1) / 14, 2); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } const h = at(P, t); c.globalAlpha = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(h[0], h[1], 3, 0, 7); c.fill(); return true;
      });
      return moving || runs.length > 0;
    });
    return { wake: o.wake, run(k, done) { if (CALM) return done(); runs.push({ k, a: 0, done }); o.wake(); }, get draws() { return o.draws; } };
  };
})();
