/* Proves that ops/test_dash_next_data.cjs catches faults: breaks one thing at a time in a COPY of the four files (in the
   temp folder, never in the served ones) and expects the test to fail. Run: node ops/break_dash_next_data.cjs */
const fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const SRC = path.join(__dirname, '..', 'assets', 'next'), TEST = path.join(__dirname, 'test_dash_next_data.cjs'), FILES = ['data.js', 'reach.js', 'own.js', 'worth.js'];
const B = [
  ['own.js', 'sp.n >= 30 ? sp.m - cents', 'sp.n >= 1 ? sp.m - cents', 'usual price from too few finds'],
  ['own.js', 'sp.m - cents : null', 'cents - sp.m : null', 'under and over the usual price swapped'],
  ['own.js', "if (had.error) throw oops('check for an earlier purchase', had.error); ", '', 'a failed check for an earlier purchase is ignored'],
  ['own.js', 'if (had.data && had.data.length) {', 'if (false) {', 'the same item bought twice'],
  ['own.js', "if (r.error || !r.data) throw oops('save a purchase', r.error); D.claimed.add(f.id);", "D.claimed.add(f.id); if (r.error || !r.data) throw oops('save a purchase', r.error);", 'a refused purchase hides the find'],
  ['data.js', 'if (lost(e)) {', 'if (false) {', 'a lost connection takes the slow road for 10 minutes'],
  ['own.js', 'length < 4 ?', 'length < 5 ?', 'five purchases a day give points'],
  ['own.js', 'CEIL = 200', 'CEIL = 500', 'no limit on points a day'],
  ['own.js', 'if (l.length < 1000) break;', 'break;', 'only the first 1,000 items'],
  ['own.js', ".is('deleted_at', null)", '', 'removed items come back'],
  ['own.js', 'p_sold_cents: cents(v)', 'p_sold_cents: cents(v) || 0', 'sold without a price becomes sold for nothing'],
  ['own.js', "if (r.error || !r.data || r.data.length !== 1) throw oops('take back a purchase', r.error || new Error('no row removed'));", '', 'taking back that reached no row looks fine'],
  ['own.js', 'if (Date.now() - it.since > DAY) return;', '', 'old points are taken back'],
  ['own.js', 'if (r.error) throw oops(what, r.error);', '', 'a refused sale looks saved'],
  ['own.js', 'out.length >= max', 'out.length >= 99', 'more finds than the alert had'],
  ['own.js', "p_id: await stockId(it) }, 'put an item back'", "p_id: await stockId(it), p_refund_cents: 0 }, 'put an item back'", 'an item that is back keeps its profit'],
  ['worth.js', 'b.show_headline === true && t !== null && lo !== null && hi !== null', 'b.show_headline === true && t !== null', 'a price without a range'],
  ['worth.js', "b.provisional ? 'few' : 'ok'", "'ok'", 'a rough price shown as sure'],
  ['worth.js', 'W.left = 0;', '', 'free checks never run out'],
  ['worth.js', "whole && c.verdict === 'ok' ? 1", 'whole ? 1', 'a rough condition shown as sure'],
  ['worth.js', "sort((a, b2) => b2.row[1] - a.row[1])", 'sort((a, b2) => a.row[1] - b2.row[1])', 'own search priced by its rarest condition'],
  ['reach.js', "if (r.status !== 200) throw new Error('the server did not confirm this device (' + r.status + ')');", '', 'alerts "on" without the server'],
  ['reach.js', "if (ok === 'default') { put('off'); return 'dismissed'; }", '', 'a closed question counts as blocked'],
  ['reach.js', 'const ok = Notification.permission', "await D.call('/api/v1/push/status'); const ok = Notification.permission", 'a trip to the server before the question'],
  ['reach.js', "if (r.status !== 200) throw new Error('not confirmed by the server');", '', 'alerts off without the server'],
  ['reach.js', "if (r.error) { console.error('SNYPD next: could not save quiet hours', r.error); throw r.error; }", '', 'quiet hours that were not saved look saved'],
  ['reach.js', "u.indexOf('https://discord.com/') !== 0", 'false', 'any address as the Discord log-in'],
  ['data.js', "if (r.error || !r.data || r.data.length !== 1) { console.error('SNYPD next: could not delete", "if (r.error) { console.error('SNYPD next: could not delete", 'a delete that reached no row looks fine'],
  ['data.js', 'HOSTS.test(u.hostname) && ', '', 'links to any website'],
  ['data.js', ' && ALIVE.includes(low(p.sub_status))', '', 'a cancelled plan still counts'],
  ['data.js', "market: key === 'pro' || key === 'elite'", 'market: paid', 'Solo gets the Market'],
  ['data.js', 'const o = { id: s.row.id, user_id: D.uid', 'const o = { user_id: D.uid', 'undo of a delete makes a different search'],
  ['data.js', 'fee: 5.99', 'fee: 6.99', 'a price that differs from plans.json']
];
const run = ([file, from, to, name]) => new Promise(done => {
  const text = fs.readFileSync(path.join(SRC, file), 'utf8'); if (text.split(from).length !== 2) return done([name, 'NOT APPLIED (' + (text.split(from).length - 1) + ' places)']);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'snypd-break-')); FILES.forEach(f => fs.copyFileSync(path.join(SRC, f), path.join(dir, f))); fs.writeFileSync(path.join(dir, file), text.replace(from, () => to));
  const p = spawn(process.execPath, [TEST], { env: Object.assign({}, process.env, { NEXT_DIR: dir }) }); let out = ''; p.stdout.on('data', d => { out += d; }); const t = setTimeout(() => p.kill(), 20000);
  p.on('close', code => { clearTimeout(t); FILES.forEach(f => fs.unlinkSync(path.join(dir, f))); fs.rmdirSync(dir); done([name, code === 1 ? 'caught' : code === 2 ? 'caught (test stopped)' : code === 0 ? 'MISSED' : 'NO ANSWER']); });
});
(async () => { const l = B.slice(), r = []; await Promise.all(Array.from({ length: 6 }, async () => { while (l.length) r.push(await run(l.shift())); })); const miss = r.filter(x => !x[1].startsWith('caught')); miss.forEach(x => console.log(x[1] + ': ' + x[0])); console.log(r.length - miss.length + ' of ' + r.length + ' deliberate breaks caught'); process.exit(miss.length ? 1 : 0); })();
