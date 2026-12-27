/* Lights: thin lines run from Vinted into the search buttons. A light runs along them when a search finds something. Nothing moves in between. */
(function () {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = () => innerWidth >= 1000;
  const inout = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;

  /* one canvas; paint(o, dt) answers true while something still moves */
  function board(host, paint, tick) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), o = { c, x, W: 0, H: 0, draws: 0 }; host.append(c); let raf = 0, last = 0, seen = true, dead = false;
    const frame = n => {
      raf = 0; if (dead) return; o.W = c.clientWidth; o.H = c.clientHeight; if (!o.W || !o.H) { last = 0; return; }
      const D = Math.min(devicePixelRatio || 1, wide() ? 1.5 : 2), w = Math.round(o.W * D), h = Math.round(o.H * D); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      const dt = last ? Math.min(0.05, (n - last) / 1000) : 0.016; last = n; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, o.W, o.H); o.draws++;
      const more = paint(o, dt); x.globalAlpha = 1; if (more && !CALM && seen && !document.hidden) raf = requestAnimationFrame(frame); else last = 0;
    };
    o.wake = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) o.wake(); }), ro = new ResizeObserver(o.wake), iv = tick ? setInterval(() => { if (seen && !document.hidden) o.wake(); }, tick) : 0;
    io.observe(c); ro.observe(c); document.addEventListener('visibilitychange', o.wake);
    o.end = () => { dead = true; clearInterval(iv); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', o.wake); c.remove(); };
    return o;
  }

  function lights(host, ctx) {
    let ends = [], pulses = [], sweep = 9; const N = 7;
    const at = (o, j, i, t) => {
      const w = wide(), n = Math.max(1, ends.length), s = (i - 3) * (w ? 9 : 5), gap = Math.min(w ? 34 : 18, (w ? 150 : 70) / n), y0 = (w ? 58 : 8) + (n - 1 - j) * gap, X = ends[j].x, H = o.H, W = o.W;
      const a = [W + 12, y0 + s], b = [W * (w ? 0.66 : 0.52), y0 + s * 0.7 + 6], c = [X + (W - X) * 0.24, H - (w ? 24 : 16) + s * 0.22], d = [X + s * 0.55, H], u = 1 - t;
      return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];
    };
    const o = board(host, (o, dt) => {
      const x = o.x; ends = ctx.ends(); sweep += dt / 1.1; let moving = sweep < 1.3; x.lineCap = 'round';
      ends.forEach((e, j) => {
        const g = x.createLinearGradient(o.W, 0, e.x, 0); g.addColorStop(0, '#a7a1b500'); g.addColorStop(0.35, e.lit ? '#a7a1b566' : '#a7a1b530'); g.addColorStop(1, e.lit ? '#b45cff' : '#a7a1b540'); x.strokeStyle = g; x.lineWidth = 1;
        for (let i = 0; i < N; i++) { x.globalAlpha = e.lit ? 0.75 - Math.abs(i - 3) * 0.14 : 0.5; x.beginPath(); for (let k = 0; k <= 34; k++) { const p = at(o, j, i, k / 34); k ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke(); }
        if (sweep < 1.3 && e.lit && !CALM) run(o, j, 3, sweep / 1.1, 0.14, '#d9d3e2', 1.2, 0.5);
      });
      pulses = pulses.filter(p => { p.a += dt / 1.15; const j = ends.findIndex(e => e.id === p.id); if (j < 0) return false; if (p.a < 0) { moving = true; return true; } if (p.a >= 1) { ctx.hit(p.id); return false; } moving = true; run(o, j, p.i, inout(p.a), 0.2, '#f1e2ff', 2.4, 1); return true; });
      return moving;
    });
    function run(o, j, i, t, len, col, lw, al) {
      const x = o.x; x.strokeStyle = col; x.lineWidth = lw;
      for (let k = 0; k < 14; k++) { const a = t - len * (1 - k / 14), b = t - len * (1 - (k + 1) / 14); if (b <= 0 || a >= 1) continue; const p = at(o, j, i, Math.max(0, a)), q = at(o, j, i, Math.min(1, b)); x.globalAlpha = al * Math.pow((k + 1) / 14, 2); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }
      if (lw > 2 && t < 1) { const h = at(o, j, i, t); x.globalAlpha = 1; x.fillStyle = '#fff'; x.beginPath(); x.arc(h[0], h[1], 2.6, 0, 7); x.fill(); }
    }
    return { set() { o.wake(); }, check() { sweep = 0; o.wake(); }, arrive(l) { l.slice(-6).forEach((f, k) => pulses.push({ id: f.s, i: (k * 3 + f.id) % N, a: -k * 0.16 })); o.wake(); }, end() { o.end(); }, get draws() { return o.draws; } };
  }

  window.lights = lights;
  window.lightBoard = board;
})();
