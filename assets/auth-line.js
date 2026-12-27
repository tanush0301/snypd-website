/* The line of light on the sign-up page: the search the visitor brought along, lit further with every finished step.
   auth.js calls SNYPD_LINE({view, hunt, email, pw, code, done}) after each draw and keystroke. Decoration only:
   if this file fails to load, the form works the same. Nothing moves by itself and reduced motion is respected. */
(function () {
  var box = document.getElementById('au-line'), mid = document.getElementById('au-main');
  if (!box || !mid) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, X = [0, .5, 1];
  var lane = box.querySelector('.lane'), c = box.querySelector('canvas'), dots = box.querySelectorAll('.lane i'), names = box.querySelectorAll('.steps span');
  var nm = box.querySelector('.nm'), words = nm.querySelector('b'), more = nm.querySelector('.mx'), state = nm.querySelector('.st');
  var now = 0, goal = 0, raf = 0, on = false;
  function wide() { return innerWidth >= 900; }
  function paint() {
    if (!lane.offsetWidth) return;
    var q = Math.min(2, devicePixelRatio || 1), w = c.offsetWidth, h = c.offsetHeight, x = c.getContext('2d'), i, g;
    c.width = w * q; c.height = h * q; x.scale(q, q);
    var y = h - 4, l = 6, r = lane.offsetWidth - 6, L = l + (r - l) * now, N = wide() ? 13 : 9, sp = wide() ? 13 : 5, top = h * (wide() ? .2 : .5);
    /* listings coming in from the right edge, bent down to the point the visitor has reached */
    for (i = 0; i < N; i++) {
      var s = (i - (N - 1) / 2) * sp;
      g = x.createLinearGradient(w, 0, L, 0); g.addColorStop(0, '#a7a1b500'); g.addColorStop(.35, '#a7a1b5'); g.addColorStop(1, '#b45cff');
      x.strokeStyle = g; x.lineWidth = 1; x.globalAlpha = .62 - Math.abs(i - (N - 1) / 2) / N * .8;
      x.beginPath(); x.moveTo(w, top + s); x.bezierCurveTo(L + (w - L) * .5, top + s, L + (w - L) * .3, y - h * .16 + s * .35, L, y); x.stroke();
    }
    x.lineCap = 'round'; x.lineWidth = 1; x.strokeStyle = '#a7a1b5'; x.globalAlpha = .38; x.beginPath(); x.moveTo(l, y); x.lineTo(r, y); x.stroke(); x.globalAlpha = 1;
    if (now > 0) { g = x.createLinearGradient(l, 0, L, 0); g.addColorStop(0, '#b45cff66'); g.addColorStop(1, '#c98bff'); x.strokeStyle = g; x.lineWidth = 2; x.beginPath(); x.moveTo(l, y); x.lineTo(L, y); x.stroke(); }
    for (i = 0; i < 3; i++) { dots[i].style.left = l + (r - l) * X[i] + 'px'; dots[i].classList.toggle('on', now >= X[i] - .005); names[i].style.left = X[i] * 100 + '%'; names[i].classList.toggle('on', now >= X[i] - .005); }
  }
  function step() { raf = 0; var d = goal - now; now = calm || Math.abs(d) < .002 ? goal : now + d * .12; paint(); if (now !== goal) raf = requestAnimationFrame(step); }
  function put(el, t) { if (el.textContent !== t) el.textContent = t; }
  window.SNYPD_LINE = function (s) {
    var show = s.view === 'signup' || s.view === 'verify' || s.done && on;
    if (show !== on || box.hidden === show) { on = show; box.hidden = !show; mid.classList.toggle('solo', !show); }
    if (!show) return;
    var hunt = s.hunt || [];
    if (hunt.length) nm.setAttribute('data-carried-search', ''); else nm.removeAttribute('data-carried-search');
    /* set only when the words change: i18n.js translates the fixed texts in place */
    if (words.getAttribute('data-w') !== (hunt[0] || '-')) { words.setAttribute('data-w', hunt[0] || '-'); words.textContent = hunt[0] || 'Your first search'; words.title = hunt[0] || ''; }
    put(more, hunt.slice(1).join(' \u00b7 '));
    var key = s.done ? 'Watching' : s.view === 'verify' ? 'One step left' : 'Not running yet';
    if (state.getAttribute('data-k') !== key) { state.setAttribute('data-k', key); state.textContent = key; }
    box.classList.toggle('run', !!s.done);
    goal = s.done ? 1 : s.view === 'verify' ? (s.code ? .8 : .5) : (s.email ? .2 : .02) + (s.pw >= 6 ? .2 : 0);
    if (!raf) raf = requestAnimationFrame(step);
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);
  addEventListener('resize', paint);
})();
