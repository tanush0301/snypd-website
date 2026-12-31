/* The new dashboard (27 Dec 2026, website outreach/83 step 2): draws the pages. Everything it knows comes from SnypdDash
   (data.js, reach.js, own.js, worth.js, price.js). Titles, shop names and search words are written by strangers: they pass through
   esc() before they are drawn, and carry data-i18n-skip so the French texts leave them alone. Keep this file pure ASCII. */
(function () {
  const $ = id => document.getElementById(id), all = (s, r) => [...(r || document).querySelectorAll(s)];
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, WIDE = matchMedia('(min-width:1000px)');
  const D = window.SnypdDash, B = D.bought, W = D.worth, REAL = D.real || { on: false, fit: f => f, doubt: () => false, start() {}, use() {} }, RULES = window.searchRules, WORDS = window.SnypdHuntWords, PLANS = '/plans', SK = ' data-i18n-skip';
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), icon = n => '<svg class="ic"><use href="#i-' + n + '"/></svg>';
  const SIGN = { EUR: '\u20ac', GBP: '\u00a3', USD: '$', PLN: 'z\u0142', CZK: 'K\u010d', SEK: 'kr', DKK: 'kr', HUF: 'Ft', RON: 'lei' };
  const sum = (n, c) => { if (n === null || n === undefined) return 'No price'; const v = Number.isInteger(n) ? String(n) : n.toFixed(2), g = SIGN[c || 'EUR'] || esc(c); return /^[\u20ac\u00a3$]$/.test(g) ? g + v : v + ' ' + g; }, eur = n => sum(n, 'EUR'), cent = n => Math.round(n * 100) / 100;
  /* a picture from Vinted; one that is missing or does not load leaves a quiet empty frame */
  const pic = (u, x) => u ? '<img src="' + esc(u) + '" alt=""' + (x || '') + '>' : '<span class="nopic"></span>', BIG = ' loading="lazy" width="240" height="300"';
  document.addEventListener('error', e => { const i = e.target; if (i && i.tagName === 'IMG') { const s = document.createElement('span'); s.className = 'nopic'; i.replaceWith(s); } }, true);

  /* ---------- who is looking. state: paid | trial | new (free days not started) | free (free days over) ---------- */
  let plan = D.planOf(null), state = 'new', PAID = false, PRICES = false, searches = [], finds = [], bought = [];
  const set = { get push() { return D.push.state === 'on'; }, get quiet() { return D.prefs.quiet; }, get stats() { return D.prefs.counted; }, get mail() { return D.prefs.news(); }, get sound() { return D.keep('snypd_feed_sound') !== 'off'; } };
  /* is there any way finds reach this person with SNYPD closed: here, on another device of the account, or in Discord */
  const reached = () => set.push || D.discord.on || D.push.others.length > 0;
  let filter = 0, sort = D.keep('snypd_pr_sort') === 'best' ? 'best' : 'new', cheap = D.keep('snypd_pr_cheap') === '1', running = false, lastCheck = 0, view = 'finds', booted = false;
  const S = id => searches.find(s => s.id === id), visible = f => !!S(f.s) && !hid.has(f.seller), hid = new Set(), always = () => state === 'paid' || state === 'trial';
  function account() { plan = D.plan; PAID = plan.paid; PRICES = plan.prices || plan.fresh || REAL.on; state = PAID ? 'paid' : plan.trial ? 'trial' : plan.fresh ? 'new' : 'free'; if (!PRICES) cheap = false; }
  function takeSearches() { const was = new Map(searches.map(s => [s.id, s])); searches = D.searches.map(s => { const L = RULES.link(s.link), o = was.get(s.id); return Object.assign({}, s, { kept: (L && L.kept) || [], broken: (L && L.problem) || '', wait: D.waiting.includes(s.site), born: o && o.born }); }); if (filter && !S(filter)) filter = 0; }
  const ago = t => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : Math.floor(m / 60) + ' h ago'; };
  const LOW = $('notice-low'); let older = [];

  /* messages someone closed stay closed for a while, on this device */
  const HUSH = 'snypd_next_hush', HOLD = { push: 3, free: 2, trial: 1, flood: 7, bpay: 7, end: 3, want: 2, tell: 365, news: 30 }, NEWSDAY = 'snypd_next_news';
  /* on how many days this device used the new page: the questions about it come from the second day on, or on the way back from another page */
  const TRIED = (() => { let x = {}; try { x = JSON.parse(D.keep('snypd_next_days') || '{}') || {}; } catch (e) { /* start again */ } const d = new Date().toISOString().slice(0, 10); if (x.d !== d) { x = { d, n: (Number(x.n) || 0) + 1 }; D.keep('snypd_next_days', JSON.stringify(x)); } return x.n; })();
  /* four short questions about this page, kept by the server (feedback_responses N1 to N4); NB = why someone goes back. The first one stands on Finds, the others follow a tap */
  const PARTS = [['finds', 'Finds'], ['searches', 'Searches'], ['prices', 'Prices'], ['bought', 'Bought']], ROUND = ['N1', 'N2', 'N3', 'N4'], ASK = {
    N1: ['How do you like the new dashboard?', [['love', 'I love it'], ['good', 'It is good'], ['okay', 'It is okay'], ['no', 'Not for me']]],
    N2: ['Which part helps you most?', PARTS.concat([['none', 'None of them yet']])],
    N3: ['What should we change first?', PARTS.concat([['alerts', 'Alerts'], ['speed', 'How fast it is'], ['nothing', 'Nothing, it is fine']]), 'What exactly? (optional)'],
    N4: ['What should we add?', [['app', 'An app for my phone'], ['price_drop', 'An alert when a price drops'], ['telegram', 'Alerts on Telegram'], ['other', 'Something else'], ['nothing', 'Nothing is missing']], 'Your own idea (optional)'],
    NB: ['Why are you going back?', [['missing', 'Something is missing'], ['broken', 'Something did not work'], ['used', 'I am used to the old one'], ['slow', 'It feels slower']], 'Tell us more (optional)']
  };
  let roamed = false, half = null; const mayTell = () => !!(D.boot && D.boot.dash && D.boot.dash.choose && Array.isArray(D.boot.feedback_done)), unasked = () => mayTell() ? ROUND.filter(q => !D.boot.feedback_done.includes(q)) : [], askRound = () => unasked()[0] === 'N1' && (TRIED >= 2 || roamed), canMiss = () => mayTell() && !D.boot.feedback_done.includes('ND');
  const picks = q => '<div class="tellq" role="group" aria-label="' + ASK[q][0] + '">' + ASK[q][1].map(a => '<button type="button" data-ans="' + q + ':' + a[0] + '" aria-pressed="false">' + a[1] + '</button>').join('') + '</div>';
  const dismissed = (() => { try { return JSON.parse(D.keep(HUSH) || '{}') || {}; } catch (e) { return {}; } })(), hushed = k => Date.now() - (Number(dismissed[k]) || 0) < (HOLD[k] || 3) * 864e5, hush = k => { dismissed[k] = Date.now(); D.keep(HUSH, JSON.stringify(dismissed)); };

  /* ---------- finds: a grid that can take a flood ---------- */
  let look = D.keep('snypd_next_look') === 'list' ? 'list' : 'photos', stage = null, info = { count: 0, more: false, last: 0 }, loaded = false, overdue = false;
  const gap = f => f.usual === null || f.price === null ? null : f.real ? Math.round(f.usual - f.price) : cent(f.usual - f.price);
  function under(f) {
    if (f.gone) return '<span class="under no">Gone, may have sold</span>'; if (!PRICES) return '<a class="under no" href="' + PLANS + '">See usual price</a>';
    const d = gap(f); if (d === null) return '<span class="under no"' + (f.brand ? SK : '') + '>' + (f.brand ? esc(f.brand) : 'No usual price yet') + '</span>';
    if (REAL.doubt(f)) return '<button type="button" class="under warn" data-price="' + f.id + '">Far below usual, check it</button>';
    return '<button type="button" class="under' + (d > 0 ? '' : ' no') + '" data-price="' + f.id + '">' + (d > 0 ? sum(d, f.cur) + ' under usual' : d < 0 ? sum(-d, f.cur) + ' over usual' : 'The usual price') + '</button>';
  }
  const out = (f, x) => 'href="' + esc(f.url) + '" target="' + D.linkTarget() + '" rel="noopener external"' + (x || '');
  function card(f, ex) {
    const go = ex ? '' : out(f, ' data-open="' + f.id + '"'), e = document.createElement('article'), meta = [f.size, f.cond].filter(Boolean); e.className = 'find' + (f.gone ? ' gone' : '') + (f.fresh ? ' fresh' : ''); e.dataset.id = f.id; e.dataset.sig = sigOf(f);
    e.innerHTML = '<a class="ph" ' + go + ' tabindex="-1" aria-hidden="true">' + pic(f.img, BIG) + '<span class="tagp"' + (f.priceText ? SK : '') + '>' + (f.priceText ? esc(f.priceText) : sum(f.price, f.cur)) + '</span></a><div class="fb">' + (ex || f.old ? (f.brand ? '<span class="under no"' + SK + '>' + esc(f.brand) + '</span>' : '') : under(f)) + '<h3' + SK + '><a ' + go + '>' + esc(f.title) + '</a></h3><p class="meta"><span class="age"></span>' + (meta.length ? '<span' + SK + '>, ' + meta.map(esc).join(', ') + '</span>' : '') + (f.boosted ? ', <span>promoted</span>' : '') + '</p></div>'
      + '<span class="tagp rp"' + (f.priceText ? SK : '') + '>' + (f.priceText ? esc(f.priceText) : sum(f.price, f.cur)) + '</span>' + (f.gone || ex || f.old ? '' : '<button type="button" class="got" data-got="' + f.id + '">I bought it</button>') + (ex || f.old ? '' : '<button type="button" class="dots" data-more="' + f.id + '" aria-label="More for ' + esc(f.title) + '">' + icon('dots') + '</button>');
    return e;
  }
  const sigOf = f => [f.price, f.usual, !!f.real, f.gone, f.was, f.img, PRICES].join('|');
  const short = t => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? 'now' : m < 60 ? m + ' min' : m < 2880 ? Math.floor(m / 60) + ' h' : Math.floor(m / 1440) + ' days'; };
  function ages() { const by = new Map(finds.concat(older, special ? special.l : []).map(f => [String(f.id), f])); all('#feed .find').forEach(e => { const f = by.get(e.dataset.id); if (f) e.querySelector('.age').innerHTML = (f.was ? '<span class="cut">was ' + sum(f.was, f.cur) + '</span>, ' : '') + (f.at ? short(f.at) : 'earlier'); }); }
  function shown() {
    const l = finds.filter(f => visible(f) && (!filter || f.s === filter) && (!cheap || f.p >= 75)), g = f => { const d = gap(f); return d === null ? -1e9 : d; };
    return sort === 'best' && PRICES ? l.sort((a, b) => g(b) - g(a) || b.at - a.at) : l.sort((a, b) => (b.fresh && !b.gone ? 1 : 0) - (a.fresh && !a.gone ? 1 : 0) || b.at - a.at);
  }
  function group(t, seen) { const h = document.createElement('h2'); h.className = 'grp'; h.innerHTML = '<span>' + t + '</span>' + (seen ? '<button class="txt" type="button" data-seen>Mark as seen</button>' : ''); return h; }

  /* the finds of one alert, or of last night: the same grid, with a line on top and a way back to everything */
  let special = null;
  function paintSpecial() {
    const box = $('feed'), h = document.createElement('div'), n = special.l.length, night = special.k === 'night'; h.className = 'oldh'; box.classList.toggle('aslist', look === 'list');
    h.innerHTML = '<h3>' + (night ? 'Found during your quiet hours' : 'From this alert') + '</h3><p>' + (!n ? (night ? 'Last night\u2019s finds are no longer kept.' : 'The finds of this alert are no longer kept.') : n === 1 ? '1 find. It may be sold already.' : n + ' finds. Some may be sold already.') + ' <button class="txt" type="button" data-everything>Show all my finds</button></p>'; box.replaceChildren(h, ...special.l.map(f => card(f))); $('feed-more').hidden = true; ages();
  }

  /* cards that stay glide to their new place; only the ones on screen are measured */
  function paintFeed(born) {
    if (!loaded) return; if (special) return paintSpecial();
    const box = $('feed'), l = shown(), have = new Map(all('.find', box).map(e => [e.dataset.id, e])), was = new Map(), fresh = sort === 'new' ? l.filter(f => f.fresh && !f.gone).length : 0;
    if (!CALM && booted) have.forEach((e, id) => { const r = e.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) was.set(id, r); });
    const next = [], old = group('Earlier'); if (fresh) next.push(group(fresh + (fresh > 23 ? '+' : '') + ' new since you last looked', true));
    l.forEach((f, i) => { if (fresh && i && !(f.fresh && !f.gone) && !next.includes(old)) next.push(old); const h = have.get(String(f.id)), e = h && h.dataset.sig === sigOf(f) ? h : card(f); e.classList.toggle('fresh', !!f.fresh); next.push(e); });
    /* the message goes between the groups or after full rows, so it never leaves a hole */
    if (l.length && LOW.innerHTML) { const c = look === 'list' ? 4 : box.offsetWidth ? getComputedStyle(box).gridTemplateColumns.split(' ').length : 2, at = (fresh ? 1 : 0) + c * (c < 4 ? 2 : 1), k = next.indexOf(old); next.splice(k > 0 && k <= at ? k : Math.min(next.length, at), 0, LOW); }
    box.classList.toggle('aslist', look === 'list'); if (l.length) { delete box.dataset.e; if (next.length !== box.children.length || next.some((e, i) => box.children[i] !== e)) box.replaceChildren(...next); }
    if (!l.length && searches.length && !$('first').dataset.busy) {
      const on = searches.some(s => s.on), a = cheap ? ['Nothing in the cheapest quarter right now', 'Turn that filter off to see every find.'] : !on ? ['All your searches are paused', 'Switch one on and its finds land here.'] : ['Nothing new in the last 30 minutes', 'We keep checking. The next find lands here' + (always() && reached() ? ' and in your alerts.' : '.') + (info.last ? ' The last one came ' + ago(info.last) + '.' : '')];
      const key = [a.join(), cheap, look, older.map(f => f.id).join(), LOW.innerHTML].join('|'); if (box.dataset.e !== key || !box.querySelector('.empty')) { box.dataset.e = key;
      box.innerHTML = '<div class="empty"><h3>' + a[0] + '</h3><p>' + a[1] + '</p>' + (cheap ? '<button class="btn q" type="button" data-all>Show every find</button>' : !on ? '<a class="btn q" href="#searches">Go to my searches</a>' : '') + '</div>';
      if (!cheap && older.length) { const h = document.createElement('div'); h.className = 'oldh'; h.innerHTML = '<h3>Already on Vinted for this search</h3><p>Older listings, so you can see what it finds. Only new ones send an alert.</p>'; box.append(h, ...older.map(f => card(f))); } box.append(LOW); }
    }
    const m = $('feed-more'); m.hidden = !info.more; m.textContent = 'Show 60 more';
    ages(); $('sort-t').textContent = (sort === 'best' && PRICES ? 'Best price first' : 'Newest first') + (cheap ? ', cheapest quarter' : ''); all('.vt button').forEach(b => b.setAttribute('aria-pressed', b.dataset.look === look));
    if (CALM || !booted) return; let k = 0; const isNew = new Set((born || []).map(f => String(f.id)));
    next.forEach(e => {
      const id = e.dataset.id; if (!id) return; if (isNew.has(id)) { if (k < 8) e.animate([{ opacity: 0, transform: 'translateY(-18px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: k++ * 45, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); return; }
      const o = was.get(id); if (!o) return; const n = e.getBoundingClientRect(), dx = o.left - n.left, dy = o.top - n.top; if (dx || dy) e.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.77,0,.175,1)' });
    });
  }
  function roll(el, v) {
    const old = Number(el.textContent); if (old === v) return; el.textContent = v;
    if (!CALM && booted) el.animate([{ opacity: 0, filter: 'blur(5px)', transform: 'translateY(' + (v > old ? 14 : -14) + 'px)' }, { opacity: 1, filter: 'none', transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
  function paintWatch() {
    const live = finds.filter(f => visible(f) && !f.gone), on = searches.filter(s => s.on).length, n = {}, plus = info.more ? '+' : ''; live.forEach(f => { n[f.s] = (n[f.s] || 0) + 1; });
    /* more finds than fit in one answer of the server: the total comes from its own count */
    const whole = info.more ? Math.max(live.length, info.count) : live.length, here = filter ? n[filter] || 0 : whole, empty = loaded && !searches.length, busy = !!$('first').dataset.busy;
    $('first').hidden = !empty && !busy; $('first-in').hidden = busy; $('steps').hidden = !busy; $('cols').hidden = !loaded || empty || busy; $('watch').classList.toggle('start', empty); $('w-n').hidden = !loaded || empty || busy; $('w-word').textContent = !loaded ? 'Opening your finds' : empty ? 'What are you hunting?' : busy ? 'Looking on Vinted' : here === 1 ? 'fresh find' : 'fresh finds';
    roll($('w-n'), here); clock();
    $('chips').innerHTML = '<button type="button" data-f="0" aria-pressed="' + !filter + '">All <span>' + whole + '</span></button>' + searches.map(s => '<button type="button" data-f="' + esc(s.id) + '" class="' + (s.on ? '' : 'off') + '" aria-pressed="' + (filter === s.id) + '"><span class="cn"' + SK + '>' + esc(s.name) + '</span> <span>' + (s.on ? (n[s.id] || 0) + plus : 'paused') + '</span></button>').join('') + '<button type="button" data-add aria-label="New search">' + icon('plus') + '</button>';
    $('live').hidden = !loaded || empty; $('live').setAttribute('aria-pressed', running); $('live').lastElementChild.textContent = D.paused ? 'Paused' : !on && !empty ? 'All paused' : running ? 'Watching' : 'Resting'; $('feed-end').textContent = empty || !loaded ? '' : 'Finds stay here for 30 minutes.'; paintStage();
  }
  const lit = s => s.on && running && (!filter || filter === s.id);
  function paintStage() { if (stage) stage.set(); }
  function light() {
    stage = window.lights($('stage'), {
      ends() { const b = $('stage').querySelector('canvas').getBoundingClientRect(); if (!searches.length) return [{ id: 0, x: b.width * (WIDE.matches ? 0.3 : 0.94), lit: true }]; return searches.map(s => { const c = chipOf(s.id), r = c && c.getBoundingClientRect(); return { id: s.id, x: r && r.width ? Math.min(b.width - 24, Math.max(10, r.left + r.width / 2 - b.left)) : b.width * 0.5, lit: lit(s) }; }); },
      hit(id) { const c = chipOf(id); if (c && !CALM) { c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit'); } }
    }); paintStage();
  }
  const chipOf = id => all('#chips [data-f]').find(c => c.dataset.f === String(id));
  $('chips').addEventListener('scroll', paintStage, { passive: true });
  /* what is true right now, in one line: a problem first, then whether we are checking, then when we last did */
  function clock() {
    const s = Math.max(0, Math.round((Date.now() - lastCheck) / 1000)), on = searches.filter(x => x.on).length, w = $('w-sub'), many = on === 1 ? '1 search' : on + ' searches', wait = D.waiting.filter(m => searches.some(x => x.on && x.site === m)); let t;
    if (!loaded) t = D.down === 'us' ? 'We cannot reach our server right now. We keep trying.' : overdue ? 'This is taking longer than usual.' : ''; else if (!searches.length) t = 'Type it once. We check Vinted for it day and night.'; else if ($('first').dataset.busy && searches[0]) t = $('first').dataset.busy === 'slow' ? 'Still checking. Vinted is a bit slow right now.' : 'This takes a few seconds.';
    else if (D.paused) t = always() ? 'This page is on hold. Your alerts keep coming. Tap Paused at the top to go on.' : 'On hold. Tap Paused at the top to go on.'; else if (!on) t = 'All your searches are paused.'; else if (D.down === 'us') t = 'We cannot reach our server right now. We keep trying.'; else if (D.down === 'vinted') t = 'Vinted is not answering right now. We keep trying, your searches stay on.';
    else if (wait.length) t = wait.join(', ') + (wait.length === 1 ? ' is' : ' are') + ' not letting us in right now. We keep trying.'; else if (!running) t = always() ? many + ', checked day and night' : 'Resting. Tap anywhere to go on.'; else t = many + (!lastCheck ? ' running' : ', checked ' + (s < 2 ? 'just now' : s < 60 ? s + ' s ago' : Math.floor(s / 60) + ' min ago')); if (w.textContent !== t) w.textContent = t;
  }

  /* ---------- why a price is good: a short answer, only when someone taps the green line ---------- */
  function pick(f) {
    if (!f || gap(f) === null) return; if (f.real) return REAL.open(f); const top = Math.max(f.usual, f.price) * 1.35, pos = v => Math.max(3, Math.min(97, v / top * 100)).toFixed(1) + '%', d = gap(f);
    sheet('Is it a good price?', '<div class="pp-h"><b' + SK + '>' + esc(f.title) + '</b><bdi' + SK + '>' + esc(f.cond) + '</bdi></div><span class="fig">' + sum(f.price, f.cur) + '</span><p class="pp-u' + (d > 0 ? ' good' : '') + '">' + (d > 0 ? sum(d, f.cur) + ' under the usual price' : d < 0 ? sum(-d, f.cur) + ' over the usual price' : 'The usual price') + '</p><div class="scale" role="img" aria-label="This find ' + sum(f.price, f.cur) + ', usual ' + sum(f.usual, f.cur) + '"><u style="--x:' + pos(f.usual) + '"><span>' + sum(f.usual, f.cur) + ' usual</span></u><b style="--x:' + pos(f.price) + '"></b></div><p>' + (f.p >= 50 ? 'Cheaper than ' + f.p + '% of ' : 'Only ' + f.p + '% cost more, out of ') + f.n + ' finds of this search in the last 7 days, in the same condition.</p><a class="btn" ' + out(f, ' data-open="' + f.id + '"') + '>Open on Vinted</a><p class="fine" style="margin-top:12px">Asking prices, not sold prices.</p>');
  }

  /* ---------- one message at a time, the most urgent first ---------- */
  const pace = s => { const l = finds.filter(f => f.s === s.id); if (l.length < 30) return 0; return l.length / (info.more ? Math.max(1, (Date.now() - Math.min(...finds.map(f => f.at))) / 60000) : 30); }, rush = () => searches.find(s => s.on && s.mode === 'every' && pace(s) >= 2), left24 = () => Math.max(1, Math.ceil((plan.until - Date.now()) / 864e5));
  const NOW = { act: 0, trial: null, coach: [] }, WANT = 'snypd_checkout_after_hunt', ADVICE = 'snypd_coach_ok';
  /* the plan someone picked before signing up (kept by the old page and /signup), offered once their first search runs */
  function picked() { try { const w = JSON.parse(D.keep(WANT) || 'null'); return w && !PAID && Date.now() - (w.ts || 0) < 7 * 864e5 && (w.plan === 'pass' || (D.PLAN[w.plan] && D.PLAN[w.plan].fee)) ? w.plan : ''; } catch (e) { return ''; } }
  const adviceKey = c => c.id + ':' + c.verdict + ':' + ((c.suggest && c.suggest.max) || ''), heeded = c => { try { return !!(JSON.parse(D.keep(ADVICE) || '{}') || {})[adviceKey(c)]; } catch (e) { return false; } }, heed = c => { let m = {}; try { m = JSON.parse(D.keep(ADVICE) || '{}') || {}; } catch (e) { /* start again */ } m[adviceKey(c)] = Date.now(); D.keep(ADVICE, JSON.stringify(m)); };
  /* a saved search that asks for several things in one listing and brings nothing: one tap repairs it. What someone keeps as it is
     (closed) is shared with the same card on the old page */
  const HWOK = 'snypd_hw_ok', wordsKey = s => s.id + ':' + s.words.trim(), keptWords = () => { try { return JSON.parse(D.keep(HWOK) || '{}') || {}; } catch (e) { return {}; } }, keepWords = s => { const m = keptWords(); m[wordsKey(s)] = Date.now(); D.keep(HWOK, JSON.stringify(m)); };
  const tangled = () => { const ok = keptWords(); for (const s of searches) { if (!s.on || !s.words || ok[wordsKey(s)] || finds.some(f => f.s === s.id)) continue; const r = WORDS.check(s.words); if (r.kind === 'list' || r.kind === 'brands') return { s, o: r.options }; } return null; };
  function untangle(s, words) {
    const own = (s.row && s.row.search_name) || '', v = { link: relink(s.link, { words, min: s.min, max: s.max }) }, was = { link: s.link }; if (!own || own.trim() === s.words.trim()) { v.name = words; was.name = own; }
    return D.change(s.id, v).then(() => { notice(); paintFeed(); toast('Your search is changed. New finds can take a minute.', () => D.change(s.id, was).catch(() => toast(REFUSED))); });
  }
  /* a choice made in an email: used once, and only when it is one of the suggestions for an own search */
  function fromMail() { let w = ''; try { w = sessionStorage.getItem('snypd_pick') || ''; sessionStorage.removeItem('snypd_pick'); } catch (e) { /* no storage */ } if (!w || !WORDS.match) return; const s = searches.find(x => x.on && WORDS.match(x.words, w)); if (s) untangle(s, WORDS.match(s.words, w)).catch(() => toast(REFUSED)); }
  function advise() {
    const c = NOW.coach.find(x => { const s = S(String(x.id)); return s && s.on && !heeded(x) && (!x.url || x.url === s.link) && (x.verdict === 'quiet' || (x.suggest && x.suggest.max > 0)); }); if (!c) return null; const s = S(String(c.id)), max = c.suggest && c.suggest.max > 0 ? c.suggest.max : 0, cur = c.currency || RULES.code(s.site), who = '<bdi' + SK + '>' + esc(s.name) + '</bdi>', kind = c.peers ? '<bdi' + SK + '>' + esc((FR() ? c.peers.fr : c.peers.en) || '') + '</bdi>' : '';
    const span = c.hours && c.hours < 48 ? c.hours + ' hours' : c.days + ' days', act = max ? { a: 'Set max ' + sum(max, cur), x: 'data-coach="' + esc(s.id) + '"' } : { a: 'Change it', x: 'data-editid="' + esc(s.id) + '"' }, others = c.peers && max ? c.peers.hunters + ' others who hunt ' + kind + ' set about ' + sum(c.verdict === 'busy' && c.suggest.source === 'own' ? c.peers.typical_max : max, cur) + '.' : '';
    return Object.assign({ k: 'coach', i: 'sort', c }, act, c.verdict === 'busy' ? { b: who + ' brings about ' + num0(c.per_day) + ' finds a day', t: (c.suggest.source === 'own' ? 'A max price of ' + sum(max, cur) + ' keeps the cheapest ' + c.suggest.keeps_pct + '%, about ' + num0(c.suggest.per_day) + ' a day. ' : '') + others } : { b: who + (c.finds ? ' found ' + num0(c.finds) + ' in ' + span : ' found nothing in ' + span), t: others || 'Fewer words, fewer filters or a higher max price find more.' });
  }
  function notice() {
    const phone = devName(), L = [], P = D.push.state, away = !D.discord.on && D.discord.known && !D.push.others.length, hot = rush(), E = ME.ending, T = NOW.trial, want = picked(), wantN = want === 'pass' ? 'Hunt Pass' : want ? D.PLAN[want].n : '';
    /* on the last free day the plan comes before the alerts; until then a picked plan is one quiet line under them */
    const last = state === 'trial' && !plan.bonus && left24() <= 1, toWant = PLANS + '?checkout=' + want + '&via=intent';
    const W = want && searches.length && !NOW.act ? { k: 'want', i: 'search', b: 'Your search is running', t: want === 'pass' ? 'Keep it on after your free days: the Hunt Pass is \u20ac3.99 once, for 30 days.' : 'You picked ' + wantN + '. Start it now and your search keeps running after your free days.', a: 'Start ' + wantN, href: toWant, want: 1 } : null;
    const TR = state === 'trial' && !plan.bonus && !want ? { k: 'trial', i: 'search', b: left24() === 1 ? 'Last free day' : left24() + ' free days left', t: (T && T.found > 0 ? 'Your search found ' + num0(T.found) + ' so far. ' : T && T.extended ? 'We added 2 days because nothing came in at first. ' : '') + 'Keep it running after that for \u20ac5.99 a month, or \u20ac3.99 once for 30 days.', a: 'See plans', href: PLANS } : null;
    if (NOW.act) L.push({ k: 'act', top: 1, fixed: 1, i: 'me', b: NOW.act === 2 ? 'We are still waiting for your payment' : 'Payment received', t: NOW.act === 2 ? 'Check that you paid with your SNYPD email. Not on within 15 minutes? Write to help@snypd.store and we switch it on by hand.' : 'Your plan switches on within a minute. This page checks by itself.' });
    if (E) L.push({ k: 'end', top: 1, i: 'me', b: 'Your ' + D.PLAN[E.plan].n + ' ends on ' + dateText(E.at), t: 'After that we check 1 search, only while this page is open.', a: 'Keep my plan', x: 'data-me="keepplan"' });
    /* before plans and alerts: neither helps a search that cannot find anything */
    const X = tangled(); if (X) L.push({ k: 'words', top: 1, i: 'search', s: X.s, b: '<bdi' + SK + '>' + esc(X.s.name) + '</bdi> asks for several things at once', t: 'Vinted only shows listings with every word you typed, so almost nothing fits. Pick one:', o: '<div class="tellq" role="group" aria-label="Pick one">' + X.o.map(o => '<button type="button" data-one="' + esc(o) + '"' + SK + '>' + esc(o) + '</button>').join('') + '</div>' });
    if (last && (W || TR)) L.push(Object.assign(W || TR, { k: 'last', top: 1 }));
    /* once, before the alerts: people without alerts would never be asked otherwise. Answered or closed = gone for good */
    const Q1 = askRound() ? { k: 'tell', i: 'me', b: ASK.N1[0], o: picks('N1') } : null; if (Q1 && TRIED >= 2) L.push(Q1);
    if (away && searches.length && always() && ['off', 'error', 'ios-install', 'in-app', 'denied'].includes(P)) L.push({ k: 'push', top: 1, i: 'bell', b: P === 'denied' ? 'Alerts are blocked on this ' + phone : 'Alerts are off on this ' + phone, t: 'Turn them on and finds reach you with SNYPD closed.', a: P === 'denied' ? 'How to allow' : 'Turn on alerts', x: P === 'denied' ? 'data-me="allow"' : 'data-alerts' });
    if (W && !last) L.push(W);
    /* news by email: asked until someone answers, only with finds on screen and never before the alerts. Most people come on one
       day only, so on the first day it shows it stands before the plan; from the next day on it comes last. The words must be those of D.prefs.NEWS */
    const today = new Date().toISOString().slice(0, 10), NQ = NOW.news && !D.prefs.newsAsked() && finds.length ? { k: 'news', i: 'me', b: 'Get SNYPD news by email?', t: 'Product updates, Vinted tips and occasional offers. You can stop any time.', o: '<div class="tellq duo" role="group" aria-label="Get SNYPD news by email?"><button type="button" data-news="1">Yes, email me</button><button type="button" data-news="0">No thanks</button></div>' } : null, early = (D.keep(NEWSDAY) || today) === today;
    if (NQ && early) L.push(NQ);
    if (state === 'free') L.push({ k: 'free', top: 1, i: 'search', b: 'Your free days are over', t: (T && T.paused > 0 ? num0(T.paused) + (T.capped ? '+' : '') + ' new listings came in since then, while your search was paused. ' : T && T.found > 1 ? 'Your search found ' + num0(T.found) + ' in those days. ' : '') + 'We now check only while this page is open. From \u20ac5.99 a month we check day and night.', a: 'See plans', href: PLANS });
    const c = always() && advise(); if (c) L.push(c);
    if (TR && !last) L.push(TR);
    if (hot && PRICES) L.push({ k: 'flood', i: 'sort', b: '<bdi' + SK + '>' + esc(hot.name) + '</bdi> brings a lot of finds', t: 'You can see and get alerts for the cheapest quarter only.', a: 'Only the cheap ones', x: 'data-calmflood="' + esc(hot.id) + '"' });
    if (Q1 && TRIED < 2) L.push(Q1); /* on the first day alerts and plans come before it */
    if (NQ && !early) L.push(NQ);
    const n = loaded && L.find(x => x.fixed || !hushed(x.k)), html = !n ? '' : '<div class="note" role="status">' + icon(n.i) + '<div><b>' + n.b + '</b>' + (n.t ? '<p>' + n.t + '</p>' : '') + '</div>' + (n.fixed ? '' : '<button class="sq" type="button" data-hush="' + n.k + '" aria-label="Not now">' + icon('x') + '</button>' + (n.o ? n.o : n.href ? '<a class="btn" href="' + n.href + '"' + (n.want ? ' data-want' : '') + '>' + n.a + '</a>' : '<button class="btn" type="button" ' + n.x + '>' + n.a + '</button>')) + '</div>', put = (e, x) => { if (e.dataset.h !== x) { e.dataset.h = x; e.innerHTML = x; } }; const also = n && n.k === 'push' && W && !hushed('want') ? '<p class="note-also"><span>You picked ' + wantN + '.</span> <a href="' + toWant + '" data-want>Start ' + wantN + '</a></p>' : ''; put($('notice-top'), n && n.top ? html + also : ''); put(LOW, n && !n.top ? html : ''); NOW.shown = n || null; if (n && n.k === 'news' && !D.keep(NEWSDAY)) D.keep(NEWSDAY, today);
  }
  /* what the free days brought and advice per search: asked once per visit, after the finds are on screen */
  /* FAST50 (ends 5 Jan 2027 22:59 UTC, fixed): the plans page reads it from here. A code from an email stays. */
  function offer() { if (PAID || Date.now() >= 1799189940000) return; let c = null; try { c = JSON.parse(D.keep('snypd_promo') || 'null'); } catch (e) { /* unreadable: write it again */ } if (!c || !c.c || Date.now() - (Number(c.t) || 0) > 2 * 864e5) D.keep('snypd_promo', JSON.stringify({ c: 'FAST50', t: Date.now() })); }
  async function later() {
    const p = D.boot.profile || {}; offer(); D.prefs.mayAskNews().then(y => { NOW.news = y; if (y) { notice(); paintFeed(); } }); if (PAID) D.ending().then(e => { ME.ending = e; notice(); paintFeed(); paintSet(); }); else if (p.free_trial_started_at) D.trial().then(t => { NOW.trial = t; notice(); paintFeed(); });
    if (always() && searches.length) D.coach().then(l => { NOW.coach = l; notice(); paintFeed(); }); /* one kind of question at a time: the old pop-up only opens here from a link in an email */ if (window.SnypdFeedback && (!mayTell() || /[?&]fb=/.test(location.search))) try { window.SnypdFeedback.mount({ sb: D.sb, boot: D.boot, plan: PAID ? plan.key : 'free', profile: p }); } catch (e) { console.error('SNYPD feedback', e); }
  }
  async function activating() {
    if (PAID) return live(); const t0 = Date.now(); NOW.act = 1; notice(); paintFeed(); let ok = false;
    while (!ok && Date.now() - t0 < 900000) { await new Promise(r => setTimeout(r, Date.now() - t0 < 120000 ? 5000 : 30000)); ok = await D.paidYet().catch(() => false); if (!ok && NOW.act === 1 && Date.now() - t0 > 120000) { NOW.act = 2; notice(); paintFeed(); } }
    NOW.act = 0; if (ok) { try { await D.refresh(); } catch (e) { return location.reload(); } live(); } refresh();
  }
  function live() {
    D.keep('snypd_paid_check', JSON.stringify({ p: plan.key, t: Date.now() })); D.keep(WANT, null); const free = left() > 0, silent = !reached();
    sheet((plan.pass ? 'Hunt Pass' : plan.n) + ' is on', '<p>' + (plan.max === 1 ? 'Your search is checked day and night from now on.' : 'You can watch ' + plan.max + ' searches, checked day and night.') + (silent ? ' Switch on alerts so finds reach you with SNYPD closed.' : '') + '</p>' + (silent ? '<button class="btn" type="button" data-alerts>Turn on alerts</button><button class="btn q" type="button" data-me="connect">Use Discord</button>' : free ? '<button class="btn" type="button" data-add data-close>Add a search</button>' : '') + '<button class="' + (silent || free ? 'txt" style="width:100%;margin-top:4px' : 'btn') + '" type="button" data-close>Done</button>');
  }

  /* ---------- finds come in ---------- */
  let held = [], over = false, touched = 0, flushed = 0; const SEEN = 'snypd_next_seen', seenAt = Number(D.keep(SEEN)) || 0;
  addEventListener('pagehide', () => { if (loaded) D.keep(SEEN, Date.now()); });
  function receive(o) {
    info = o; o.finds.forEach(REAL.fit); const known = new Map(finds.concat(held).map(f => [f.id, f])), waits = new Set(held.map(f => f.id)), newest = Math.max(0, ...finds.concat(held).map(f => f.found)), l = [], h = [], born = [];
    o.finds.forEach(f => { const k = known.get(f.id); if (k) { f.fresh = k.fresh; (waits.has(f.id) ? h : l).push(f); } else if (!loaded || f.found <= newest) { f.fresh = !loaded && seenAt > 0 && f.found > seenAt; l.push(f); } else born.push(f); });
    /* after a refresh of the page only the newest two dozen are called new */
    l.filter(f => f.fresh).slice(24).forEach(f => { f.fresh = false; }); const first = !loaded; loaded = true; finds = l; held = h; if (first && window.SNYPD_SCREEN && typeof window.SNYPD_SCREEN.drawn === 'function') setTimeout(() => window.SNYPD_SCREEN.drawn(), 0);
    notice(); paintWatch(); paintFeed(); if (view === 'searches') paintSearches(); held.push(...born); flush(); if (!finds.length && !held.length && searches.some(s => s.on)) loadOlder();
  }
  let oldAt = 0, oldTry = 0;
  async function loadOlder() { if (Date.now() - oldAt < (oldTry && oldTry < 5 ? 7500 : 60000)) return; oldAt = Date.now(); const l = await D.examples(), was = older.map(f => f.id).join(); oldTry = l.length ? 0 : oldTry + 1; older = l; if (l.map(f => f.id).join() !== was) paintFeed(); }
  /* a short tone for a new find while the page is open, at most every 10 seconds; the number of new ones in the tab when it is not in front */
  let tone = null, toneAt = 0, unseen = 0; const TITLE = document.title, wake = () => { try { const A = window.AudioContext || window.webkitAudioContext; if (!A || !set.sound) return; if (!tone) tone = new A(); if (tone.state === 'suspended') tone.resume().catch(() => {}); } catch (e) { /* no sound here */ } };
  ['pointerdown', 'keydown'].forEach(n => addEventListener(n, wake, { passive: true })); const front = () => { unseen = 0; if (document.title !== TITLE) document.title = TITLE; }; addEventListener('focus', front); document.addEventListener('visibilitychange', () => { if (!document.hidden) front(); });
  function ping(n, now) {
    if (n && (document.hidden || !document.hasFocus())) { unseen += n; document.title = '(' + (unseen > 99 ? '99+' : unseen) + ') ' + TITLE; }
    try { if (!set.sound || (!now && Date.now() - toneAt < 10000)) return; wake(); if (!tone || tone.state !== 'running') return; const o = tone.createOscillator(), g = tone.createGain(), t = tone.currentTime; o.type = 'sine'; o.frequency.value = 880; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g); g.connect(tone.destination); o.start(t); o.stop(t + 0.2); toneAt = Date.now(); } catch (e) { /* no sound here */ }
  }
  /* the list never moves under a finger or a mouse, and at most once every 2.5 seconds */
  const still = () => over || scrollY > 260 || Date.now() - touched < 2500 || $('sheet').open;
  function flush(force) {
    held = held.filter(visible); const p = $('pill'); if (!held.length) { p.hidden = true; return; }
    /* an empty list has nothing that could move: finds go straight in */ if (!force && view === 'finds' && (special || (still() && shown().length))) { p.hidden = false; p.textContent = held.length === 1 ? '1 new find' : held.length + ' new finds'; return; }
    if (!force && Date.now() - flushed < 2500) return; flushed = Date.now(); const l = held; held = []; p.hidden = true; add(l);
  }
  function add(l) {
    l.forEach(f => { f.fresh = true; }); finds.push(...l); finds.filter(f => f.fresh).sort((a, b) => b.at - a.at).slice(24).forEach(f => { f.fresh = false; });
    if (view === 'finds' && stage) stage.arrive(l.filter(f => !filter || f.s === filter)); paintWatch(); paintFeed(l); arrive(l); tally(l.length); ping(l.length);
    if (view !== 'finds') { const b = $('tab-new'); b.hidden = false; b.textContent = Math.min(99, (Number(b.textContent) || 0) + l.length); }
  }
  $('feed').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over = true; }); $('feed').addEventListener('pointerleave', () => { over = false; }); $('feed').addEventListener('touchstart', () => { touched = Date.now(); }, { passive: true }); addEventListener('scroll', () => { touched = Date.now(); }, { passive: true });
  setInterval(() => flush(), 700);
  $('pill').addEventListener('click', () => { special = null; scrollTo({ top: 0, behavior: CALM ? 'auto' : 'smooth' }); setTimeout(() => flush(true), CALM || scrollY < 10 ? 0 : 350); });
  $('feed-more').addEventListener('click', e => { const b = e.currentTarget; b.disabled = true; D.more().finally(() => { b.disabled = false; }); });

  /* ---------- back from a listing: one question instead of a button on every photo ---------- */
  let opened = null; const asked = new Set();
  function askBack() { const o = opened, f = o && finds.find(x => x.id === o.id); opened = null; if (!f || asked.has(f.id)) return; asked.add(f.id); const a = $('ask'); a.innerHTML = pic(f.img) + '<div><b>Did you buy it?</b><span' + SK + '>' + esc(f.title) + ', ' + sum(f.price, f.cur) + '</span></div><button type="button" data-no>No</button><button type="button" class="y" data-got="' + f.id + '">Yes</button>'; a.hidden = false; clearTimeout(a._t); a._t = setTimeout(() => { a.hidden = true; }, 12000); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(askBack, 400); });
  $('ask').addEventListener('click', e => { if (e.target.closest('button')) $('ask').hidden = true; });

  /* ---------- searches: one line each, with its last 30 minutes ---------- */
  const LANE = { FLIP: 260, IN: 240 };
  const MODES = [['every', 0, 'Every find', 'Each one, as we see it.'], ['calm', 15, 'Calm, every 15 minutes', 'The first find at once, then one summary.', 'Calm, 15 min'], ['calm', 30, 'Calm, every 30 minutes', 'The same, half as often.', 'Calm, 30 min'], ['cheap', 0, 'Only the cheap ones', 'Cheaper than 75% of this week\u2019s finds. Your list still shows them all.', 'Cheap ones']];
  const modeOf = s => MODES.find(m => m[0] === s.mode && (!m[1] || m[1] === (s.calm || 15))) || MODES[0], mine = s => finds.filter(f => f.s === s.id && !f.gone && visible(f)), left = () => plan.max - searches.length;
  /* 22,50 and 22.50 are the same price */
  const money = v => { const n = parseFloat(String(v).replace(/[^0-9.,]/g, '').replace(',', '.')); return n > 0 ? n : 0; };
  /* how many alerts a setting gives: finds within 45 seconds share one alert, Calm shares one per 15 or 30 minutes */
  function alerts(l, m) { const gap = m[0] === 'calm' ? m[1] * 60000 : 45000, r = []; let last = -1e15; l.filter(f => m[0] !== 'cheap' || f.p >= 75).sort((a, b) => a.at - b.at).forEach(f => { if (f.at - last >= gap) { r.push(f.id); last = f.at; } }); return r; }
  const bright = (s, l) => new Set(s.mode === 'calm' ? alerts(l, modeOf(s)) : l.filter(f => s.mode !== 'cheap' || f.p >= 75).map(f => f.id));
  const where = s => s.broken ? 'We cannot read this link' : RULES.NAMES[s.site] + ', ' + (s.min && s.max ? RULES.cash(s.min, s.site) + ' to ' + RULES.cash(s.max, s.site) : s.max ? 'up to ' + RULES.cash(s.max, s.site) : s.min ? 'from ' + RULES.cash(s.min, s.site) : 'any price') + (s.kept && s.kept.length ? ', ' + s.kept.length + (s.kept.length === 1 ? ' filter' : ' filters') : '');
  const vinted = s => /^https:\/\/(www\.)?vinted\./.test(s.link) ? s.link : 'https://www.vinted.be/catalog';

  let lane = null, hot = 0; const late = new Set();
  const place = document.createElement('button'); place.type = 'button'; place.className = 'place'; place.dataset.add = ''; place.innerHTML = '<span class="nm">' + icon('plus') + '<b></b></span><span class="lane"></span>';
  function row(s) {
    const e = document.createElement('article'); e.className = 'srch'; e.dataset.s = s.id;
    e.innerHTML = '<h3><button type="button" class="nm" data-edit aria-haspopup="dialog"><b' + SK + '></b>' + icon('next') + '<span></span></button></h3><button class="sw" role="switch" type="button" data-on></button><button type="button" class="al" data-alert aria-haspopup="dialog">' + icon('bell') + '<span></span></button><button type="button" class="ct" data-see><b class="num">0</b> <span></span></button><div class="lane" aria-hidden="true"></div><p class="rt" hidden></p>'; return e;
  }
  function fill(e, s) {
    const q = c => e.querySelector(c), n = mine(s).length, put = (el, t) => { if (el.textContent !== t) el.textContent = t; }; e.classList.toggle('off', !s.on);
    put(q('.nm b'), s.name); put(q('.nm span'), where(s)); q('.sw').setAttribute('aria-checked', s.on); q('.sw').setAttribute('aria-label', 'Watch ' + s.name); put(q('.al span'), modeOf(s)[4] || modeOf(s)[2]); q('.al').setAttribute('aria-label', 'Alerts for ' + s.name + ': ' + modeOf(s)[2]);
    const say = !s.on ? 'Paused' : s.wait ? 'Waiting' : s.born ? 'Checking' : ''; q('.num').hidden = !!say; if (!late.has(s.id)) { if (view === 'searches') roll(q('.num'), n); else put(q('.num'), String(n)); put(q('.ct span'), say || (info.more ? 'newest finds' : n === 1 ? 'find' : 'finds')); }
    const t = q('.rt'), h = s.broken ? s.broken : s.wait && s.on ? s.site + ' is not letting us in right now. We keep trying, this search stays on.' : s.on && pace(s) >= 2 && s.mode === 'every' && PRICES ? 'About ' + Math.round(pace(s)) + ' finds a minute. <button type="button" class="txt" data-calm>Alert me for the cheap ones only</button>' : ''; t.hidden = !h; if (t.dataset.h !== h) { t.dataset.h = h; t.innerHTML = h; }
  }
  const bigger = () => Object.values(D.PLAN).find(p => p.fee && p.max > plan.max);
  function paintSearches() {
    if (!loaded) return;
    const box = $('slist'), have = new Map(all('[data-s]', box).map(e => [e.dataset.s, e])), n = searches.length, on = searches.filter(s => s.on).length, few = left();
    $('s-title').textContent = !n ? 'What should we watch?' : !on ? (n === 1 ? 'Your search is paused' : 'All searches are paused') : on < n ? on + ' of ' + n + ' searches running' : n + (n === 1 ? ' search running' : ' searches running');
    $('s-sub').textContent = !n ? 'Type what you want and the most you would pay. We check Vinted for it day and night.' : D.paused ? (always() ? 'This page is on hold. Your alerts keep coming.' : 'On hold. Tap Paused at the top to go on.') : state === 'free' ? 'Checked while this page is open.' : 'Checked about every 30 seconds to a minute, day and night.';
    $('newsearch').hidden = few < 1; $('extra').hidden = few < 1; $('full').hidden = few > 0; if (few < 1) $('tip').innerHTML = '';
    if (few < 1) $('full').innerHTML = PAID ? '<div><b>' + (plan.max === 1 ? 'Your place is in use' : 'All ' + plan.max + ' places are in use') + '</b><p>' + (bigger() ? bigger().n + ' watches ' + bigger().max + ' searches for ' + eur(bigger().fee) + ' a month. Or delete one below.' : 'Delete one below to make room.') + '</p></div>' + (bigger() ? '<a class="btn q" href="' + PLANS + '">See ' + bigger().n + '</a>' : '') : '<div><b>' + (state === 'free' ? 'Free watches 1 search' : 'Your free days include 1 search') + '</b><p>' + (state === 'free' ? 'It stops when you close this page. From \u20ac5.99 a month we check it day and night. Kickstart watches 2, Pro 5.' : 'Kickstart watches 2 for \u20ac14.99 a month, Pro 5 for \u20ac24.99.') + '</p></div><a class="btn" href="' + PLANS + '">See plans</a>';
    $('newsearch').classList.toggle('open', !n || $('newsearch').classList.contains('open')); $('v-searches').classList.toggle('open', $('newsearch').classList.contains('open')); $('lhead').hidden = !n; $('s-key').textContent = (info.more ? 'Every line is a find, the newest ' + finds.length + ' of ' + info.count + '. ' : 'Every line is a find from the last 30 minutes. ') + (PRICES ? 'Taller is cheaper, bright ones send an alert.' : 'Bright ones send an alert.');
    box.dataset.n = Math.min(3, n); const next = searches.map(s => { const e = have.get(s.id) || row(s); fill(e, s); return e; }); if (few > 0) { place.querySelector('b').textContent = !n ? 'Your first search gets its line here' : few + (few === 1 ? ' place free' : ' places free'); next.push(place); } if (!from) add2.q.placeholder = n ? 'Add a search or paste a link' : 'e.g. ralph lauren jumper';
    if (next.length !== box.children.length || next.some((e, i) => box.children[i] !== e)) box.replaceChildren(...next); if (lane) lane.wake();
  }
  /* rows that stay glide to their new place, the lines follow them */
  function flip(change, born) {
    const was = new Map(all('#slist > *').map(e => [e, e.getBoundingClientRect().top])); change(); if (CALM || view !== 'searches') return; lane.follow(0.36);
    all('#slist > *').forEach(e => { if (!was.has(e)) { if (born) e.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: LANE.IN, easing: 'cubic-bezier(.16,1,.3,1)' }); return; } const d = was.get(e) - e.getBoundingClientRect().top; if (d) e.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: LANE.FLIP, easing: 'cubic-bezier(.77,0,.175,1)' }); });
  }
  function laneRows() {
    const c = $('lanes').firstElementChild.getBoundingClientRect(), top = $('slist').getBoundingClientRect().top - c.top - 40;
    return all('#slist > *').map(e => { const s = S(e.dataset.s), r = e.querySelector('.lane').getBoundingClientRect(), l = s ? mine(s) : [], b = s ? bright(s, l) : null; return { id: s ? s.id : 0, top, x0: r.left - c.left, x1: r.right - c.left, y: r.bottom - c.top - 1, h: r.height - 6, on: !!s && s.on && running && !s.wait, finds: l.map(f => ({ id: f.id, at: f.at, p: PRICES && f.p !== null ? f.p : 52, lit: b.has(f.id) })) }; });
  }
  function landed(id) { late.delete(id); const s = S(id), e = s && document.querySelector('[data-s="' + id + '"]'); if (e) fill(e, s); }
  function arrive(l) { if (view !== 'searches') return paintSearches(); l.forEach(f => late.add(f.s)); lane.arrive(l); setTimeout(() => { late.clear(); paintSearches(); }, 1700); }

  /* put a finger or the mouse on a line and see which find it is */
  let finger = false; const peek = $('peek');
  function peekOff() { if (!hot) return; hot = 0; peek.hidden = true; if (lane) lane.wake(); }
  function peekAt(e) {
    const ln = e.target.closest && e.target.closest('.srch .lane'); if (!ln) return; const s = S(ln.closest('[data-s]').dataset.s), r = ln.getBoundingClientRect(), px = f => r.right - (Date.now() - f.at) / 1800000 * r.width; let b = null; mine(s).forEach(f => { if (!b || Math.abs(px(f) - e.clientX) < Math.abs(px(b) - e.clientX)) b = f; });
    if (!b || Math.abs(px(b) - e.clientX) > (finger ? 60 : 18)) return peekOff(); if (hot === b.id) return; hot = b.id; const d = gap(b), v = $('v-searches').getBoundingClientRect();
    peek.href = b.url; peek.target = D.linkTarget(); peek.rel = 'noopener external'; peek.dataset.open = b.id; peek.innerHTML = pic(b.img) + '<span><b>' + sum(b.price, b.cur) + '</b>' + (PRICES && d > 0 ? '<i>' + sum(d, b.cur) + ' under usual</i>' : '') + '<em>' + ago(b.at) + '<span' + SK + '>, ' + esc(b.title) + '</span></em></span>'; peek.hidden = false; peek.classList.toggle('touch', finger);
    const w = peek.offsetWidth, x = px(b) - v.left; peek.style.left = Math.max(0, Math.min(v.width - w, x - w / 2)) + 'px'; peek.style.top = r.top - v.top - peek.offsetHeight - 10 + 'px'; lane.wake();
  }
  const list = $('slist'); list.addEventListener('pointerdown', e => { finger = e.pointerType !== 'mouse'; if (finger) peekAt(e); }); list.addEventListener('pointermove', e => { finger = e.pointerType !== 'mouse'; peekAt(e); }); list.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && !e.target.closest('.lane')) peekOff(); }); list.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') peekOff(); });
  document.addEventListener('pointerdown', e => { if (hot && !e.target.closest('.lane,#peek')) peekOff(); });

  list.addEventListener('click', e => {
    const box = e.target.closest('[data-s]'); if (!box) return; const s = S(box.dataset.s), b = e.target.closest('button'); if (!s) return;
    if (!b) { if (e.target.closest('.lane') && hot && !finger) { const f = finds.find(x => x.id === hot); opened = f || null; if (f) window.open(f.url, '_blank', 'noopener'); } return; }
    if ('on' in b.dataset) toggle(s); else if ('edit' in b.dataset) edit(s); else if ('alert' in b.dataset) bells(s); else if ('see' in b.dataset) { filter = s.id; paintWatch(); paintFeed(); location.hash = '#finds'; } else if ('calm' in b.dataset) setMode(s, MODES[3]);
  });
  const REFUSED = 'That was not saved. Try again.';
  async function toggle(s) { const on = !s.on; s.on = on; paintWatch(); paintSearches(); if (on) lane.on(s.id); try { await D.change(s.id, { on }); } catch (e) { takeSearches(); refresh(); toast(REFUSED); } }
  async function setMode(s, m, back) {
    const was = modeOf(s), v = { mode: m[0] }; if (m[0] === 'calm') v.calm = m[1]; Object.assign(s, v); paintSearches(); try { await D.change(s.id, v); } catch (e) { takeSearches(); refresh(); return toast(REFUSED); } if (back) return;
    toast(m[0] === 'every' ? 'You get every find' : m[0] === 'calm' ? 'One alert every ' + m[1] + ' minutes at most' : 'Alerts for the cheap ones only', () => { const n = S(s.id); if (n) setMode(n, was, true); });
  }

  /* how to be told, with what each choice would have sent in the last half hour */
  function bells(s) {
    const l = mine(s), now = modeOf(s); sheet('Alerts for ' + s.name, '<p class="bh"><span>' + (info.more ? 'About how many alerts your newest finds give, with each choice' : 'About how many alerts the last 30 minutes give, with each choice') + '</span></p><div class="menu bells" role="radiogroup" aria-label="Alerts">' + MODES.map((m, i) => { const no = m[0] === 'cheap' && !PRICES; return '<button type="button" role="radio" data-bell="' + i + '" aria-checked="' + (m === now) + '"' + (no ? ' disabled' : '') + '><span><b>' + m[2] + '</b><i>' + (no ? 'Part of the paid plans.' : m[3]) + '</i></span><strong class="num">' + (no ? '' : alerts(l, m).length) + '</strong></button>'; }).join('') + '</div>' + (reached() ? '' : '<div class="set"><div><b>Alerts are off on this device</b><p>Your choice starts working once they are on.</p></div><button class="btn q sm" type="button" data-alerts style="width:auto;margin:0">Turn on</button></div>'));
    all('[data-bell]', $('sh-b')).forEach(b => b.addEventListener('click', () => { const m = MODES[+b.dataset.bell]; shut(); if (m !== now) setMode(s, m); }));
  }
  /* a changed search keeps everything of its link that was not touched: filters of Vinted, the order, all of it */
  function relink(href, v) {
    const u = new URL(href), p = u.searchParams, was = p.toString(), put = (k, x) => { if (x) p.set(k, x); else p.delete(k); }; if (v.words !== undefined) put('search_text', v.words); if ((parseFloat(p.get('price_from')) || 0) !== (v.min || 0)) put('price_from', v.min); if ((parseFloat(p.get('price_to')) || 0) !== (v.max || 0)) put('price_to', v.max);
    const other = v.site && RULES.NAMES[v.site] && u.hostname.replace(/^www\./, '') !== v.site; if (other) { u.hostname = 'www.' + v.site; p.delete('currency'); } return other || p.toString() !== was ? u.href : href;
  }
  /* everything else about one search */
  function edit(s) {
    const g = s.broken ? '' : RULES.sign(s.site), named = s.name !== s.words && !!s.words; sheet('Change this search', '<form class="opts" id="editf" novalidate>' + (named ? '<label class="wide">Name<input name="nm" value="' + esc(s.name) + '" autocomplete="off" maxlength="80"></label>' : '') + '<label class="wide">Words<input name="q" value="' + esc(s.words) + '" autocomplete="off" autocapitalize="none" placeholder="Words or a new Vinted link"></label><label>Max price, <u class="cur">' + g + '</u><input name="max" inputmode="decimal" value="' + (s.max || '') + '" placeholder="No maximum" autocomplete="off"></label><label>Min price, <u class="cur">' + g + '</u><input name="min" inputmode="decimal" value="' + (s.min || '') + '" placeholder="No minimum" autocomplete="off"></label><label class="wide">Country<select name="site"' + (s.kept.length || s.broken ? ' disabled' : '') + '>' + RULES.options(s.site) + '</select></label>'
      + (s.broken ? '<p class="bad wide">' + esc(s.broken) + ' Paste a new link in the words field.</p>' : s.kept.length ? '<p class="fine wide">From a Vinted link, with its ' + RULES.and(s.kept) + ' filter' + (s.kept.length > 1 ? 's' : '') + '. Want other filters? Paste a new link in the words field.</p>' : '') + '<div class="set wide"><div><b>Show everything Vinted returns</b><p>Off: only finds with your words in the title or brand.</p></div><button class="sw" role="switch" type="button" name="all" aria-checked="' + s.all + '" aria-label="Show everything Vinted returns"></button></div><p class="bad wide" role="alert" hidden></p><button class="btn wide">Save changes</button></form><div class="menu"><a href="' + esc(vinted(s)) + '" target="' + D.linkTarget() + '" rel="noopener external">Open on Vinted</a><button type="button" class="del">Delete this search</button></div>');
    const f = $('editf'), sw = f.querySelector('.sw'), bad = f.querySelector('.bad[role]'), go = f.querySelector('.btn'); sw.addEventListener('click', () => sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') !== 'true')); f.site.addEventListener('change', () => all('.cur', f).forEach(u => { u.textContent = RULES.sign(f.site.value); }));
    f.addEventListener('submit', async e => {
      e.preventDefault(); const no = (t, i) => { bad.textContent = t; bad.hidden = false; if (i) i.focus(); }, q = f.q.value.trim(), L = RULES.link(q), min = money(f.min.value), max = money(f.max.value), own = f.nm ? f.nm.value.trim() : ''; bad.hidden = true;
      if (L && L.problem) return no(L.problem, f.q); if (!L && s.broken) return no('Paste a new Vinted link here.', f.q); if (!q && !s.kept.length) return no('Type what we should look for.', f.q); if (min && max && min >= max) return no('The lowest price must be under the highest.', f.min);
      const link = L ? L.link : relink(s.link, { words: q, min, max, site: f.site.value }), after = RULES.link(link); if (after && after.problem) return no(after.problem, f.q);
      const old = { name: s.name, link: s.link, all: s.all }, v = { name: own || (L ? L.words || s.name : q || s.name), link, all: sw.getAttribute('aria-checked') === 'true' }; go.disabled = true;
      try { await D.change(s.id, v); } catch (x) { go.disabled = false; return no(REFUSED); } shut(); if (s.on && lane) lane.on(s.id); toast('Saved. Checking with the new settings.', async () => { try { await D.change(s.id, old); } catch (x) { toast(REFUSED); } });
    });
    $('sh-b').querySelector('.del').addEventListener('click', async e => {
      e.currentTarget.disabled = true; let gone; try { gone = await D.remove(s.id); } catch (x) { e.target.disabled = false; return toast('It was not deleted. Try again.'); }
      shut(); toast('Deleted ' + s.name, async () => { try { await D.restore(gone); } catch (x) { toast('We could not put it back. Add it again.'); } });
    });
  }

  /* ---------- adding one: words, price, country, go. A Vinted link is recognised by itself ---------- */
  const add2 = $('newsearch'), tip = $('tip'); let told = '', from = null, tw = 0;
  $('site').innerHTML = RULES.options(RULES.guess());
  const signs = () => all('.cur', add2).forEach(u => { u.textContent = RULES.sign(add2.site.value); });
  signs();
  function openAdd() { if (add2.classList.contains('open')) return; add2.classList.add('open'); $('v-searches').classList.add('open'); if (lane) lane.follow(0.05); }
  function toAdd() { if (left() < 1) return $('full').focus(); openAdd(); add2.q.focus(); }
  function putAdd(name, max) { openAdd(); add2.q.value = name; add2.max.value = max || ''; hint(); }
  add2.addEventListener('focusin', openAdd); add2.site.addEventListener('change', () => { signs(); hint(); });
  function dropLink() { from = null; add2.site.disabled = false; add2.q.placeholder = searches.length ? 'Add a search or paste a link' : 'e.g. ralph lauren jumper'; }
  /* one tip at a time, the most useful one first */
  function advice() {
    const v = add2.q.value.trim(); if (!v) return null; if (from) return { k: 'link', t: '<b>From your Vinted link.</b> ' + (from.kept.length ? 'Its ' + RULES.and(from.kept) + (from.kept.length > 1 ? ' filters are' : ' filter is') + ' kept.' : 'Words, price and country are filled in.'), b: '<button type="button" class="txt" data-unlink>Remove link</button>' };
    const r = WORDS.check(v), pick = l => l.map(x => '<button type="button" class="chip" data-pick="' + esc(x) + '">' + esc(x) + '</button>').join('');
    if (r.kind === 'list' || r.kind === 'brands') return { k: 'stop', t: '<b>Vinted only shows items that match every word.</b> All of these in one item is rare. ' + (r.options.length <= left() ? 'Watch them apart, or pick one:' : 'Pick one to watch' + (plan.max === 1 ? '. Kickstart watches 2, Pro 5:' : ':')), b: (r.options.length <= left() ? '<button type="button" class="chip on" data-each>Watch ' + (r.options.length === 2 ? 'both' : 'all ' + r.options.length) + ' apart</button>' : '') + pick(r.options), each: r.options };
    if (r.kind === 'typo') return { k: 'stop', t: 'Did you mean', b: pick(r.options) }; if (r.kind === 'long') return { k: 'stop', t: '<b>Long searches find little.</b> Vinted wants every word in one item. Two or three words work best, like a brand and an item.', b: '' };
    if (r.brands.length === 1 && v.toLowerCase().replace(/[^a-z0-9]/g, '') === r.brands[0].toLowerCase().replace(/[^a-z0-9]/g, '') && !add2.max.value) return { k: 'tip', t: 'Only a brand brings a lot of finds. Add an item or a max price.', b: '' };
    const w = v.toLowerCase().split(/\s+/), i = RULES.code(add2.site.value) === 'EUR' && !add2.max.value && w.length > 1 && index.find(x => x.q.split(' ').every(y => w.includes(y))); if (i) return { k: 'tip', t: 'Sellers usually ask ' + eur(Math.round(i.typical / 100)) + ' for ' + esc(i.name.en) + '. The cheapest quarter asks less than ' + eur(Math.round(i.p25 / 100)) + '.', b: '<button type="button" class="chip" data-max="' + Math.round(i.p25 / 100) + '">Max ' + eur(Math.round(i.p25 / 100)) + '</button>' };
    return null;
  }
  function show(a) { const h = a ? '<div class="tipin ' + a.k + '"><p>' + a.t + '</p>' + (a.b ? '<div class="tipb">' + a.b + '</div>' : '') + '</div>' : ''; if (tip.dataset.h !== h) { tip.dataset.h = h; tip.innerHTML = h; if (lane) lane.follow(0.05); } told = a ? add2.q.value.trim() : ''; }
  function hint() { clearTimeout(tw); show(advice()); }
  function taste() {
    const L = RULES.link(add2.q.value); if (!L) return false; clearTimeout(tw); if (L.problem) { show({ k: 'bad', t: L.problem }); return true; }
    from = L; add2.q.value = L.words; add2.q.placeholder = 'Give this search a name'; add2.max.value = L.max || ''; add2.min.value = L.min || ''; if (L.min) minOn(); add2.site.value = L.site; add2.site.disabled = true; signs(); if (!L.words) { show({ k: 'link', t: '<b>From your Vinted link.</b> It has no words, so give it a name.', b: '<button type="button" class="txt" data-unlink>Remove link</button>' }); add2.q.focus(); } else hint(); return true;
  }
  add2.q.addEventListener('input', e => { clearTimeout(tw); if (RULES.link(add2.q.value)) { if (/Paste|Drop|Replacement/.test(e.inputType || '')) return taste(); tw = setTimeout(taste, 700); return; } if (tip.innerHTML && !advice()) show(null); else tw = setTimeout(hint, 500); }); add2.max.addEventListener('input', () => { if (tip.querySelector('.tip')) hint(); });
  function minOn() { add2.min.closest('.f').hidden = false; $('extra').querySelector('[data-min]').hidden = true; if (lane) lane.follow(0.05); }
  $('extra').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('min' in b.dataset) { minOn(); add2.min.focus(); } else describe(); });
  tip.addEventListener('click', e => {
    const b = e.target.closest('button'), d = b && b.dataset; if (!b) return; if ('unlink' in d) { dropLink(); add2.reset(); signs(); show(null); return add2.q.focus(); } if (d.pick) { add2.q.value = d.pick; hint(); return add2.max.focus(); } if (d.max) { add2.max.value = d.max; show(null); return add2.querySelector('.btn').focus(); }
    if ('each' in d) { const l = advice().each, v = { site: add2.site.value, max: money(add2.max.value), min: money(add2.min.value) }; clean(); (async () => { const done = []; for (const name of l.slice().reverse()) { if (!await create(Object.assign({ name }, v))) break; done.unshift(name); } if (done.length) toast('Watching ' + RULES.and(done)); })(); }
  });
  function clean() { dropLink(); add2.reset(); signs(); show(null); add2.min.closest('.f').hidden = true; $('extra').querySelector('[data-min]').hidden = false; add2.classList.remove('open'); if (document.activeElement && add2.contains(document.activeElement)) document.activeElement.blur(); }
  function shake() { if (!CALM) add2.q.closest('.f').animate([0, -10, 10, -6, 6, -3, 0].map(x => ({ transform: 'translateX(' + x + 'px)' })), { duration: 360 }); add2.q.focus(); }
  add2.addEventListener('submit', e => {
    e.preventDefault(); openAdd(); const L = RULES.link(add2.q.value); if (L && L.problem) { show({ k: 'bad', t: L.problem }); return shake(); } if (L) taste(); const name = add2.q.value.trim(), max = money(add2.max.value), min = money(add2.min.value); if (!name) return shake();
    if (min && max && min >= max) { show({ k: 'bad', t: 'The lowest price must be under the highest.' }); return add2.min.focus(); } const a = advice(); if (a && a.k === 'stop' && told !== name) return show(Object.assign(a, { t: a.t }));
    const v = { name, max, min, site: add2.site.value, from }, go = add2.querySelector('.btn'); go.disabled = true; create(v).then(ok => { go.disabled = false; if (ok) { clean(); toast('Watching ' + name); } });
  });
  const WHY = { words: 'Use 1 to 80 letters for the words.', amount: 'Type the price as a plain number, like 25 or 22.50.', range: 'The lowest price must be under the highest.', site: 'Choose a country from the list.' };
  /* true only when the server has it. What was typed stays in the form until then */
  async function create(v) {
    const first = !searches.length, before = D.counts ? D.counts.searches : searches.filter(s => s.on).length, L = v.from; let link;
    try { link = L ? relink(L.link, { words: L.words ? v.name : undefined, min: v.min, max: v.max }) : window.SNYPDSearch.build({ q: v.name, site: v.site, min: v.min || '', max: v.max || '', f: v.f || '' }); } catch (e) { toast(WHY[e.message] || 'We cannot use this search. Change the words and try again.'); return false; }
    const sig = D.sign(link); if (searches.some(s => s.sig === sig)) { toast('You already watch exactly this search.'); return false; }
    let s; try { s = await D.add({ name: v.name.slice(0, 80), link }); } catch (e) { toast('Your search was not saved. Try again.'); return false; }
    /* the free days start with the first search: read the plan again so the page says so */
    if (state === 'new') D.refresh().catch(e => console.error('SNYPD next: the plan could not be read again', e));
    if (first) { location.hash = '#finds'; start(S(s.id) || searches[0], before); return true; }
    const n = S(s.id); if (n) { n.born = 1; paintSearches(); } if (lane) lane.grow(s.id); const e = all('#slist [data-s]').find(x => x.dataset.s === s.id); if (e) e.scrollIntoView({ block: 'nearest', behavior: CALM ? 'auto' : 'smooth' });
    D.firstCheck(before).then(() => { const x = S(s.id); if (x) { delete x.born; paintSearches(); } }); return true;
  }
  /* describe it in your own words, or ask for ideas; a tap fills the form and nothing is saved until "Watch it for me" */
  function describe() {
    sheet('Describe what you want', '<form class="opts" id="askf" novalidate><label class="wide">In your own words<input name="q" maxlength="160" placeholder="e.g. warm vintage jumpers I can resell" autocomplete="off" enterkeyhint="go"></label><button class="btn wide">Suggest searches</button><button class="btn q wide" type="button" data-ideas>Show me ideas</button></form><div id="asked" aria-live="polite"></div>');
    const f = $('askf'), box = $('asked'), say = t => { box.innerHTML = '<p class="fine" style="margin-top:16px">' + t + '</p>'; }; let last = null, busy = false;
    const ask = async p => {
      if (busy) return; busy = true; const l = all('button', f).concat(all('button', box)); l.forEach(b => { b.disabled = true; }); const slow = setTimeout(() => say('Looking through our listings'), 300), r = await D.suggest(Object.assign({ site: add2.site.value }, p)); clearTimeout(slow); busy = false; all('button', f).forEach(b => { b.disabled = false; }); if (!box.isConnected) return; last = r;
      if (r.wait) return say('That was a lot of questions. Type your search yourself, or try again later.'); if (!r.ok) return say('This does not work right now. Type your search yourself.');
      const chips = (t, h) => h ? '<p class="fine" style="margin-top:16px">' + t + '</p><div class="chips wrapx">' + h + '</div>' : '', more = r.ideas ? chips('Narrow it down', r.cats.map(c => '<button type="button" data-cat="' + esc(c.key) + '" aria-pressed="' + (c.key === r.cat) + '">' + esc(c.label) + '</button>').join('') + r.budgets.map(n => '<button type="button" data-budget="' + n + '" aria-pressed="' + (n === r.budget) + '">Under ' + eur(n) + '</button>').join('')) : '';
      if (!r.list.length) { say(r.ideas ? 'No idea fits that. Try another type or a higher budget.' : 'No clear match in our listings. Name the brand and the item, like \u201cralph lauren jumper\u201d.'); box.insertAdjacentHTML('beforeend', more); return; }
      box.innerHTML = '<div class="menu" style="margin-top:16px">' + r.list.map((x, i) => '<button type="button" data-say="' + i + '"><bdi' + SK + '>' + esc(x.words) + '</bdi><span>' + [x.busy ? 'very busy' : x.n !== null ? x.n.toLocaleString('en') + (r.ideas ? ' in 7 days' : ' in 14 days') : '', x.max ? 'max ' + eur(x.max) : ''].filter(Boolean).join(', ') + '</span></button>').join('') + '</div>' + more + '<p class="fine" style="margin-top:12px">' + (r.ideas ? 'From our own listings. Asking prices, not sold prices.' : 'Suggested by AI and checked against our listings. It can be wrong.') + '</p>';
    };
    f.addEventListener('submit', e => { e.preventDefault(); const t = f.q.value.trim(); if (t.length < 3) return f.q.focus(); ask({ text: t }); }); f.querySelector('[data-ideas]').addEventListener('click', () => ask({ text: 'ideas' }));
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !last) return; const d = b.dataset; if (d.say) { const x = last.list[+d.say]; shut(); if (from) dropLink(); putAdd(x.words, x.max); return add2.querySelector('.btn').focus({ preventScroll: true }); }
      if (d.cat) ask({ text: 'ideas', cat: d.cat === last.cat ? '' : d.cat, budget: last.budget }); else if (d.budget) ask({ text: 'ideas', cat: last.cat, budget: +d.budget === last.budget ? null : +d.budget });
    });
  }
  /* the first search ever, from the finds page. A search typed on the website before signing up is filled in, never saved by itself */
  const site1 = $('site1'); let carried = null; site1.innerHTML = RULES.options(RULES.guess()); const sign1 = () => { all('#first-in .f span').forEach(u => { u.textContent = RULES.sign(site1.value); }); $('kept1').hidden = !carried || carried.site !== site1.value; }; site1.addEventListener('change', () => { add2.site.value = site1.value; signs(); sign1(); }); sign1();
  function carry() {
    let w = null; try { w = JSON.parse(D.keep('snypd_hunt_intent') || 'null'); } catch (e) { /* not readable */ } D.keep('snypd_hunt_intent', null); if (!w || typeof w.q !== 'string' || !w.q.trim() || !(Date.now() - Number(w.t) >= 0 && Date.now() - Number(w.t) < 864e5)) return;
    let v = null; if (w.site) { try { v = window.SNYPDSearch.normalize(w); } catch (e) { return; } } else v = { q: w.q.trim().slice(0, 80), site: RULES.guess(), min: '', max: Number(w.max) > 0 ? String(Math.round(Number(w.max))) : '' }; if (!RULES.NAMES[v.site]) return;
    if (searches.length) { if (left() < 1) return; location.hash = '#searches'; setTimeout(() => { putAdd(v.q, v.max); if (v.min) { minOn(); add2.min.value = v.min; } add2.site.value = v.site; signs(); add2.querySelector('.btn').focus({ preventScroll: true }); }, 80); return; }
    $('q1').value = v.q; $('m1').value = v.max; site1.value = v.site; carried = v.f || v.min ? { site: v.site, f: v.f || '', min: v.min } : null; sign1();
  }
  all('form.hunt[data-new]').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault(); const L = RULES.link(f.q.value), go = f.querySelector('.btn'); if (L && L.problem) { toast(L.problem); return f.q.focus(); } const name = L ? L.words || 'My Vinted search' : f.q.value.trim(); if (!name) return f.q.focus();
    go.disabled = true; const ex = carried && carried.site === site1.value ? carried : null, ok = await create({ name, site: L ? L.site : site1.value, max: L ? L.max : money(f.max.value), min: L ? L.min : ex && ex.min ? Number(ex.min) : 0, f: !L && ex ? ex.f : '', from: L }); go.disabled = false; if (ok) { f.reset(); f.q.blur(); }
  }));
  /* saved, checking, done: each step lights up only when it is true */
  async function start(s, before) {
    const box = $('first'), li = all('#steps li'); box.dataset.busy = 1; li[0].className = 'ok'; li[1].className = 'on'; li[2].className = ''; refresh(); if (stage) stage.check();
    const done = await D.firstCheck(before, () => { if (box.dataset.busy !== 'slow') { box.dataset.busy = 'slow'; refresh(); } }); if (done) li[1].className = li[2].className = 'ok'; await loadOlder(); setTimeout(() => { delete box.dataset.busy; refresh(); askAlerts(); }, done && !CALM ? 700 : 0);
  }
  /* only for someone who has no way to be told yet */
  function askAlerts() { if (reached() || !S((searches[0] || {}).id)) return; sheet('How should we tell you?', '<p>Finds reach you with SNYPD closed. You can change this any time.</p>' + (D.push.state === 'unsupported' || D.push.state === 'unavailable' ? '' : '<button class="btn" type="button" data-alerts>On this device</button>') + '<button class="btn q" type="button" data-me="connect">In Discord</button><button class="txt" style="width:100%;margin-top:4px" type="button" data-close>Not now</button>'); }
  function guide() { sheet('Alerts on your iPhone', '<p>' + (D.device.inApp() ? 'You opened SNYPD inside another app, which cannot add it to your Home Screen. Tap the \u2026 menu, open this page in Safari, then do this:' : 'Apple allows alerts only from your Home Screen. It takes about a minute.') + '</p><ol class="guide"><li><span><b>Tap Share</b> in Safari, the square with an arrow.</span></li><li><span><b>Add to Home Screen</b>, then Add.</span></li><li><span><b>Open SNYPD from the new icon</b> and turn on alerts.</span></li></ol>' + (navigator.share && !D.device.inApp() ? '<button class="btn" type="button" data-share>Open the Share menu</button>' : '') + ''); }

  /* ---------- prices: one item at a time, shown as a field of light ---------- */
  let index = [], fieldP = null;
  const PC = { book: [], moves: [], it: null, c: 0, v: 0, q: '', out: [], keep: [], ask: 0, mode: '', ans: null, seen: [], from: null, all: {}, mine: false, count: 0, open: false }, CHECKS = () => plan.market || plan.fresh, KEPT = 'snypd_next_checks';
  const GUIDE5 = ['nike-dunk-low', 'adidas-samba', 'levis-501', 'carhartt-detroit-jacket', 'asics-gel-1130'], COND = { 'New, with tag': 'New with tags', 'New, no tag': 'New without tags' }, SAYS = { size: 'size', colour: 'colour', year: 'year', condition: 'condition', filler: 'filler', not_found: 'in no listing', dropped: 'to find more' };
  const wordsOf = t => t.split(/\s+/).filter(Boolean), capital = t => t.charAt(0).toUpperCase() + t.slice(1), FR = () => document.documentElement.lang === 'fr', nameP = i => (FR() && i.fr) || i.name, cashP = v => sum(v, PC.it && PC.it.cur);
  const ownItems = () => CHECKS() ? W.own.filter(o => S(o.own)) : [], itemP = id => ownItems().concat(PC.book, PC.moves, PC.seen).find(i => i.id === id);
  /* what someone checked before stays on this device for a week, so opening it again costs no check */
  try { PC.seen = JSON.parse(D.keep(KEPT) || '[]').filter(i => i && i.id && i.t > 0 && Array.isArray(i.c) && Date.now() - i.when < 7 * 864e5).slice(0, 5); } catch (e) { PC.seen = []; }
  let books = null; const loadBook = () => books || (books = Promise.all(['price-index', 'prices'].map(n => fetch('/assets/data/' + n + '.json').then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r.json(); }))).then(([d, p]) => {
    index = d.items.filter(i => i.typical); const e = v => v == null ? null : v / 100; PC.book = p.items.map(i => ({ id: i.id, name: i.name.en, fr: i.name.fr, q: i.q, t: e(i.t), lo: e(i.lo), hi: e(i.hi), n: i.n, s: i.s, to: i.to, days: p.days, c: i.c.map(c => [c[0], c[1], e(c[2]), e(c[3]), e(c[4]), c[5]]) }));
  }).catch(e => { books = null; console.error('SNYPD next: the price guide could not be read', e); }));
  async function priceOpen() {
    pricePaint(); if (PC.open) return; PC.open = true; await Promise.all([loadBook(), CHECKS() ? W.loadOwn() : null, W.loadBoard()]); const b = W.board; PC.moves = b ? b.items.filter(m => (m.signal === 'rising' || m.signal === 'falling' || !b.full) && m.was && m.now).map(m => Object.assign({ days: 7 }, m)) : []; PC.count = b ? b.tracked : 0;
    if (!PC.it && !PC.mode) { const first = ownItems()[0] || PC.seen[0] || PC.book.find(i => i.id === GUIDE5[0]); if (first) priceTake(first); } pricePaint(); setTimeout(() => { PC.open = false; }, 300000);
  }
  function priceTake(it, mode) { PC.it = it; PC.c = it.main || 0; PC.mine = false; PC.mode = mode || 'ok'; PC.v = Math.max(1, Math.round(priceDist().lo)); }
  async function priceAsk(t) {
    t = t.trim().replace(/\s+/g, ' '); if (!CHECKS()) return; if (!t) return $('pq').focus(); if (W.left === 0 && W.per === 'trial') { PC.mode = 'used'; return pricePaint(); } if (t !== PC.q) { PC.out = []; PC.keep = []; } if (PC.from && PC.from.title !== t) PC.from = null;
    PC.q = t; PC.mode = 'load'; const id = ++PC.ask, q = wordsOf(t).filter(w => !PC.out.includes(w)).join(' ') || t; pricePaint(); const a = await W.check(q, { keep: PC.keep, title: !!PC.from, brand: PC.from ? PC.from.brand : '' }); if (id !== PC.ask) return; PC.ans = a; PC.mode = a.mode;
    if (a.it) { const it = Object.assign({ days: a.days, when: Date.now() }, a.it, { name: capital(a.it.name) }); priceTake(it, a.mode); PC.seen = [it].concat(PC.seen.filter(i => i.id !== it.id)).slice(0, 5); D.keep(KEPT, JSON.stringify(PC.seen)); try { const l = JSON.parse(D.keep('snypd_mr_recent') || '[]').filter(x => typeof x === 'string' && x.toLowerCase() !== t.toLowerCase()); D.keep('snypd_mr_recent', JSON.stringify([t].concat(l).slice(0, 6))); } catch (e) { /* only a memory of the old page */ } } pricePaint();
  }

  const priceDist = () => { const i = PC.it, c = PC.c && i.c[PC.c - 1]; return c ? { n: c[1], t: c[2], lo: c[3], hi: c[4] } : { n: i.n, t: i.t, lo: i.lo, hi: i.hi }; };
  /* one scale for all conditions of an item, so you see the lines move */
  const priceDom = () => { const i = PC.it, c = window.priceCurve({ t: i.t, lo: i.lo, hi: i.hi }), o = i.c.filter(x => x[5] === 1); return [Math.max(0, Math.min(c.min, ...o.map(x => x[3] * 0.9))), Math.max(c.max, ...o.map(x => x[2] * 1.15))]; };
  const priceData = () => { if (view !== 'prices' || !PC.it || $('p-g').hidden) return null; return { mode: PC.mode, key: (PC.mode === 'load' ? 'load' : PC.it.id + ':' + PC.c) + ':' + PC.ask, d: priceDist(), dom: priceDom(), v: PC.v }; };
  const roughly = () => PC.mode === 'few' || priceDist().n < 30 || (PC.c > 0 && PC.it.c[PC.c - 1][5] === 2), num0 = n => n.toLocaleString('en');

  function pricePaint() {
    if (view !== 'prices') return; const m = PC.mode, i = PC.it, a = PC.ans || {}, on = (m === 'ok' || m === 'few') && !!i, free = !CHECKS(), q = '\u201c<bdi' + SK + '>' + esc(PC.q) + '</bdi>\u201d'; $('pform').hidden = free;
    $('p-sub').textContent = free ? 'Five items from our public price guide. Pull the white line.' : 'Type an item or paste the title of a listing.'; const few = W.left !== null && (W.per === 'trial' || W.left <= 5); $('p-left').hidden = free || !few; $('p-left').textContent = few ? W.left + ' of ' + W.limit + (W.per === 'trial' ? ' price checks left in your free days' : ' checks left this hour') : '';
    const guide = free || !searches.length || !(ownItems().length + PC.seen.length) ? GUIDE5.map(x => PC.book.find(b => b.id === x)).filter(Boolean) : [], L = ownItems().concat(PC.seen.filter(x => !free), guide); $('pchips').hidden = !L.length; renew($('pchips'), L.map(x => '<button type="button" data-p="' + esc(x.id) + '" aria-pressed="' + (on && x.id === i.id) + '"><span class="cn"' + SK + '>' + esc(nameP(x)) + '</span><span>' + sum(Math.round(x.t), x.cur) + '</span></button>').join(''));
    const say = (h, s) => { $('p-h').innerHTML = h; $('p-s').innerHTML = s; }; $('p-g').hidden = !(on || m === 'load') || !i; $('fd').classList.toggle('wait', m === 'load'); $('p-v').hidden = $('p-c').hidden = $('p-key').hidden = !on; $('p-w').hidden = true; if (!m) say('', '');
    const range = a.low !== null && a.high !== null && a.low !== undefined ? ', from ' + eur(Math.round(a.low)) + ' to ' + eur(Math.round(a.high)) : '', plans = '<a class="btn" href="' + PLANS + '">See plans</a>', drops = (a.drop || []).filter(w => !PC.out.includes(w)), drop = drops.map(w => '<button type="button" class="chip" data-out="' + esc(w) + '" aria-label="Check without ' + esc(w) + '"><bdi' + SK + '>' + esc(w) + '</bdi>' + icon('x') + '</button>').join('');
    if (m === 'load') say('Reading 14 days of listings', q);
    if (m === 'used') { say('Your free price checks are used up', 'Pro and Elite check any item, 20 an hour. Your own searches stay here.'); priceWords(plans); } if (m === 'locked') { say('Price checks are part of Pro and Elite', 'They check any item, 20 an hour.'); priceWords(plans); }
    if (m === 'wait') say('That is all for this hour', 'Checks come back as the hour passes. Your earlier ones stay here.'); if (m === 'signin') say('Please sign in again', 'Your session ended. Reload the page to sign in.'); if (m === 'error') say('That check did not work', 'Try again in a moment.');
    if (m === 'none') say('Nothing like that in 14 days', 'We would rather say so than make up a price. Try the brand and the model, like \u201cnike dunk low\u201d.');
    if (m === 'thin') say('Too few listings for a price', 'We saw ' + many(a.n, 'listing') + ' in 14 days' + range + '.' + (drop ? ' Take out a word to find more.' : '')); if (m === 'one') say('One seller sets this price', a.top + '% of the ' + num0(a.n) + ' listings come from one seller. That is not a market price.');
    if (m === 'mixed') say(q + ' is too many different things', a.list && a.list.length ? 'One price for all of them would be wrong. Which one do you mean?' : (a.n ? num0(a.n) + ' listings' + range + '. ' : '') + 'Add the brand or the model.');
    if ((m === 'none' || m === 'thin') && drop) priceWords(drop); if (m === 'mixed' && a.list && a.list.length) priceWords(a.list.map(x => '<button type="button" class="chip" data-ask="' + esc(x.q) + '"' + SK + '>' + esc(x.name) + '</button>').join(''));
    if (on) {
      const d = priceDist(), c = PC.c && i.c[PC.c - 1], r = roughly(), half = ' Half of them ask ' + cashP(Math.round(d.lo)) + ' to ' + cashP(Math.round(d.hi)) + '.'; say('<span' + SK + '>' + esc(nameP(i)) + '</span>' + (c ? ', ' + (COND[c[0]] || c[0]).toLowerCase() : '') + ': ' + (r ? 'roughly' : 'usually') + ' <b>' + cashP(Math.round(d.t)) + '</b>',
        r ? 'Only ' + many(d.n, 'listing') + ', so take it as a guide.' + (d.n > 9 ? half : '') : (i.own ? num0(d.n) + ' new finds of your search this week' + (i.w ? ', ' + Math.abs(Math.round(i.w)) + '% ' + (i.w < 0 ? 'cheaper' : 'more expensive') + ' than last week' : '') : num0(d.n) + ' listings' + (c || !i.s ? '' : ' from ' + num0(i.s) + ' sellers') + (i.to ? ' in the ' + (i.days || 14) + ' days to ' + dayText(dnum(i.to)) : ' in the last ' + (i.days || 14) + ' days')) + '.' + half);
      const mineA = a.it && a.it.id === i.id, gone = mineA ? (a.skip || []).map(x => [x.w, SAYS[x.why] || '']).concat(PC.out.map(w => [w, ''])) : [], warn = mineA && a.warn.length ? '<p class="fine">' + esc(a.warn[0].said) + '</p>' : '';
      if (mineA && (gone.length || (m === 'few' && drop) || warn)) priceWords(warn + (m === 'few' && drop ? '<p>Take out a word to find more</p>' + drop : '') + (gone.length ? '<span>Left out</span>' + gone.map(x => '<button type="button" class="chip" data-in="' + esc(x[0]) + '" aria-label="Count ' + esc(x[0]) + '"><bdi' + SK + '>' + esc(x[0]) + '</bdi>' + (x[1] ? '<small>' + x[1] + '</small>' : '') + '</button>').join('') : ''));
      const per = d.n < 30 ? 1 : Math.max(1, Math.round(d.n / (WIDE.matches ? 120 : 64))); $('p-key').textContent = (per === 1 ? 'Every line is one listing' : 'Every line is about ' + per + ' listings') + ', spread the way their prices are. Asking prices, not sold prices.' + (i.own ? '' : ' From vinted.be.');
      const x = priceDom(), f = v => (v - x[0]) / (x[1] - x[0]), wide = $('fd').clientWidth - 24, near = 74; [['lo', d.lo], ['t', d.t], ['hi', d.hi]].forEach(k => { const e = $('ax-' + k[0]); e.style.setProperty('--x', f(k[1]).toFixed(4)); e.textContent = cashP(Math.round(k[1])) + (k[0] === 't' ? ' usual' : ''); e.hidden = k[0] !== 't' && (Math.abs(f(k[1]) - f(d.t)) * wide < near || f(k[1]) > 1); });
      $('p-v').querySelector('.f span').textContent = SIGN[i.cur || 'EUR'] || i.cur; priceConds(i, mineA ? a.drift : ''); priceLine();
    }
    $('p-q').hidden = free; priceMoves(free); if (!fieldP) fieldP = window.field($('fc'), { data: priceData }); fieldP.wake();
  }
  function priceWords(h) { $('p-w').innerHTML = h; $('p-w').hidden = false; }
  function priceConds(i, drift) {
    const ok = i.c.some(c => c[5]), row = (k, n, v, t, x) => '<button type="button" data-cond="' + k + '" aria-pressed="' + (PC.c === k) + '"' + (x || '') + '><b>' + n + '</b><strong>' + v + '</strong><span>' + t + '</span></button>';
    renew($('p-c'), '<h2>By condition</h2>' + (!i.c.length ? (CHECKS() ? '<p>Check this item to see its price by condition.</p><button type="button" class="btn q sm" data-ask="' + esc(i.q) + '">Check it</button>' : '<p>Pro shows the price by condition.</p>') : !ok ? '<p>' + (PC.mode === 'few' ? 'Too few listings to split by condition.' : 'The prices by condition contradict each other here, so we leave them out. That often means different items share these words.') + '</p>' : (i.main ? '' : row(0, 'All conditions', cashP(Math.round(i.t)), many(i.n, 'listing')))
      + i.c.map((c, k) => { const n = COND[c[0]] || esc(c[0]); return c[5] ? row(k + 1, n, (c[5] === 2 ? '~' : '') + cashP(Math.round(c[2])), (c[5] === 2 ? 'Only ' : '') + many(c[1], 'listing'), c[5] === 2 ? ' class="rough"' : '') : '<div class="no"><b>' + n + '</b><strong>\u2013</strong><span>' + many(c[1], 'listing') + ', too few</span></div>'; }).join('')) + (drift ? '<p class="fine" style="margin-top:12px">' + esc(drift) + '</p>' : ''));
  }

  /* your line: what it means if you buy at that price, and if you sell */
  function priceLine(typed) {
    const d = priceDist(), x = priceDom(), v = PC.v, u = Math.round(d.t), c = window.priceCurve(d), h = $('yh'), below = c.share(v), n = d.n, k = Math.round((1 - below) * 10), g = $('p-go'), i = PC.it, s = i.own && S(i.own), off = u - v; $('fd').style.setProperty('--v', Math.max(0, Math.min(1, (v - x[0]) / (x[1] - x[0]))).toFixed(4)); h.textContent = cashP(v);
    h.setAttribute('aria-valuemin', 1); h.setAttribute('aria-valuemax', Math.round(x[1])); h.setAttribute('aria-valuenow', v); if (!typed) $('pvin').value = v;
    const t = n < 30 ? (b => b === n ? 'Cheaper than all ' + n : !b ? 'More expensive than all ' + n : 'Cheaper than ' + b + ' of the ' + n)(Math.round((1 - below) * n)) : k > 9 ? 'Cheaper than almost every seller' : k < 1 ? 'More expensive than almost every seller' : Math.abs(below - 0.25) < 0.02 ? 'Cheaper than 3 in 4 sellers' : Math.abs(below - 0.75) < 0.02 ? '3 in 4 sellers ask less' : k === 5 ? 'Right in the middle' : k > 5 ? 'Cheaper than ' + k + ' in 10 sellers' : 10 - k + ' in 10 sellers ask less';
    $('v-t').textContent = t; h.setAttribute('aria-valuetext', cashP(v) + ', ' + t.toLowerCase()); const buy = off > 0 ? cashP(off) + ' under usual' + (v <= d.lo ? ', a good price' : '') : off < 0 ? cashP(-off) + ' over usual' + (v > d.hi ? ', expensive' : '') : 'The usual price', sell = v <= d.lo ? 'Under 3 in 4 sellers' : v <= d.t ? 'Under most sellers' : v <= d.hi ? 'Over most sellers' : 'Over 3 in 4 sellers';
    $('v-l').innerHTML = '<div><dt>Buying</dt><dd' + (off > 0 ? ' class="good"' : '') + '>' + buy + '</dd></div><div><dt>Selling</dt><dd>' + sell + '</dd></div>'; const same = !!s && s.max === v; g.disabled = same;
    g.textContent = !CHECKS() ? 'Check any item with Pro' : same ? 'Your search stops at ' + cashP(v) : s && s.max ? 'Change my search from ' + cashP(s.max) + ' to ' + cashP(v) : s ? 'Let my search stop at ' + cashP(v) : 'Alert me under ' + cashP(v); if (fieldP) fieldP.wake();
  }
  async function priceGo() {
    const i = PC.it, v = PC.v, s = i.own && S(i.own), g = $('p-go'); if (!CHECKS()) return void (location.href = PLANS);
    if (s) { if (s.min && s.min >= v) return toast('Your search starts at ' + cashP(s.min) + '. Change that first.'); const was = s.link; g.disabled = true; try { await D.change(s.id, { link: relink(s.link, { min: s.min, max: v }) }); } catch (e) { g.disabled = false; return toast(REFUSED); } if (PC.it) priceLine(); return toast('Your search now stops at ' + cashP(v), async () => { try { await D.change(s.id, { link: was }); } catch (e) { toast(REFUSED); } if (view === 'prices' && PC.it) priceLine(); }); }
    location.hash = '#searches'; setTimeout(() => { if (left() < 1) return $('full').focus(); if (from) dropLink(); putAdd(i.q, v); $('newsearch').querySelector('.btn').focus(); }, 60);
  }
  const boxP = $('fd'), putP = e => { const r = boxP.getBoundingClientRect(), x = priceDom(), top = x[1] - x[0], step = top > 400 ? 5 : 1, v = x[0] + Math.max(0, Math.min(1, (e.clientX - r.left - 12) / (r.width - 24))) * top; PC.v = Math.max(1, Math.round(v / step) * step); PC.mine = true; priceLine(); };
  boxP.addEventListener('pointerdown', e => { if (e.button || PC.mode === 'load' || !PC.it) return; try { boxP.setPointerCapture(e.pointerId); } catch (x) { /* a finger that is gone already */ } boxP.dataset.on = 1; if (e.pointerType === 'mouse') { e.preventDefault(); $('yh').focus({ preventScroll: true }); } putP(e); }); boxP.addEventListener('pointermove', e => { if (boxP.dataset.on) putP(e); }); ['pointerup', 'pointercancel'].forEach(n => boxP.addEventListener(n, () => { delete boxP.dataset.on; }));
  $('yh').addEventListener('keydown', e => { const k = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key]; if (!k) return; e.preventDefault(); PC.v = Math.max(1, Math.min(Math.round(priceDom()[1]), Math.round(PC.v) + k)); PC.mine = true; priceLine(); });
  $('pvin').addEventListener('input', () => { const v = money($('pvin').value); if (v > 0) { PC.v = v; PC.mine = true; priceLine(true); } }); $('pvin').addEventListener('blur', () => { $('pvin').value = PC.v; }); $('pvin').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('pvin').blur(); } });
  $('pform').addEventListener('submit', e => { e.preventDefault(); priceAsk($('pq').value); if ($('pq').value.trim()) $('pq').blur(); }); $('p-go').addEventListener('click', priceGo);

  /* what is moving: the Market board. Rising or falling = 10% or more, the last 3 days against 8 to 21 days ago */
  function priceMoves(free) {
    const B = $('p-m'); if (!PC.moves.length) { B.innerHTML = ''; delete B.dataset.k; return; } const key = [free, FR(), JSON.stringify(PC.all), PC.moves.length, W.board && W.board.asof].join('|'); if (B.dataset.k === key) return; B.dataset.k = key;
    const line = m => { const v = m.d.map((y, i) => [i, y]).filter(p => p[1]); if (v.length < 2) return '<svg viewBox="0 0 100 36" aria-hidden="true"></svg>'; const lo = Math.min(...v.map(p => p[1])), hi = Math.max(...v.map(p => p[1])), P = v.map(p => (p[0] / (m.d.length - 1) * 100).toFixed(1) + ',' + (33 - (p[1] - lo) / Math.max(0.01, hi - lo) * 30).toFixed(1)); return '<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + P.join(' ') + '" vector-effect="non-scaling-stroke"/></svg>'; };
    const part = (k, t, l) => { const n = PC.all[k] ? l.length : 5; return '<div><h3>' + t + '</h3>' + (l.length ? l.slice(0, n).map(m => '<button type="button" class="mr" data-p="' + esc(m.id) + '"' + (free ? ' disabled' : '') + ' aria-label="' + esc(nameP(m)) + ', from ' + eur(Math.round(m.was)) + ' to ' + eur(Math.round(m.now)) + '"><b' + SK + '>' + esc(nameP(m)) + '</b><span>' + eur(Math.round(m.was)) + ' \u2192 ' + eur(Math.round(m.now)) + '</span>' + line(m) + '<strong' + SK + '>' + (m.ch > 0 ? '+' : '\u2212') + Math.round(Math.abs(m.ch)) + '%</strong></button>').join('') : '<p class="fine">Nothing by 10% or more right now.</p>') + (l.length > n ? '<button type="button" class="txt" data-mall="' + k + '">Show all ' + l.length + '</button>' : '') + '</div>'; };
    const by = f => PC.moves.filter(m => f(m.ch)).sort((a, b) => Math.abs(b.ch) - Math.abs(a.ch)), all2 = W.board ? W.board.rising + W.board.falling : 0; B.innerHTML = '<h2>What is moving</h2><p class="sub">Asking prices' + (PC.count ? ' of ' + PC.count + ' items' : '') + ' on vinted.be, the last 3 days against the weeks before.</p><div class="mg">' + part('down', 'Going down', by(c => c < 0)) + part('up', 'Going up', by(c => c > 0)) + '</div>' + (free ? '<p class="fine">' + (all2 > 2 ? 'Pro shows all ' + all2 + ' of today.' : 'Pro shows every item that moves.') + '</p>' : '');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cond],[data-out],[data-in],[data-mall],[data-ask]'); if (!b) return; const d = b.dataset;
    if (d.cond) { PC.c = +d.cond; if (!PC.mine) PC.v = Math.max(1, Math.round(priceDist().lo)); return pricePaint(); } if (d.mall) { PC.all[d.mall] = 1; return priceMoves(!CHECKS()); } if (d.ask) { $('pq').value = d.ask; PC.from = null; return priceAsk(d.ask); }
    if (d.out) { PC.out.push(d.out); PC.keep = PC.keep.filter(w => w !== d.out); } if (d.in) { if (PC.out.includes(d.in)) PC.out = PC.out.filter(w => w !== d.in); else PC.keep.push(d.in); } priceAsk(PC.q);
  });
  $('aqf').addEventListener('submit', async e => {
    e.preventDefault(); const i = $('aqi'), box = $('aqa'), go = $('aqf').querySelector('.btn'), t = i.value.trim(); if (t.length < 2) return i.focus(); go.disabled = true; box.innerHTML = '<p class="fine">Looking through our listings</p>'; const r = await D.askPrice(t), b = r.body, p = b.price || {}, w = b.trend || {}, e2 = c => eur(Math.round(c / 100)), name = x => '<bdi' + SK + '>' + esc(x) + '</bdi>', more = q => q ? '<button type="button" class="btn q sm" data-ask="' + esc(q) + '">Full price check</button>' : ''; go.disabled = false; let h;
    if (r.status === 429 || b.kind === 'limit') h = '<p>That is all for now. Try again later.</p>'; else if (r.status === 403 || b.kind === 'trial_used') h = '<p>Your free price checks are used up. Pro and Elite check any item.</p><a class="btn q sm" href="' + PLANS + '">See plans</a>'; else if (r.status !== 200 || !b.available) h = '<p>We cannot answer that right now. Use the price check above.</p>';
    else if (b.kind === 'price') h = '<p>' + name(b.item || '') + ': ' + (p.typical_cents != null ? (p.provisional ? 'roughly ' : 'usually ') + '<b>' + e2(p.typical_cents) + '</b>' + (p.low_cents != null && p.high_cents != null ? '. Half of them ask ' + e2(p.low_cents) + ' to ' + e2(p.high_cents) : '') + (Number.isInteger(p.listings) ? ', ' + many(p.listings, 'listing') : '') + '.' : p.verdict === 'too_broad' ? 'too many different things for one price. Add a model name.' : 'too few listings for a price.') + (b.no_trend ? ' We do not follow its price over time yet.' : '') + '</p>' + more(b.item);
    else if (b.kind === 'trend') { const c = typeof w.change_pct === 'number' && isFinite(w.change_pct) ? Math.round(w.change_pct) : null; h = '<p>' + name(w.name || b.item || '') + ': ' + (w.mix ? 'the listings changed too much to call a trend' : w.signal === 'rising' ? 'going up' : w.signal === 'falling' ? 'going down' : 'no clear move') + (c !== null && !w.mix ? ', ' + (c > 0 ? '+' : c < 0 ? '\u2212' : '') + Math.abs(c) + '% against the weeks before' : '') + '.' + (w.typical_cents != null ? ' Usually <b>' + e2(w.typical_cents) + '</b>.' : '') + '</p>' + more(w.q || b.item); }
    else if (b.kind === 'ideas') { const l = (Array.isArray(b.options) ? b.options : []).filter(x => x && typeof x.words === 'string' && x.words).slice(0, 4); h = l.length ? '<p>Tap one to see its price.</p><div class="chips wrapx">' + l.map(x => '<button type="button" class="chip" data-ask="' + esc(x.words) + '"' + SK + '>' + esc(x.words) + (x.max ? ' <span>max ' + eur(x.max) + '</span>' : '') + '</button>').join('') + '</div>' : '<p>No idea fits that. Try another type or a higher budget.</p>'; }
    else h = '<p>' + (b.kind === 'no_price' ? (b.reason === 'too_broad' ? 'These words match too many different things for one price. Add a model name.' : 'We could not tell which item you mean. Name the brand and the model.') : 'We can answer what an item costs, whether it goes up, or what to look for.') + '</p>'; box.innerHTML = h;
  });
  function pricePick(id, far) { const i = itemP(id); if (!i) return; PC.ask++; PC.q = ''; PC.ans = null; PC.out = []; PC.keep = []; $('pq').value = ''; priceTake(i); pricePaint(); if (far) $('p-ans').scrollIntoView({ block: 'start', behavior: CALM ? 'auto' : 'smooth' }); }

  /* ---------- bought: every item keeps its price line, all lines feed one number ---------- */
  let tabB = 'with', sortB = 'new', findB = '', limitB = 60, flow = null, holdB = false, failB = false; const STALE = 45, PAGEB = 60, counted = new Set(), MINE = 'snypd_next_mine', LASTB = 'snypd_next_bought';
  /* "still mine" holds for another 45 days, on this device */
  const yours = (() => { try { return JSON.parse(D.keep(MINE) || '{}') || {}; } catch (e) { return {}; } })(), isMine = b => Date.now() - (Number(yours[b.id]) || 0) < STALE * 864e5, keepMine = l => { l.forEach(b => { yours[b.id] = Date.now(); }); D.keep(MINE, JSON.stringify(yours)); };
  const SORTB = { new: 'Newest first', save: 'Biggest saving first', long: 'Longest with you first' }, cashB = n => sum(n, B.cur);
  const isSold = b => b.st === 'sold', known = b => PRICES && b.usual > 0 && b.price !== null, isPriced = b => b.sold !== null && b.price !== null, won = b => cent(b.sold - b.price - (b.costs || 0)), sumB = (l, f) => cent(l.reduce((a, b) => a + (f(b) || 0), 0)), many = (n, w) => n.toLocaleString('en') + ' ' + w + (n === 1 ? '' : 's'), full = n => n >= 1000 ? cashB(Math.round(n)).replace(/\d+/, d => Number(d).toLocaleString('en')) : cashB(n);
  const ownFor = n => n < 1 ? 'Bought today' : n === 1 ? 'With you for a day' : 'With you for ' + n + ' days', fees = l => l.some(b => b.costs) ? 'after the costs you filled in' : 'before fees and postage';

  /* the number belongs to what you look at: saved on what is with you, profit on what you sold */
  function total(skip) {
    if (!B.known) return failB ? { n: '', w: 'We could not read your items', s: 'Check your connection and try again.' } : { n: '', w: 'Opening your items', s: '' }; if (tabB === 'nums') return numsHead();
    const l = bought.filter(b => !skip.has(b.id)), mine = l.filter(b => !isSold(b)), sold = l.filter(isSold), priced = sold.filter(isPriced), earn = sumB(priced, won), k = mine.filter(known), save = sumB(k, b => b.usual - b.price), paid = sumB(mine, b => b.price), open = mine.filter(b => b.price === null).length;
    if (!l.length) return { n: '', w: 'Nothing bought yet', s: 'Tap \u201cI bought it\u201d on a find. It lands here with what you paid and what you saved.' };
    if (tabB === 'sold') { const on = 'On ' + (priced.length === sold.length ? many(sold.length, 'sold item') : num0(priced.length) + ' of ' + many(sold.length, 'sold item')) + ', ' + fees(priced) + '.'; return earn ? { n: full(Math.abs(earn)), w: earn > 0 ? 'profit' : 'loss', s: on } : { n: num0(sold.length), w: sold.length === 1 ? 'item sold' : 'items sold', s: priced.length ? 'For what you paid.' : 'Fill in what you got and you see your profit.' }; }
    const plus = earn > 0 ? ' ' + full(earn) + ' profit on what you sold.' : '';
    if (!mine.length) return { n: '', w: 'Everything is sold', s: (plus || ' You find it all under Sold.').trim() };
    if (save > 0) return { n: full(save), w: 'saved', s: (k.length === mine.length ? many(mine.length, 'item') + ' for ' + full(paid) + '. Sellers usually ask ' + full(sumB(k, b => b.usual)) + (k.length > 1 ? ' for them.' : ' for it.') : 'On ' + num0(k.length) + ' of your ' + many(mine.length, 'item') + ', the ones with a usual price.') + plus };
    return { n: num0(mine.length), w: mine.length === 1 ? 'item with you' : 'items with you', s: (open === mine.length ? 'No price known.' : 'You paid ' + full(paid) + (open ? ' for the ' + num0(mine.length - open) + ' with a price.' : mine.length === 1 ? ' for it.' : ' for them.')) + plus };
  }
  function paintTotal() {
    const t = total(new Set(view === 'bought' ? bought.filter(b => !counted.has(b.id)).map(b => b.id) : [])), n = $('b-n'), was = n.dataset.v || '', up = parseFloat(t.n.replace(/[^0-9.]/g, '')) >= parseFloat(was.replace(/[^0-9.]/g, '') || 0), move = was && was !== t.n && t.n && !CALM && booted && view === 'bought';
    n.dataset.v = t.n; n.textContent = t.n; n.hidden = !t.n; $('b-w').textContent = t.w; $('b-sub').textContent = t.s; if (move) n.animate([{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(' + (up ? 18 : -18) + 'px)' }, { opacity: 1, filter: 'none', transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.16,1,.3,1)' });
  }

  function mineCard(b, solo) {
    const e = document.createElement('article'), sold = isSold(b), top = sold ? b.sold : known(b) ? b.usual : null, d = top === null || b.price === null ? 0 : sold ? won(b) : cent(top - b.price), g = d > 0 && top > 0 ? Math.max(0.14, Math.min(1, d / top / 0.6)) : 0; e.className = 'mine' + (sold ? ' sold' : '') + (g ? '' : ' flat'); e.dataset.o = b.id;
    const say = sold ? (b.sold === null ? '<p class="under no">Sold, no price filled in</p>' : b.price === null ? '<p class="under no">Sold for ' + cashB(b.sold) + '</p>' : d > 0 ? '<p class="under">' + cashB(d) + ' profit</p>' : d < 0 ? '<p class="under no">' + cashB(-d) + ' less than you paid</p>' : '<p class="under no">Sold for what you paid</p>') : !PRICES ? '<a class="under no" href="' + PLANS + '">See usual price</a>' : !known(b) ? '<p class="under no"' + (b.brand || b.size ? SK : '') + '>' + (esc([b.brand, b.size].filter(Boolean).join(', ')) || 'No brand given') + '</p>' : solo ? '' : d > 0 ? '<p class="under">' + cashB(d) + ' under usual</p>' : '<p class="under no">' + (d < 0 ? cashB(-d) + ' over usual' : 'The usual price') + '</p>';
    e.innerHTML = '<button type="button" class="ph" data-item tabindex="-1" aria-hidden="true">' + pic(b.img, BIG) + (g ? '<span class="pl" style="--g:' + g.toFixed(3) + '"><i></i><span>' + cashB(top) + (sold ? ' sold' : ' usual') + '</span></span>' : '') + '<span class="tagp"' + '>' + cashB(b.price) + '</span></button>' + (sold || solo ? '' : '<button type="button" class="soldq" data-sell aria-label="I sold ' + esc(b.title) + '"><span>Sold?</span></button>')
      + '<div class="fb">' + say + '<h3><button type="button" data-item aria-haspopup="dialog"' + SK + '>' + esc(b.title) + '</button></h3><p class="meta">' + (sold ? 'Sold ' + (b.out < 1 ? 'today' : b.out === 1 ? 'yesterday' : b.out + ' days ago') : ownFor(b.days)) + '</p>' + (solo && !sold ? '<div class="act"><button type="button" class="btn q" data-sell>I sold it</button>' + (CHECKS() ? '<button type="button" class="txt" data-worth>What does it cost now?</button>' : '') + '</div>' : '') + '</div>'; return e;
  }
  function listB() {
    const w = findB.toLowerCase().split(/\s+/).filter(Boolean), l = bought.filter(b => isSold(b) === (tabB === 'sold') && w.every(x => (b.title + ' ' + b.brand).toLowerCase().includes(x))), age = b => isSold(b) ? b.out : b.days, save = b => isSold(b) ? (isPriced(b) ? won(b) : -1e9) : known(b) ? b.usual - b.price : -1e9;
    return l.map((b, i) => [b, i]).sort((x, y) => (sortB === 'save' ? save(y[0]) - save(x[0]) : sortB === 'long' ? y[0].days - x[0].days : age(x[0]) - age(y[0])) || x[1] - y[1]).map(x => x[0]);
  }
  function paintBought() {
    if (view !== 'bought') return; if (!B.known) { paintTotal(); $('blist').hidden = $('b-tools').hidden = $('b-none').hidden = $('nums').hidden = $('b-more').hidden = $('b-csv').hidden = true; $('b-ask').innerHTML = failB ? '<button type="button" class="btn q sm" data-again>Try again</button>' : ''; delete $('b-ask').dataset.h; return; }
    const mine = bought.filter(b => !isSold(b)), sold = bought.length - mine.length, box = $('blist'); if (!sold && tabB === 'sold') tabB = 'with'; if (!mine.length && sold && tabB === 'with') tabB = 'sold'; paintTotal();
    const l = listB(), part = l.slice(0, limitB), solo = bought.length === 1 && part.length === 1, have = new Map(all('.mine', box).map(e => [e.dataset.o, e]));
    const next = part.map(b => { const sig = [b.st, b.sold, b.days, b.out, b.usual, b.price, B.cur, solo, PRICES].join(), old = have.get(String(b.id)); if (old && old.dataset.sig === sig) return old; const e = mineCard(b, solo); e.dataset.sig = sig; return e; });
    box.dataset.n = Math.min(5, solo ? 1 : Math.max(2, part.length)); if (next.length !== box.children.length || next.some((e, i) => box.children[i] !== e)) box.replaceChildren(...next); if (!l.length && findB) box.innerHTML = '<div class="empty"><h3>Nothing with \u201c<bdi' + SK + '>' + esc(findB) + '</bdi>\u201d</h3><p>Try one word from the title.</p></div>';
    const N = tabB === 'nums'; $('nums').hidden = !N; $('b-none').hidden = !!bought.length || N; box.hidden = !bought.length || N;
    all('#b-tabs button').forEach(b => { const k = b.dataset.b; b.setAttribute('aria-pressed', k === tabB); if (k === 'sold') b.hidden = !sold; if (k !== 'nums') b.textContent = k === 'sold' ? 'Sold ' + num0(sold) : bought.length ? 'With you ' + num0(mine.length) : 'Bought'; });
    $('b-tools').hidden = false; if (!N) $('n-rng').hidden = true; $('b-find').hidden = $('b-sort').hidden = bought.length <= 12 || N; $('b-sort').lastElementChild.textContent = SORTB[sortB]; $('b-csv').hidden = bought.length < 5 || N; $('b-stock').hidden = !hasStock() || N; const more = l.length - part.length; $('b-more').hidden = more <= 0 || N; $('b-more').textContent = 'Show ' + Math.min(PAGEB, more) + ' more';
    paintAsk(); wire(); if (N) paintNums();
  }
  /* the list is read when Bought opens, and again when the last reading is older than a minute */
  let readB = 0; async function openB() {
    paintBought(); if (Date.now() - readB < 60000 && B.known) return welcomeB(); readB = Date.now(); holdB = true; try { await B.load(); failB = false; } catch (e) { failB = !B.known; readB = 0; } holdB = false; bought = B.items;
    /* bought since the last visit: the money arrives while you look. On the very first visit everything counts at once */
    const last = Number(D.keep(LASTB)) || 0; bought.forEach(b => { if (!last || b.since <= last) counted.add(b.id); }); D.keep(LASTB, Date.now()); if (view === 'bought') { paintBought(); welcomeB(); }
  }
  /* one question at a time: an old item first, then the plan */
  function paintAsk() {
    const old = bought.filter(b => !isSold(b) && b.days >= STALE && !isMine(b)).sort((a, b) => b.days - a.days), b = old[0], a = $('b-ask'), save = sumB(bought.filter(x => !isSold(x) && known(x)), x => x.usual - x.price); let h = '';
    if (b && tabB === 'with') h = '<div class="still" role="group" aria-label="Still yours?">' + pic(b.img) + '<div><b>Still yours?</b><span><bdi' + SK + '>' + esc(b.title) + '</bdi>, ' + b.days + ' days</span></div><div class="yn"><button type="button" data-sell="' + b.id + '">Sold it</button><button type="button" class="y" data-keep="' + b.id + '">Still mine</button></div>' + (old.length > 1 ? '<button type="button" class="txt" data-keepall>All ' + old.length + ' are still mine</button>' : '') + '</div>';
    else if (tabB !== 'nums' && state === 'trial' && B.cur === 'EUR' && save > 5.99 && !hushed('bpay')) h = '<div class="note" role="status">' + icon('search') + '<div><b>That pays for ' + many(Math.floor(save / 5.99), 'month') + ' of SNYPD</b><p>Solo keeps your search on for \u20ac5.99 a month.</p></div><button class="sq" type="button" data-bpay aria-label="Not now">' + icon('x') + '</button><a class="btn" href="' + PLANS + '">See plans</a></div>';
    if (a.dataset.h !== h) { a.dataset.h = h; a.innerHTML = h; }
  }
  const cardB = id => all('#blist [data-o]').find(e => e.dataset.o === String(id));
  function rowB() { const l = all('#blist .mine'), y = l[0] && l[0].offsetTop; return l.filter(e => e.offsetTop === y); }
  function wire() { const r = new Set(rowB()); all('#blist .mine').forEach(e => e.classList.toggle('r1', r.has(e))); if (flow) flow.wake(); }
  const canvasB = () => $('flow').firstElementChild.getBoundingClientRect();
  const wires = {
    to() { const n = $('b-n'); if (n.hidden || view !== 'bought') return null; const c = canvasB(), r = n.getBoundingClientRect(), left = $('b-title').getBoundingClientRect().left; return { x: left - c.left - (WIDE.matches ? 14 : 3), y: r.top - c.top + r.height * 0.52, edge: WIDE.matches ? Math.max(6, left - c.left - 40) : left - c.left - 11 }; },
    row() { const c = canvasB(); return rowB().map(e => { const r = e.querySelector('.ph').getBoundingClientRect(), b = bought.find(x => x.id === e.dataset.o) || {}; return { id: b.id, x: r.left - c.left + 22, y: r.top - c.top, kind: e.classList.contains('flat') ? 'none' : isSold(b) ? 'earn' : 'save' }; }); },
    one(id) { const e = cardB(id); if (!e) return null; const c = canvasB(), r = e.querySelector('.ph').getBoundingClientRect(); return { x: r.left - c.left, y: r.top - c.top + 24 }; }
  };
  function flipB(change) {
    const was = new Map(all('#blist .mine').map(e => [e, e.getBoundingClientRect()])); change(); if (CALM || view !== 'bought') return;
    all('#blist .mine').forEach(e => { const o = was.get(e), n = e.getBoundingClientRect(); if (!o) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease' }); return; } const dx = o.left - n.left, dy = o.top - n.top; if ((dx || dy) && n.top < innerHeight + 300) e.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.77,0,.175,1)' }); }); setTimeout(() => flow && flow.wake(), 280);
  }
  function welcomeB() { const l = bought.filter(b => !counted.has(b.id)); if (!l.length) return; l.slice(0, 4).forEach((b, i) => { const end = () => { counted.add(b.id); paintTotal(); }; if (!CALM && cardB(b.id) && flow) flow.run(b.id, known(b) && b.usual > b.price ? 'save' : 'none', end, 0.35 + i * 0.3); else end(); }); l.slice(4).forEach(b => counted.add(b.id)); }

  /* sold: the server first, then the line that shows where the money goes. True when it was saved */
  async function sell(b, v) {
    const again = isSold(b), was = b.sold, el = cardB(b.id); holdB = true; try { await (again ? B.price(b, v) : B.sell(b, v)); } catch (e) { holdB = false; return false; } holdB = false; bought = B.items; shut(); keepMine([b]); const win = v === null || b.price === null ? 0 : won(b);
    const end = () => flipB(paintBought); if (v === null || !el || CALM || view !== 'bought' || again) end(); else { const e = mineCard(b, false); e.classList.toggle('r1', el.classList.contains('r1')); el.replaceWith(e); flow.wake(); flow.run(b.id, win > 0 ? 'earn' : 'none', () => { const done = () => { const x = bought.find(y => y.id === b.id); return !!x && isSold(x); }; if (!done()) return; tabB = 'sold'; paintTotal(); setTimeout(() => { if (done()) { tabB = 'sold'; limitB = PAGEB; end(); } }, 360); }, 0.4); }
    toast(v === null ? 'Marked as sold' : b.price === null ? 'Sold for ' + cashB(v) : win > 0 ? cashB(win) + ' profit' : win < 0 ? 'Sold for ' + cashB(-win) + ' less than you paid' : 'Sold for what you paid', async () => { try { if (again) await B.price(b, was); else { await B.undo(); bought = B.items; tabB = 'with'; } flipB(paintBought); } catch (e) { toast('It is too late to undo. Open the item to change it.'); } }); return true;
  }
  /* the price line of the photo, now you pull it yourself: up is profit, down is a loss. Typing works too */
  function sellSheet(b) {
    const paid = b.price || 0, top = Math.max(20, Math.ceil(Math.max(paid, known(b) ? b.usual : 0, b.sold || 0) * 1.7)), step = top > 400 ? 5 : 1, pos = v => Math.max(0, Math.min(1, v / top)).toFixed(4); let v = b.sold || 0, busy = false;
    sheet('What did you get for it?', '<form id="sellf" class="sell" novalidate><div class="pull" id="pull" style="--p:' + pos(paid) + '">' + pic(b.img, ' draggable="false"') + (known(b) ? '<span class="us" style="--u:' + pos(b.usual) + '">' + cashB(b.usual) + ' usual</span>' : '') + '<i class="ln"></i>' + (b.price === null ? '' : '<span class="pd">' + cashB(paid) + ' paid</span>') + '<span class="hd" id="hd" role="slider" tabindex="0" aria-label="Sold for" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="' + top + '"><b></b></span></div><div class="sr"><h3' + SK + '>' + esc(b.title) + '</h3><label for="sellv">Sold for</label><div class="amt"><span>' + (SIGN[B.cur] || esc(B.cur)) + '</span><input id="sellv" name="v" inputmode="decimal" autocomplete="off" enterkeyhint="done" placeholder="0"></div><p class="res" id="sellr" aria-live="polite"></p></div><button class="btn">Save</button><button type="button" class="txt" data-nop>I do not know the price</button></form>');
    const f = $('sellf'), i = f.v, r = $('sellr'), box = $('pull'), hd = $('hd'), bad = t => { r.className = 'res bad'; r.textContent = t; if (!CALM) f.querySelector('.amt').animate([0, -10, 10, -6, 6, -3, 0].map(x => ({ transform: 'translateX(' + x + 'px)' })), { duration: 360 }); }, show = typed => {
      const d = cent(v - paid); box.style.setProperty('--v', pos(v || paid)); box.classList.toggle('idle', !v); box.classList.toggle('loss', !!v && d < 0); hd.firstChild.textContent = v ? cashB(v) : 'Pull up'; hd.setAttribute('aria-valuenow', v || 0); hd.setAttribute('aria-valuetext', v ? cashB(v) : 'Not set'); if (!typed) i.value = v || '';
      r.className = 'res' + (v && d > 0 && b.price !== null ? ' good' : ''); r.textContent = !v ? 'Pull the line or type it.' : b.price === null ? 'We do not know what you paid.' : d > 0 ? cashB(d) + ' profit, before fees and postage' : d < 0 ? cashB(-d) + ' less than you paid' : 'The same as you paid';
    }; show();
    const save = async x => { if (busy) return; busy = true; all('button', f).forEach(k => { k.disabled = true; }); const ok = await sell(b, x); busy = false; if (!ok) { all('button', f).forEach(k => { k.disabled = false; }); bad(REFUSED); } };
    const put = e => { const q = box.getBoundingClientRect(); v = Math.max(step, Math.min(top, Math.round((q.bottom - 24 - e.clientY) / (q.height - 48) * top / step) * step)); show(); };
    box.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); try { box.setPointerCapture(e.pointerId); } catch (x) { /* a finger that is gone already */ } box.dataset.on = 1; hd.focus({ preventScroll: true }); put(e); }); box.addEventListener('pointermove', e => { if (box.dataset.on) put(e); }); ['pointerup', 'pointercancel'].forEach(n => box.addEventListener(n, () => { delete box.dataset.on; }));
    hd.addEventListener('keydown', e => { const k = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: step * 10, PageDown: -step * 10 }[e.key]; if (k) { e.preventDefault(); v = Math.max(step, Math.min(top, (v || paid) + k)); show(); } else if (e.key === 'Enter') { e.preventDefault(); f.requestSubmit(); } });
    i.addEventListener('input', () => { v = money(i.value); show(true); }); if (!matchMedia('(pointer:coarse)').matches) setTimeout(() => i.focus({ preventScroll: true }), CALM ? 0 : 60);
    f.addEventListener('submit', e => { e.preventDefault(); if (!v) { bad('Pull the line or type what you got.'); return i.focus({ preventScroll: true }); } save(v); }); f.querySelector('[data-nop]').addEventListener('click', () => save(null));
  }

  /* ---------- your numbers: what we found, what you bought, what you sold ---------- */
  /* finds are counted per day since 19 December 2026: before that day the database kept no number, and the page says so */
  const SINCE = '2026-12-19', dnum = s => Math.floor(Date.parse(s + 'T00:00:00Z') / 864e5); let range = 30, stream = null, played = false, dayAt = 0, DAYS = null, daysAt = 0, daysBad = false;
  const day0 = () => DAYS ? dnum(DAYS.today) : Math.floor(Date.now() / 864e5), dayOf = i => DAYS && DAYS.list[DAYS.list.length - 1 - i], dayFinds = i => (dayOf(i) || {}).finds || 0, looked = i => !!(dayOf(i) || {}).opened, cameIn = b => day0() - b.at, oldest = () => Math.max(0, ...bought.map(cameIn)), AGE = () => !searches.length && !bought.length && !(DAYS && DAYS.total) ? 0 : Math.max(1, oldest() + 1, DAYS && DAYS.first ? day0() - dnum(DAYS.first) + 1 : 1, D.joined ? Math.floor((Date.now() - D.joined) / 864e5) + 1 : 1);
  const LANG = () => FR() ? 'fr-FR' : 'en-GB', dayName = i => i === 0 ? 'Today' : i === 1 ? 'Yesterday' : new Date((day0() - i) * 864e5).toLocaleDateString(LANG(), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }), dayText = n => new Date(n * 864e5).toLocaleDateString(LANG(), { day: 'numeric', month: 'long', timeZone: 'UTC' });
  async function openDays() { if (Date.now() - daysAt < 60000) return; daysAt = Date.now(); try { DAYS = await D.days(); daysBad = false; } catch (e) { daysAt = 0; daysBad = !DAYS; } if (view === 'bought' && tabB === 'nums') { paintTotal(); paintNums(); } }
  function sums() {
    const days = Math.min(range, AGE()), short = day0() - dnum(SINCE) + 1 < days; let found = 0; if (DAYS) { if (range === Infinity || range > 30) found = DAYS.total; else for (let i = 0; i < days; i++) found += dayFinds(i); } const inn = bought.filter(b => cameIn(b) < range), out = bought.filter(b => isSold(b) && b.out < range), priced = out.filter(isPriced), k = inn.filter(known);
    return { days, found, short, inn, out, priced, spent: sumB(inn, b => b.price), got: sumB(out, b => b.sold), profit: sumB(priced, won), saved: sumB(k, b => b.usual - b.price), over: Math.min(days, day0() - dnum(SINCE) + 1) };
  }
  /* the count of the streak comes from the database (one opened day is a day, one missed day a week is forgiven); here we only find which days belong to it */
  function streak() { const n = DAYS ? DAYS.streak : 0, free = []; let from = 0; for (let i = 0, c = 0; c < n && i < 30; i++) if (!i || looked(i)) { c++; from = i; } for (let i = 1; i < from; i++) if (!looked(i)) free.push(i); return { n, best: DAYS ? DAYS.best : 0, from, free }; }
  const low = t => t.replace(/^(Yesterday|Today)/, x => x.toLowerCase());
  function streakText(k) {
    const more = k.best > Math.max(1, k.n) ? ' Your longest is ' + k.best + ' days.' : ''; if (k.n < 2) return 'Look in tomorrow too and a streak starts.' + more; if (k.from > 28) return 'You have looked in for ' + k.n + ' days.' + more;
    return (k.free.length ? 'Your streak began on ' + dayName(k.from) + '. ' + (k.free.length === 1 ? dayName(k.free[0]) + ' is forgiven: one' : 'One') + ' missed day a week is fine.' : k.n === 2 ? 'You looked in yesterday and today.' : 'You looked in every day since ' + low(dayName(k.from)) + '.') + more;
  }
  /* finds keep coming in while you look: change only what changed, so a button you are on stays yours */
  function sync(a, b) {
    if (a.nodeName !== b.nodeName || a.childNodes.length !== b.childNodes.length) return a.replaceWith(b.cloneNode(true)); if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
    for (const x of [...a.attributes]) if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); for (const x of b.attributes) if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); [...a.childNodes].forEach((c, i) => sync(c, b.childNodes[i]));
  }
  function renew(box, h) { const t = document.createElement('template'); t.innerHTML = h; if (box.childNodes.length !== t.content.childNodes.length) box.innerHTML = h; else [...box.childNodes].forEach((c, i) => sync(c, t.content.childNodes[i])); }
  function numsHead() {
    const age = AGE(); if (!age) return { n: '', w: 'Your numbers start here', s: 'Add a search and we count what it finds, what you buy and what you earn.' }; const s = sums(), when = s.short ? ' since ' + dayText(dnum(SINCE)) : '';
    return { n: '', w: range === Infinity ? 'All your numbers' : age < range ? (age === 1 ? 'Your first day' : 'Your first ' + age + ' days') : 'Your last ' + range + ' days', s: (daysBad ? 'Your finds per day could not be read. ' : !DAYS ? '' : 'We found ' + many(s.found, 'item') + ' for you' + when + '. ') + (!s.inn.length ? 'You have not marked one as bought' + (range === Infinity ? ' yet.' : ' in this time.') : 'You bought ' + num0(s.inn.length) + ' for ' + full(s.spent) + (s.saved > 0 ? ', ' + full(s.saved) + ' under the usual price.' : '.')) };
  }
  /* at most 24 bright lines: with more items every line stands for a few */
  const per = s => Math.max(1, Math.ceil((s.inn.length + s.out.filter(b => cameIn(b) >= range).length) / 24));
  function streamData() { if (view !== 'bought' || tabB !== 'nums') return null; const H = $('rv').offsetHeight, bs = WIDE.matches ? { b: 0.36, s: 0.68 } : { b: 150 / H, s: 280 / H }; if (!AGE()) return Object.assign({ found: 1, items: [{}, {}, {}, { sold: true }, { sold: true }] }, bs); const s = sums(), n = per(s), thin = l => l.filter((b, i) => i % n === 0), one = b => ({ sold: isSold(b) && b.out < range }); return { found: s.found, b: bs.b, s: bs.s, items: thin(s.inn.filter(b => !one(b).sold)).concat(thin(s.inn.filter(b => one(b).sold))).map(one).concat(thin(s.out.filter(b => cameIn(b) >= range)).map(() => ({ sold: true, before: true }))) }; }
  /* French says it differently for one */
  const lone = (n, en, fr) => n === 1 && FR() ? fr : en;
  function paintNums(play) {
    openDays(); const age = AGE(), stn = (m, tag, n, w, t, c) => '<' + tag + ' class="stn' + (c || '') + '" style="--m:' + m + '"><b>' + n + '</b><span>' + w + '</span><em>' + t + '</em></' + tag.split(' ')[0] + '>', draw = () => { if (!stream) stream = window.river($('rv'), { data: streamData }); if (play || !played) { played = true; stream.play(); } else stream.wake(); }; $('n-none').hidden = !!age; $('n-more').hidden = !age || !DAYS; $('n-riv').classList.toggle('ex', !age);
    if (!age) { $('n-rng').hidden = true; $('stns').innerHTML = stn(0, 'div', '1,240', 'found', 'about 41 a day') + stn(1, 'div', '5', 'bought', 'for \u20ac118') + stn(2, 'div', '2', 'sold', 'for \u20ac86') + stn(3, 'div', '\u20ac39', 'profit', 'before fees and postage', ' good'); $('n-key').textContent = 'An example. Yours starts with your first search.'; return draw(); }
    const s = sums(), k = streak(), open = s.out.filter(b => b.sold === null).length, sold = s.out.length - open;
    all('[data-range]').forEach(b => { b.setAttribute('aria-pressed', (+b.dataset.range || Infinity) === range); b.hidden = +b.dataset.range === 7 && age < 8 || b.dataset.range === '0' && age < 31; }); $('n-rng').hidden = age < 8; $('n-riv').classList.toggle('short', !s.profit);
    renew($('stns'), stn(0, 'a href="#finds"', DAYS ? num0(s.found) : '\u2013', lone(s.found, 'found', 'trouv\u00e9e'), !DAYS ? '' : s.over > 1 ? 'about ' + num0(Math.round(s.found / s.over)) + ' a day' : 'today') + stn(1, 'button type="button" data-b="with"', num0(s.inn.length), lone(s.inn.length, 'bought', 'achet\u00e9'), s.inn.length ? 'for ' + full(s.spent) : 'Tap \u201cI bought it\u201d on a find') + stn(2, 'button type="button" data-b="' + (s.out.length ? 'sold' : 'with') + '"', num0(s.out.length), lone(s.out.length, 'sold', 'vendu'), !s.out.length ? 'Nothing sold in this time' : (sold ? 'for ' + full(s.got) : '') + (open ? (sold ? ', ' : '') + num0(open) + ' without a price' : '')) + (s.profit ? stn(3, 'div', full(Math.abs(s.profit)), s.profit > 0 ? 'profit' : 'loss', fees(s.priced), s.profit > 0 ? ' good' : '') : ''));
    const n = per(s); $('n-key').textContent = !s.inn.length ? 'Every item you buy becomes a bright line here.' : 'Every bright line is ' + (n === 1 ? 'one item' : 'about ' + n + ' items') + ' you bought. Green is sold.' + (s.out.some(b => cameIn(b) >= range) ? ' Lines from the side were bought earlier.' : ''); if (!DAYS) return draw();
    /* day by day: the dots of days in a row are joined, so a streak is a chain */
    const max = Math.max(1, ...Array.from({ length: 30 }, (_, i) => dayFinds(i))), blank = i => i >= age || day0() - i < dnum(SINCE) && !looked(i); $('days').innerHTML = Array.from({ length: 30 }, (_, j) => { const i = 29 - j, y = looked(i), cur = y && i <= k.from && k.n > 1, fr = k.free.includes(i); return '<i class="' + (blank(i) ? 'no' : '') + (y ? ' in' : '') + (cur ? ' cur' : '') + (fr ? ' in fr' : '') + ((y || fr) && i > 0 && (looked(i - 1) || k.free.includes(i - 1)) ? ' nx' : '') + '" style="--h:' + (blank(i) || !dayFinds(i) ? 0 : Math.max(0.05, dayFinds(i) / max)).toFixed(3) + '">' + (bought.some(b => cameIn(b) === i) ? '<b></b>' : '') + (bought.some(b => isSold(b) && b.out === i) ? '<b class="s"></b>' : '') + '<u></u></i>'; }).join(''); pickDay(dayAt);
    $('n-streak').textContent = k.n > 1 ? k.n + ' days in a row' : 'Day by day'; $('n-streak-s').textContent = streakText(k);
    /* what stands out: only rows with something to say */
    const R = [], cost = plan.pass ? 0 : plan.fee, best = s.inn.concat(s.out.filter(b => !s.inn.includes(b))).map(b => [b, isSold(b) && isPriced(b) ? won(b) : known(b) && !isSold(b) ? b.usual - b.price : 0]).sort((a, b) => b[1] - a[1])[0], held = s.out.map(b => b.days);
    if (cost && B.cur === 'EUR' && range === 30 && Math.max(s.profit, s.saved) > cost) R.push(['SNYPD paid for itself', plan.n + ' costs ' + eur(cost) + ' a month', s.profit > cost ? full(s.profit) + ' profit' : full(s.saved) + ' saved']);
    if (best && best[1] > 0) R.push(['Best buy', '<bdi' + SK + '>' + esc(best[0].title) + '</bdi>, ' + cashB(best[0].price) + (isSold(best[0]) ? ', sold for ' + cashB(best[0].sold) : ', usually ' + cashB(best[0].usual)), cashB(cent(best[1]))]);
    if (held.length) R.push(['Time to sell', held.length === 1 ? 'From buying to selling, 1 item' : 'On average, over ' + held.length + ' items', many(Math.round(held.reduce((a, b) => a + b, 0) / held.length), 'day')]);
    $('n-rows').parentElement.hidden = !R.length; $('n-rows').innerHTML = R.map(r => '<div><b>' + r[0] + '</b><strong>' + r[2] + '</strong><span>' + r[1] + '</span></div>').join(''); draw();
  }
  function pickDay(i) {
    dayAt = Math.max(0, Math.min(29, i)); const E = $('days'), l = [...E.children]; l.forEach((e, j) => e.classList.toggle('sel', 29 - j === dayAt)); const a = bought.filter(b => cameIn(b) === dayAt), z = bought.filter(b => isSold(b) && b.out === dayAt), had = z.some(b => b.sold !== null), cold = day0() - dayAt < dnum(SINCE);
    const t = dayAt >= AGE() ? 'Before you joined' : (cold ? ['finds were not counted yet'] : [many(dayFinds(dayAt), 'find')]).concat(a.length ? 'bought ' + many(a.length, 'item') + ' for ' + full(sumB(a, b => b.price)) : [], z.length ? 'sold ' + many(z.length, 'item') + (had ? ' for ' + full(sumB(z, b => b.sold)) : '') : []).join(', ') + (!dayAt || looked(dayAt) ? '' : streak().free.includes(dayAt) ? '. Forgiven, your streak went on' : '. You did not look in');
    $('dayr').innerHTML = '<b>' + dayName(dayAt) + '</b> ' + t; E.setAttribute('aria-valuenow', 29 - dayAt); E.setAttribute('aria-valuetext', dayName(dayAt) + ', ' + t);
  }
  const daysB = $('days'), overDay = e => { const r = daysB.getBoundingClientRect(); pickDay(29 - Math.floor(Math.max(0, Math.min(0.9999, (e.clientX - r.left) / r.width)) * 30)); };
  daysB.addEventListener('pointermove', overDay); daysB.addEventListener('pointerdown', overDay); daysB.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') pickDay(0); }); daysB.addEventListener('keydown', e => { const k = { ArrowLeft: 1, ArrowRight: -1, Home: 29, End: -29 }[e.key]; if (k) { e.preventDefault(); pickDay(dayAt + k); } });
  function tally(n) { const t = dayOf(0); if (t) { t.finds += n; DAYS.total += n; } if (n && view === 'profile') meLive(); if (view === 'bought' && tabB === 'nums') { paintTotal(); paintNums(); } }

  function itemSheet(b) {
    const sold = isSold(b), line = (a, c) => '<div><dt>' + a + '</dt><dd>' + c + '</dd></div>', link = /^https:\/\/(www\.)?vinted\.[a-z.]+\/items\//.test(b.link) ? b.link : '';
    sheet(b.title, '<div class="yes top">' + pic(b.img) + '<dl class="acc">' + line('Paid', cashB(b.price)) + (known(b) ? line('Usual price', cashB(b.usual)) : '') + (sold ? line('Sold for', b.sold === null ? 'Not filled in' : cashB(b.sold)) : '') + (sold && b.costs ? line('Your costs', cashB(b.costs)) : '') + line('Bought', dayText(b.at)) + '</dl></div>' + (sold ? '' : '<button type="button" class="btn" data-a="sell">I sold it</button>') + '<div class="menu">' + (sold ? '<button type="button" data-a="sell">' + (b.sold === null ? 'Fill in the price' : 'Change the price') + '</button><button type="button" data-a="back">It is still with me</button>' : '') + (CHECKS() ? '<button type="button" data-a="worth">What does it cost now?</button>' : '') + (link ? '<a href="' + esc(link) + '" target="' + D.linkTarget() + '" rel="noopener external">Open on Vinted</a>' : '') + '<button type="button" class="del" data-a="del">Remove from Bought</button></div>');
    all('[data-a]', $('sh-b')).forEach(x => x.addEventListener('click', async () => {
      const a = x.dataset.a, undo = async () => { try { await B.undo(); bought = B.items; flipB(paintBought); } catch (e) { toast('It is too late to undo.'); } }; if (a === 'sell') return sellSheet(b); if (a === 'worth') { shut(); return worth(b); } x.disabled = true; holdB = true; let ok = true; try { await (a === 'back' ? B.back(b) : B.remove(b)); } catch (e) { ok = false; } holdB = false; bought = B.items;
      if (!ok) { x.disabled = false; return toast(REFUSED); } shut(); flipB(paintBought); toast(a === 'back' ? 'Back with you' : 'Removed ' + b.title, undo);
    }));
  }
  function worth(b) { PC.from = { title: b.title.trim().replace(/\s+/g, ' '), brand: b.brand }; location.hash = '#prices'; setTimeout(() => { $('pq').value = PC.from.title; $('pform').requestSubmit(); }, 60); }
  function csv() {
    const day = n => new Date(n * 864e5).toISOString().slice(0, 10), q = v => { let s = v === null || v === undefined ? '' : String(v); if (/^[=+\-@\t]/.test(s) && isNaN(Number(s))) s = "'" + s; return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }, rows = [['title', 'brand', 'size', 'paid', 'usual_price', 'currency', 'status', 'bought_on', 'sold_for', 'sold_on', 'link']].concat(bought.map(b => [b.title, b.brand, b.size, b.price, b.usual, B.cur, isSold(b) ? 'sold' : 'with you', day(b.at), b.sold, isSold(b) ? day(b.at + b.days) : '', b.link]));
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.href = u; a.download = 'snypd-bought-' + new Date().toISOString().slice(0, 10) + '.csv'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000); toast('Your list is downloaded');
  }

  $('v-bought').addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return; const d = x.dataset, c = x.closest('[data-o]'), b = bought.find(i => i.id === (d.sell || d.keep || (c && c.dataset.o)));
    if (d.range) { range = +d.range || Infinity; paintTotal(); return paintNums(true); } if ('again' in d) { failB = false; readB = 0; return openB(); } if (x.id === 'b-csv') return csv();
    if (d.b) { const far = !!x.closest('#nums'); tabB = d.b; limitB = PAGEB; played = false; history.replaceState(null, '', location.pathname + location.search + (tabB === 'nums' ? '#numbers' : '#bought')); paintBought(); if (far) scrollTo(0, 0); return; } if (x.id === 'b-more') { limitB += PAGEB; return paintBought(); } if (x.id === 'b-sort') return sheet('Sort', '<div class="menu" role="radiogroup">' + Object.keys(SORTB).map(k => '<button type="button" role="radio" data-sb="' + k + '" aria-checked="' + (sortB === k) + '">' + SORTB[k] + '</button>').join('') + '</div>');
    if ('keep' in d && b) { keepMine([b]); paintAsk(); wire(); const n = $('b-ask').querySelector('.y'); if (n) n.focus({ preventScroll: true }); return toast('Good, it stays here'); } if ('keepall' in d) { keepMine(bought.filter(i => i.days >= STALE)); paintAsk(); wire(); return toast('Good, they all stay here'); } if ('bpay' in d) { hush('bpay'); paintAsk(); return wire(); }
    if (!b) return; if ('sell' in d) sellSheet(b); else if ('worth' in d) worth(b); else if ('item' in d) itemSheet(b);
  });
  document.addEventListener('click', e => { const s = e.target.closest('[data-sb]'); if (s) { sortB = s.dataset.sb; limitB = PAGEB; paintBought(); shut(); } });
  $('b-q').addEventListener('input', e => { findB = e.target.value.trim(); limitB = PAGEB; paintBought(); }); addEventListener('resize', () => { if (view === 'bought') wire(); });

  const saving = new Set();
  async function got(f) {
    if (saving.has(f.id)) return; saving.add(f.id); const wait = on => all('[data-got]').forEach(b => { if (b.dataset.got === f.id) b.disabled = on; }); wait(true); let r = null; try { r = await B.add(f); } catch (e) { /* said below */ } saving.delete(f.id); wait(false); if (!r) return toast('It was not saved. Try again.');
    finds = finds.filter(x => x.id !== f.id); held = held.filter(x => x.id !== f.id); refresh(); if (r.again) return toast('This one is in Bought already'); receipt(f, r.item);
  }
  function receipt(f, it) {
    const d = gap(f); sheet('Saved in Bought', '<div class="yes">' + pic(f.img) + '<div><p' + SK + '>' + esc(f.title) + '</p><span class="fig">' + sum(f.price, f.cur) + '</span>' + (d > 0 && PRICES ? '<p class="good">' + sum(d, f.cur) + ' under usual</p>' : '') + '</div></div><div id="rc"></div><button class="btn" type="button" data-close>Done</button><p style="margin-top:12px;font-size:15px"><button class="txt" type="button" data-undo>I did not buy it</button> <a class="txt" style="margin-left:16px" href="https://www.trustpilot.com/evaluate/snypd.store" target="_blank" rel="noopener">Write a review</a></p>');
    $('sh-b').querySelector('[data-undo]').addEventListener('click', async e => { const b = e.currentTarget; b.disabled = true; try { await B.unbuy(it); } catch (x) { b.disabled = false; return toast('That did not work. Try again.'); } shut(); toast('Taken out of Bought'); }); extra(it);
  }
  /* one thing below the receipt: a friend for who pays, the plan for who does not */
  async function extra(it) {
    if (!PAID) { const R = $('rc'); if (R && !hushed('bpay')) R.innerHTML = '<p style="margin-top:16px">Keep this search running day and night: \u20ac5.99 a month, or \u20ac3.99 once for 30 days.</p><a class="btn q" href="' + PLANS + '">See plans</a>'; return; }
    const link = await D.invite(), R = $('rc'); if (!link || !R) return; R.innerHTML = '<p style="margin-top:16px">Know someone who hunts on Vinted? They get 2 extra days, and your next renewal costs 30% less when they subscribe.</p><button class="btn q" type="button" data-me="copy">Copy my link</button>'; D.inviteCount('shown', 'receipt');
  }

  /* ---------- sheet, toast, switches, tabs ---------- */
  const DLG = $('sheet');
  function sheet(t, h) { $('sh-title').textContent = t; $('sh-b').innerHTML = h; DLG.classList.remove('bye'); if (!DLG.open) DLG.showModal(); $('sh-title').focus({ preventScroll: true }); DLG.scrollTop = 0; }
  function shut() { if (!DLG.open) return; if (CALM) return DLG.close(); DLG.classList.add('bye'); setTimeout(() => { if (DLG.classList.contains('bye')) { DLG.close(); DLG.classList.remove('bye'); } }, 200); }
  DLG.addEventListener('cancel', e => { e.preventDefault(); shut(); }); DLG.addEventListener('click', e => { if (e.target === DLG) shut(); });
  let tt = 0; function toast(m, undo) { const t = $('toast'), b = t.lastElementChild; t.firstElementChild.textContent = m; b.hidden = !undo; b.onclick = () => { undo(); t.classList.remove('on'); }; if (DLG.open && !DLG.classList.contains('bye')) DLG.append(t); else document.body.append(t); requestAnimationFrame(() => t.classList.add('on')); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), undo ? 6000 : 2600); }
  function more(f) { if (!f) return; sheet(f.title, '<div class="menu"><a ' + out(f, ' data-open="' + f.id + '"') + '>Open on Vinted</a>' + (f.gone ? '' : (PRICES && gap(f) !== null ? '<button type="button" data-price="' + f.id + '">Is it a good price?</button>' : '') + '<button type="button" data-got="' + f.id + '">I bought it</button>') + (searches.length > 1 ? '<button type="button" data-only="' + esc(f.s) + '">Only show this search</button>' : '') + (f.seller ? '<button type="button" data-hide="' + f.id + '">Hide this seller</button>' : '') + '</div>'); }
  function sorter() { sheet('Sort and filter', '<div class="menu" role="radiogroup"><button type="button" role="radio" data-sort="new" aria-checked="' + (sort === 'new') + '">Newest first</button>' + (PRICES ? '<button type="button" role="radio" data-sort="best" aria-checked="' + (sort === 'best') + '">Best price first</button>' : '') + '<button type="button" role="menuitemcheckbox" data-look="photos" aria-checked="' + (look === 'photos') + '">Show as photos</button><button type="button" role="menuitemcheckbox" data-look="list" aria-checked="' + (look === 'list') + '">Show as a list</button>' + (PRICES ? '<div><span>Cheapest quarter only</span><button class="sw" role="switch" data-cheap aria-checked="' + cheap + '" aria-label="Cheapest quarter only"></button></div>' : '') + '</div>'); }
  /* ---------- the full stock list: the Stock page of the old dashboard, as it is ---------- */
  let shelf = null; const hasStock = () => { const m = D.boot && D.boot.stock_mode; return !!m && m !== 'off' && !D.boot.stock_tab_hidden; }, fetchJs = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => no(new Error(u)); document.head.append(s); });
  const shelved = () => { if (!shelf) { const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = '/assets/stock.css'; document.head.append(c); shelf = fetchJs('/assets/stock-core.js').then(() => fetchJs('/assets/stock-i18n.js')).then(() => fetchJs('/assets/stock.js')); shelf.catch(() => { shelf = null; }); } return shelf; };
  async function openStock() {
    const box = $('stock-panel'); if (!hasStock()) { location.hash = '#bought'; return; } const G = window.SNYPD; G.stockMode = D.boot.stock_mode; G.stockReplacesHistory = () => true; G.applyStockTab = hide => { D.boot.stock_tab_hidden = !!hide; if (hide) location.hash = '#bought'; };
    try { await shelved(); readB = 0; G.stock.open({ client: D.sb, panel: box, today: G.stockToday || undefined }); } catch (e) { console.error('SNYPD Stock load failed', e); box.innerHTML = '<p class="sub">The stock list did not load. <button type="button" class="txt" data-restock>Try again</button></p>'; }
  }

  /* ---------- profile: where your finds go ---------- */
  const ME = { wires: null, hours: null, invite: '', ending: null, asked: 0 }, devName = () => matchMedia('(pointer:coarse)').matches || D.device.ios() ? 'phone' : 'computer', dateText = t => new Date(t).toLocaleDateString(LANG(), { day: 'numeric', month: 'long' });
  async function openMe() {
    paintSet(); if (Date.now() - ME.asked < 300000) return; ME.asked = Date.now(); if (!D.prefs.known) D.prefs.load().catch(() => {}); if (!D.discord.known) D.discord.load().catch(() => {});
    const [i, e, h] = await Promise.all([D.invite(), D.ending(), D.hours()]); ME.invite = i; ME.ending = e; ME.hours = h; paintSet();
  }
  function meRows() {
    const O = D.push.others, m = O.length, kind = m && O.every(x => x === O[0]) ? O[0] : '';
    const free = state === 'free', none = !searches.length, dev = devName(), P = D.push.state, R = [], sw = '<button class="sw" role="switch" data-sw="push" aria-checked="true" aria-label="Alerts on this ' + dev + '"></button>', btn = (a, t, q) => '<button type="button" class="btn' + (q ? ' q' : '') + ' sm" ' + a + '>' + t + '</button>';
    const push = P === 'on' ? { p: free ? 'On, but only while SNYPD is open.' : 'On, also when SNYPD is closed.', c: sw, t: '<button type="button" class="txt" data-me="test">Send a test</button>' } : P === 'denied' ? { p: 'Your browser blocks alerts from SNYPD.', c: btn('data-me="allow"', 'How to allow', 1) } : P === 'ios-install' || (P === 'in-app' && D.device.ios()) ? { p: 'Apple asks for SNYPD on your Home Screen first. It takes about a minute.', c: btn('data-alerts', 'Show me') }
      : P === 'in-app' ? { p: 'This app cannot show alerts. Open SNYPD in Chrome.', c: '' } : P === 'unsupported' ? { p: 'This browser cannot show alerts. Chrome or Edge can.', c: '' } : P === 'unavailable' ? { p: 'Alerts could not be set up here. Reload the page to try again.', c: '' } : P === 'pending' ? { p: 'One moment, we are checking.', c: '' } : { p: 'Off. Finds do not reach this ' + dev + '.', c: btn('data-alerts', 'Turn on', free || none || m) };
    R.push({ k: 'page', on: !none, b: 'This page', p: 'Always, while it is open.', c: '', t: '<button type="button" class="txt" data-sw="sound">Turn sound ' + (set.sound ? 'off' : 'on') + '</button>' }, Object.assign({ k: 'push', on: P === 'on' && !none, b: 'This ' + dev }, push));
    if (m) R.push({ k: 'else', n: m, on: !none, b: m > 1 ? num0(m) + ' other ' + (kind ? kind + 's' : 'devices') : (kind === dev ? 'Another ' : 'Your ') + kind, p: m > 1 ? 'On. To switch them off, open SNYPD there.' : 'On. To switch it off, open SNYPD there.', c: '' });
    R.push(Object.assign({ k: 'disc', on: D.discord.on && !none && !free, b: 'Discord' }, D.discord.on ? { p: (free ? 'Part of every paid plan. Connected as ' : 'A private thread, as ') + '<bdi' + SK + '>' + esc(D.discord.name) + '</bdi>.', c: btn('data-me="off"', 'Disconnect', 1) } : free ? { p: 'Part of every paid plan and the Hunt Pass.', c: '<a class="btn q sm" href="' + PLANS + '">See plans</a>' } : !D.discord.known ? { p: 'One moment, we are checking.', c: '' } : { p: D.device.ios() ? 'A private thread. No Home Screen needed.' : 'A private thread, on any device.', c: btn('data-me="connect"', 'Connect', 1) })); return R;
  }
  function paintSet() {
    if (view !== 'profile' || !loaded) return; const free = state === 'free', none = !searches.length, run = searches.filter(s => s.on).length, R = meRows(), reach = R.filter(r => r.on && r.k !== 'page'), k = reach.reduce((a, r) => a + (r.n || 1), 0), dev = devName(), last = finds.length ? Math.round((Date.now() - Math.max(...finds.map(f => f.found))) / 60000) : -1, H = ME.hours;
    $('me-title').textContent = none ? 'Nothing to send yet' : free ? 'Finds reach you while SNYPD is open' : !k ? 'Finds do not reach you yet' : k > 1 ? 'Finds reach you in ' + k + ' places' : reach[0].k === 'push' ? 'Finds reach this ' + dev : reach[0].k === 'else' ? 'Finds reach your ' + (D.push.others[0] === dev ? 'other ' : '') + D.push.others[0] : 'Finds reach you on Discord';
    $('me-sub').textContent = none ? 'Add a search first. Its finds then go everywhere you switch on.' : free ? 'Your free days are over, so we check only while it is open. From \u20ac5.99 a month we check day and night.' : !k ? 'You only see them while this page is open. Switch one of these on and they come to you.' : 'An alert goes out within seconds of a find.' + (last < 0 ? '' : last < 1 ? ' The last find came just now.' : ' The last find came ' + many(last, 'minute') + ' ago.');
    $('m-src').textContent = none ? 'Add a search' : !run ? 'All searches paused' : run === 1 ? '1 search' : run + ' searches';
    renew($('m-w'), R.map(r => '<div class="wr' + (r.on ? ' on' : '') + '" data-w="' + r.k + '"><div><b>' + r.b + '</b><p>' + r.p + '</p>' + (r.t || '') + '</div>' + r.c + '</div>').join(''));
    const q = document.querySelector('.qz'), qs = q.querySelector('.sw'), known2 = D.prefs.known; q.classList.toggle('hush', set.quiet); qs.setAttribute('aria-checked', set.quiet); qs.disabled = !known2; $('q-t').textContent = !known2 ? 'One moment, we are reading your choice.' : set.quiet ? 'On. Nothing between 23:00 and 08:00, then one summary with the best finds.' : 'Off. Alerts can come at any hour.';
    /* when finds came in, per half hour, over the last 7 days: shown only when the server can tell */
    const any = !!H && H.all > 0; $('q-h').hidden = !any; document.querySelector('.hl').hidden = !any; $('q-n').hidden = !any; if (any) { const top = Math.max(1, ...H.n); renew($('q-h'), H.n.map((n, i) => '<i' + (i < 16 || i > 45 ? ' class="n"' : '') + ' style="--h:' + (n / top).toFixed(3) + '"></i>').join('')); $('q-h').setAttribute('aria-label', H.night + ' of your last ' + H.all + ' finds came between 23:00 and 08:00'); $('q-n').textContent = num0(H.night) + ' of your ' + num0(H.all) + ' finds in the last 7 days came between 23:00 and 08:00.'; }
    const row = (a, b) => '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>', trial = state === 'trial' || state === 'new', use = row('Searches', searches.length + ' of ' + plan.max + ' in use'), E = ME.ending, checks = row('Price checks', plan.market ? (W.per === 'trial' || state === 'trial' ? (W.left === null ? '10 included' : W.left + ' of ' + W.limit + ' left') : '20 an hour') : 'Part of Pro and Elite');
    renew($('m-p'), '<h2>Your plan: <span id="plan-name">' + (trial ? 'free days' : plan.pass ? 'Hunt Pass' : plan.n) + '</span></h2>' + (PAID ? '<p class="ps">' + (plan.pass ? '\u20ac3.99 once, runs until ' + dateText(plan.passUntil) : eur(plan.fee) + ' a month' + (E ? ', ends on ' + dateText(E.at) : '')) + '</p><dl class="acc">' + use + checks + row('Vinted is checked', 'Day and night') + '</dl><div class="ac">' + (E ? '<button type="button" class="btn" data-me="keepplan">Keep my plan</button>' : '<a class="btn q" href="' + PLANS + '">' + (plan.pass ? 'See plans' : 'Change plan') + '</a>') + (plan.pass ? '' : '<button type="button" class="txt" data-me="pay">Payment and cancelling</button>') + '</div>'
      : trial ? '<p class="ps">' + (state === 'new' ? 'Your 3 free days start with your first search.' : (left24() === 1 ? 'Last day.' : left24() + ' days left.') + ' After that we check only while this page is open.') + '</p><dl class="acc">' + use + (state === 'new' ? '' : checks) + '</dl><div class="ac"><a class="btn' + (k ? '' : ' q') + '" href="' + PLANS + '">' + (none ? 'See plans' : 'Keep it running, from \u20ac5.99') + '</a></div>'
      : '<p class="ps">1 search, checked only while this page is open.</p><dl class="acc">' + use + '</dl><div class="ac"><a class="btn" href="' + PLANS + '">Check day and night, from \u20ac5.99</a></div>'));
    $('m-i').hidden = !ME.invite; if (ME.invite) renew($('m-i'), '<h2>Give 2 days, get 3</h2><p>When a friend\'s first search finds something, they get 2 extra days and you get 3. If they subscribe, your next renewal costs 30% less.</p><div class="ac"><button type="button" class="btn q" data-me="copy">Copy my link</button><a class="txt" style="display:inline-flex;align-items:center" href="https://wa.me/?text=' + encodeURIComponent((FR() ? 'J\u2019utilise SNYPD pour mes alertes Vinted. Avec mon lien tu as 2 jours d\u2019alertes en plus : ' : 'I use SNYPD for Vinted alerts. With my link you get 2 extra days of alerts: ') + ME.invite) + '" target="_blank" rel="noopener" data-me="wa">Send on WhatsApp</a></div>');
    const line = (a, p, c) => '<div><div><b>' + a + '</b>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + c + '</div>', onoff = (n, l, no) => '<button class="sw" role="switch" data-sw="' + n + '" aria-checked="' + set[n] + '" aria-label="' + l + '"' + (no ? ' disabled' : '') + '></button>', tongue = l => '<button type="button" data-lang="' + l + '" aria-pressed="' + (FR() === (l === 'fr')) + '"' + SK + '>' + l.toUpperCase() + '</button>', n = D.hidden.size;
    renew($('m-y'), line('Email', '', '<bdi' + SK + '>' + esc(D.email) + '</bdi>') + line('Language', '', '<div class="seg mini" role="group" aria-label="Language">' + tongue('en') + tongue('fr') + '</div>') + (D.joined ? line('Member since', '', '<span' + SK + '>' + new Date(D.joined).toLocaleDateString(LANG(), { month: 'long', year: 'numeric' }) + '</span>') : '') + (plan.founding ? line('Founding member', '', '<span>' + (plan.founding === true ? 'Yes' : 'Number ' + plan.founding + ' of 100') + '</span>') : '')
      + line('News by email', 'Product updates, Vinted tips and occasional offers', onoff('mail', 'News by email')) + line('Hidden sellers', n ? n + ' hidden. Their listings stay out of your finds and alerts.' : 'None. Hide one from the menu on a find.', n ? '<button type="button" class="btn q sm" data-me="hidden">Show</button>' : '') + line('Count my searches in statistics', 'Anonymous totals of 5 people or more. Never your words.', onoff('stats', 'Count my searches in statistics', !known2)) + (D.boot && D.boot.stock_tab_hidden && D.boot.stock_mode && D.boot.stock_mode !== 'off' ? line('Full stock list', 'You switched it off.', '<button type="button" class="btn q sm" data-me="stock">Show it</button>') : ''));
    renew($('m-l'), '<a href="' + (FR() ? '/fr/support' : '/support') + '">Support</a><a href="/privacy">Privacy</a><button class="txt" type="button" data-me="bye">Sign out</button>' + (D.boot && D.boot.dash && D.boot.dash.choose && window.SNYPD_DASH ? (unasked().length ? '<button class="txt" type="button" data-me="tell">Tell us what you think</button>' : canMiss() ? '<button class="txt" type="button" data-me="miss">Tell us what is missing</button>' : '') + '<button class="txt" type="button" data-me="old">Back to the old dashboard</button>' : ''));
    if (!ME.wires) ME.wires = window.wiring($('wc'), { data: meWires }); ME.wires.wake();
  }
  /* a find comes in while you look: a light runs to every place that gets it */
  function meLive() { paintSet(); if (ME.wires) meRows().filter(r => r.on).forEach(r => ME.wires.run(r.k, () => {})); }
  function meWires() {
    if (view !== 'profile') return null; const wide = WIDE.matches, z = document.querySelector('.wz'), rows = [...$('m-w').children].map(e => ({ k: e.dataset.w, on: e.classList.contains('on'), y: e.offsetTop + (wide ? e.offsetHeight / 2 : 24) })), pad = parseFloat(getComputedStyle(z).paddingLeft), s = $('m-src');
    return { n: Math.max(1, Math.min(5, searches.filter(x => x.on).length)), rows, end: pad - (wide ? 34 : 18), x0: wide ? s.offsetWidth + 18 : 5, y0: wide ? z.offsetHeight / 2 : s.offsetTop + s.offsetHeight - 6 };
  }
  async function connect() {
    sheet('Connect Discord', '<p id="dc-t">Getting your code</p><p class="code" id="dc-c"' + SK + '>\u2013</p><ol class="guide"><li><span><b>Open our Discord</b> with the button below.</span></li><li><span><b>Tap \u201cEnter my code\u201d</b> in the start-here room.</span></li><li><span><b>Type the code.</b> Your private thread opens.</span></li></ol><a class="btn" href="https://discord.com/invite/jUBFckEZNf" target="_blank" rel="noopener">Open Discord</a><button class="txt" style="width:100%;margin-top:4px" type="button" data-me="login">Or log in with Discord</button><p class="fine" style="margin-top:12px" role="status">The code works for 10 minutes. This closes by itself once you are connected.</p>');
    let c; try { c = await D.discord.code(); } catch (e) { const t = $('dc-t'); if (t) t.textContent = e.off ? 'Discord alerts are not available right now.' : 'We could not make a code. Close this and try again in a minute.'; return; }
    const box = $('dc-c'); if (!box) return; box.textContent = c; let copied = false; try { await navigator.clipboard.writeText(c); copied = true; } catch (e) { /* they type it */ } if ($('dc-t')) $('dc-t').textContent = copied ? 'Your code, copied' : 'Your code';
    if (await D.discord.wait(() => DLG.open && $('dc-c') === box)) { shut(); paintSet(); notice(); toast('Discord is connected'); }
  }
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-me],[data-show],[data-lang]'); if (!b) return; const a = b.dataset.me, s = b.dataset.show;
    if (b.dataset.lang) { if ((b.dataset.lang === 'fr') === FR()) return; b.disabled = true; D.keep('snypd_ui_lang', b.dataset.lang); await D.setLang(b.dataset.lang); location.reload(); return; }
    if (s) { b.disabled = true; try { await D.unhide(s); } catch (x) { b.disabled = false; return toast(REFUSED); } return D.hidden.size ? meHidden() : shut(); }
    if (a === 'test') { b.disabled = true; const ok = await D.push.test(FR() ? 'SNYPD : test de cet appareil' : 'SNYPD: a test on this device', FR() ? 'Tes trouvailles arrivent comme ceci.' : 'Your finds arrive like this.'); if (ok && ME.wires) ME.wires.run('push', () => { b.disabled = false; toast('Test sent. Look at your ' + devName()); }); else { b.disabled = false; if (!ok) toast('The test could not be shown. Check the settings of your ' + devName() + '.'); } return; }
    if (a === 'hidden') return meHidden(); if (a === 'allow') return allow(); if (a === 'connect') return connect();
    if (a === 'login') { b.disabled = true; try { location.href = await D.discord.login(); } catch (x) { b.disabled = false; toast(x.off ? 'Discord alerts are not available right now.' : 'That did not work. Use the code instead.'); } return; }
    if (a === 'copy') { const l = ME.invite || await D.invite(); if (!l) return toast('Your link is not ready. Try again in a moment.'); D.inviteCount('share', view === 'profile' ? 'card' : 'receipt'); try { await navigator.clipboard.writeText(l); toast('Link copied'); } catch (x) { sheet('Your invite link', '<p class="code" style="font-size:16px;letter-spacing:0;user-select:all"' + SK + '>' + esc(l) + '</p>'); } return; } if (a === 'wa') return D.inviteCount('share', 'card');
    if (a === 'off') { b.disabled = true; try { await D.discord.leave(); } catch (x) { b.disabled = false; return toast('Discord is still connected. Try again.'); } return toast('Discord disconnected'); }
    if (a === 'keepplan') { b.disabled = true; try { await D.keepPlan(); } catch (x) { b.disabled = false; return toast('That did not work. Write to help@snypd.store and we do it for you.'); } ME.ending = null; paintSet(); notice(); return toast('Your plan stays on. Nothing else changed.'); }
    if (a === 'stock') { b.disabled = true; try { await shelved(); await window.SnypdStock.createApi(D.sb).saveSettings({ tab_hidden: false }); } catch (x) { console.error('SNYPD next: could not show the stock list', x); b.disabled = false; return toast(REFUSED); } D.boot.stock_tab_hidden = false; location.hash = '#stock'; return; }
    if (a === 'old' || a === 'miss') return missing(a === 'old'); if (a === 'tell') return round();
    if (a === 'bye') { b.disabled = true; try { await D.signOut(); } catch (x) { b.disabled = false; toast('You are still signed in. Try again.'); } return; }
    if (a === 'pay') return sheet('Payment and cancelling', '<p>You pay through Whop. There you change your card or cancel. Before you go:</p><div class="why"><p><b>Too many alerts?</b>One summary every 15 minutes, or only the cheap ones. <a href="#searches">Open my searches</a></p>' + (plan.key === 'solo' ? '' : '<p><b>Need fewer searches?</b>Solo is \u20ac5.99 a month for 1' + (plan.key === 'kickstart' ? '' : ', Kickstart \u20ac14.99 for 2') + '. <a href="' + PLANS + '">Compare plans</a></p>') + '<p><b>Something not working?</b>Write to <a href="mailto:help@snypd.store">help@snypd.store</a> and we look at it.</p></div><a class="btn q" href="' + (/^https:\/\/([a-z0-9-]+\.)?whop\.com\//.test(plan.manage) ? esc(plan.manage) : 'https://whop.com/') + '" target="_blank" rel="noopener">Continue to Whop</a>');
  });
  /* an answer is kept by the server; six seconds without one counts as a failure. a = the tapped answer, t = own words */
  async function tell(q, a, t, skip) {
    const r = await Promise.race([D.sb.rpc('feedback_submit', { p_question: q, p_answer: a || null, p_detail: t || null, p_skipped: !!skip, p_source: 'dashboard' }), new Promise((_, no) => setTimeout(() => no(new Error('no answer in 6 s')), 6000))]);
    if (r.error) throw r.error; if (Array.isArray(D.boot.feedback_done) && !D.boot.feedback_done.includes(q)) D.boot.feedback_done.push(q);
  }
  const lost = x => console.error('SNYPD next: could not save the answer', x);
  function round() {
    const q = unasked()[0]; half = null; if (!q) return sheet('Thank you', '<p>We read every answer. Something comes up later? Tell us from your profile.</p><button class="btn" type="button" data-close>Done</button>');
    sheet(ASK[q][0], '<p class="fine"' + SK + '>' + (ROUND.indexOf(q) + 1) + ' / ' + ROUND.length + '</p>' + picks(q));
  }
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-ans],[data-next]'); if (!b || b.disabled) return; const box = b.closest('.tellq') || $('sh-b').querySelector('.tellq'), kids = [...box.children], more = $('ask-more');
    if (b.dataset.ans) {
      kids.forEach(k => k.setAttribute('aria-pressed', k === b)); const [q, a] = b.dataset.ans.split(':'); if (q === 'NB') return; half = { q, a };
      if (ASK[q][2] && a !== 'nothing') { if (!more) { box.insertAdjacentHTML('afterend', '<div class="more" id="ask-more"><label>' + ASK[q][2] + '<textarea rows="2" maxlength="500"></textarea></label><button class="btn" type="button" data-next>' + (unasked().length > 1 ? 'Next' : 'Send') + '</button></div>'); $('ask-more').scrollIntoView({ block: 'nearest', behavior: CALM ? 'auto' : 'smooth' }); } return; }
    }
    if (!half) return; const h = half, t = more && h.a !== 'nothing' ? more.querySelector('textarea').value.trim() : '', off = v => { kids.forEach(k => { k.disabled = v; }); const n = more && more.querySelector('.btn'); if (n) n.disabled = v; };
    half = null; off(true);
    try { await tell(h.q, h.a, t); } catch (x) { lost(x); off(false); half = more ? h : null; if (!more) kids.forEach(k => k.setAttribute('aria-pressed', false)); return toast('It was not sent. Try again.'); }
    notice(); paintFeed(); paintSet(); if (h.q === 'N1' || DLG.open && !DLG.classList.contains('bye')) round();
  });
  /* someone picks an answer and closes: the tap counts, with the words that are there */
  DLG.addEventListener('close', () => { if (!half) return; const h = half, m = $('ask-more'), t = m ? m.querySelector('textarea').value.trim() : ''; half = null; tell(h.q, h.a, t).then(paintSet).catch(lost); });
  /* ND = what is missing, from Profile once the four are answered; NB = why someone goes back. Nobody has to answer to go back */
  function missing(go) {
    sheet(go ? 'Before you go back' : 'What is missing here?', '<form id="missf" novalidate>' + (go ? '<p>' + ASK.NB[0] + '</p>' + picks('NB') : '') + '<label>' + (go ? ASK.NB[2] : 'What do you miss, or what works badly?') + '<textarea name="t" rows="3" maxlength="500"></textarea></label><button class="btn">' + (go ? 'Send and go back' : 'Send') + '</button></form>' + (go ? '<button class="txt" type="button" data-gone style="width:100%;margin-top:4px">Just go back</button>' : ''));
    const f = $('missf'), b = f.querySelector('.btn'), leave = () => window.SNYPD_DASH.leave(D.sb);
    if (go) $('sh-b').querySelector('[data-gone]').addEventListener('click', e => { e.currentTarget.disabled = true; leave(); });
    f.addEventListener('submit', async e => {
      e.preventDefault(); const t = f.t.value.trim(), c = f.querySelector('.tellq [aria-pressed=true]'), a = c ? c.dataset.ans.split(':')[1] : ''; if (!t && !a) return go ? leave() : f.t.focus(); b.disabled = true;
      try { await tell(go ? 'NB' : 'ND', a, t); } catch (x) { lost(x); b.disabled = false; return toast(go ? 'It was not sent. Try again, or just go back.' : 'It was not sent. Try again.'); }
      if (go) return leave(); shut(); notice(); paintSet(); toast('Thank you. It is saved.');
    });
  }
  function meHidden() { sheet('Hidden sellers', '<p>Their listings stay out of your finds and alerts.</p><div class="hs">' + [...D.hidden].map(([id, l]) => '<div><b' + SK + '>' + esc(l || 'Seller ' + id) + '</b><button type="button" class="btn q sm" data-show="' + esc(id) + '">Show again</button></div>').join('') + '</div>'); }
  function refresh() { notice(); paintWatch(); paintFeed(); paintSearches(); paintBought(); paintSet(); }
  const allow = () => sheet('Allow alerts again', '<ol class="guide"><li><span><b>Tap the icon</b> left of the address at the top.</span></li><li><span><b>Open the site settings</b> and find Notifications.</span></li><li><span><b>Choose Allow</b>, then come back here.</span></li></ol><button class="btn" type="button" data-alerts>I have done it</button>');
  /* the buttons inside the feedback question (assets/feedback.js) call the page by these names */
  Object.assign(window.SNYPD, { enableAlerts: () => turnOn(), switchView: v => { location.hash = '#' + ({ filters: 'searches', stock: 'stock', history: 'bought' }[v] || 'finds'); } });
  /* the browser shows its question only right after a tap: nothing may be waited for before D.push.on() */
  async function turnOn() {
    const was = D.push.state; if (was === 'ios-install' || (was === 'in-app' && D.device.ios())) return guide(); if (was === 'in-app') return toast('Open SNYPD in Chrome to get alerts. This app cannot show them.'); const r = await D.push.on();
    if (r === 'on') { shut(); refresh(); return toast('Alerts are on for this ' + devName()); } if (r === 'denied') return allow(); toast(r === 'dismissed' ? 'The question was closed, so alerts are still off. Tap again and choose Allow.' : r === 'pending' ? 'Still getting ready. Try again in a moment.' : r === 'unsupported' ? 'This browser cannot show alerts. Chrome or Edge can.' : 'Alerts could not be turned on. Try again in a minute.');
  }
  /* a switch moves at once and goes back when the server refuses */
  async function flick(k, b) {
    if (k === 'sound') { D.keep('snypd_feed_sound', set.sound ? 'off' : 'on'); paintSet(); return ping(0, true); } if (k === 'push' && !set.push) return turnOn(); const on = !set[k]; b.setAttribute('aria-checked', on); b.disabled = true;
    try { await (k === 'push' ? D.push.off() : k === 'quiet' ? D.prefs.setQuiet(on) : k === 'stats' ? D.prefs.setCounted(on) : D.prefs.setNews(on)); } catch (e) { toast(k === 'push' ? 'Alerts are still on. Try again.' : REFUSED); } b.disabled = false; b.setAttribute('aria-checked', set[k]); paintSet(); notice();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset, f = id => finds.find(x => x.id === id);
    if (d.idea) { const q = $('q1'); q.value = d.idea; $('m1').focus(); return; } if ('everything' in d) { special = null; return paintFeed(); }
    if (d.look) { look = d.look; D.keep('snypd_next_look', look); paintFeed(); return shut(); } if ('seen' in d) { finds.forEach(x => { x.fresh = false; }); D.keep(SEEN, Date.now()); return paintFeed(); }
    if (d.open) { opened = f(d.open) || null; return; }
    if (d.calmflood) { const s = S(d.calmflood); if (!s) return; cheap = true; filter = s.id; hush('flood'); setMode(s, MODES[3], true); refresh(); return toast('Only the cheap ones, here and in your alerts', () => { cheap = false; filter = 0; const n = S(s.id); if (n) setMode(n, MODES[0], true); refresh(); }); }
    if (d.price) return pick(f(d.price)); if (d.got) { const x = f(d.got); return x && got(x); } if (d.more) return more(f(d.more));
    if (d.f != null) { filter = d.f === '0' ? 0 : d.f; special = null; paintWatch(); paintFeed(); const n = chipOf(d.f); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'center' }); } return; }
    if ('add' in d) { location.hash = '#searches'; setTimeout(toAdd, 60); return; } if ('all' in d) { cheap = false; D.keep('snypd_pr_cheap', '0'); return paintFeed(); }
    if (d.news) {
      const on = d.news === '1', two = [...b.parentNode.children]; two.forEach(x => { x.disabled = true; });
      D.prefs.setNews(on, 'next_card').then(() => toast(on ? 'You now get our news by email' : 'No news by email. You can change it on Profile.'), () => { two.forEach(x => { x.disabled = false; }); toast(REFUSED); }); return;
    }
    if (d.one) {
      const s = NOW.shown && NOW.shown.s && S(NOW.shown.s.id), all3 = [...b.parentNode.children]; if (!s) return; all3.forEach(x => { x.disabled = true; });
      untangle(s, d.one).catch(() => { all3.forEach(x => { x.disabled = false; }); toast(REFUSED); }); return;
    }
    if (d.hush) { if (d.hush === 'coach' && NOW.shown && NOW.shown.c) heed(NOW.shown.c); else if (d.hush === 'words' && NOW.shown && NOW.shown.s) keepWords(NOW.shown.s); else hush(d.hush); if (d.hush === 'tell') tell('N1', null, null, true).then(paintSet).catch(lost); notice(); return paintFeed(); } if ('want' in d) { D.keep(WANT, null); return; } if (d.editid) { const s = S(d.editid); return s && edit(s); }
    if (d.coach) { const s = S(d.coach), c = NOW.shown && NOW.shown.c; if (!s || !c) return; const was = s.link; b.disabled = true; D.change(s.id, { link: relink(s.link, { min: s.min && s.min < c.suggest.max ? s.min : 0, max: c.suggest.max }) }).then(() => { heed(c); notice(); paintFeed(); toast('Your search now stops at ' + sum(c.suggest.max, c.currency), () => D.change(s.id, { link: was }).catch(() => toast(REFUSED))); }, () => { b.disabled = false; toast(REFUSED); }); return; } if ('alerts' in d) return turnOn(); if ('share' in d) { navigator.share({ title: 'SNYPD', url: location.origin + '/dashboard' }).catch(() => {}); return; }
    if (d.only) { filter = d.only; refresh(); return shut(); }
    if (d.hide) { const x = f(d.hide); if (!x || !x.seller) return; shut(); hid.add(x.seller); refresh(); const back = () => { hid.delete(x.seller); refresh(); }; D.hide(x.seller, x.login).then(() => toast('Seller hidden', () => D.unhide(x.seller).then(back, () => toast(REFUSED))), () => { back(); toast('The seller was not hidden. Try again.'); }); return; }
    if (d.sort) { sort = d.sort; D.keep('snypd_pr_sort', sort); paintFeed(); return shut(); } if ('cheap' in d) { cheap = !cheap; D.keep('snypd_pr_cheap', cheap ? '1' : '0'); b.setAttribute('aria-checked', cheap); return paintFeed(); }
    if ('restock' in d) return openStock(); if (d.sw) return flick(d.sw, b); if (d.p) { pricePick(d.p, !!b.closest('#p-m')); return; }
    if (d.watch) { location.hash = '#searches'; setTimeout(() => { if (left() < 1) return $('full').focus(); putAdd(d.watch, d.max); $('newsearch').querySelector('.btn').focus(); }, 60); return; }
    if ('close' in d) shut(); if (d.toast) toast(d.toast);
  });
  $('sort').addEventListener('click', sorter); let upAt = 0;
  /* the first touch already wakes a resting page: that same tap must not pause it again */
  $('live').addEventListener('click', () => { if (D.paused) { D.setPaused(false); return toast('Watching again'); } if (!D.running || Date.now() - upAt < 1000) return; D.setPaused(true); toast(always() ? 'This page is on hold. Your alerts keep coming.' : 'On hold. No checks until you turn it on.'); });
  function go() {
    let v = location.hash.slice(1); const was = view; if (v === 'numbers') { tabB = 'nums'; v = 'bought'; played = false; } else if (v === 'bought' && tabB === 'nums') tabB = 'with';
    view = ['finds', 'searches', 'prices', 'bought', 'stock', 'profile'].includes(v) ? v : 'finds'; all('.view').forEach(e => { e.hidden = e.id !== 'v-' + view; }); all('#tabs a,.me').forEach(a => { if (a.hash === '#' + (view === 'stock' ? 'bought' : view)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (view === 'finds') { $('tab-new').hidden = true; $('tab-new').textContent = ''; } if (was !== view) scrollTo(0, 0); if (view !== 'finds') $('pill').hidden = true; else if (stage) paintStage(); peekOff(); if (view === 'searches') paintSearches(); if (view === 'bought') openB(); if (view === 'stock') openStock(); if (view === 'prices') priceOpen(); if (view === 'searches') loadBook(); if (view === 'profile') openMe(); if (booted && !roamed && view === 'finds' && was !== view) { roamed = true; notice(); paintFeed(); } shut();
  }
  /* the bar floats: it shows once something passes under it (phone), and its edge bends what is behind it (Chrome type browsers, computer) */
  const top = $('top'), onScroll = () => top.classList.toggle('on', scrollY > 8); addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function bend() {
    const chrome = navigator.userAgentData && navigator.userAgentData.brands.some(b => b.brand === 'Chromium'), ok = chrome && WIDE.matches && !matchMedia('(prefers-reduced-transparency: reduce)').matches;
    document.documentElement.classList.toggle('bend', ok); if (!ok) return;
    const w = Math.round(top.firstElementChild.offsetWidth - 52), h = 56, r = 16, e = 18, k = document.createElement('canvas'); k.width = w; k.height = h; const x = k.getContext('2d'), d = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const px = Math.abs(i + .5 - w / 2) - (w / 2 - r), py = Math.abs(j + .5 - h / 2) - (h / 2 - r), ox = Math.max(px, 0), oy = Math.max(py, 0), l = Math.hypot(ox, oy), s = l + Math.min(Math.max(px, py), 0) - r, q = Math.max(0, 1 + s / e), nx = l ? ox / l : px > py ? 1 : 0, ny = l ? oy / l : px > py ? 0 : 1, m = s > 0 ? 0 : q * q, o = (j * w + i) * 4;
      d.data[o] = 128 - Math.sign(i + .5 - w / 2) * nx * m * 127; d.data[o + 1] = 128 - Math.sign(j + .5 - h / 2) * ny * m * 127; d.data[o + 2] = 128; d.data[o + 3] = 255;
    }
    x.putImageData(d, 0, 0); const m = $('bendmap'); m.setAttribute('href', k.toDataURL()); m.setAttribute('width', w); m.setAttribute('height', h);
  }
  bend(); let bt = 0; addEventListener('resize', () => { clearTimeout(bt); bt = setTimeout(bend, 150); });
  addEventListener('hashchange', go);
  setInterval(clock, 1000); setInterval(ages, 15000);

  /* ---------- start ---------- */
  D.on('account', () => { account(); takeSearches(); if (booted) refresh(); });
  D.on('searches', () => { const n = searches.length, draw = () => { takeSearches(); refresh(); }; if (booted && view === 'searches' && D.searches.length !== n) flip(draw, D.searches.length > n); else draw(); });
  /* the real price on finds (price.js): the finds on screen get it as soon as it is there */
  D.on('real', () => { account(); finds.concat(held).forEach(REAL.fit); if (booted) refresh(); });
  async function raise(s, max) {
    const was = s.link; let n; try { n = await D.change(s.id, { link: relink(was, { min: s.min, max }) }); } catch (e) { toast(REFUSED); return null; }
    toast('Your search now goes up to ' + sum(max, RULES.code(s.site)), async () => { try { await D.change(s.id, { link: was }); } catch (e) { toast(REFUSED); } }); return n;
  }
  REAL.use({ sum, esc, icon, pic, out: f => out(f, ' data-open="' + f.id + '"'), sheet, raise });
  D.on('finds', receive); D.on('state', () => { if (D.running && !running) upAt = Date.now(); running = D.running; paintWatch(); if (view === 'searches') paintSearches(); });
  let waits = ''; D.on('beat', () => { running = D.running; if (D.lastCheck > lastCheck) { lastCheck = D.lastCheck; if (stage) stage.check(); if (view === 'searches' && lane) lane.check(); } if (waits !== D.waiting.join()) { waits = D.waiting.join(); takeSearches(); paintSearches(); } clock(); });
  ['push', 'discord', 'prefs'].forEach(n => D.on(n, () => { if (!booted) return; notice(); paintFeed(); paintSet(); })); D.on('sellers', () => { hid.clear(); D.hidden.forEach((v, k) => hid.add(k)); if (booted) { paintFeed(); paintSet(); } }); D.on('bought', () => { bought = B.items; if (booted && !holdB) paintBought(); });
  const DCSAY = { ok: 'Discord is connected', taken: 'That Discord account belongs to another SNYPD account', cancelled: 'Discord was not connected', join_failed: 'We could not add you to our Discord. Try again', expired: 'That took too long. Try again', failed: 'Discord was not connected. Try again in a minute', off: 'Discord alerts are not available right now' };
  /* a tapped alert opens its own finds, the morning summary those of the night; the mark leaves the address so a refresh shows everything again */
  async function fromLink() {
    const q = new URLSearchParams(location.search), id = q.get('alert'), night = q.get('mode') === 'quiet', dc = q.get('discord'); let open = q.get('open'); try { const k = sessionStorage.getItem('snypd_open_after_login'); sessionStorage.removeItem('snypd_open_after_login'); if (open !== 'stock' && open !== 'stock-settings') open = k; } catch (e) { /* no storage */ }
    /* the alert "this search is very busy" opens the choice for that search */
    const wild = S(q.get('flood')); if (wild && wild.on && wild.mode === 'every') { location.hash = '#searches'; setTimeout(() => bells(wild), 120); }
    if (q.has('activated')) activating(); if (dc && DCSAY[dc]) { toast(DCSAY[dc]); if (dc === 'ok') D.discord.load(); } if ((open === 'stock' || open === 'stock-settings') && hasStock()) { window.SNYPD.pendingStockSettings = open === 'stock-settings'; location.hash = '#stock'; } ['alert', 'mode', 'activated', 'discord', 'open', 'src', 'flood'].forEach(n => q.delete(n)); const s = q.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); if (!id && !night) return;
    const l = night ? await D.nightFinds() : await D.alertFinds(id); if (!l) return; special = { k: night ? 'night' : 'alert', l: l.map(f => Object.assign({ s: '', price: null, cur: 'EUR', usual: null, p: null, n: 0, was: 0, gone: false, seller: '', login: '', boosted: false, old: true }, f)) }; paintFeed();
  }
  const again = () => { if ($('w-again')) return; const b = document.createElement('button'); b.id = 'w-again'; b.type = 'button'; b.className = 'btn q sm'; b.textContent = 'Try again'; b.addEventListener('click', () => location.reload()); $('w-sub').after(b); };
  /* finds that stay away: after 10 seconds the page says so and offers the way out. It also stops the return to the old page, which would meet the same connection */
  if (window.SNYPD_NET) window.SNYPD_NET.slow(() => !loaded, () => { if ($('w-again')) return; overdue = true; if (window.SNYPD_DASH) window.SNYPD_DASH.up(); clock(); again(); }, () => { overdue = false; const b = $('w-again'); if (b) b.remove(); });
  function broken(e) {
    console.error('SNYPD next: the dashboard could not open', e); if (window.SNYPD_DASH) window.SNYPD_DASH.up(); $('w-n').hidden = true; $('w-word').textContent = 'We could not open your dashboard'; $('w-sub').textContent = 'Check your connection and try again.'; again(); addEventListener('online', () => location.reload(), { once: true });
  }
  async function boot() {
    try { if (!await D.open()) return; } catch (e) { return broken(e); }
    if (window.SNYPD_I18N) window.SNYPD_I18N.fromUser(D.user); const mine = searches[0] ? searches[0].site : RULES.guess(); add2.site.value = RULES.NAMES[mine] ? mine : 'vinted.co.uk'; signs(); light(); lane = window.lanes($('lanes'), { rows: laneRows, hit: landed, hot: () => hot }); flow = window.flows($('flow'), wires); refresh(); go(); booted = true;
    D.begin(); REAL.start(); fromLink(); fromMail(); carry(); later(); D.push.start(); D.discord.load().catch(() => {}); D.prefs.load().catch(() => {}); if (window.SNYPD_DASH) window.SNYPD_DASH.up();
  }
  $('exfind').append(...[['Cable knit jumper', 24, 'knit'], ['Leather purse', 39, 'purse']].map((o, i) => { const e = card({ id: 'ex' + i, title: o[0], brand: '', size: 'M', cond: 'Very good', price: o[1], cur: 'EUR', usual: null, img: '/assets/home/items/' + o[2] + '.webp', at: 0, fresh: !i }, true); e.querySelector('.age').textContent = 'Example'; return e; }));
  D.view = () => ({ view, filter, sort, cheap, state, loaded, booted, finds: finds.map(f => f.id), held: held.length, searches: searches.map(s => Object.assign({}, s, { row: undefined })), bought: bought.length, tab: tabB, draws: stage ? stage.draws : 0, back: askBack });
  boot().catch(e => { console.error('SNYPD next: the page could not be built', e); if (window.SNYPD_DASH) window.SNYPD_DASH.fail('the page could not be built'); });
})();
