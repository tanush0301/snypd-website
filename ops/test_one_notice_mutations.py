"""Deliberate breaks of the one-optional-card-at-a-time rule on phones: each must make ops/test_one_notice.cjs fail.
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
FB = "body:has(#fb-elite-card" + VIS
REF = "body:has(#ref-announce-card" + VIS
LAST = REF + " #dc-join { display: none !important; }"
MEDIA = "@media (max-width: 600px) {\n  " + STATS + " #email-optin-card,"

MUTS = [
    ("statistics note does not hold back the email question",
     STATS + " #email-optin-card,", "body:has(#nope) #email-optin-card,"),
    ("statistics note does not hold back the feedback offer",
     STATS + " #fb-elite-card,", "body:has(#nope) #fb-elite-card,"),
    ("statistics note does not hold back the Discord invite",
     STATS + " #dc-join,", "body:has(#nope) #dc-join,"),
    ("email question does not hold back the feedback offer",
     EMAIL + " #fb-elite-card,", "body:has(#nope) #fb-elite-card,"),
    ("email question does not hold back the Discord invite",
     EMAIL + " #dc-join,", "body:has(#nope) #dc-join,"),
    ("feedback offer does not hold back the Discord invite",
     FB + " #dc-join,", "body:has(#nope) #dc-join,"),
    ("referral announcement does not hold back the Discord invite",
     LAST, "body:has(#nope) #dc-join { display: none !important; }"),
    ("rule also applies on wide screens",
     MEDIA, MEDIA.replace("600px", "6000px")),
    ("rule never applies",
     MEDIA, MEDIA.replace("600px", "60px")),
    ("a held-back card stays hidden after the ones before it are answered",
     LAST, "body #dc-join { display: none !important; }"),
    ("referral announcement does not wait on phones",
     "if (!waiting()) show();", "if (true) show();"),
    ("referral announcement never shows after waiting",
     "const mo = new MutationObserver(() => { if (!waiting()) { mo.disconnect(); show(); } });",
     "const mo = new MutationObserver(() => {});"),
    ("referral announcement also waits on wide screens",
     "!!(window.matchMedia && window.matchMedia('(max-width: 600px)').matches) && ahead.some",
     "ahead.some"),
    ("referral announcement does not wait for the feedback offer",
     "['stats-note', 'email-optin-card', 'fb-elite-card'].map(i => document.getElementById(i)).filter(Boolean)",
     "['stats-note', 'email-optin-card'].map(i => document.getElementById(i)).filter(Boolean)"),
    ("referral announcement does not wait for the email lookup",
     "if (phone && window.SNYPD && window.SNYPD.emailCardDecided) {", "if (false) {"),
    ("email card does not signal its decision",
     "(window.SNYPD = window.SNYPD || {}).emailCardDecided = (async function emailOptinCard() {",
     "(async function emailOptinCard() {"),
    ("referral announcement waits for ever on a lookup that never answers",
     "await Promise.race([window.SNYPD.emailCardDecided, new Promise(r => setTimeout(r, 6000))]);",
     "await Promise.race([window.SNYPD.emailCardDecided, new Promise(() => {})]);"),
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
