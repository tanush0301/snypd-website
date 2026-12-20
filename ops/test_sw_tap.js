/* Simulates a tap on a SNYPD notification (sw.js push + notificationclick) and records what is opened.
 * A single find must open the Vinted listing itself (Android, computer) or the hand-off page carrying that
 * listing (iPhone, iPad); summaries and anything that is not a Vinted listing open a SNYPD page.
 *   node ops/test_sw_tap.js */
'use strict';
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

const UA = {
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36',
  desktop: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
  ipad: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
};

async function tap(payload, device, opts) {
  opts = opts || {};
  const listeners = {};
  const shown = [];
  const opened = [];
  const navigated = [];
  const clientList = opts.openTab ? [{
    url: 'https://www.snypd.store/dashboard',
    navigate: async (u) => { navigated.push(u); return { focus: async () => {} }; },
    focus: async () => {},
  }] : [];
  const self = {
    addEventListener: (t, f) => { listeners[t] = f; },
    skipWaiting() {},
    clients: {
      claim() {},
      matchAll: async () => clientList,
      openWindow: async (u) => { opened.push(u); if (opts.openFails && String(u).indexOf('https://www.snypd.store/') !== 0) throw new Error('blocked');
        // real browsers answer null for a page of another site, even when it opened
        return (opts.openNull && String(u).indexOf('https://www.snypd.store/') !== 0) ? null : {}; },
    },
    registration: { showNotification: async (title, o) => { shown.push(o); } },
    navigator: { language: 'en-GB', userAgent: UA[device] },
    location: { origin: 'https://www.snypd.store' },
  };
  const caches = { open: async () => ({ match: async () => undefined }) };
  new Function('self', 'caches', src)(self, caches);
  let p;
  listeners.push({ data: { json: () => payload, text: () => JSON.stringify(payload) }, waitUntil: (x) => { p = x; } });
  await p;
  if (!shown.length) throw new Error('no notification shown');
  let closed = false;
  let q;
  listeners.notificationclick({ notification: { close: () => { closed = true; }, data: shown[0].data }, waitUntil: (x) => { q = x; } });
  await q;
  return { opened, navigated, closed, all: opened.concat(navigated) };
}

let passed = 0, failed = 0;
function check(name, cond, got) {
  if (cond) passed++; else { failed++; console.log('FAIL: ' + name + (got !== undefined ? ' -> ' + JSON.stringify(got) : '')); }
}
function handoff(u) {
  const x = new URL(u);
  return { path: x.pathname, url: new URLSearchParams(x.hash.slice(1)).get('url') };
}

