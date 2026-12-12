"""Deliberate breaks of the refused-notifications handling: each must make ops/test_alerts_refused.cjs fail.
Run from the repo root: python ops/test_alerts_refused_mutations.py
Edits dashboard.html / assets/first-session.js in place and always restores them.
"""
import subprocess
import sys

D = "dashboard.html"
F = "assets/first-session.js"

MUTS = [
    (D, "closed question treated as a block", "      if (perm === 'default') {", "      if (perm === 'never') {"),
    (D, "dismissed flag not exposed", ", dismissed: pushState.dismissed === true };", " };"),
    (D, "closed question not recorded apart",
     "s.state === 'off' && s.dismissed === true ? 'dismissed' : AL[s.state]", "AL[s.state]"),
    (F, "tracker drops the dismissed outcome", "denied: 1, dismissed: 1, ios: 1", "denied: 1, ios: 1"),
    (D, "wizard: no blocked message", "if (res && res.state === 'denied') {", "if (false) {"),
    (D, "wizard: Discord not put forward", "if (discordOk) dBtn.className = 'btn btn-prim';", ""),
    (D, "wizard: Discord offered although connected",
     "const discordOk = !!dRow && dRow.style.display !== 'none' && !!dBtn && !dBtn.hidden;", "const discordOk = true;"),
    (D, "re-allowed needs a second tap",
     "if (pushState.ready && pushState.state !== 'on' && !allowedNow) {", "if (pushState.ready && pushState.state !== 'on') {"),
    (D, "dashboard: no blocked card", "const blocked = status.state === 'denied';", "const blocked = false;"),
    (D, "dashboard: card shown although Discord connected",
     "if (dc.data && dc.data.enabled) showBlocked = false; else offerDiscord = true;", "offerDiscord = true;"),
    (D, "dashboard: blocked button opens the wizard",
     "if (!setupCard || setupCard.dataset.kind !== 'blocked') { window.SNYPD.showAlertsStep(); return; }",
     "if (true) { window.SNYPD.showAlertsStep(); return; }"),
    (D, "dashboard: still blocked not said",
     "(blockedRetryFailed ? 'Still blocked. ' : 'Your browser will not ask again. ')", "'Your browser will not ask again. '"),
    (D, "dashboard: Discord button never shown", "if (discordBtn) discordBtn.hidden = !(blocked && offerDiscord);", ""),
    (D, "dashboard: Discord button does nothing",
     "if (setupDiscord) setupDiscord.addEventListener('click', () => {", "if (false) setupDiscord.addEventListener('click', () => {"),
    (D, "dashboard: Not now ignored when blocked",
     "if (blocked && !cardSnoozed() && !noChannelShown) {", "if (blocked) {"),
    (D, "phone: steps hidden in the first days",
     '#alerts-setup-card:not([data-kind="blocked"]) .elite-banner__text { display: none; }',
     "#alerts-setup-card .elite-banner__text { display: none; }"),
]

raw = {p: open(p, "rb").read() for p in (D, F)}
src = {p: raw[p].decode("utf-8") for p in raw}

caught = 0
try:
    for path, name, a, b in MUTS:
        assert src[path].count(a) == 1, "anchor not unique: " + name
        open(path, "wb").write(src[path].replace(a, b).encode("utf-8"))
        r = subprocess.run(["node", "ops/test_alerts_refused.cjs"], capture_output=True, text=True)
        open(path, "wb").write(raw[path])
        bad = r.returncode != 0
        caught += bad
        last = (r.stdout + r.stderr).strip().splitlines()
        print(("caught" if bad else "MISSED"), "-", name, "|", (last[0] if last else "")[:110], flush=True)
finally:
    for p in raw:
        open(p, "wb").write(raw[p])

print("caught %d of %d" % (caught, len(MUTS)))
sys.exit(0 if caught == len(MUTS) else 1)
