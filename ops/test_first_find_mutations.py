"""Deliberate breaks of the first-find dashboard change (16 Dec 2026).

Each break is written to a TEMP copy outside the repo (DASHBOARD_FILE); ops/test_first_find.cjs must fail on it.
dashboard.html itself is never written. Run alone, without a time limit:
    python ops/test_first_find_mutations.py
"""
import os, subprocess, sys, tempfile

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(root, "dashboard.html"), "rb").read().decode("utf-8")
test = os.path.join(root, "ops", "test_first_find.cjs")

MUTANTS = [
    ("first answer never reloads (old behaviour)", "(!first || held >= FEED_WAIT_FIRST_MS)", "!first"),
    ("first answer always reloads", "(!first || held >= FEED_WAIT_FIRST_MS)", "(!first || held >= 0)"),
    ("threshold one minute", "const FEED_WAIT_FIRST_MS = 1000;", "const FEED_WAIT_FIRST_MS = 60000;"),
    ("held time always zero", "const held = Date.now() - asked;", "const held = 0;"),
    ("held time always large", "const held = Date.now() - asked;", "const held = 99999;"),
    ("reload on an unchanged answer", "if (j && j.changed === true && (!first || held", "if (j && (!first || held"),
]

caught = missed = 0
for name, old, new in MUTANTS:
    if src.count(old) != 1:
        print("SETUP ERROR (%d matches): %s" % (src.count(old), name)); missed += 1; continue
    fd, tmp = tempfile.mkstemp(suffix=".html"); os.close(fd)
    try:
        open(tmp, "wb").write(src.replace(old, new).encode("utf-8"))
        rc = subprocess.run(["node", test], capture_output=True, text=True, env=dict(os.environ, DASHBOARD_FILE=tmp)).returncode
        if rc != 0: caught += 1; print("caught:", name)
        else: missed += 1; print("MISSED:", name)
    finally:
        os.remove(tmp)
rc = subprocess.run(["node", test], capture_output=True, text=True, env=dict(os.environ)).returncode
print("control (unchanged file) exit %d" % rc)
print("caught %d of %d" % (caught, len(MUTANTS)))
sys.exit(1 if (missed or rc) else 0)
