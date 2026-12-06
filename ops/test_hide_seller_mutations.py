"""Deliberate breaks for hidden sellers on the dashboard: each must make ops/test_hide_seller.cjs fail.

Run alone and without a time limit (a cut-off run would leave a break in dashboard.html):
  python ops/test_hide_seller_mutations.py
The original bytes are kept in memory and written back after every break and at the end.
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, "dashboard.html")
ORIG = open(PATH, "rb").read()

MUTATIONS = [
    ("hidden seller's listings return on the next refresh", b"        .filter(r => !sellerHidden(r))\n", b""),
    ("cards stay on screen after hiding", b"    dropHiddenCards();\n    showSellerNotice(", b"    showSellerNotice("),
    ("requests not signed in", b"const opt = { headers: { Authorization: 'Bearer ' + t } };", b"const opt = { headers: {} };"),
    ("seller name not escaped in Profile", b"${esc(login) || 'Seller'}</span>", b"${login || 'Seller'}</span>"),
    ("malformed seller gets a button", b"(sl && Number.isSafeInteger(sl.i) && sl.i > 0 && !isGone)", b"(sl && !isGone)"),
    ("a failed hide still shows the notice", b"if (!setHiddenSellers(j) || !hiddenSellers.has(id)) {", b"if (false) {"),
    ("Undo and Show again send nothing", b"try { ok = await showSellerAgain(id); } catch (err) { ok = false; }", b"ok = true;"),
    ("notice never shown", b"    box.style.display = '';\n    if (sellerNoticeTimer)", b"    if (sellerNoticeTimer)"),
    ("list not read at start", b"      if (!sellersLoaded) loadHiddenSellers();\n", b""),
    ("sellers hidden earlier stay on screen at start", b"if (setHiddenSellers(j)) dropHiddenCards();", b"setHiddenSellers(j);"),
    ("Show again calls the hide route", b"sellerCall('/remove', { seller_id: id })", b"sellerCall('', { seller_id: id })"),
    ("notice scrolls away with the page", b"#seller-notice { position: fixed;", b"#seller-notice { position: static;"),
    ("hide request without the seller id", b"j = await sellerCall('', { seller_id: id, login: btn.dataset.sellerLogin || '' });",
     b"j = await sellerCall('', { login: btn.dataset.sellerLogin || '' });"),
]


def run():
    return subprocess.run(["node", os.path.join(ROOT, "ops", "test_hide_seller.cjs")], cwd=ROOT,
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
        print("%s: %s" % ("caught" if code != 0 else "MISSED", name), flush=True)
finally:
    open(PATH, "wb").write(ORIG)
print("deliberate breaks caught: %d of %d" % (caught, len(MUTATIONS)))
