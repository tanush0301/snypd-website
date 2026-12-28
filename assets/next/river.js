/* River: everything we found flows in, what you bought goes on as a bright line, what you sold turns green. Drawn once, then it rests. */
(function () {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = () => innerWidth >= 1000, T = { draw: 0.85, run: 1.05, gap: 0.12, tail: 0.16 };
  const mix = (a, b, t) => a + (b - a) * t, soft = t => { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (6 * t - 15) + 10); }, inout = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2, noise = i => { const v = Math.sin(i * 12.9898) * 43758.5453; return v - Math.floor(v); };

  window.river = function (host, ctx) {
    let p = 1, runs = [];
    /* m runs along the stream, c across it. Computer: left to right. Phone: top to bottom, in the left part. */
    function plan(o, d) {
      const W = wide(), X = W ? o.H : o.W, mid = W ? 0.5 : 0.18, all = W ? 1 : 0.36, slot = (j, n) => mid + (j - (n - 1) / 2) * Math.min(W ? 14 : 9, X * all * 0.8 / Math.max(1, n)) / X, inn = d.items.filter(i => !i.before), out = d.items.filter(i => i.sold), end = d.b + (d.s - d.b) * 0.6;
      const L = d.items.map((it, k) => {
        const j = inn.indexOf(it), q = out.indexOf(it), a = j < 0 ? 0 : slot(j, inn.length), z = q < 0 ? 0 : slot(q, out.length), c0 = all * (0.08 + 0.84 * noise(k + 3)) + (W ? 0 : 0), from = it.before ? d.b : 0, to = it.sold ? 1 : end;
        return { it, from, to, c: m => it.before ? mix(W ? 1.02 : -0.03, z, soft((m - d.b) / (d.s - d.b))) : m < d.b ? mix(c0, a, soft(m / d.b)) : it.sold ? mix(a, z, soft((m - d.b) / (d.s - d.b))) : a };
      });
      return { L, W, mid, all, at: (m, c) => W ? [m * o.W, c * o.H] : [c * o.W, m * o.H] };
    }
    function trace(c, P, l, a, b, n) { c.beginPath(); for (let k = 0; k <= n; k++) { const m = mix(a, b, k / n), q = P.at(m, l.c(m)); k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); }
    const o = window.lightBoard(host, (o, dt) => {
      const d = ctx.data(); if (!d) return false; const c = o.x, P = plan(o, d), N = d.found ? (P.W ? 76 : 40) : 0, grad = (a, b, s) => { const g = P.W ? c.createLinearGradient(a * o.W, 0, b * o.W, 0) : c.createLinearGradient(0, a * o.H, 0, b * o.H); s.forEach(x => g.addColorStop(x[0], x[1])); return g; };
      p = CALM ? 1 : Math.min(1, p + dt / T.draw); const now = inout(p); c.lineCap = 'round'; c.lineWidth = 1;
      c.strokeStyle = grad(0, d.b * 0.94, [[0, P.W ? '#a7a1b500' : '#a7a1b5aa'], [0.12, '#a7a1b5aa'], [0.6, '#a7a1b559'], [1, '#a7a1b500']]);
      for (let i = 0; i < N; i++) { const c0 = P.all * (i + 0.2 + 0.6 * noise(i)) / N, e = P.mid + (c0 - P.mid) * 0.3; c.globalAlpha = 0.35 + 0.5 * noise(i + 50); trace(c, P, { c: m => mix(c0, e, soft(m / d.b)) }, 0, Math.min(now, d.b * 0.94), 24); }
      const buy = grad(0, d.b, [[0, P.W ? '#c98bff00' : '#c98bff66'], [0.3, '#c98bff80'], [1, '#e9d2ff']]), go = grad(d.b, d.s, [[0, '#e9d2ff'], [1, '#2ee6a6']]);
      P.L.forEach(l => {
        c.globalAlpha = 1; c.lineWidth = 1.6; if (!l.it.before) { c.strokeStyle = buy; trace(c, P, l, 0, Math.min(now, d.b), 28); } if (now <= d.b) return; const e = Math.min(now, l.to); c.strokeStyle = l.it.sold ? go : '#c98bff'; trace(c, P, l, d.b, Math.min(e, l.it.sold ? d.s : l.to), 24); if (l.it.sold && e > d.s) { c.strokeStyle = '#2ee6a6'; trace(c, P, l, d.s, e, 2); }
        const dot = (m, col, r) => { if (now < m) return; const q = P.at(m, l.c(m)); c.fillStyle = col; c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.fill(); }; if (!l.it.before) dot(d.b, '#fff', 2.6); if (l.it.sold) dot(d.s, '#8ff7cf', 2.8); else dot(l.to, '#c98bff', 3.2);
      });
      runs = runs.filter(r => { const l = P.L[r.k]; if (!l || CALM) return false; r.a += dt / T.run; if (r.a >= 1) return false; if (r.a < 0) return true; const m = mix(l.from, l.to, inout(r.a)), a = Math.max(l.from, m - T.tail); for (let k = 0; k < 12; k++) { const u = mix(a, m, k / 12), v = mix(a, m, (k + 1) / 12), x = P.at(u, l.c(u)), y = P.at(v, l.c(v)); c.strokeStyle = m > d.s ? '#d6fff0' : '#fff'; c.lineWidth = 2.4; c.globalAlpha = Math.pow((k + 1) / 12, 2); c.beginPath(); c.moveTo(x[0], x[1]); c.lineTo(y[0], y[1]); c.stroke(); } const h = P.at(m, l.c(m)); c.globalAlpha = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(h[0], h[1], 2.8, 0, 7); c.fill(); return true; });
      return p < 1 || runs.length > 0;
    });
    return { wake: o.wake, play() { if (CALM) return o.wake(); p = 0; const d = ctx.data(), n = d ? d.items.length : 0; runs = Array.from({ length: Math.min(6, n) }, (_, k) => ({ k: Math.floor(k * n / Math.min(6, n)), a: -(T.draw * 0.7 + k * T.gap) / T.run })); o.wake(); }, get draws() { return o.draws; }, get busy() { return p < 1 || runs.length > 0; } };
  };
})();
