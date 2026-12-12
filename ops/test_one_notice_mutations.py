"""Deliberate breaks of the one-notice-at-a-time rule: each must make ops/test_one_notice.cjs fail.
Run from the repo root: python ops/test_one_notice_mutations.py
Edits dashboard.html in place and always restores it.
"""
import subprocess
import sys

PATH = "dashboard.html"
raw = open(PATH, "rb").read()
src = raw.decode("utf-8")

VIS = ':not([style*="display:none"]):not([style*="display: none"]))'
STATS = "body:has(#stats-note" + VIS
EMAIL = "body:has(#email-optin-card" + VIS

MUTS = [
    ("statistics note does not hold back the email question",
     STATS + " #email-optin-card,", "body:has(#nope) #email-optin-card,"),
    ("statistics note does not hold back the feedback offer",
     STATS + " #fb-elite-card,", "body:has(#nope) #fb-elite-card,"),
    ("email question does not hold back the feedback offer",
     EMAIL + " #fb-elite-card { display: none !important; }", "body:has(#nope) #fb-elite-card { display: none !important; }"),
    ("rule also applies on wide screens",
     "@media (max-width: 600px) {\n  " + STATS + " #email-optin-card,",
     "@media (max-width: 6000px) {\n  " + STATS + " #email-optin-card,"),
    ("rule never applies",
     "@media (max-width: 600px) {\n  " + STATS + " #email-optin-card,",
     "@media (max-width: 60px) {\n  " + STATS + " #email-optin-card,"),
    ("a held-back card stays hidden after the one before it is answered",
     EMAIL + " #fb-elite-card { display: none !important; }", "body #fb-elite-card { display: none !important; }"),
]


def anchor(a):
    """The file may use CRLF; accept the anchor with either line ending."""
    for v in (a, a.replace("\n", "\r\n")):
        if src.count(v) == 1:
            return v
    raise AssertionError("anchor not unique: " + a[:60])


caught = 0
try:
    for name, a, b in MUTS:
        a2 = anchor(a)
        b2 = b.replace("\n", "\r\n") if "\r\n" in a2 else b
        open(PATH, "wb").write(src.replace(a2, b2).encode("utf-8"))
        r = subprocess.run(["node", "ops/test_one_notice.cjs"], capture_output=True, text=True)
        open(PATH, "wb").write(raw)
        bad = r.returncode != 0
        caught += bad
        last = (r.stdout + r.stderr).strip().splitlines()
        print(("caught" if bad else "MISSED"), "-", name, "|", (last[0] if last else "")[:110], flush=True)
finally:
    open(PATH, "wb").write(raw)

print("caught %d of %d" % (caught, len(MUTS)))
sys.exit(0 if caught == len(MUTS) else 1)
