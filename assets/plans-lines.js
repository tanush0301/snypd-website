/* /plans: draws the lines of light and opens one plan at a time. Looks only: prices, plans and payment are in plans.html. */
(function () {
/* One line of light per search, fanning in from the right. kind: "free" = lit for the free days, then dashed; "pass" = stops by itself. */
function fan(c, n, o) {
  if (!c.offsetWidth) return;
  const [x, W, H] = COMET.pen(c), p = o.p === undefined ? 1 : o.p, mid = H / 2, bw = Math.min(W * .5, 170), gap = n > 1 ? Math.min(o.gap || 14, (H - 10) / (n - 1)) : 0, X = W - bw;
  x.beginPath(); x.rect(W * (1 - p), 0, W * p, H); x.clip(); x.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const y = mid + (i - (n - 1) / 2) * gap, g = x.createLinearGradient(W, 0, 0, 0), stop = o.kind === 'pass' ? X * .45 : o.kind === 'free' ? X * .6 : 0;
    g.addColorStop(0, '#f1e2ff00'); g.addColorStop(.12, '#e2c2ff'); g.addColorStop(bw / W, '#b45cff'); g.addColorStop(1, o.kind === 'pass' ? '#b45cff' : '#b45cff14');
    x.globalAlpha = o.lit ? 1 : .55; x.strokeStyle = g; x.lineWidth = o.lit ? 1.75 : 1.25;
    x.beginPath(); x.moveTo(W, mid); x.bezierCurveTo(W - bw * .5, mid, X + bw * .5, y, X, y); x.lineTo(stop, y); x.stroke();
    if (o.kind === 'free') { x.strokeStyle = '#a7a1b5'; x.globalAlpha *= .6; x.lineWidth = 1.25; x.setLineDash([2, 7]); x.beginPath(); x.moveTo(stop - 7, y); x.lineTo(0, y); x.stroke(); x.setLineDash([]); }
    if (o.kind === 'pass') { x.beginPath(); x.moveTo(stop, y - 6); x.lineTo(stop, y + 6); x.stroke(); }
    x.globalAlpha = o.lit ? 1 : .7; x.fillStyle = '#f5f3f8'; x.beginPath(); x.arc(X, y, n > 5 ? 2 : 2.6, 0, 7); x.fill();
  }
}
/* draws the lines in once, from the right */
function run(c, n, o) {
  cancelAnimationFrame(c.raf); if (COMET.calm) return fan(c, n, o);
  const t0 = performance.now(), f = t => { const u = Math.min(1, Math.max(0, (t - t0) / 520)); fan(c, n, { ...o, p: 1 - Math.pow(1 - u, 3) }); if (u < 1) c.raf = requestAnimationFrame(f); }; c.raf = requestAnimationFrame(f);
}
const all = [...document.querySelectorAll('.row')], draw = (r, go) => (go ? run : fan)(r.querySelector('canvas'), COUNT[r.dataset.n] || 1, { lit: r.classList.contains('open'), kind: r.dataset.n, gap: 13 });
let COUNT = {};
/* a closed row's button and links must not be reachable by keyboard */
all.forEach(r => { r.querySelector('.pan').inert = !r.classList.contains('open'); });
function toggle(r, on) { all.forEach(o => { const up = o === r && on, had = o.classList.contains('open'); o.classList.toggle('open', up); o.querySelector('h3 button').setAttribute('aria-expanded', up); o.querySelector('.pan').inert = !up; if (up || had) draw(o, up); }); }
/* plans.html: how many searches each plan has; and open one plan (after a closed checkout, or from a link to #card-pro) */
window.drawPlans = n => { COUNT = n; all.forEach(r => { const c = r.querySelector('canvas'); let w = 0; new ResizeObserver(() => { if (c.offsetWidth !== w) { const first = !w; w = c.offsetWidth; draw(r, first || r.classList.contains('open')); } }).observe(c); }); };
window.openPlan = k => { const r = document.getElementById('card-' + k); if (r && !r.classList.contains('open')) toggle(r, true); };
all.forEach(r => { const b = r.querySelector('h3 button'); b.addEventListener('click', () => { toggle(r, !r.classList.contains('open'));
  /* a row closing above must not push the tapped one out of sight */
  const t0 = performance.now(), keep = t => { const y = b.getBoundingClientRect().top; if (y < 72) scrollBy(0, y - 72); if (t - t0 < 340) requestAnimationFrame(keep); }; requestAnimationFrame(keep); }); });
const hash = () => { const m = /^#card-([a-z]+)$/.exec(location.hash); if (m) openPlan(m[1]); }; hash(); addEventListener('hashchange', hash);
document.getElementById('faq-all').addEventListener('click', e => { document.getElementById('questions').classList.remove('short'); e.target.hidden = true; });
})();
