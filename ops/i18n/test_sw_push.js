/* Simulates sw.js's push handler: the notification must always be shown, in French
 * when the stored UI language is fr, in English otherwise, and in English when the
 * language lookup itself fails.   node ops/i18n/test_sw_push.js */
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '..', 'sw.js'), 'utf8');

async function fire(payload, { stored, navLang, cachesBroken }) {
  const listeners = {};
  const shown = [];
  const self = {
    addEventListener: (t, f) => { listeners[t] = f; },
    skipWaiting() {}, clients: { claim() {}, matchAll: async () => [], openWindow: async () => {} },
    registration: { showNotification: async (title, opts) => { shown.push({ title, body: opts.body }); } },
    navigator: { language: navLang },
    location: { origin: 'https://www.snypd.store' },
  };
  const caches = cachesBroken ? { open: async () => { throw new Error('no caches'); } } : {
    open: async () => ({ match: async () => (stored ? { text: async () => stored } : undefined) }),
  };
  new Function('self', 'caches', src)(self, caches);
  let p;
  listeners.push({ data: { json: () => payload, text: () => JSON.stringify(payload) }, waitUntil: (x) => { p = x; } });
  await p;
  return shown;
}

(async () => {
  const two = { title: '2 new finds', body: '45.0 EUR — Nike Air (Nike · M) & 1 more' };
  const one = { title: 'New find', body: 'New listing' };
  const cases = [
    [two, { stored: 'fr' }, '2 nouvelles trouvailles', '45.0 EUR — Nike Air (Nike · M) et 1 de plus'],
    [one, { stored: 'fr' }, 'Nouvelle trouvaille', 'Nouvelle annonce'],
    [two, { stored: 'en', navLang: 'fr-FR' }, '2 new finds', two.body],
    [two, { navLang: 'fr-BE' }, '2 nouvelles trouvailles', '45.0 EUR — Nike Air (Nike · M) et 1 de plus'],
    [two, { navLang: 'en-GB' }, '2 new finds', two.body],
    [two, { cachesBroken: true, navLang: 'en-US' }, '2 new finds', two.body],
    [{}, { stored: 'fr' }, 'SNYPD', 'Une nouvelle annonce correspond à ta recherche.'],
    // Calm summary (push.py _build_calm_payload); the hunt name is the user's own text.
    [{ title: '12 new matches - jordan 1', body: 'From 45.0 EUR. Tap to see them.' }, { stored: 'fr' },
      '12 nouvelles annonces - jordan 1', 'Dès 45.0 EUR. Touche pour les voir.'],
    [{ title: '1 new match - New listing hunt', body: 'Tap to see them.' }, { stored: 'fr' },
      '1 nouvelle annonce - New listing hunt', 'Touche pour les voir.'],
    [{ title: '7 new matches overnight', body: 'From 12.5 EUR. Tap to see them.' }, { stored: 'fr' },
      '7 nouvelles annonces cette nuit', 'D\u00e8s 12.5 EUR. Touche pour les voir.'],
    [{ title: '1 new match overnight', body: 'Tap to see them.' }, { stored: 'fr' },
      '1 nouvelle annonce cette nuit', 'Touche pour les voir.'],
    [{ title: '12 new matches - jordan 1', body: 'From 45.0 EUR. Tap to see them.' }, { stored: 'en' },
      '12 new matches - jordan 1', 'From 45.0 EUR. Tap to see them.'],
    // Flood offer (push.py _build_flood_payload, 20 Nov 2026).
    [{ title: 'One of your searches is very busy', body: '34 alerts in the last hour. Tap to get fewer: Calm or only the cheap ones.' }, { stored: 'fr' },
      'Une de tes recherches est très active', '34 alertes en une heure. Touche pour en recevoir moins : Calme ou seulement les moins chères.'],
    [{ title: 'One of your searches is very busy', body: '34 alerts in the last hour. Tap to get fewer: Calm or only the cheap ones.' }, { stored: 'en' },
      'One of your searches is very busy', '34 alerts in the last hour. Tap to get fewer: Calm or only the cheap ones.'],
    // Daily alert limit for free accounts (push.py free cap notice, 11 Dec 2026).
    [{ title: 'Daily alert limit reached', body: 'Free sends up to 20 alerts a day. More alerts tomorrow. Paid plans have no daily limit.' }, { stored: 'fr' },
      'Limite quotidienne d\u2019alertes atteinte', 'Free envoie jusqu\u2019\u00e0 20 alertes par jour. Nouvelles alertes demain. Les plans payants n\u2019ont pas de limite quotidienne.'],
    [{ title: 'Daily alert limit reached', body: 'Free sends up to 5 alerts a day. More alerts tomorrow. Paid plans have no daily limit.' }, { navLang: 'fr-BE' },
      'Limite quotidienne d\u2019alertes atteinte', 'Free envoie jusqu\u2019\u00e0 5 alertes par jour. Nouvelles alertes demain. Les plans payants n\u2019ont pas de limite quotidienne.'],
    [{ title: 'Daily alert limit reached', body: 'Free sends up to 20 alerts a day. More alerts tomorrow. Paid plans have no daily limit.' }, { stored: 'en' },
      'Daily alert limit reached', 'Free sends up to 20 alerts a day. More alerts tomorrow. Paid plans have no daily limit.'],
    [{ title: 'Daily alert limit reached', body: 'Free sends up to 20 alerts a day. More alerts tomorrow. Paid plans have no daily limit.' }, { cachesBroken: true, navLang: 'en-US' },
      'Daily alert limit reached', 'Free sends up to 20 alerts a day. More alerts tomorrow. Paid plans have no daily limit.'],
    // Price check (push.py "rank", Session 66): worded in the user's language, only for 50-100 integers.
    [Object.assign({ rank: 82 }, two), { stored: 'en' }, '2 new finds', "Cheaper than 82% of this week's finds \u00b7 " + two.body],
    [Object.assign({ rank: 82 }, two), { stored: 'fr' }, '2 nouvelles trouvailles',
      'Moins cher que 82\u00a0% des trouvailles de la semaine \u00b7 45.0 EUR \u2014 Nike Air (Nike \u00b7 M) et 1 de plus'],
    [Object.assign({ rank: 40 }, two), { stored: 'en' }, '2 new finds', two.body],
    [Object.assign({ rank: '82' }, two), { stored: 'en' }, '2 new finds', two.body],
    [Object.assign({ rank: 101 }, two), { stored: 'en' }, '2 new finds', two.body],
    [Object.assign({ rank: 90 }, one), { cachesBroken: true, navLang: 'en-US' }, 'New find', "Cheaper than 90% of this week's finds \u00b7 New listing"],
    // Euro verdict (push.py "under"/"cur", 15 Nov 2026): whole units under the hunt's usual price; needs rank >= 50.
    [Object.assign({ rank: 82, under: 600, usual: 2000, cur: 'EUR' }, two), { stored: 'en' }, '2 new finds',
      "6 EUR under this hunt's usual price \u00b7 " + two.body],
    [Object.assign({ rank: 82, under: 600, usual: 2000, cur: 'EUR' }, two), { stored: 'fr' }, '2 nouvelles trouvailles',
      '6 EUR sous le prix habituel de cette recherche \u00b7 45.0 EUR \u2014 Nike Air (Nike \u00b7 M) et 1 de plus'],
    [Object.assign({ rank: 82, under: 650, cur: 'gbp' }, two), { stored: 'en' }, '2 new finds',
      "6 GBP under this hunt's usual price \u00b7 " + two.body],
    [Object.assign({ rank: 82, under: 600 }, two), { stored: 'en' }, '2 new finds',
      "6 EUR under this hunt's usual price \u00b7 " + two.body],
    [Object.assign({ rank: 82, under: 600, cur: '<b>x' }, two), { stored: 'en' }, '2 new finds',
      "6 EUR under this hunt's usual price \u00b7 " + two.body],
    [Object.assign({ rank: 82, under: 99, cur: 'EUR' }, two), { stored: 'en' }, '2 new finds',
      "Cheaper than 82% of this week's finds \u00b7 " + two.body],
    [Object.assign({ rank: 82, under: '600', cur: 'EUR' }, two), { stored: 'en' }, '2 new finds',
      "Cheaper than 82% of this week's finds \u00b7 " + two.body],
    [Object.assign({ under: 600, cur: 'EUR' }, two), { stored: 'en' }, '2 new finds', two.body],
    [Object.assign({ rank: 40, under: 600, cur: 'EUR' }, two), { stored: 'en' }, '2 new finds', two.body],
  ];
  let bad = 0;
  for (const [payload, env, wantT, wantB] of cases) {
    const shown = await fire(payload, env);
    const ok = shown.length === 1 && shown[0].title === wantT && shown[0].body === wantB;
    if (!ok) { bad++; console.log('FAIL', JSON.stringify(env), JSON.stringify(shown)); }
  }
  console.log(bad ? bad + ' failure(s)' : 'all ' + cases.length + ' push cases pass (always exactly one notification)');
  process.exit(bad ? 1 : 0);
})();