(async () => {
  const L = 'https://www.vinted.fr/items/7001234567-veste-carhartt';
  const find = { title: 'New find', body: '25.00 EUR - Veste', url: L, count: 1 };

  // single find: the listing itself (Android, computer)
  for (const d of ['android', 'desktop']) {
    let r = await tap(find, d);
    check(d + ': opens the Vinted listing', r.opened.length === 1 && r.opened[0] === L, r);
    check(d + ': notification closed', r.closed);
    r = await tap(find, d, { openTab: true });
    check(d + ': listing opened even with a SNYPD tab open', r.opened[0] === L && r.navigated.length === 0, r);
    r = await tap(find, d, { openFails: true });
    const h = r.opened.length > 1 ? handoff(r.opened[1]) : {};
    check(d + ': if the listing cannot open, the hand-off page carries it', h.path === '/open-vinted' && h.url === L, r);
    r = await tap(find, d, { openNull: true });
    check(d + ': a null answer for the opened listing does not add a second screen', r.all.length === 1 && r.all[0] === L, r);
  }
  // iPhone / iPad: exactly one screen, the hand-off page with the listing; the Vinted website is never opened by
  // code (19 Dec 2026: that showed the website first and the hand-off page after it)
  for (const d of ['iphone', 'ipad']) {
    let r = await tap(find, d);
    let h = r.all.length === 1 ? handoff(r.all[0]) : {};
    check(d + ': opens only the hand-off page with the listing', h.path === '/open-vinted' && h.url === L, r);
    check(d + ': never opens the Vinted website by code', r.all.every((u) => u.indexOf('https://www.snypd.store/') === 0), r);
    r = await tap(find, d, { openTab: true });
    h = r.navigated.length === 1 ? handoff(r.navigated[0]) : {};
    check(d + ': open app goes to the hand-off page', h.path === '/open-vinted' && h.url === L && r.opened.length === 0, r);
    r = await tap(find, d, { openFails: true });
    check(d + ': still one SNYPD screen when other sites cannot open', r.all.length === 1 && r.all[0].indexOf('https://www.snypd.store/open-vinted') === 0, r);
  }
  // 20 Dec 2026: a second alert tapped while the hand-off page is still open must load that page fresh with the
  // NEW listing (changing only the hash did not reload it, so the button kept the first listing)
  for (const d of ['iphone', 'ipad']) {
    const L2 = 'https://www.vinted.co.uk/items/7009999999-second-find';
    const a = await tap(find, d, { openTab: true });
    await new Promise(res => setTimeout(res, 5));
    const b = await tap(Object.assign({}, find, { url: L2 }), d, { openTab: true });
    const ua = a.navigated[0] || '', ub = b.navigated[0] || '';
    check(d + ': each tap loads the page with a unique address', ua && ub && ua.split('#')[0] !== ub.split('#')[0], [ua, ub]);
    check(d + ': second tap carries the second listing', handoff(ub).url === L2 && handoff(ub).path === '/open-vinted', ub);
  }

  // every Vinted site the scraper stamps
  for (const tld of ['be', 'fr', 'nl', 'de', 'it', 'es', 'pt', 'at', 'lu', 'ie', 'co.uk', 'com', 'pl', 'cz', 'sk', 'lt',
    'lv', 'ee', 'fi', 'se', 'dk', 'hu', 'ro', 'hr', 'si', 'gr']) {
    const u = 'https://www.vinted.' + tld + '/items/123456789-x';
    const r = await tap(Object.assign({}, find, { url: u }), 'android');
    check('vinted.' + tld + ' listing opens', r.opened[0] === u, r);
  }
  // listing without a slug (the scraper's fallback form)
  let r = await tap(Object.assign({}, find, { url: 'https://www.vinted.be/items/123456789' }), 'android');
  check('listing without slug opens', r.opened[0] === 'https://www.vinted.be/items/123456789', r);

  // summaries open SNYPD
  const quiet = { title: '7 new matches overnight', body: 'Tap to see them.', url: 'https://www.snypd.store/dashboard?src=push&mode=quiet', count: 7 };
  for (const d of ['android', 'iphone', 'desktop']) {
    r = await tap(quiet, d);
    check(d + ': morning summary opens the dashboard with mode=quiet', r.all.length === 1 && r.all[0] === quiet.url, r);
  }
  r = await tap(quiet, 'iphone', { openTab: true });
  check('morning summary navigates the open app', r.navigated[0] === quiet.url && r.opened.length === 0, r);
  const calm = { title: '12 new matches - jordan 1', body: 'Tap to see them.', url: 'https://www.snypd.store/dashboard?src=push&mode=calm&hunt=abc' };
  r = await tap(calm, 'android');
  check('calm summary opens the dashboard', r.all[0] === calm.url, r);

  // alert for 2+ finds (19 Dec 2026, push.py _alert_keep): opens the dashboard with its list, never one listing
  const group = { title: '3 new finds', body: '25.00 EUR - Veste & 2 more', url: 'https://www.snypd.store/dashboard?src=push&alert=AbCd_1234-xyZ', count: 3 };
  for (const d of ['android', 'iphone', 'ipad', 'desktop']) {
    r = await tap(group, d);
    check(d + ': grouped alert opens the dashboard with its list', r.all.length === 1 && r.all[0] === group.url, r);
    r = await tap(group, d, { openTab: true });
    check(d + ': grouped alert navigates the open app to its list', r.navigated[0] === group.url && r.opened.length === 0, r);
  }

  // daily alert limit notice for free accounts (push.py free cap, 11 Dec 2026): opens the plans page
  const cap = { title: 'Daily alert limit reached', body: 'Free sends up to 20 alerts a day. More alerts tomorrow. Paid plans have no daily limit.',
    url: 'https://www.snypd.store/plans?src=push&cap=1' };
  for (const d of ['android', 'iphone', 'desktop']) {
    r = await tap(cap, d);
    check(d + ': limit notice opens the plans page', r.all.length === 1 && r.all[0] === cap.url, r);
  }
  r = await tap(cap, 'iphone', { openTab: true });
  check('limit notice navigates the open app to the plans page', r.navigated[0] === cap.url && r.opened.length === 0, r);

  // anything else never leaves SNYPD
  const D ='https://www.snypd.store/dashboard';
  for (const bad of ['', undefined, '/items/123-relative', 'https://evil.example/items/1-x', 'http://www.vinted.fr/items/1-x',
    'https://www.vinted.fr/member/55', 'https://www.vinted.fr.evil.example/items/1-x', 'javascript:alert(1)',
    'https://user:pw@www.vinted.fr/items/1-x', 'https://www.vinted.fr:8443/items/1-x', 'https://www.vinted.fr/items/1-x/../../member']) {
    r = await tap(Object.assign({}, find, { url: bad }), 'android');
    const u = r.all[0] || '';
    check('not a listing (' + String(bad).slice(0, 40) + ') stays on SNYPD', r.all.length === 1 && u.indexOf('https://www.snypd.store/') === 0, r);
  }
  r = await tap(Object.assign({}, find, { url: '' }), 'android');
  check('no link = dashboard', r.all[0] === D, r);

  console.log('sw tap: ' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error('FAILED:', e); process.exit(1); });
