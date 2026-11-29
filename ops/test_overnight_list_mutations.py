"""Deliberate breaks for the overnight list on the dashboard: each must make ops/test_overnight_list.cjs fail.

Run alone and without a time limit (a cut-off run would leave a break in dashboard.html):
  python ops/test_overnight_list_mutations.py
The original bytes are kept in memory and written back after every break and at the end.
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, "dashboard.html")
ORIG = open(PATH, "rb").read()

MUTATIONS = [
    ("asks without the morning link", b"wanted = q.get('mode') === 'quiet';", b"wanted = true;"),
    ("parameter left in the address", b"        q.delete('mode');\n", b""),
    ("request not signed in", b"fetch('https://api.snypd.store/api/v1/overnight', { headers: { Authorization: 'Bearer ' + t } })",
     b"fetch('https://api.snypd.store/api/v1/overnight', {})"),
    ("any link accepted", b"      const href = vintedListingUrl({ url: it.url });", b"      const href = it.url;"),
    ("no cap", b"      if (cards.length >= 50) break;\n", b""),
    ("title not escaped", b"${esc(it.title) || 'View listing'}</div>\n            <div class=\"p-stack\"><div class=\"p${it.price",
     b"${it.title || 'View listing'}</div>\n            <div class=\"p-stack\"><div class=\"p${it.price"),
    ("block never shown", b"    box.style.display = '';\n    try { box.scrollIntoView({ block: 'start' }); } catch (e) {}", b"    try { box.scrollIntoView({ block: 'start' }); } catch (e) {}"),
    ("Hide does nothing", b"if (hide) hide.addEventListener('click', () => { box.style.display = 'none'; });", b""),
    ("shown on a server error", b"      if (!res.ok) return;\n      const j = await res.json();\n      items = (j && Array.isArray(j.items)) ? j.items : null;",
     b"      const j = res.ok ? await res.json() : { items: [] };\n      items = (j && Array.isArray(j.items)) ? j.items : null;"),
]


def run():
    return subprocess.run(["node", os.path.join(ROOT, "ops", "test_overnight_list.cjs")], cwd=ROOT,
                          stdout=subprocess.PIPE, stderr=subprocess.STDOUT).returncode


nl = b"\r\n" if b"\r\n" in ORIG else b"\n"
caught = 0
try:
    if run() != 0:
        sys.exit("clean run does not pass")
    for name, old, new in MUTATIONS:
        old, new = old.replace(b"\n", nl), new.replace(b"\n", nl)
        if ORIG.count(old) != 1:
            print("SETUP ERROR (target not unique, %d): %s" % (ORIG.count(old), name))
            continue
        open(PATH, "wb").write(ORIG.replace(old, new))
        code = run()
        open(PATH, "wb").write(ORIG)
        caught += code != 0
        print("%s: %s" % ("caught" if code != 0 else "MISSED", name))
finally:
    open(PATH, "wb").write(ORIG)
print("deliberate breaks caught: %d of %d" % (caught, len(MUTATIONS)))
