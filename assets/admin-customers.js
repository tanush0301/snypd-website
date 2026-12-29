/* Customers tab on /admin (29 Dec 2026): what customers told SNYPD, read from GET /api/v1/admin/customers.
 *
 * This file is public: it holds the wording of the questions and nothing a customer ever said. Everything from the server
 * is put on the page as plain text (textContent), never as HTML. Pure ASCII.
 * The wording must match assets/feedback.js and assets/next/app.js; ops/test_admin_customers.cjs compares them.
 */
(function (root) {
  'use strict';

  var Q = {
    N1: ['How do you like the new dashboard?', [['love', 'I love it'], ['good', 'It is good'], ['okay', 'It is okay'], ['no', 'Not for me']]],
    N2: ['Which part helps you most?', [['finds', 'Finds'], ['searches', 'Searches'], ['prices', 'Prices'], ['bought', 'Bought'], ['none', 'None of them yet']]],
    N3: ['What should we change first?', [['finds', 'Finds'], ['searches', 'Searches'], ['prices', 'Prices'], ['bought', 'Bought'], ['alerts', 'Alerts'], ['speed', 'How fast it is'], ['nothing', 'Nothing, it is fine']]],
    N4: ['What should we add?', [['app', 'An app for my phone'], ['price_drop', 'An alert when a price drops'], ['telegram', 'Alerts on Telegram'], ['other', 'Something else'], ['nothing', 'Nothing is missing']]],
    NB: ['Why are you going back?', [['missing', 'Something is missing'], ['broken', 'Something did not work'], ['used', 'I am used to the old one'], ['slow', 'It feels slower']]],
    ND: ['What do you miss, or what works badly?', []],
    C: ["What's the main reason you haven't upgraded?", [['too_expensive', 'Too expensive'], ['one_item', 'Only needed one item'], ['no_alerts', "Didn't get alerts"], ['nothing_found', "Didn't find anything"], ['found_it', 'Already found it'], ['other_app', 'Using another app'], ['other', 'Other']]],
    B2: ['What would SNYPD be worth to you per month?', [['0', '\u20ac0'], ['0_3', 'Up to \u20ac3'], ['3_6', '\u20ac3-6'], ['6_15', '\u20ac6-15'], ['15_plus', '\u20ac15+']]],
    G: ['What almost stopped you from buying?', [['price', 'Price'], ['unsure', 'Unsure it works'], ['checkout', 'Checkout'], ['trial_short', 'Trial too short'], ['nothing', 'Nothing']]],
    A: ['What do you want SNYPD to do for you?', [['one_item', 'Find one specific item'], ['deals', 'Good deals for myself'], ['reselling', 'Reselling'], ['looking', 'Just looking']]],
    B1: ["If SNYPD didn't exist, how would you find these items?", [['saved_searches', 'Vinted saved searches'], ['refresh', 'Refresh Vinted myself'], ['other_app', 'Another app or bot'], ['wouldnt', "Wouldn't bother"]]],
    D: ['How would you feel if you could no longer use SNYPD?', [['very', 'Very disappointed'], ['somewhat', 'Somewhat disappointed'], ['not', 'Not disappointed']]],
    D_text: ["What's the main benefit you get from SNYPD?", []],
    E1: ['Which matters most to you?', [['speed', 'Alert speed'], ['price_check', 'Price check on each find'], ['board', 'Market board'], ['report', 'Weekly hunt report'], ['calm', 'Calm or cheap-only alerts']]],
    E2: ['What should we build next?', [['app', 'Phone app'], ['tracker', 'Stock & profit tracker'], ['telegram', 'Telegram alerts'], ['price_drop', 'Price-drop alerts'], ['other', 'Other']]],
    F: ['What type of people would benefit most from SNYPD?', []],
    H: ['Would you pay more for a price check on any Vinted item, without a hunt?', [['yes', 'Yes'], ['maybe', 'Maybe'], ['no', 'No']]],
    I: ['How do you track what you buy and sell?', [['spreadsheet', 'Spreadsheet'], ['notes', 'Notes'], ['app', 'An app'], ['none', 'Not at all']]],
    PC: ['Did this price check help?', [['yes', 'Yes'], ['partly', 'Partly'], ['no', 'No']]]
  };
  var GROUPS = [['The new dashboard', ['N1', 'N2', 'N3', 'N4', 'NB', 'ND']], ['Why people do not pay', ['C', 'B2', 'G']],
    ['What they want from SNYPD', ['A', 'B1', 'D', 'D_text', 'E1', 'E2', 'F', 'H', 'I', 'PC']]];
  var FACTS = [['E1', 'say this matters most'], ['C', 'say this is why they do not pay'], ['E2', 'want this built next']];
  var STOP = { too_expensive: 'Too expensive', technical_issues: 'Something did not work', missing_features: 'Something is missing', switching: 'Switching to another tool',
    unused: 'Not using it', customer_service: 'Customer service', low_quality: 'Quality', too_complex: 'Too complicated', testing: 'Only testing', other: 'Other' };
  var HEARD = { chatgpt: 'ChatGPT', claude: 'Claude', other_ai: 'Another AI', google: 'Google', tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube', reddit: 'Reddit', discord: 'Discord', friend: 'A friend', other: 'Other' };
  var SITE = { fr: 'France', be: 'Belgium', nl: 'Netherlands', de: 'Germany', at: 'Austria', it: 'Italy', es: 'Spain', pt: 'Portugal', 'co.uk': 'UK', ie: 'Ireland', com: 'US', pl: 'Poland', se: 'Sweden', dk: 'Denmark', fi: 'Finland', lt: 'Lithuania', lu: 'Luxembourg', cz: 'Czechia', sk: 'Slovakia', hu: 'Hungary', ro: 'Romania', gr: 'Greece', hr: 'Croatia' };
  var FROM = { support: 'support form', email: 'email', discord: 'Discord', whop: 'Whop', review: 'review', other: 'somewhere else' };
  var TOPIC = { 'delete': 'Wants their account deleted', refund: 'Wants a refund', question: 'Question', complaint: 'Complaint', idea: 'Idea', praise: 'Compliment', other: 'Other' };
  var ENOUGH = 30, FACT_MIN = 5, WORDS_FIRST = 8, DAY = 864e5;

  var CSS = '.cv-meta{color:var(--muted);font-size:13px;line-height:1.5}.cv-sub{color:var(--muted);font-size:15px;line-height:1.5;margin:0 0 20px}' +
    '.cv section{margin:0 0 34px}.cv h2{font-size:18px;font-weight:700;margin:0 0 12px}.cv-warn{color:var(--warn);font-size:13px;margin:0 0 12px}' +
    '.cv-card{background:var(--panel);border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:10px}.cv-card strong{display:block;font-weight:650}' +
    '.cv-words{margin:6px 0;overflow-wrap:anywhere;white-space:pre-line;line-height:1.5}.cv-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}' +
    '.cv-b{font-size:14px;font-weight:600;line-height:1;font-family:inherit;min-height:44px;padding:0 14px;border-radius:9px;border:1px solid var(--border);background:transparent;color:var(--text);cursor:pointer}' +
    '.cv-b[aria-pressed="true"]{background:var(--text);border-color:var(--text);color:#000}.cv-b.main{background:var(--brand);border-color:var(--brand);color:#fff}.cv-b.wide{width:100%}.cv-b:disabled{opacity:.5}' +
    '.cv-b:focus-visible,.cv summary:focus-visible{outline:2px solid var(--brand);outline-offset:2px}.cv-addr{overflow-wrap:anywhere;color:var(--text)}' +
    '.cv-filters{display:flex;flex-wrap:wrap;gap:8px 20px;margin-bottom:28px}.cv-seg{display:flex;gap:6px}' +
    '.cv-facts{display:grid;gap:10px}.cv-facts .cv-card{margin:0}.cv-facts b{display:block;font-size:24px;line-height:1.15;letter-spacing:-.02em;margin-bottom:4px}' +
    '.cv details{border-top:1px solid var(--border)}.cv details:last-child{border-bottom:1px solid var(--border)}.cv summary{list-style:none;cursor:pointer;padding:14px 30px 14px 0;position:relative}' +
    '.cv summary::-webkit-details-marker{display:none}.cv summary::after{content:"+";position:absolute;right:6px;top:12px;font-size:20px;color:var(--muted)}.cv details[open] summary::after{content:"\\2013"}.cv summary strong{display:block;font-weight:600;line-height:1.4}' +
    '.cv-new{color:var(--text);font-weight:650}.cv-grp{color:var(--muted);font-size:14px;margin:22px 0 8px}.cv-bars{padding:2px 0 18px}.cv-bar{margin-bottom:12px}.cv-bar div:first-child{display:flex;justify-content:space-between;gap:12px;font-size:14px}' +
    '.cv-bar span:last-child{color:var(--muted);white-space:nowrap}.cv-t{height:6px;background:#1E1E1E;border-radius:0 4px 4px 0;margin-top:5px}.cv-t i{display:block;height:6px;background:#B45CFF;border-radius:0 4px 4px 0}' +
    '.cv-form label{display:block;font-size:13px;color:var(--muted);margin-bottom:12px}.cv-form input:not([type=checkbox]),.cv-form select,.cv-form textarea{display:block;width:100%;margin-top:5px;font-size:16px;line-height:1.4;font-family:inherit;color:var(--text);background:var(--panel-2);border:1px solid var(--border);border-radius:9px;padding:10px 12px;color-scheme:dark}' +
    '.cv-form .cv-check{display:flex;align-items:center;gap:10px;min-height:44px;color:var(--text);font-size:15px}.cv-form .cv-check input{width:20px;height:20px;accent-color:var(--brand)}' +
    '@media(max-width:959px){.cv-cols{display:flex;flex-direction:column}.cv-cols>div{display:contents}.cv-o1{order:1}.cv-o2{order:2}.cv-o3{order:3}.cv-o4{order:4}}' +
    '@media(min-width:960px){.cv-cols{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:40px}.cv-facts{grid-template-columns:repeat(3,minmax(0,1fr))}}';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text !== null && text !== undefined) { e.textContent = text; }
    return e;
  }
  function add(parent) { for (var i = 1; i < arguments.length; i++) { if (arguments[i]) { parent.appendChild(arguments[i]); } } return parent; }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }
  function day(at) {
    var d = new Date(at), o = { day: 'numeric', month: 'short' };
    if (d.getFullYear() !== new Date().getFullYear()) { o.year = 'numeric'; }
    return d.toLocaleDateString('en-GB', o);
  }
  function ago(at) { var n = Math.floor((Date.now() - new Date(at)) / DAY); return n < 1 ? 'today' : n === 1 ? '1 day ago' : n + ' days ago'; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function many(n, one, more) { return n + ' ' + (n === 1 ? one : more); }
  function count(list, k) { var o = {}; list.forEach(function (r) { if (r[k] !== null && r[k] !== undefined) { o[r[k]] = (own(o, r[k]) || 0) + 1; } }); return o; }
  function answerName(q, a) { var d = own(Q, q), hit = d ? d[1].filter(function (x) { return x[0] === a; })[0] : null; return hit ? hit[1] : a; }

  /* label and number for every fixed answer, then every answer the list does not know: nothing the server sends goes missing */
  function split(q, rows) {
    var c = count(rows, 2), known = (own(Q, q) || ['', []])[1], out = known.map(function (a) { return [a[1], own(c, a[0]) || 0]; });
    Object.keys(c).forEach(function (k) { if (!known.some(function (a) { return a[0] === k; })) { out.push([k, c[k]]); } });
    return out.sort(function (a, b) { return b[1] - a[1]; });
  }

  function mount(o) {
    var host = o.root, api = o.api, toast = o.toast || function () {}, data = null, period = 0, who = 'all', allWords = false, open = {}, adding = false;
    if (!document.getElementById('cv-css')) { var s = el('style'); s.id = 'cv-css'; s.textContent = CSS; document.head.appendChild(s); }

    function inPeriod(at) { return !period || Date.now() - new Date(at) < period * DAY; }
    function inPlan(plan) { return who === 'all' || (plan === 'free') === (who === 'free'); }
    function isNew(at) { return !!data.last_visit && new Date(at) > new Date(data.last_visit); }
    function newMark(n) { return n ? el('span', 'cv-new', ' ' + (n === true ? 'New' : n + ' new')) : null; }
    function button(text, fn, cls) { var b = el('button', 'cv-b' + (cls ? ' ' + cls : ''), text); b.type = 'button'; b.addEventListener('click', function () { fn(b); }); return b; }

    function bars(list, total) {
      var box = el('div', 'cv-bars');
      list.forEach(function (x) {
        var fill = el('i'); fill.style.width = (total ? 100 * x[1] / total : 0) + '%';
        add(box, add(el('div', 'cv-bar'), add(el('div'), el('span', '', x[0]), el('span', '', x[1] + ' of ' + total + (total >= ENOUGH ? ' (' + Math.round(100 * x[1] / total) + '%)' : ''))), add(el('div', 'cv-t'), fill)));
      });
      return box;
    }
    function item(id, title, meta, fresh, list, total) {
      var d = el('details'); d.setAttribute('data-q', id); d.open = id in open ? open[id] : id === 'C' || id === 'N1';
      d.addEventListener('toggle', function () { open[id] = d.open; });
      add(d, add(el('summary'), el('strong', '', title), add(el('span', 'cv-meta', meta), newMark(fresh))));
      if (total && total < ENOUGH) { add(d, el('p', 'cv-warn', 'Too few answers to draw a conclusion.')); }
      if (total) { add(d, bars(list, total)); } else { add(d, el('p', 'cv-meta', list === null ? 'Own words only, see "In their own words".' : 'No answers in this period.')); }
      return d;
    }

    function addressButton(kind, id) {
      return button('Show address', function (b) {
        b.disabled = true;
        api('/api/v1/admin/customers/contact?kind=' + kind + '&id=' + encodeURIComponent(id)).then(function (r) {
          if (r.status !== 200) { throw new Error(r.status); }
          if (!r.body.contact) { b.textContent = 'No address'; return; }
          var a = el('a', 'cv-addr', r.body.contact); a.href = 'mailto:' + encodeURIComponent(r.body.contact).replace('%40', '@');
          b.parentNode.replaceChild(add(el('span', 'cv-b cv-addr'), a), b); a.parentNode.style.lineHeight = '42px';
        }).catch(function () { b.disabled = false; toast('Could not get the address. Try again.', 'err'); });
      });
    }
    function setNote(n, action, b) {
      b.disabled = true;
      return api('/api/v1/admin/customers/notes/' + n.id, 'PUT', { action: action }).then(function (r) {
        if (r.status !== 200 && r.status !== 410) { throw new Error(r.status); }
        if (action === 'remove' || r.status === 410) { data.notes = data.notes.filter(function (x) { return x !== n; }); } else { n.done = action === 'done'; }
        toast(action === 'remove' ? 'Removed' : action === 'done' ? 'Marked as done' : 'Back on the list', 'ok'); draw();
      }).catch(function () { b.disabled = false; toast('Not saved. Try again.', 'err'); });
    }
    function noteLine(n) {
      var bits = [day(n.at), FROM[n.source] || n.source]; if (n.plan) { bits.push(cap(n.plan)); }
      if (n.topic === 'delete' && !n.done) { bits.push('delete before ' + day(+new Date(n.at) + 30 * DAY)); } else if (n.reply && !n.done) { bits.push(ago(n.at)); }
      return bits.join(', ');
    }

    function waiting() {
      var box = el('section', 'cv-o1'); box.id = 'cvWait';
      var list = data.notes.filter(function (n) { return n.reply && !n.done; }).sort(function (a, b) { return a.at < b.at ? -1 : 1; });
      add(box, el('h2', '', 'Waiting for you'));
      if (!list.length) { add(box, el('p', 'cv-sub', 'Nobody is waiting for a reply.')); }
      list.forEach(function (n) {
        add(box, add(el('div', 'cv-card'), el('strong', '', TOPIC[n.topic] || n.topic), add(el('span', 'cv-meta', noteLine(n)), newMark(isNew(n.at))), el('p', 'cv-words', n.body),
          add(el('div', 'cv-acts'), n.contact ? addressButton('note', n.id) : null, button('Done', function (b) { setNote(n, 'done', b); }))));
      });
      return add(box, adding ? form() : button('Add something a customer said', function () { adding = true; draw(); var t = host.querySelector('textarea'); if (t) { t.focus(); } }, 'wide'));
    }

    function form() {
      var f = el('form', 'cv-card cv-form'); f.noValidate = true;
      function pick(name, label, list) { var s = el('select'); s.name = name; Object.keys(list).forEach(function (k) { var op = el('option', '', cap(list[k])); op.value = k; add(s, op); }); return add(el('label', '', label), s); }
      function input(name, label, type) { var i = el('input'); i.name = name; i.type = type; return add(el('label', '', label), i); }
      var words = el('textarea'); words.name = 'body'; words.rows = 4; words.maxLength = 4000;
      var date = input('date', 'When', 'date'), now = new Date();
      date.lastChild.value = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2); date.lastChild.max = date.lastChild.value;
      var tick = el('input'); tick.type = 'checkbox'; tick.name = 'reply'; tick.checked = true;
      var save = el('button', 'cv-b main', 'Save'); save.type = 'submit';
      var places = { email: 'email', discord: 'Discord', whop: 'Whop', review: 'review', other: 'somewhere else' };
      add(f, add(el('label', '', 'What did they say?'), words), pick('topic', 'What is it about?', TOPIC), pick('source', 'Where did it come from?', places), date, input('contact', 'Their email address (optional)', 'email'),
        add(el('label', 'cv-check'), tick, el('span', '', 'They still need a reply')), add(el('div', 'cv-acts'), save, button('Cancel', function () { adding = false; draw(); })));
      f.addEventListener('submit', function (e) {
        e.preventDefault(); if (!words.value.trim()) { toast('Write what they said first.', 'err'); words.focus(); return; }
        save.disabled = true;
        api('/api/v1/admin/customers/notes', 'POST', { body: words.value, topic: f.elements.topic.value, source: f.elements.source.value, date: f.elements.date.value, contact: f.elements.contact.value.trim(), reply: tick.checked }).then(function (r) {
          if (r.status !== 200) { save.disabled = false; toast(r.status === 400 && r.body ? cap(r.body.detail) + '.' : 'Not saved. Try again.', 'err'); return; }
          adding = false; toast('Saved', 'ok'); load(true);
        }).catch(function () { save.disabled = false; toast('Not saved. Try again.', 'err'); });
      });
      return f;
    }

    function facts(rows) {
      var grid = el('div', 'cv-facts');
      FACTS.forEach(function (x) {
        var r = rows.filter(function (y) { return y[1] === x[0] && y[2]; }), top = split(x[0], r)[0], card = el('div', 'cv-card');
        if (r.length < FACT_MIN) { add(card, el('b', '', '-'), el('span', 'cv-meta', Q[x[0]][0] + ' ' + (r.length ? 'Only ' + many(r.length, 'answer', 'answers') + ' in this period.' : 'No answers in this period.'))); } else { add(card, el('b', '', top[0]), el('span', 'cv-meta', top[1] + ' of ' + r.length + ' ' + x[1])); }
        add(grid, card);
      });
      return add(el('section', 'cv-o2'), el('h2', '', 'What comes back most'), grid);
    }

    function words(rows, stops) {
      var list = rows.filter(function (r) { return r[8]; }).map(function (r) {
        return { at: r[7], text: r[8], meta: [cap(r[5]), own(SITE, r[6]) || r[6], r[4] === 'email' ? 'by email' : ''], about: (own(Q, r[1]) || [r[1]])[0] + (r[2] ? ' ' + answerName(r[1], r[2]) : ''), id: r[9] };
      }).concat(stops.filter(function (x) { return x[1]; }).map(function (x) {
        return { at: x[3], text: x[1], meta: [cap(x[2])], about: (x[4] ? 'Why did you stop your plan? ' : 'Wanted to stop, then stayed. ') + (own(STOP, x[0]) || x[0] || '') };
      }), data.notes.filter(function (n) { return (!n.reply || n.done) && inPeriod(n.at) && (who === 'all' || (n.plan && inPlan(n.plan))); }).map(function (n) {
        return { at: n.at, text: n.body, meta: [n.plan ? cap(n.plan) : '', FROM[n.source] || n.source], about: (TOPIC[n.topic] || n.topic) + (n.done ? ', done' : ''), note: n };
      })).sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
      var box = el('section', 'cv-o3'); box.id = 'cvWords'; add(box, el('h2', '', 'In their own words'));
      if (!list.length) { return add(box, el('p', 'cv-sub', 'Nothing written in this period.')); }
      (allWords ? list : list.slice(0, WORDS_FIRST)).forEach(function (w) {
        var acts = el('div', 'cv-acts');
        if (w.id) { add(acts, addressButton('answer', w.id)); }
        if (w.note) { add(acts, w.note.contact ? addressButton('note', w.note.id) : null, w.note.done ? button('Not done yet', function (b) { setNote(w.note, 'open', b); }) : null,
          button('Remove', function (b) { if (window.confirm('Remove this message from the page? This cannot be undone.')) { setNote(w.note, 'remove', b); } })); }
        add(box, add(el('div', 'cv-card'), add(el('span', 'cv-meta', [day(w.at)].concat(w.meta.filter(Boolean)).join(', ')), newMark(isNew(w.at))), el('p', 'cv-words', w.text), el('span', 'cv-meta', w.about), acts.firstChild ? acts : null));
      });
      return add(box, list.length > WORDS_FIRST ? button(allWords ? 'Show fewer' : 'Show all ' + list.length, function () { allWords = !allWords; draw(); }, 'wide') : null);
    }

    function questions(rows, stops, heard) {
      var box = el('section', 'cv-o4'); box.id = 'cvQuestions'; add(box, el('h2', '', 'Every question'));
      var known = {}, extra = {}; GROUPS.forEach(function (g) { g[1].forEach(function (q) { known[q] = 1; }); });
      data.rows.forEach(function (r) { if (!own(known, r[1])) { extra[r[1]] = 1; } });
      GROUPS.concat(Object.keys(extra).length ? [['Other questions', Object.keys(extra)]] : []).forEach(function (g) {
        add(box, el('div', 'cv-grp', g[0])); var wrap = el('div');
        g[1].forEach(function (q) {
          var all = rows.filter(function (r) { return r[1] === q; }), said = all.filter(function (r) { return !r[3]; }), picked = said.filter(function (r) { return r[2]; }), mail = said.filter(function (r) { return r[4] === 'email'; }).length;
          var meta = said.length || all.length ? said.length + ' answered, ' + (all.length - said.length) + ' closed it' + (mail ? ', ' + mail + ' by email' : '') : 'No answers in this period';
          add(wrap, item(q, (own(Q, q) || [q])[0], meta, said.filter(function (r) { return isNew(r[7]); }).length, said.length && !picked.length ? null : split(q, picked), picked.length));
        });
        add(box, wrap);
      });
      var gone = stops.filter(function (x) { return x[4]; }), stay = stops.length - gone.length;
      function names(list, map) { var c = count(list, 0); return Object.keys(c).map(function (k) { return [own(map, k) || k, c[k]]; }).sort(function (a, b) { return b[1] - a[1]; }); }
      add(box, el('div', 'cv-grp', 'Asked elsewhere'), add(el('div'),
        item('stop', 'Why did you stop your plan? (asked by Whop)', many(gone.length, 'person', 'people') + (stay ? ', ' + stay + ' more changed their mind and stayed' : ''), gone.filter(function (x) { return isNew(x[3]); }).length, names(gone, STOP), gone.length),
        item('heard', 'How did you find SNYPD? (asked at sign-up)', many(heard.length, 'answer', 'answers'), heard.filter(function (x) { return isNew(x[1]); }).length, names(heard, HEARD), heard.length)));
      return add(box, el('p', 'cv-meta', 'The email "Why haven\'t you upgraded?" went to ' + data.survey_sent + ' people so far. Its answers are counted above as "by email".'));
    }

    function seg(list, now, set) {
      var box = el('div', 'cv-seg');
      list.forEach(function (x) { var b = button(x[1], function () { set(x[0]); draw(); }); b.setAttribute('aria-pressed', String(x[0] === now)); add(box, b); });
      return box;
    }

    function draw() {
      var rows = data.rows.filter(function (r) { return inPeriod(r[7]) && inPlan(r[5]); }), said = rows.filter(function (r) { return !r[3]; }), people = {};
      var stops = data.stops.filter(function (x) { return inPeriod(x[3]) && inPlan(x[2]); }), heard = data.heard.filter(function (x) { return inPeriod(x[1]) && inPlan(x[2]); });
      said.forEach(function (r) { people[r[0]] = 1; });
      var t = data.totals || {}, all = data.rows, sum = all.filter(function (r) { return !r[3]; }).length, fresh = all.filter(function (r) { return !r[3] && isNew(r[7]); }).length;
      var top = document.createDocumentFragment();
      add(top, el('h1', '', 'What customers told you'), el('p', 'cv-sub', many(said.length, 'answer', 'answers') + ' from ' + many(Object.keys(people).length, 'person', 'people') + '. ' + many(rows.length - said.length, 'time', 'times') + ' someone closed the question instead.'
        + (data.last_visit ? ' ' + (fresh ? many(fresh, 'new answer', 'new answers') : 'Nothing new') + ' since your last visit on ' + day(data.last_visit) + '.' : '')));
      if (t.rows !== all.length || t.answered !== sum) { var w = el('p', 'cv-warn', 'These counts do not match the database (' + all.length + ' here, ' + t.rows + ' there). Do not rely on them.'); w.id = 'cvMismatch'; add(top, w); }
      add(top, add(el('div', 'cv-filters'), seg([[7, '7 days'], [30, '30 days'], [0, 'All']], period, function (v) { period = v; }), seg([['all', 'Everyone'], ['free', 'Free'], ['paid', 'Paid']], who, function (v) { who = v; })),
        add(el('div', 'cv-cols'), add(el('div'), facts(said), questions(rows, stops, heard)), add(el('div'), waiting(), words(said, stops))));
      host.className = 'cv'; host.textContent = ''; host.appendChild(top);
    }

    function message(text, again) { host.className = 'cv'; host.textContent = ''; add(host, el('h1', '', 'What customers told you'), el('p', 'cv-sub', text), again ? button('Try again', function () { load(); }) : null); }
    function load(quiet) {
      if (!quiet) { message('Loading...'); }
      return api('/api/v1/admin/customers').then(function (r) {
        if (r.status !== 200 || !r.body || !Array.isArray(r.body.rows)) { throw new Error(r.status); }
        data = r.body; ['notes', 'stops', 'heard'].forEach(function (k) { data[k] = Array.isArray(data[k]) ? data[k] : []; }); draw();
      }).catch(function (e) { if (root.console) { console.error('customers tab', e && e.message); } message('The answers could not be loaded.', true); });
    }
    return load();
  }

  root.SnypdCustomers = { mount: mount, questions: Q };
}(window));
