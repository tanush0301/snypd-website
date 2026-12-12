"""Deliberate breaks of the alerts step's phone spacing (12 Dec 2026): each must make ops/test_alert_choice.cjs fail.
Run from the repo root: python ops/test_alert_choice_mutations.py
Edits dashboard.html in place and always restores it.
"""
import subprocess
import sys

PATH = "dashboard.html"
raw = open(PATH, "rb").read()
src = raw.decode("utf-8")

MUTS = [
    ("progress row spacing not tightened", "#wiz-step-2 .wiz-progress { margin-bottom: 14px; }", ""),
    ("intro text spacing not tightened", "#wiz-step-2 .wiz-sub:not(#wiz-trial-note) { margin-bottom: 14px; }", ""),
    ("choices spacing not tightened", "#wiz-step-2 .wiz-presets { margin-bottom: 14px; }", ""),
    ("amber line not tightened", "#wiz-step-2 .wiz-alert-result { margin-top: 10px; padding: 8px 12px; }", ""),
    ("buttons spacing not tightened", "#wiz-step-2 .wiz-actions { margin-top: 14px; }", ""),
    ("amber line hidden instead of tightened",
     "#wiz-step-2 .wiz-alert-result { margin-top: 10px; padding: 8px 12px; }",
     "#wiz-step-2 .wiz-alert-result { display: none !important; }"),
    ("plan note hidden instead of tightened",
     "#wiz-step-2 .wiz-actions { margin-top: 14px; }",
     "#wiz-step-2 .wiz-actions { margin-top: 14px; } #wiz-step-2 #wiz-trial-note { display: none !important; }"),
]

caught = 0
try:
    for name, a, b in MUTS:
        assert src.count(a) == 1, "anchor not unique: " + name
        open(PATH, "wb").write(src.replace(a, b).encode("utf-8"))
        r = subprocess.run(["node", "ops/test_alert_choice.cjs"], capture_output=True, text=True)
        open(PATH, "wb").write(raw)
        bad = r.returncode != 0
        caught += bad
        last = (r.stdout + r.stderr).strip().splitlines()
        print(("caught" if bad else "MISSED"), "-", name, "|", (last[0] if last else "")[:110], flush=True)
finally:
    open(PATH, "wb").write(raw)

print("caught %d of %d" % (caught, len(MUTS)))
sys.exit(0 if caught == len(MUTS) else 1)
