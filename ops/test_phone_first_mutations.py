"""Deliberate breaks of the phone first-screen change (16 Dec 2026).

Each break is written to a TEMP copy outside the repo (DASHBOARD_FILE); ops/test_phone_first.cjs must fail on it.
dashboard.html itself is never written. Run alone, without a time limit:
    python ops/test_phone_first_mutations.py
"""
import os, subprocess, sys, tempfile

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(root, "dashboard.html"), "rb").read().decode("utf-8")
test = os.path.join(root, "ops", "test_phone_first.cjs")

MUTANTS = [
    ("phone layout never on", "window.matchMedia('(max-width: 600px)').matches) {\r\n      document.body.setAttribute('data-phone-first', '1');",
     "false) {\r\n      document.body.setAttribute('data-phone-first', '1');"),
    ("phone layout on every screen", "if (window.matchMedia && window.matchMedia('(max-width: 600px)').matches) {\r\n      document.body.setAttribute('data-phone-first', '1');",
     "if (true) {\r\n      document.body.setAttribute('data-phone-first', '1');"),
    ("cards not moved", "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint'].forEach(id => {", "[].forEach(id => {"),
    ("claim hint stays on top", "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint'].forEach(id => {", "['email-optin-card', 'fb-elite-card', 'dc-join'].forEach(id => {"),
    ("email question stays on top", "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint'].forEach(id => {", "['fb-elite-card', 'dc-join', 'claim-hint'].forEach(id => {"),
    ("statistics note moved too", "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint'].forEach(id => {", "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint', 'stats-note'].forEach(id => {"),
    ("Filters button not moved", "if (pill && stopBtn && stopBtn.parentNode) stopBtn.parentNode.appendChild(pill);", ""),
    ("Filters button still floats", "body[data-phone-first] .filter-pill { position: static; transform: none;", "body[data-phone-first] .filter-pill { transform: none;"),
    ("status chip kept", "  body[data-phone-first] #dashboard-panel #status-chip { display: none !important; }", ""),
    # outside the phone-only style block, so it really applies on every screen
    ("status chip hidden on desktop too", "/* Phone first screen (16 Dec 2026): see the data-phone-first block after joinedAt. */",
     "#dashboard-panel #status-chip { display: none !important; }"),
    ("alerts card keeps its second line", "  body[data-phone-first] #alerts-setup-card:not([data-kind=\"blocked\"]) .elite-banner__text,\r\n", ""),
    ("banner keeps its text", "  body[data-phone-first] #elite-banner:not([data-offer]) > div > .elite-banner__text { display: none; }", "  body[data-phone-first] #elite-banner-x > div > .elite-banner__text { display: none; }"),
    ("offer loses its text", "body[data-phone-first] #elite-banner:not([data-offer]) > div > .elite-banner__text", "body[data-phone-first] #elite-banner > div > .elite-banner__text"),
    ("offer not marked", "      eliteBanner.setAttribute('data-offer', '1');", ""),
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
