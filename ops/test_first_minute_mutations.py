"""Deliberate breaks of the first-minute dashboard changes (16 Dec 2026).

Each break is written to a TEMP copy outside the repo (DASHBOARD_FILE); ops/test_first_minute.cjs must fail on it.
dashboard.html itself is never written. Run alone, without a time limit:
    python ops/test_first_minute_mutations.py
"""
import os, subprocess, sys, tempfile

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(root, "dashboard.html"), "rb").read().decode("utf-8")
test = os.path.join(root, "ops", "test_first_minute.cjs")

MUTANTS = [
    ("old wait text", "msg = 'Checking Vinted now. The first check takes a few seconds; new listings show here as they are posted.';",
     "msg = 'No results yet. Sniping is running';"),
    ("no retry", "EX_RETRY_MAX = 4;", "EX_RETRY_MAX = 0;"),
    ("retries never stop", "EX_RETRY_MAX = 4;", "EX_RETRY_MAX = 40;"),
    ("retry after a minute", "EX_RETRY_MS = 8000,", "EX_RETRY_MS = 60000,"),
    ("retry blocked by the one-minute cache", "if (exWanted) { exAt = 0; showExamples(); }", "if (exWanted) { showExamples(); }"),
    ("retry even with examples", "if (Array.isArray(exCache) && exCache.length) exRetries = 0;\r\n        else if (exWanted && exRetries < EX_RETRY_MAX) {",
     "if (exWanted && exRetries < EX_RETRY_MAX) {"),
    ("old banner title", "tTitle.textContent = 'Free checks only while this page is open';", "tTitle.textContent = 'Your hunt is paused in the background';"),
    ("old banner text", "tText.textContent = 'Keep this tab open to get new listings.", "tText.textContent = 'Free only checks while this tab is open."),
    ("feedback offer above an empty feed", 'body:has(#empty[style*="display: block"]) #fb-elite-card { display: none !important; }', ""),
    ("feedback offer always hidden", 'body:has(#empty[style*="display: block"]) #fb-elite-card { display: none !important; }', "#fb-elite-card { display: none !important; }"),
]

env = dict(os.environ)
caught = missed = 0
for name, old, new in MUTANTS:
    if src.count(old) != 1:
        print("SETUP ERROR (%d matches): %s" % (src.count(old), name)); missed += 1; continue
    fd, tmp = tempfile.mkstemp(suffix=".html"); os.close(fd)
    try:
        open(tmp, "wb").write(src.replace(old, new).encode("utf-8"))
        rc = subprocess.run(["node", test], capture_output=True, text=True, env=dict(env, DASHBOARD_FILE=tmp)).returncode
        if rc != 0: caught += 1; print("caught:", name)
        else: missed += 1; print("MISSED:", name)
    finally:
        os.remove(tmp)
print("caught %d of %d" % (caught, len(MUTANTS)))
sys.exit(1 if missed else 0)
