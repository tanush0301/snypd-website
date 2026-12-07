"""Deliberate breaks for the pay ask on the claim receipt (7 Dec 2026).

Each break is applied to dashboard.html, ops/test_claim_pay_ask.cjs must FAIL, and the file is restored
byte for byte (also when this script is interrupted). Run it alone and without a time limit:

  python ops/test_claim_pay_ask_mutations.py

Afterwards `git status` must show no change that was not there before.
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DASH = os.path.join(ROOT, 'dashboard.html')
TEST = os.path.join(ROOT, 'ops', 'test_claim_pay_ask.cjs')

MUTATIONS = [
    ('shown to paying accounts',
     "if (effectivePlan === 'free' && !planMuted && !window.SNYPD_ACTIVATING) {",
     "if (!planMuted && !window.SNYPD_ACTIVATING) {"),
    ('never shown to Free accounts',
     "if (effectivePlan === 'free' && !planMuted && !window.SNYPD_ACTIVATING) {",
     "if (effectivePlan !== 'free' && !planMuted && !window.SNYPD_ACTIVATING) {"),
    ('referral box shown next to the plan block',
     "      if (planShown) muted = true;\n", ""),
    ('two closes never mute',
     "planMuted = !!(ps && ps.n >= 2 && Date.now()", "planMuted = !!(ps && ps.n >= 99 && Date.now()"),
    ('one close already mutes',
     "planMuted = !!(ps && ps.n >= 2 && Date.now()", "planMuted = !!(ps && ps.n >= 1 && Date.now()"),
    ('mute never expires',
     "planMuted = !!(ps && ps.n >= 2 && Date.now() - Number(ps.t) < 30 * 864e5);",
     "planMuted = !!(ps && ps.n >= 2 && Date.now() - Number(ps.t) < 3000 * 864e5);"),
    ('a close is not counted',
     "JSON.stringify({ n: pn + 1, t: Date.now() })", "JSON.stringify({ n: pn, t: Date.now() })"),
    ('old count is carried past 30 days',
     "pn = ps && Date.now() - Number(ps.t) < 30 * 864e5 ? Number(ps.n) || 0 : 0;",
     "pn = ps ? Number(ps.n) || 0 : 0;"),
    ('UK and US no longer lead with Solo',
     "const soloFirst = /\\/\\/(www\\.)?vinted\\.(co\\.uk|com)\\//.test(url);\n          const spn",
     "const soloFirst = false;\n          const spn"),
    ('every site leads with Solo',
     "const soloFirst = /\\/\\/(www\\.)?vinted\\.(co\\.uk|com)\\//.test(url);\n          const spn",
     "const soloFirst = true;\n          const spn"),
    ('a plan button is a second main button',
     "(soloFirst ? solo('btn-ghost') + pass('btn-ghost')", "(soloFirst ? solo('btn-prim') + pass('btn-ghost')"),
    ('Pass button opens the Solo checkout',
     "data-cpl=\"pass\" href=\"/plans?checkout=pass\"", "data-cpl=\"pass\" href=\"/plans?checkout=solo\""),
    ('block stays hidden',
     "          planBox.style.display = 'flex';\n", "          planBox.style.display = 'none';\n"),
    ('headline has no French',
     "spn('You found this one with SNYPD. Keep the next one coming.')",
     "spn('You found this one with SNYPD. Keep the next one coming!')"),
    ('a broken stored value breaks the receipt',
     "      try {\n        const ps = JSON.parse(localStorage.getItem('snypd_claim_plan') || 'null');\n"
     "        planMuted = !!(ps && ps.n >= 2 && Date.now() - Number(ps.t) < 30 * 864e5);\n      } catch (e) {}\n",
     "      { const ps = JSON.parse(localStorage.getItem('snypd_claim_plan') || 'null');\n"
     "        planMuted = !!(ps && ps.n >= 2 && Date.now() - Number(ps.t) < 30 * 864e5); }\n"),
]


def run_test():
    env = dict(os.environ)
    return subprocess.run(['node', TEST], cwd=ROOT, env=env, capture_output=True, text=True)


def main():
    original = open(DASH, 'rb').read()
    text = original.decode('utf-8')
    crlf = '\r\n' in text
    lf = text.replace('\r\n', '\n') if crlf else text
    caught, missed = 0, []
    try:
        base = run_test()
        if base.returncode != 0:
            print('The test fails on the unbroken file; fix that first.\n' + (base.stdout + base.stderr)[-600:])
            return 2
        for name, old, new in MUTATIONS:
            if lf.count(old) != 1:
                print('SETUP ERROR (target found %d times): %s' % (lf.count(old), name))
                missed.append(name + ' [setup]')
                continue
            broken = lf.replace(old, new)
            if crlf:
                broken = broken.replace('\n', '\r\n')
            open(DASH, 'wb').write(broken.encode('utf-8'))
            r = run_test()
            if r.returncode != 0:
                caught += 1
                last = (r.stdout + r.stderr).strip().splitlines()[-1:] or ['']
                print('caught: %s  <- %s' % (name, last[0][:140]))
            else:
                missed.append(name)
                print('MISSED: %s' % name)
            open(DASH, 'wb').write(original)
    finally:
        open(DASH, 'wb').write(original)
    assert open(DASH, 'rb').read() == original
    print('%d of %d deliberate breaks caught.' % (caught, len(MUTATIONS)))
    if missed:
        print('Not caught: ' + '; '.join(missed))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
