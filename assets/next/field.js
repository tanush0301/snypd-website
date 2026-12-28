/* Field of light: every thin line is a few listings, standing at the price they ask. Right of your line they ask more than you, so those light up. It moves when the answer changes, then it rests. */
(function () {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, T = { land: 0.72, shift: 0.34, spread: 0.3 }, LAG = 0.5, PAD = 12, TOP = 46, BASE = 34;
  const ease = t => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 4), clamp = v => Math.max(0, Math.min(1, v));

  /* We know three prices: a quarter asks less than lo, half less than t, three quarters less than hi. One curve with a single hill runs exactly through them; how far the thin ends reach is a guess, so they fade out. */
  const bell = q => { const s = q < 0.5 ? -1 : 1, t = Math.sqrt(-2 * Math.log(Math.min(q, 1 - q))); return s * (t - (2.30753 + 0.27061 * t) / (1 + 0.99229 * t + 0.04481 * t * t)); }, Q = bell(0.75);
  window.priceCurve = function (d) {
    const e = Math.max(0.5, d.t * 0.02), lo = Math.max(0.2, Math.min(d.lo, d.t - e)), hi = Math.max(d.hi, d.t + e), r = Math.log(d.t / lo), s = Math.log(hi / d.t), g = 2 * r * s / (r + s), part = (t, a, b) => { const c = t * t * (3 - 2 * t); return [c, t * (1 - t) * (1 - t) * a - t * t * (1 - t) * b]; }, at = q => { const z = bell(Math.max(0.001, Math.min(0.999, q))) / Q; if (z < -1) return lo * Math.exp((z + 1) * r); if (z > 1) return hi + (z - 1) * hi * s; const p = z < 0 ? part(z + 1, r, g) : part(z, g, s); return d.t * Math.exp(z < 0 ? r * (p[0] - 1) + p[1] : s * p[0] + p[1]); }, thick = q => { const h = 0.09, a = Math.max(0.001, q - h), b = Math.min(0.999, q + h); return (b - a) / Math.max(1e-6, at(b) - at(a)); };
    /* N lines: where they stand is exact; how tall they are (how close together sellers stand) only falls away from the top, so no hill is shown that we cannot know */
    const hill = N => { const L = Array.from({ length: N }, (_, i) => ({ p: at((i + 0.5) / N), h: thick((i + 0.5) / N) })), m = Math.max(...L.map(l => l.h)), k = L.findIndex(l => l.h === m); for (let i = k + 1; i < N; i++) L[i].h = Math.min(L[i].h, L[i - 1].h); for (let i = k - 1; i >= 0; i--) L[i].h = Math.min(L[i].h, L[i + 1].h); L.forEach((l, i) => { l.h = 0.05 + 0.95 * Math.pow(l.h / m, 0.8) * Math.min(1, 0.2 + 10 * Math.min(i + 0.5, N - i - 0.5) / N); }); const top = Math.max(...L.map(l => l.h)); L.forEach(l => { l.h /= top; }); return L; };
    return { at, hill, min: at(0.012), max: at(0.94), share(v) { let a = 0.001, b = 0.999; if (v <= at(a)) return 0; if (v >= at(b)) return 1; for (let i = 0; i < 24; i++) { const c = (a + b) / 2; if (at(c) < v) a = c; else b = c; } return (a + b) / 2; } };
  };

  window.field = function (host, ctx) {
    let key = null, a = 1, dur = 1, time = 0, from = [], to = [];
    function plan(s, N) {
      if (s.mode === 'load') return Array.from({ length: N }, (_, i) => ({ x: (i + 0.5) / N, h: 0.1 }));
      const c = window.priceCurve(s.d), n = s.d.n < 30 ? s.d.n : N, w = s.dom[1] - s.dom[0], L = c.hill(n);
      return Array.from({ length: N }, (_, i) => { const l = L[Math.floor(i * n / N)]; return { x: (l.p - s.dom[0]) / w, h: s.d.n < 30 ? 0.62 : l.h }; });
    }
    const now = N => to.map((l, i) => { const u = ease(a * (1 + LAG) - LAG * Math.abs(2 * i / N - 1)), f = from[i]; return { x: f.x + (l.x - f.x) * u, h: f.h + (l.h - f.h) * u }; });
    const o = window.lightBoard(host, (o, dt) => {
      const s = ctx.data(); if (!s) return false; const N = innerWidth >= 1000 ? 120 : 64, c = o.x, W = o.W - 2 * PAD, base = o.H - BASE, H = base - TOP, load = s.mode === 'load';
      if (s.key !== key || to.length !== N) { const n = plan(s, N), jump = to.length !== N || CALM, was = jump ? n : now(N); dur = load ? T.spread : /^load/.test(key || '') ? T.land : T.shift; from = was; to = n; a = jump ? 1 : 0; key = s.key; }
      a = Math.min(1, a + dt / dur); time += dt; const L = now(N), me = load ? 2 : (s.v - s.dom[0]) / (s.dom[1] - s.dom[0]), lit = c.createLinearGradient(0, TOP, 0, base), few = !load && s.d.n < 30;
      lit.addColorStop(0, '#fbf4ff'); lit.addColorStop(0.5, '#c98bff'); lit.addColorStop(1, '#8a2be0'); c.lineWidth = innerWidth >= 1000 ? 2 : 1.7;
      c.globalAlpha = 1; c.fillStyle = '#ffffff2e'; c.fillRect(PAD, base, W, 1);
      L.forEach((l, i) => {
        if (l.x < -0.01 || l.x > 1.01) return; const x = PAD + clamp(l.x) * W, h = l.h + (load && !CALM ? 0.1 * (1 + Math.sin(time * 5 - i * 0.16)) : 0), y = base - h * H, on = l.x > me; c.globalAlpha = on ? 1 : load ? 0.6 : 0.62; c.strokeStyle = on ? lit : '#8b8696'; c.beginPath(); c.moveTo(x, base); c.lineTo(x, y); c.stroke();
        if (few) { c.fillStyle = on ? '#f1e2ff' : '#a7a1b5'; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
      });
      return a < 1 || load && !CALM;
    });
    return { wake: o.wake, get draws() { return o.draws; }, get busy() { return a < 1; } };
  };
})();
