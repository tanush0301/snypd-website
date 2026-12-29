/* Deliberate breaks for ops/test_stuck_loading.cjs (29 Dec 2026): each one must make its test fail. Works on copies in the temp folder,
   never on the site's own files.   node ops/test_stuck_loading_mutations.cjs   (NODE_PATH as for the test itself) */
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), cp = require('node:child_process'), root = path.join(__dirname, '..'), T = 'assets/time-limits.js', D = 'assets/next/data.js', A = 'assets/next/app.js', O = 'dashboard.html';
const L = [
  ['the sign-in server has no limit', T, '? SIGN_IN : read', '? 0 : read', 'unit'],
  ['saving is cut off as well', T, ': read && /', ': /', 'unit'],
  ['a lost question is not asked again', T, '.then(ask);', '.then(function () { throw e; });', 'unit'],
  ['a refusal is asked again', T, 'if (!lost(e)) throw e;', '', 'unit', 'if (r && lost(r.error)) throw r.error;', 'if (r && r.error) throw r.error;'],
  ['a library that hangs is not loaded again', T, 'location.reload();', '', 'unit'],
  ['and again and again', T, "sessionStorage.setItem('snypd_reloaded', '1');", '', 'unit'],
  ['new: first answer without a limit', D, "NET.twice(() => sb.rpc('dashboard_boot'), 8000)", "sb.rpc('dashboard_boot')", 'new', 'first answer once'],
  ['new: finds without a limit', D, 'NET.within(viaRpc(), 10000)', 'viaRpc()', 'new', 'finds once'],
  ['new: finds wait for the check-in', D, 'await Promise.race([beat(false), sleep(2500)]);', 'await beat(false);', 'new', 'check-in once'],
  ['new: Vinted is blamed before the first check-in', D, 'else if (newest && beaten)', 'else if (newest)', 'new', 'old finds'],
  ['new: nothing loads on hold', D, 'if (shown() && !D.paused) return start();', 'if (shown()) return start();', 'new', 'on hold'],
  ['new: the button cannot be tapped', 'assets/next/app.css', '.w-head .btn{pointer-events:auto;', '.w-head .btn{', 'new', 'finds never'],
  ['new: no button', A, 'clock(); again(); }, () =>', 'clock(); }, () =>', 'new', 'finds never'],
  ['new: the button stays', A, "const b = $('w-again'); if (b) b.remove(); });", '});', 'new', 'finds once'],
  ['old: first answer without a limit', O, "NET.twice(() => sb.rpc('dashboard_boot'), 8000)", "sb.rpc('dashboard_boot')", 'old', 'first answer once'],
  ['old: finds without a limit', O, 'NET.within(fetchFeedViaRpc(), 10000)', 'fetchFeedViaRpc()', 'old', 'finds once'],
  ['old: finds wait for the check-in', O, 'await Promise.race([sendHeartbeat(), feedWaitSleep(2500)]);', 'await sendHeartbeat();', 'old', 'check-in once'],
  ['old: Vinted is blamed before the first check-in', O, '} else if (hbSettled) {', '} else {', 'old', 'old finds'],
  ['old: nothing loads on hold', O, '} else if (manualPaused) {', '} else if (false) {', 'old', 'on hold'],
  ['old: no line', O, "line.style.display = 'block';", '', 'old', 'finds never'],
  ['old: our server is blamed', O, "setSyncState('backend_down', NET.lost(e));", "setSyncState('backend_down');", 'old', 'finds never'],
  ['French: the line stays English', 'assets/i18n.js', 'This is taking longer than usual.', 'This is taking longer than usual!', 'old', 'French']
];
const NEED = ['dashboard.html', 'dashboard-next.html', 'manifest.webmanifest', 'ops/qa_mock.js', 'ops/stock_engine.js', 'ops/next_harness.cjs', 'ops/test_stuck_loading.cjs'];
function copy(to) {
  for (const f of NEED) if (fs.existsSync(path.join(root, f))) { fs.mkdirSync(path.dirname(path.join(to, f)), { recursive: true }); fs.copyFileSync(path.join(root, f), path.join(to, f)); }
  fs.cpSync(path.join(root, 'assets'), path.join(to, 'assets'), { recursive: true, filter: s => !/[\\/]assets[\\/](video|frames|img|email|og|seo)([\\/]|$)/.test(s) });
}
const run = (dir, args) => new Promise(done => { const p = cp.spawn(process.execPath, ['ops/test_stuck_loading.cjs', ...args], { cwd: dir, env: process.env }); let o = ''; p.stdout.on('data', x => { o += x; }); p.stderr.on('data', x => { o += x; }); const t = setTimeout(() => p.kill('SIGKILL'), 90000); p.on('close', c => { clearTimeout(t); done({ c, o }); }); });
(async () => {
  const list = L.slice(); let caught = 0, bad = 0;
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (list.length) {
      const [name, file, a, b, ...rest] = list.shift(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stuck-')); let args = rest;
      try {
        copy(dir); const f = path.join(dir, file); let t = fs.readFileSync(f, 'latin1'); const swap = (x, y) => { if (t.split(x).length !== 2) throw new Error('text not there exactly once: ' + x); t = t.split(x).join(y); };
        swap(a, b); if (rest[0] === 'unit') { if (rest[1]) swap(rest[1], rest[2]); args = ['unit']; } fs.writeFileSync(f, t, 'latin1');
        const r = await run(dir, args); if (r.c === 1 && /^FAIL (?!.* could run)/m.test(r.o)) { caught++; if (process.env.LOUD) console.log('caught: ' + name + '  <- ' + (/FAIL (.*)/.exec(r.o) || [])[1]); } else { bad++; console.log('NOT CAUGHT: ' + name + ' (' + r.c + ') ' + r.o.slice(0, 300)); }
      } catch (e) { bad++; console.log('NOT RUN: ' + name + ': ' + e.message); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
    }
  }));
  console.log(caught + ' of ' + L.length + ' deliberate breaks caught'); process.exit(bad ? 1 : 0);
})();
