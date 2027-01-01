/* Proves that ops/test_alerts_setup.cjs catches faults: one deliberate break at a time in a COPY of assets/next (temp folder, never
   the served files). Run: node ops/break_alerts_setup.cjs */
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawn } = require('node:child_process');
const SRC = path.join(__dirname, '..', 'assets', 'next'), ROUND = "if (rounds < 3) timer = setTimeout(again, 30000);", OURS = '(shown() && nav.onLine !== false)', B = [
  ['confirming lost once', 'if (!lost(e) || !shown()) throw e; await new', 'throw e; await new', 'never asked again'],
  ['confirming lost once', 'setTimeout(r, 1500)', 'setTimeout(r, 50)', 'asked again too soon'],
  ['confirming without', 'return await NET.within(make(), LIMIT)', 'return await make()', 'waits without end'],
  ['worker without', "steady(() => nav.serviceWorker.register('/sw.js', { scope: '/' }))", "nav.serviceWorker.register('/sw.js', { scope: '/' })", 'the worker is waited for without end'],
  ['new person', "steady(() => nav.serviceWorker.register('/sw.js', { scope: '/' }))", "nav.serviceWorker.register('/sw.js', { scope: '/' })", 'the worker is asked once'],
  ['confirming lost twice', ROUND, '', 'not tried again by itself'],
  ['confirming lost twice', "rounds < 3 ? put('pending', 'lost') : put(state, why)", 'put(state, why)', 'alerts are called off while that is not known'],
  ['server away', "rounds < 3 ? put('pending', 'lost') : put(state, why)", "put('pending', 'lost')", 'never said that it does not work'],
  ['server away', 'if (!counted) { counted = true; console.error(text, e); }', 'console.error(text, e);', 'counted every time'],
  ['server away', "document.addEventListener('visibilitychange', again); ", '', 'not tried again when the page is back'],
  ['no connection', "addEventListener('online', again); return", 'return', 'not tried again when the connection is back'],
  ['no connection', OURS, 'shown()', 'a phone without a connection counts as our fault'],
  ['nobody looking', OURS, '(nav.onLine !== false)', 'counted while nobody looks'],
  ['nobody looking', '|| !shown()) throw e;', ') throw e;', 'asked again while nobody looks'],
  ['a refusal', 'if (!lost(e)) { console.error(text, e); return put(state, why); }', '', 'a refusal is taken for a lost connection'],
  ['a tap while', "const open = owed || P.why === 'lost';", 'const open = false;', 'a tap does nothing while it is not known'],
  ['a tap while', 'const ok = Notification.permission', 'await worker(); const ok = Notification.permission', 'a request before the question'],
  ['a tap while', 'if (open) await worker();', '', 'turned on without a worker'],
  ['a tap during', 'id === turn ? failed(...a) : P.state', 'failed(...a)', 'an older try undoes the tap'],
  ['turning on', 'const key = await steady(async', 'const key = await (f => f())(async', 'the key is asked once']
];
const src = fs.readFileSync(path.join(SRC, 'reach.js'), 'utf8').replace(/\r\n/g, '\n');
const one = ([only, from, to, name], i) => new Promise(done => {
  if (src.split(from).length !== 2) return done(name + ': the text to break was not found once');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'alerts-' + i + '-')); fs.cpSync(SRC, dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'reach.js'), src.replace(from, () => to));
  const c = spawn(process.execPath, [path.join(__dirname, 'test_alerts_setup.cjs'), only], { env: Object.assign({}, process.env, { NEXT_DIR: dir }) }); let out = ''; c.stdout.on('data', d => { out += d; }); c.stderr.on('data', d => { out += d; });
  c.on('close', code => { fs.rmSync(dir, { recursive: true, force: true }); done(code === 1 && /^FAIL/m.test(out) && !/could run/.test(out) ? '' : name + ': NOT caught\n' + out.slice(0, 300)); });
});
(async () => {
  const wait = B.slice(), missed = []; let i = 0;
  await Promise.all([0, 1, 2, 3, 4].map(async () => { while (wait.length) { const m = await one(wait.shift(), i++); if (m) { missed.push(m); console.log(m); } } }));
  console.log('alerts set-up breaks: ' + (B.length - missed.length) + ' of ' + B.length + ' caught'); process.exit(missed.length ? 1 : 0);
})();
