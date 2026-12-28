/* Dot hills, same look as the Comet homepage. Nothing here loops: a hill is drawn when something changes, then it stops. */
(function () {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, GREY = '#a7a1b5', PURPLE = '#b45cff';
  const step = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

  /* one drawing surface; paint(dt) answers true while it still has something to move */
  function surface(c, paint) {
    const x = c.getContext('2d'), S = { c, x, W: 0, H: 0, sky: new Float32Array(0), draws: 0 };
    let raf = 0, last = 0;
    S.size = () => {
      const D = Math.min(devicePixelRatio || 1, 2); S.W = c.clientWidth; S.H = c.clientHeight;
      if (!S.W || !S.H) return false;
      const w = Math.round(S.W * D), h = Math.round(S.H * D);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; S.sky = new Float32Array(Math.ceil(S.W / 3) + 4); }
      x.setTransform(D, 0, 0, D, 0, 0); return true;
    };
    const frame = n => {
      raf = 0; if (!S.size()) { last = 0; return; }
      const dt = last ? Math.min(0.05, (n - last) / 1000) : 0.016; last = n;
      x.clearRect(0, 0, S.W, S.H); S.sky.fill(1e9); S.draws++;
      const more = paint(S, dt); x.globalAlpha = 1;
      if (more && !document.hidden) raf = requestAnimationFrame(frame); else last = 0;
    };
    S.wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    new ResizeObserver(S.wake).observe(c); document.addEventListener('visibilitychange', S.wake);
    return S;
  }
  /* rows run from front to back; a dot behind a nearer hill is skipped */
  function row(S, X, Y, dot) {
    for (let j = 0; j < X.length; j++) if (Y[j] < S.sky[Math.max(0, Math.min(S.sky.length - 1, X[j] / 3 | 0))]) dot(j);
    for (let j = 1; j < X.length; j++) for (let b = Math.max(0, Math.ceil(X[j - 1] / 3)); b <= Math.min(S.sky.length - 1, X[j] / 3); b++) {
      const v = Y[j - 1] + (Y[j] - Y[j - 1]) * (b * 3 - X[j - 1]) / (X[j] - X[j - 1]) + 1.5; if (v < S.sky[b]) S.sky[b] = v;
    }
  }
  const square = (x, X, Y, r) => x.fillRect(X - r / 2, Y - r / 2, r, r);

  /* every search is a hill: set([{h: 0..1, lit}]), check() sends one wave across, pop(i) lifts a hill */
  window.watchHills = function (c) {
    let hills = [], wave = 9, pops = [];
    const S = surface(c, (S, dt) => {
      const { x, W, H } = S, wide = W > 700, L = wide ? 30 : 22, st = wide ? 10 : 6.5, tall = H > 280, y0 = tall ? H - 92 : H * (wide ? 0.62 : 0.70), y1 = H - 5, amp = H * (tall ? 0.68 : wide ? 0.42 : 0.35), left = wide ? W * 0.34 : 0, span = W - left;
      let moving = false; wave += dt / 1.3; if (wave < 1.25) moving = true;
      const n = hills.length, sg = Math.min(tall ? 112 : wide ? 74 : 44, span / Math.max(2, n) * 0.36);
      hills.forEach((h, i) => { h.x = left + span * (n === 1 ? 0.5 : 0.12 + 0.76 * i / (n - 1)); h.k = 0.42 + (i % 2) * 0.2; for (const p of ['v', 'l']) { const d = h['to' + p] - h[p]; if (Math.abs(d) > 0.004 && !CALM) { h[p] += d * Math.min(1, dt * 7); moving = true; } else h[p] = h['to' + p]; } });
      pops = pops.filter(p => { p.a += dt; return p.a < 1.6; }); if (pops.length) moving = true;
      for (let i = L - 1; i >= 0; i--) {
        const k = i / (L - 1), y = y0 + (y1 - y0) * Math.pow(k, 1.1), X = [], Y = [], hue = [], lift = [], r = 1.1 + k * 1.3, al = (0.26 + 0.6 * k) * step(-0.02, 0.3, k);
        for (let X0 = -6 + (i % 2) * st / 2; X0 < W + 8; X0 += st) {
          let v = 0, p = 0;
          for (const h of hills) { const a = (X0 - h.x) / sg, b = (k - h.k) / 0.2, e = a * a + b * b; if (e < 9) { const g = Math.exp(-e) * h.v; v += g; p += g * h.l; } }
          const q = CALM ? 0 : Math.exp(-Math.pow((X0 / W - wave * 1.1 + 0.05) / 0.07, 2));
          X.push(X0); Y.push(y - amp * v - q * 5 + Math.sin(X0 * 0.013 + i * 0.5) * 1.6); hue.push(v > 0.05 ? p / v * step(0.05, 0.22, v) : 0); lift.push(q);
        }
        row(S, X, Y, j => { x.globalAlpha = Math.min(1, al * (wide ? step(left * 0.55, left * 1.1, X[j]) : step(-0.2, 0.5, k)) + lift[j] * 0.35); x.fillStyle = hue[j] > 0.5 || lift[j] > 0.5 ? PURPLE : GREY; square(x, X[j], Y[j], r); });
      }
      pops.forEach(p => { const h = hills[p.i]; if (!h) return; const Y = y0 + (y1 - y0) * Math.pow(h.k, 1.1) - amp * h.v, s = Math.sin(Math.min(1, p.a / 1.6) * Math.PI); x.fillStyle = '#e6ccff'; x.globalAlpha = s * 0.24; x.beginPath(); x.arc(h.x, Y, 4 + 10 * s, 0, 7); x.fill(); x.globalAlpha = s; x.beginPath(); x.arc(h.x, Y, 3, 0, 7); x.fill(); h.top = Y; });
      hills.forEach(h => { h.top = y0 + (y1 - y0) * Math.pow(h.k, 1.1) - amp * h.v; });
      return moving && !CALM;
    });
    return {
      set(list) { hills = list.map((o, i) => { const was = hills[i] || { v: 0, l: o.lit ? 1 : 0 }; return Object.assign(was, { tov: o.h, tol: o.lit ? 1 : 0 }); }); S.wake(); },
      check() { wave = 0; S.wake(); }, pop(i) { pops.push({ i, a: 0 }); S.wake(); },
      at: i => hills[i] && [hills[i].x, hills[i].top || 0], near(px) { let b = -1, d = 90; hills.forEach((h, i) => { const e = Math.abs(h.x - px); if (e < d) { d = e; b = i; } }); return b; }, get draws() { return S.draws; }
    };
  };

  /* asking prices of one item: a log-normal through a quarter, half and three quarters; purple is up to the limit */
  window.priceHill = function (c) {
    let to = null, s = null, mark = null;
    const S = surface(c, (S, dt) => {
      if (!to) return false;
      let moving = false; for (const k in to) { const d = to[k] - s[k]; if (Math.abs(d) > 0.05 && !CALM) { s[k] += d * Math.min(1, dt * 12); moving = true; } else s[k] = to[k]; }
      const { x, W, H } = S, L = 20, st = W > 420 ? 7 : 5.5, top = Math.max(s.hi * 1.4, s.lim * 1.15), mu = Math.log(s.m), sg = Math.max(0.12, Math.log(s.hi / s.lo) / 1.349), pdf = p => { if (p <= 0) return 0; const z = (Math.log(p) - mu) / sg; return Math.exp(-z * z / 2) / p; }, pk = pdf(Math.exp(mu - sg * sg)), y0 = H * 0.66, y1 = H - 30, amp = H * 0.6;
      for (let i = L - 1; i >= 0; i--) {
        const k = i / (L - 1), y = y0 + (y1 - y0) * Math.pow(k, 1.15), X = [], Y = [], fall = 1 - 0.88 * step(0.45, 1, k), r = 1.1 + k * 1.2;
        for (let a = (i % 2) * st / 2; a <= W; a += st) { const u = a / W * top; X.push(a); Y.push(y - amp * (0.5 + 0.5 * k) * fall * (pdf(u) / pk) * (0.9 + 0.1 * Math.sin(a * 0.05 + i * 0.6)) + Math.sin(a * 0.02 + i) * 1.2); }
        row(S, X, Y, j => { const hit = X[j] / W * top <= s.lim; x.globalAlpha = (0.3 + 0.6 * k) * (hit ? 1 : 0.7); x.fillStyle = hit ? PURPLE : GREY; square(x, X[j], Y[j], r); });
      }
      x.globalAlpha = 1; x.textAlign = 'center'; x.font = '600 14px FunnelS, sans-serif';
      const at = p => Math.max(24, Math.min(W - 24, p / top * W)), mx = at(s.m); x.fillStyle = '#f5f3f8'; x.fillText('\u20ac' + Math.round(s.m) + ' usual', Math.max(38, mx), H - 7); x.fillStyle = '#aaa5b5';
      for (const p of [s.lo, s.hi]) if (Math.abs(at(p) - mx) > 62) x.fillText('\u20ac' + Math.round(p), at(p), H - 7);
      if (mark != null) { const X = at(mark); x.fillStyle = '#f7f5fa'; x.fillRect(X - 1, H * 0.12, 2, y1 - H * 0.12); x.beginPath(); x.arc(X, H * 0.12, 5, 0, 7); x.fill(); }
      return moving;
    });
    document.fonts.ready.then(S.wake);
    return { set(o, price) { to = { lo: o.lo, m: o.m, hi: o.hi, lim: o.lim }; if (!s) s = Object.assign({}, to); mark = price == null ? null : price; S.wake(); } };
  };
})();
