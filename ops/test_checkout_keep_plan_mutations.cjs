/*
 * Mutation check for "keep the chosen plan after a closed checkout" (12 Dec 2026).
 *   node ops/test_checkout_keep_plan_mutations.cjs   (needs Chrome, like test_checkout_keep_plan.cjs; several minutes)
 * Breaks one thing at a time in plans.html, dashboard.html or assets/checkout-record.js, runs the test, and restores
 * the file byte for byte afterwards (also on failure). Every break must make the test fail.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const TEST = 'ops/test_checkout_keep_plan.cjs';
const P = 'plans.html', R = 'assets/checkout-record.js', D = 'dashboard.html';
const MUTATIONS = [
  [P, "        keepPlan(k, true);", '', 'no keep line after a close'],
  [P, "    if (!box || !WHOP_PLANS[k] || !auth.signedIn || auth.plan !== 'free') return;", "    if (!box || !WHOP_PLANS[k]) return;", 'keep line for signed-out and paying accounts'],
  [P, "checkoutText(k === 'pass' ? 'once, no subscription.' : 'a month, cancel any time.')", "checkoutText('a month, cancel any time.')", 'Hunt Pass described as monthly'],
  [P, "      if (s && WHOP_PLANS[s.k] && Date.now() - s.t < KEEP_MS) keepPlan(s.k, false);", "      if (s && WHOP_PLANS[s.k]) keepPlan(s.k, false);", 'remembered plan never expires'],
  [P, "    coSrcNext = 'keep';", '', 'reopen from the keep line not recorded as keep'],
  [P, "          ev.src = coSrcNext || R.source(", "          ev.src = R.source(", 'keep source ignored by the recorder'],
  [P, "{ track('plans_checkout_complete', { plan: k }); keepForget(); }", "{ track('plans_checkout_complete', { plan: k }); }", 'keep line stays after a payment'],
  [P, "openRequested(); keepRestore(); });", "openRequested(); });", 'keep line lost on a reload'],
  [P, "    try { sessionStorage.setItem(KEEP_KEY, JSON.stringify({ k: k, t: Date.now() })); } catch (e) {}", '', 'plan not remembered'],
  [P, "    if (card) card.setAttribute('data-kept', '');", '', 'card not marked'],
  [P, "    document.querySelectorAll('[data-plan-card]').forEach(function (c) { c.removeAttribute('data-kept'); });", '', 'two cards marked at once'],
  [P, "coTrack({ k: 'load', ms: coOpenedAt[k] ? Date.now() - coOpenedAt[k] : null });", "coTrack({ k: 'load' });", 'form load time not recorded'],
  [R, "        return VIA[via] === 1 ? 'dash:' + via : 'signup';", "        return 'dash:' + via;", 'any tag accepted as a source'],
  [R, "VIA[via] === 1 ?", "VIA[via] ?", 'object keys accepted as a tag'],
  [R, "        if (isFinite(ms) && ms >= 0) n.lm = Math.min(60000, Math.round(ms));", "        if (isFinite(ms)) n.lm = Math.round(ms);", 'load time unbounded'],
  [R, "direct|keep|site:", "direct|site:", 'keep source refused by the record'],
  [D, 'data-cpl="solo" href="/plans?checkout=solo&via=claim">', 'data-cpl="solo" href="/plans?checkout=solo">', 'claim receipt link untagged'],
  [D, "+ intent.plan + '&via=intent';", "+ intent.plan;", 'sign-up plan link untagged'],
];

let caught = 0;
for (const [rel, from, to, what] of MUTATIONS) {
  const file = path.join(root, rel);
  const orig = fs.readFileSync(file);
  const text = orig.toString('utf8');
  const n = text.split(from).length - 1;
  if (n !== 1) { console.error('MUTATION SETUP: expected 1 match in ' + rel + ', found ' + n + ': ' + from.slice(0, 70)); process.exit(2); }
  try {
    fs.writeFileSync(file, text.replace(from, () => to));
    const r = spawnSync(process.execPath, [path.join(root, TEST)], { cwd: root, encoding: 'utf8', timeout: 180000 });
    const failed = r.status !== 0;
    console.log((failed ? 'caught  ' : 'MISSED  ') + what + (failed ? '  <- ' + String(r.stderr || '').split('\n')[0].slice(0, 110) : ''));
    if (failed) caught++;
  } finally {
    fs.writeFileSync(file, orig);
  }
}
console.log((caught === MUTATIONS.length ? 'PASS' : 'FAIL') + ': ' + caught + ' of ' + MUTATIONS.length + ' deliberate breaks caught.');
process.exit(caught === MUTATIONS.length ? 0 : 1);
