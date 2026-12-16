"""Deliberate breaks of the computer first-screen change (16 Dec 2026).

Each break is written to a TEMP copy outside the repo (DASHBOARD_FILE); ops/test_desk_first.cjs must fail on it.
dashboard.html itself is never written. Run alone, without a time limit:
    python ops/test_desk_first_mutations.py
"""
import os, subprocess, sys, tempfile

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(root, "dashboard.html"), "rb").read().decode("utf-8")
test = os.path.join(root, "ops", "test_desk_first.cjs")
CARDS = "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint'].forEach(id => {"

MUTANTS = [
    ("layout marker never set", "      document.body.setAttribute('data-feed-first', '1');", ""),
    ("phone layout on every screen", "if (window.matchMedia && window.matchMedia('(max-width: 600px)').matches) document.body.setAttribute('data-phone-first', '1');",
     "if (true) document.body.setAttribute('data-phone-first', '1');"),
    ("cards not moved", CARDS, "[].forEach(id => {"),
    ("claim hint stays on top", CARDS, "['email-optin-card', 'fb-elite-card', 'dc-join'].forEach(id => {"),
    ("email question stays on top", CARDS, "['fb-elite-card', 'dc-join', 'claim-hint'].forEach(id => {"),
    ("feedback offer stays on top", CARDS, "['email-optin-card', 'dc-join', 'claim-hint'].forEach(id => {"),
    ("statistics note moved too", CARDS, "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint', 'stats-note'].forEach(id => {"),
    ("plan banner moved too", CARDS, "['email-optin-card', 'fb-elite-card', 'dc-join', 'claim-hint', 'elite-banner'].forEach(id => {"),
    ("Filters button not moved", "if (pill && stopBtn && stopBtn.parentNode) stopBtn.parentNode.appendChild(pill);", ""),
    ("Filters button still floats", "body[data-feed-first] .filter-pill { position: static; transform: none;", "body[data-feed-first] .filter-pill { transform: none;"),
    ("statistics note not one row", "@media (min-width: 900px) {\r\n  body[data-feed-first] #stats-note { flex-wrap: nowrap; }",
     "@media (min-width: 9000px) {\r\n  body[data-feed-first] #stats-note { flex-wrap: nowrap; }"),
    ("statistics note loses its text", "  body[data-feed-first] #stats-note > div:first-child { flex: 1 1 0; min-width: 0; }",
     "  body[data-feed-first] #stats-note > div:first-child { display: none; }"),
    # the phone-only rules also need the phone marker, so the break must use the every-width marker to bite
    ("alerts card compact on a computer", "/* Computer first screen (16 Dec 2026): on wide screens the statistics note is one row (text left, buttons right). */",
     "body[data-feed-first] #alerts-setup-card .elite-banner__text { display: none; }"),
    # shorter 72 h offer
    # the no-wrap rule and the text-block rule back each other up (either one alone keeps the button on the right),
    # so the break removes the pair
    ("offer: See plans wraps under the text", "  body[data-feed-first] #elite-banner[data-offer] { flex-wrap: nowrap; }\r\n  body[data-feed-first] #elite-banner[data-offer] > div:first-child { flex: 1 1 0; min-width: 0; }", ""),
    ("offer: summary not a grid", "#trial-recap { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 24px; }", "#trial-recap { display: block; }"),
    ("offer: plan buttons under the price line", ".trial-recap__a { grid-column: 2; grid-row: 1 / span 6;", ".trial-recap__a { grid-column: 1;"),
    ("offer: See plans loses the offer link", "      if (offerBtn) offerBtn.href = '/plans?promo=' + OFFER_CODE;", ""),
    ("offer: Solo button loses its link", "href=\"/plans?checkout=solo&via=recap\"><span>Keep it: Solo", "href=\"/plans\"><span>Keep it: Solo"),
    ("plan banner compact on a computer", "/* Phone first screen (16 Dec 2026): see the data-phone-first block after joinedAt. */",
     "body[data-feed-first] #elite-banner > div > .elite-banner__text { display: none; }"),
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
