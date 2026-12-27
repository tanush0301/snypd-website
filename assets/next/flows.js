/* Flows: the first row of items is wired to the number at the top. When an item is bought or sold, a light carries its money there. Nothing moves in between. */
(function () {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = () => innerWidth >= 1000;
  const COL = { save: '#b45cff', earn: '#2ee6a6', none: '#77717f' }, T = { speed: 1250, min: 0.5, max: 0.95, tail: 0.22 };
  const inout = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;

  /* corners become quarter turns; the result is a list of points with the length so far */
  function bend(P, R) {
    const L = [P[0]]; for (let i = 1; i < P.length - 1; i++) { const [a, b, c] = [P[i - 1], P[i], P[i + 1]], la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, r = Math.min(R[i - 1], la / 2, lc / 2), p = [0, 1].map(k => b[k] + (a[k] - b[k]) / la * r), q = [0, 1].map(k => b[k] + (c[k] - b[k]) / lc * r); for (let k = 0; k <= 8; k++) { const t = k / 8, v = 1 - t; L.push([0, 1].map(m => v * v * p[m] + 2 * v * t * b[m] + t * t * q[m])); } }
    L.push(P[P.length - 1]); let s = 0; const D = L.map((p, i) => (s += i ? Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) : 0)); return { L, D, len: s };
  }
  function at(w, u) { const s = Math.max(0, Math.min(1, u)) * w.len; let i = 1; while (i < w.D.length - 1 && w.D[i] < s) i++; const a = w.D[i - 1], k = w.D[i] - a ? (s - a) / (w.D[i] - a) : 0; return [0, 1].map(m => w.L[i - 1][m] + (w.L[i][m] - w.L[i - 1][m]) * k); }

  window.flows = function (host, ctx) {
    let runs = [];
    function way(to, row, id) {
      const n = row.length, g = wide() ? 5 : Math.min(4, 8 / Math.max(1, n - 1)), k = row.findIndex(c => c.id === id), m = to.edge;
      if (k < 0) { const c = ctx.one(id); return c && bend([[c.x, c.y], [m, c.y], [m, to.y], [to.x, to.y]], [10, 10]); }
      const c = row[k], r = 10 + (n - 1 - k) * g, y = c.y - 12 - k * g, x = m + k * g, t = to.y + (k - (n - 1) / 2) * g; return bend([[c.x, c.y], [c.x, y], [x, y], [x, t], [to.x, t]], [10, r, r]);
    }
    const o = window.lightBoard(host, (o, dt) => {
      const c = o.x, to = ctx.to(), row = ctx.row(); if (!to) { runs.forEach(r => r.end()); runs = []; return false; } c.lineCap = 'round'; c.lineJoin = 'round';
      row.forEach(i => { const w = way(to, row, i.id); c.strokeStyle = COL[i.kind]; c.globalAlpha = i.kind === 'none' ? 0.5 : 0.75; c.lineWidth = 1; c.beginPath(); w.L.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); });
      runs = runs.filter(r => {
        const w = way(to, row, r.id); if (!w) { r.end(); return false; } r.d = r.d || Math.min(T.max, Math.max(T.min, w.len / T.speed)); r.a += dt / r.d; if (r.a >= 1) { r.end(); return false; } if (r.a < 0) return true;
        const t = inout(r.a); c.strokeStyle = r.col; c.lineWidth = 2.4; for (let k = 0; k < 16; k++) { const a = t - T.tail * (1 - k / 16), b = t - T.tail * (1 - (k + 1) / 16); if (b <= 0) continue; const p = at(w, a), q = at(w, b); c.globalAlpha = Math.pow((k + 1) / 16, 2); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } const h = at(w, t); c.globalAlpha = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(h[0], h[1], 2.8, 0, 7); c.fill(); return true;
      });
      return runs.length > 0;
    });
    return { wake: o.wake, run(id, kind, end, wait) { if (CALM) return end(); runs.push({ id, col: kind === 'earn' ? '#8ff7cf' : kind === 'none' ? '#d9d3e2' : '#f1e2ff', a: -(wait || 0), end }); o.wake(); }, get draws() { return o.draws; }, get busy() { return runs.length; } };
  };
})();
