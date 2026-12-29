/* The country people get suggested first (homeSite in assets/search-contract.js): time zone first, then language.
   Run: node ops/test_home_site.cjs          all checks
        node ops/test_home_site.cjs breaks   deliberate breaks on a copy in memory, each one has to be noticed */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const FILE = path.join(__dirname, '..', 'assets', 'search-contract.js'), SRC = fs.readFileSync(FILE, 'utf8');
const load = src => { const w = {}; vm.runInNewContext(src, { window: w, URL, URLSearchParams, Intl, navigator: { languages: ['en-US'], language: 'en-US' } }); return w.SNYPDSearch; };

/* languages of the device, its time zone, the site we want, why */
const CASES = [
  [['en-US', 'en'], 'Europe/Brussels', 'be', 'English (US) in Belgium: the fault of 29 December 2026'],
  [['en-US'], 'Europe/Paris', 'fr', 'English (US) in France'], [['en-GB'], 'Europe/Berlin', 'de', 'English in Germany'],
  [['en-US'], 'Europe/Amsterdam', 'nl', 'English in the Netherlands'], [['en-US'], 'Europe/London', 'co.uk', 'English (US) in the UK'],
  [['en-US'], 'Europe/Dublin', 'ie', 'English (US) in Ireland'], [['en-IE'], 'Europe/London', 'ie', 'Irish Windows without its own zone'],
  [['en-US'], 'America/New_York', 'com', 'the US stays the US'], [['en-US'], 'America/Indianapolis', 'com', 'a smaller US zone'], [['en-GB'], 'America/Los_Angeles', 'com', 'British English in the US'],
  [['es-US', 'en-US'], 'America/Chicago', 'com', 'Spanish in the US'], [['fr'], 'Europe/Brussels', 'be', 'French in Belgium'], [['nl'], 'Europe/Brussels', 'be', 'Dutch in Belgium'],
  [['nl-BE'], 'Europe/Paris', 'be', 'Belgian Windows that says Paris'], [['fr-BE'], 'Europe/Paris', 'be', 'the same in French'], [['fr-FR'], 'Europe/Paris', 'fr', 'France stays France'],
  [['nl-NL'], 'Europe/Berlin', 'nl', 'Dutch Windows that says Berlin'], [['it-IT'], 'Europe/Berlin', 'it', 'Italian Windows that says Berlin'], [['sv'], 'Europe/Berlin', 'se', 'Swedish Windows that says Berlin'],
  [['cs'], 'Europe/Budapest', 'cz', 'Czech Windows that says Budapest'], [['el'], 'Europe/Bucharest', 'gr', 'Greek Windows that says Bucharest'], [['da'], 'Europe/Paris', 'dk', 'Danish Windows that says Paris'],
  [['en-US', 'nl-NL'], 'Europe/Berlin', 'nl', 'the second language decides when the first does not fit'], [['de'], 'Europe/Vienna', 'at', 'German in Austria'], [['pl'], 'Europe/London', 'co.uk', 'Polish in the UK'],
  [['ro'], 'Europe/Rome', 'it', 'Romanian in Italy'], [['es'], 'Atlantic/Canary', 'es', 'the Canary Islands'], [['uk'], 'Europe/Warsaw', 'pl', 'a language without a Vinted site'],
  [['en-US'], 'UTC', 'com', 'a browser that hides its zone keeps the old answer'], [['fr'], '', 'fr', 'no zone at all'], [['fr-CH'], 'Europe/Zurich', 'fr', 'a country without Vinted: the language'],
  [['ja'], 'Asia/Tokyo', 'co.uk', 'far away, unknown language'], [[], '', 'co.uk', 'nothing known'], [[undefined], undefined, 'co.uk', 'broken values'], [['constructor'], 'constructor', 'co.uk', 'words JavaScript knows itself'],
];
/* the answer before 29 December 2026: the language alone */
const before = l => ({ 'fr-be': 'be', 'nl-be': 'be', 'de-at': 'at', 'en-ie': 'ie', 'en-us': 'com', 'fr-lu': 'lu', 'de-lu': 'lu' })[l] || ({ fr: 'fr', nl: 'nl', de: 'de', it: 'it', es: 'es', pt: 'pt', pl: 'pl', cs: 'cz', sk: 'sk', lt: 'lt', lv: 'lv', et: 'ee', hr: 'hr', sl: 'si', el: 'gr', sv: 'se', da: 'dk', hu: 'hu', ro: 'ro', fi: 'fi' })[l.split('-')[0]] || 'co.uk';
const LANGS = ['en', 'en-us', 'en-gb', 'en-ie', 'fr', 'fr-fr', 'fr-be', 'fr-lu', 'nl', 'nl-be', 'de', 'de-at', 'de-lu', 'it', 'es', 'es-us', 'pt', 'pt-br', 'pl', 'cs', 'sk', 'lt', 'lv', 'et', 'hr', 'sl', 'el', 'sv', 'da', 'hu', 'ro', 'fi', 'uk', 'tr', 'ar'];

