/* Proves that ops/test_checkin.cjs catches faults: one deliberate break at a time in a COPY of assets/next (temp folder, never the
   served files). Run: node ops/break_checkin.cjs */
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawn } = require('node:child_process');
const SRC = path.join(__dirname, '..', 'assets', 'next'), B = [
  ['one lost', "if (!cut(e) || !shown()) throw e; await sleep(1500);", 'throw e; await sleep(1500);', 'never asked again'],
  ['one lost', 'await sleep(1500); if (!D.running || id', 'await sleep(50); if (!D.running || id', 'asked again too soon'],
  ['a new search', "return; r = await checkIn(quick); }", 'return; r = await checkIn(false); }', 'the second time forgets the new search'],
  ['put on hold', 'await sleep(1500); if (!D.running || id !== run) return;', 'await sleep(1500);', 'goes on after a pause'],
  ['nobody looking', 'if (cut(e) && !shown()) { owed = true; return; }', '', 'counts while nobody looks'],
  ['nobody looking', 'if (owed) beat(false); ', '', 'not made up for when the page is back'],
  ['refused while', 'if (cut(e) && !shown())', 'if (!shown())', 'a refusal is hidden'],
  ['made up for', 'misses = 0; owed = false;', 'misses = 0;', 'made up for twice'],
  ['server away', "if (misses > 1) { D.down = 'us'; tell('state'); }", '', 'a server that is away is not said'],
  ['lost twice', "if (navigator.onLine !== false) console.error('SNYPD next: heartbeat failed', e);", '', 'real faults are no longer counted'],
  ['no connection', 'if (navigator.onLine !== false) console', 'console', 'a phone without a connection counts as our fault']
];
const src = fs.readFileSync(path.join(SRC, 'data.js'), 'utf8').replace(/\r\n/g, '\n');
const one = ([only, from, to, name], i) => new Promise(done => {
  if (src.split(from).length !== 2) return done(name + ': the text to break was not found once');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'checkin-' + i + '-')); fs.cpSync(SRC, dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'data.js'), src.replace(from, () => to));
  const c = spawn(process.execPath, [path.join(__dirname, 'test_checkin.cjs'), only], { env: Object.assign({}, process.env, { NEXT_DIR: dir }) }); let out = ''; c.stdout.on('data', d => { out += d; }); c.stderr.on('data', d => { out += d; });
  c.on('close', code => { fs.rmSync(dir, { recursive: true, force: true }); done(code === 1 && /^FAIL/m.test(out) && !/could run|did not start/.test(out) ? '' : name + ': NOT caught\n' + out.slice(0, 300)); });
});
(async () => {
  const wait = B.slice(), missed = []; let i = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (wait.length) { const m = await one(wait.shift(), i++); if (m) { missed.push(m); console.log(m); } } }));
  console.log('check-in breaks: ' + (B.length - missed.length) + ' of ' + B.length + ' caught'); process.exit(missed.length ? 1 : 0);
})();
