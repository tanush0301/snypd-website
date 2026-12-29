/* Deliberate breaks for ops/test_dash_next.cjs: each one damages a COPY of assets/next in a temporary folder and the
   test has to fail on it. The real files are never touched. Run: node ops/break_dash_next.cjs */
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawn } = require('node:child_process');
const FROM = path.join(__dirname, '..', 'assets', 'next'), TEST = path.join(__dirname, 'test_dash_next.cjs');
/* name, file, what is there, what the break makes of it, the scenario that must notice */
const B = [
  ['a title is written as code', 'app.js', "'><a ' + go + '>' + esc(f.title) + '</a></h3>", "'><a ' + go + '>' + f.title + '</a></h3>", 'an alert opens'],
  ['a seller name is written as code', 'app.js', "esc(l || 'Seller ' + id)", "(l || 'Seller ' + id)", 'hostile text at 390'],
  ['a refused purchase looks saved', 'app.js', "if (!r) return toast('It was not saved. Try again.');", "if (!r) r = { item: {} };", 'finds at 390'],
  ['taking a purchase back does nothing', 'app.js', 'try { await B.unbuy(it); }', 'try { await 0; }', 'finds at 390'],
  ['the message covers the button in a sheet', 'app.css', 'dialog .toast{top:calc(env(safe-area-inset-top,0px) + 16px);bottom:auto;transform:translateY(-12px)}', '', 'finds at 390'],
  ['a refused switch stays switched', 'app.js', 'try { await D.change(s.id, { on }); } catch (e) { takeSearches(); refresh(); toast(REFUSED); }', 'try { await D.change(s.id, { on }); } catch (e) { toast(REFUSED); }', 'searches at 390'],
  ['a refused search looks saved', 'app.js', "catch (e) { toast('Your search was not saved. Try again.'); return false; }", "catch (e) { return true; }", 'searches at 390'],
  ['a new price is not stored', 'app.js', 'relink(s.link, { words: q, min, max, site: f.site.value })', 'relink(s.link, { words: q, min, max: s.max, site: f.site.value })', 'searches at 390'],
  ['undo of a delete does nothing', 'app.js', 'try { await D.restore(gone); }', 'try { await 0; }', 'searches at 390'],
  ['a refused delete is not said', 'app.js', "return toast('It was not deleted. Try again.');", 'return;', 'searches at 390'],
  ['a refused sale looks saved', 'app.js', 'catch (e) { holdB = false; return false; } holdB = false; bought = B.items; shut();', 'catch (e) { /* nothing */ } holdB = false; bought = B.items; shut();', 'bought at 390'],
  ['the page jumps to Sold after undo', 'app.js', 'return !!x && isSold(x); };', 'return isSold(b); };', 'bought at 390'],
  ['the title counts bought instead of here', 'app.js', "'item with you' : 'items with you'", "'item bought' : 'items bought'", 'bought at 390'],
  ['a hidden Stock still opens', 'app.js', " && !D.boot.stock_tab_hidden; }, fetchJs", "; }, fetchJs", 'stock hidden'],
  ['Stock cannot be brought back', 'app.js', "D.boot.stock_tab_hidden = false; location.hash = '#stock';", "location.hash = '#stock';", 'stock hidden'],
  ['an old Stock link does nothing', 'app.js', "location.hash = '#stock'; } ['alert'", "} ['alert'", 'stock inside'],
  ['other devices are not counted', 'reach.js', 'P.others = l.filter(', 'P.others = [].filter(', 'alerts on another device'],
  ['an empty answer about devices is believed', 'reach.js', 'if (!l.length && !twice)', 'if (false)', 'a wrong first answer'],
  ['the alerts sheet forgets other devices', 'app.js', "'</div>' + (reached() ? '' :", "'</div>' + (set.push ? '' :", 'alerts on another device'],
  ['the night list never opens', 'app.js', "night = q.get('mode') === 'quiet'", 'night = false', 'the morning summary'],
  ['quiet hours are not sent', 'app.js', 'D.prefs.setQuiet(on)', 'Promise.resolve()', 'quiet hours'],
  ['a purchase of a plan is not greeted', 'app.js', "if (q.has('activated')) activating();", '', 'paid just now'],
  ['the search from sign-up is lost', 'app.js', "$('q1').value = v.q;", '', 'a search typed before'],
  ['the feedback buttons lead nowhere', 'app.js', "filters: 'searches',", '', 'buttons of the feedback'],
  ['a hidden seller stays hidden after undo', 'app.js', 'D.unhide(x.seller).then(back,', 'Promise.resolve().then(back,', 'hide a seller'],
  ['going back throws the words away', 'app.js', "p_detail: t || null, p_skipped", "p_detail: null, p_skipped", 'volunteer: back with a reason'],
  ['a refused answer looks sent', 'app.js', 'if (r.error) throw r.error; if (Array.isArray(D.boot.feedback_done)', 'if (Array.isArray(D.boot.feedback_done)', 'volunteer: back with a reason'],
  ['the question comes on the first day', 'app.js', '(TRIED >= 2 || roamed)', '(TRIED >= 1 || roamed)', 'volunteer: asked on the way back'],
  ['q: it hides the alerts on the first day', 'app.js', 'if (Q1 && TRIED >= 2) L.push(Q1);', 'if (Q1) L.push(Q1);', 'no device at all'],
  ['q: never asked on the way back', 'app.js', '{ roamed = true; notice(); paintFeed(); }', '{ }', 'volunteer: asked on the way back'],
  ['q: the answer is not kept', 'app.js', 'p_answer: a || null', 'p_answer: null', 'volunteer: four questions at 390'],
  ['q: own words are lost', 'app.js', 'p_detail: t || null', 'p_detail: null', 'volunteer: four questions at 390'],
  ['q: the card stays after the answer', 'app.js', 'D.boot.feedback_done.push(q);', '0;', 'volunteer: four questions at 390'],
  ['q: the last button says next', 'app.js', "unasked().length > 1 ? 'Next' : 'Send'", "'Next'", 'volunteer: four questions at 390'],
  ['q: the answers are too small to tap', 'app.css', '.tellq button{min-height:48px;', '.tellq button{min-height:20px;', 'volunteer: four questions at 390'],
  ['q: a refused answer looks saved', 'app.js', 'if (r.error) throw r.error; if (Array.isArray(D.boot.feedback_done)', 'if (Array.isArray(D.boot.feedback_done)', 'volunteer: a refused answer'],
  ['q: a refused answer locks the buttons', 'app.js', 'lost(x); off(false);', 'lost(x);', 'volunteer: a refused answer'],
  ['q: closing halfway loses the tap', 'app.js', "DLG.addEventListener('close', () => { if (!half) return;", "DLG.addEventListener('close', () => { return;", 'volunteer: closed halfway'],
  ['the alerts step is lost', 'app.js', 'refresh(); askAlerts(); }', 'refresh(); }', 'a new account'],
  ['finds wait behind an empty list', 'app.js', '(still() && shown().length)', 'still()', 'finds land behind the question'],
  ['a list with finds moves under a finger', 'app.js', '(still() && shown().length)', 'false', 'finds land behind the question'],
  ['a slow check looks frozen', 'app.js', "dataset.busy === 'slow' ?", 'dataset.busy === 0 ?', 'a slow first check'],
  ['two functions with one name', 'app.js', '  function askAlerts() {', '  function guide() { }\n  function askAlerts() {', 'no function name twice'],
  ['q: not now is not kept', 'app.js', "if (d.hush === 'tell') tell(", 'if (false) tell(', 'volunteer: the question not now'],
  ['q: everybody is asked', 'app.js', 'D.boot.dash && D.boot.dash.choose && Array.isArray(D.boot.feedback_done)), unasked', 'D.boot.dash && Array.isArray(D.boot.feedback_done)), unasked', 'volunteer: only who may choose'],
  ['q: the old pop-up comes too', 'app.js', '(!mayTell() || /[?&]fb=/.test(location.search))', 'true', 'volunteer: no old pop-up'],
  ['q: the link from an email is dead', 'app.js', '(!mayTell() || /[?&]fb=/.test(location.search))', '!mayTell()', 'volunteer: a question from an email'],
  ['q: the reason for going back is lost', 'app.js', "a = c ? c.dataset.ans.split(':')[1] : ''", "a = ''", 'volunteer: why back'],
  ['who went back is asked again at once', 'dash-switch.js', "put('localStorage', 'snypd_dash_try', String(Date.now())); ", '', 'volunteer: back with a reason'],
  ['the picked plan hides behind the alerts', 'app.js', "html + also : ''", "html : ''", 'picked Pro, alerts off'],
  ['the last free day hides behind the alerts', 'app.js', 'if (last && (W || TR)) L.push(', 'if (false) L.push(', 'last free day'],
  ['a paying account gets the code', 'app.js', 'if (PAID || Date.now() >= 1799189940000) return;', '', 'a paying account gets no code'],
  ['a code from an email is overwritten', 'app.js', '> 2 * 864e5) D.keep(', '> -1) D.keep(', 'a code from an email stays'],
  ['a free account sees paid figures', 'app.js', "if (!PRICES) return '<a class=\"under no\" href=\"' + PLANS + '\">See usual price</a>';", '', 'free days over'],
  ['the page is wider than a phone', 'app.css', '#v-stock>p .txt{', '.view{min-width:520px}#v-stock>p .txt{', 'pages at 390'],
  ['the way back from Stock is too small', 'app.css', '#v-stock>p .txt{display:inline-flex;align-items:center}', '', 'pages at 390'],
  ['Stock brings a second main title', 'app.css', '#stock-panel h1.st-sr{display:none}', '', 'pages at 390'],
  ['switch: who does not belong may stay', 'dash-switch.js', "return to('/dashboard'); },", 'return false; },', 'switch: old is sent back'],
  ['switch: a failed start is forgotten', 'dash-switch.js', "put('localStorage', FAIL, String(Date.now())); ", '', 'switch: a missing file'],
  ['switch: the old page cannot be asked for', 'dash-switch.js', "if (old) put('sessionStorage', OLD, '1');", 'old = false;', 'switch: asked for the old one'],
  ['switch: the Google sign-in is cut off', 'dash-switch.js', '&& !signing && !wish', '&& !wish', 'switch: Google'],
  ['switch: a slow start waits for ever', 'dash-switch.js', "fail('too slow');", '', 'switch: too slow'],
  ['switch: the address is lost', 'dash-switch.js', "location.replace(path + (s ? '?' + s : '') + location.hash)", 'location.replace(path)', 'switch: new goes over'],
  ['switch: the choice is not kept', 'dash-switch.js', "sb.rpc('dash_choose', { p_side: 'old' })", '0', 'switch: back to the old'],
  ['switch: a fault while building is ignored', 'app.js', "window.SNYPD_DASH.fail('the page could not be built')", '0', 'switch: a fault while building'],
  ['switch: every visit loads both pages', 'dash-switch.js', "if (get('localStorage', SIDE) === 'new' && !stay()", 'if (false && !stay()', 'switch: the second visit'],
  ['switch: one failure counts for ever', 'dash-switch.js', '< HOLD', '< 9e12', 'switch: six hours later'],
  ['the link of a very busy search does nothing', 'app.js', 'if (wild && wild.on', 'if (false && wild.on', 'the alert of a very busy'],
];
const run = b => new Promise(done => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dash-next-break-')), end = r => { fs.rmSync(dir, { recursive: true, force: true }); done(r); }; fs.cpSync(FROM, dir, { recursive: true }); fs.copyFileSync(path.join(FROM, '..', 'dash-switch.js'), path.join(dir, 'dash-switch.js'));
  const f = path.join(dir, b[1]), t = fs.readFileSync(f, 'utf8'), n = t.split(b[2]).length - 1; if (n !== 1) return end('NOT APPLIED (' + n + ' times)'); fs.writeFileSync(f, t.replace(b[2], () => b[3]));
  const c = spawn(process.execPath, [TEST, b[4]], { env: Object.assign({}, process.env, { NEXT_DIR: dir, SWITCH_FILE: path.join(dir, 'dash-switch.js') }) }); let out = ''; c.stdout.on('data', d => { out += d; }); c.stderr.on('data', d => { out += d; });
  c.on('close', code => end(code === 1 && /\d+ failed, /.test(out) ? 'caught: ' + (out.match(/^FAIL (.*)$/m) || ['', '?'])[1].slice(0, 110) : 'MISSED ' + out.trim().split('\n').pop()));
});
(async () => {
  let i = 0, ok = 0; const only = process.argv[2] || '', L = B.filter(b => b[0].includes(only)); await Promise.all(Array.from({ length: 5 }, async () => { while (i < L.length) { const b = L[i++], r = await run(b); if (r.startsWith('caught')) ok++; console.log((r.startsWith('caught') ? 'ok   ' : 'FAIL ') + b[0] + ' -> ' + r); } }));
  console.log(ok + ' of ' + L.length + ' deliberate breaks caught'); process.exit(ok === L.length ? 0 : 1);
})();