function check(src) {
  const bad = []; let good = 0; const say = (n, ok, note) => { if (ok) good++; else bad.push(n + ': ' + note); };
  let S; try { S = load(src); } catch (e) { return { good, bad: ['does not load: ' + e.message] }; }
  for (const [l, z, want, why] of CASES) { let got; try { got = S.homeSite(l, z); } catch (e) { got = 'error ' + e.message; } say(why, got === 'vinted.' + want, 'got ' + got + ', want vinted.' + want); }
  const sites = new Set(S.markets.map(m => m[0])), zones = [...src.matchAll(/'((?:Europe|Africa|Atlantic)\/[A-Za-z_]+)': '([a-z. ]+)'/g)].map(m => [m[1], m[2].split(' ')]);
  say('zones are found', zones.length === 29, String(zones.length));
  for (const [z, list] of zones) {
    let real = true; try { new Intl.DateTimeFormat('en', { timeZone: z }); } catch (e) { real = false; } say(z + ' exists', real, 'not a time zone'); say(z + ' names sites we watch', list.every(s => sites.has('vinted.' + s)), list.join());
    for (const l of LANGS) { const got = S.homeSite([l], z).slice(7), old = before(l); say(l + ' in ' + z, list.includes(old) ? got === old : got === list[0], 'got ' + got + ', the language says ' + old + ', possible ' + list.join()); }
  }
  for (const s of sites) say(s + ' can be suggested by place', s === 'vinted.com' || zones.some(z => z[1].includes(s.slice(7))), 'in no zone');
  for (const l of LANGS) for (const z of ['UTC', 'Asia/Dubai', 'Europe/Kiev', undefined]) { const got = S.homeSite([l], z); say(l + ' with an unknown zone', got === 'vinted.' + before(l), 'got ' + got + ', before ' + before(l)); }
  say('reads the device', /^vinted\./.test(S.here()) && sites.has(S.here()), String(S.here())); return { good, bad };
}
const BREAKS = [
  ['the zone is ignored', "(pick(ZONE, zone) || (USA.test(zone) ? 'com' : ''))", "''"], ['the language is ignored', 'fits[0] || there[0]', 'there[0]'], ['the zone does not decide', 'fits[0] || there[0] || own[0]', 'fits[0] || own[0]'],
  ['only the first language counts', 'fits = own.filter(', 'fits = own.slice(0, 1).filter('], ['the US is not known by place', "(USA.test(zone) ? 'com' : '')", "''"], ['Belgium is not known', "'Europe/Brussels': 'be'", "'Europe/Brussels': 'fr'"],
  ['Belgian Windows in Paris is lost', "'fr be es dk'", "'fr es dk'"], ['unknown zones give nothing', "|| own[0] || 'co.uk'", "|| 'co.uk'"], ['nothing known gives no site', "|| 'co.uk');", '|| undefined);'], ['words of JavaScript are answers', 'Object.prototype.hasOwnProperty.call(map, key) ? map[key]', 'map[key] ? String(map[key])'],
];
if (process.argv[2] === 'breaks') {
  let ok = 0; for (const [n, a, b] of BREAKS) { const k = SRC.split(a).length - 1, r = k === 1 ? check(SRC.replace(a, () => b)) : null, caught = !!r && r.bad.length > 0; if (caught) ok++; console.log((caught ? 'ok   ' : 'FAIL ') + n + (r ? ' -> ' + (r.bad[0] || 'not noticed') : ' -> NOT APPLIED (' + k + ' times)')); }
  console.log(ok + ' of ' + BREAKS.length + ' deliberate breaks caught'); process.exit(ok === BREAKS.length ? 0 : 1);
}
const r = check(SRC); r.bad.slice(0, 12).forEach(x => console.log('FAIL ' + x)); console.log(r.bad.length ? r.bad.length + ' failed, ' + r.good + ' passed' : 'PASS ' + r.good + ' country checks'); process.exit(r.bad.length ? 1 : 0);
