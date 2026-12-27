/* The French of the new dashboard (assets/next/fr.js on top of assets/i18n.js): whole sentences as they appear on screen.
 *   node ops/i18n/test_i18n_next.js
 * Exit code 1 on any mismatch. "~" in the expected text is the no-break space. */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..', 'assets');
const more = fs.readFileSync(path.join(root, 'next', 'fr.js'), 'utf8'), src = fs.readFileSync(path.join(root, 'i18n.js'), 'utf8');
const store = { snypd_ui_lang: 'fr' }, html = { attrs: { 'data-i18n-app': '' }, hasAttribute: k => k in html.attrs, getAttribute: k => html.attrs[k] || null, setAttribute: (k, v) => { html.attrs[k] = v; } };
const g = {
  document: { documentElement: html, readyState: 'complete', querySelectorAll: () => [], addEventListener() {}, head: { appendChild() {} }, createElement: () => ({}) }, location: { search: '', href: 'http://x/dashboard-next' },
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } }, navigator: { languages: ['fr-FR'], language: 'fr-FR' }, MutationObserver: function () { this.observe = () => {}; }, URLSearchParams, URL, Promise, confirm: () => true, alert: () => {}
};
g.window = g; new Function(...Object.keys(g), more)(...Object.values(g)); g.SNYPD_I18N_MORE = g.window.SNYPD_I18N_MORE; new Function(...Object.keys(g), src)(...Object.values(g));
const t = g.window.SNYPD_I18N.t;
const cases = [
  ['Finds', 'Trouvailles'], ['fresh finds', 'trouvailles fraîches'], ['1 search running', '1 recherche active'], ['2 searches, checked 14 s ago', '2 recherches, vérifiées il y a 14 s'],
  ['€8 under usual', '8~€ sous le prix habituel'], ['€12.50 over usual', '12,50~€ au-dessus du prix habituel'], ['was €95', 'avant 95~€'], ['3 new since you last looked', '3 nouvelles depuis ta dernière visite'],
  ['We keep checking. The next find lands here and in your alerts. The last one came 12 min ago.', 'On continue de vérifier. La prochaine trouvaille arrive ici et dans tes alertes. La dernière est arrivée il y a 12 min.'],
  ['Cheaper than 90% of 40 finds of this search in the last 7 days, in the same condition.', 'Moins cher que 90~% des 40 trouvailles de cette recherche ces 7 derniers jours, dans le même état.'],
  ['1,240 new listings came in since then, while your search was paused. We now check only while this page is open. From €5.99 a month we check day and night.', '1~240 nouvelles annonces sont arrivées depuis, pendant que ta recherche était en pause. On vérifie maintenant seulement quand cette page est ouverte. Dès 5,99~€ par mois, on vérifie jour et nuit.'],
  ['Your search found 12 so far. Keep it running after that for €5.99 a month, or €3.99 once for 30 days.', 'Ta recherche a trouvé 12 annonces jusqu’ici. Garde-la active ensuite pour 5,99~€ par mois, ou 3,99~€ une fois pour 30 jours.'],
  ['Keep it running after that for €5.99 a month, or €3.99 once for 30 days.', 'Garde-la active ensuite pour 5,99~€ par mois, ou 3,99~€ une fois pour 30 jours.'],
  ['A max price of €25 keeps the cheapest 26%, about 624 a day. 9 others who hunt', 'Un prix max de 25~€ garde les 26~% les moins chers, environ 624 par jour. 9 autres qui cherchent'],
  ['Belgium, any price', 'Belgique, tous les prix'], ['France, up to €40, 2 filters', 'France, jusqu’à 40~€, 2 filtres'], ['United Kingdom, £10 to £60', 'Royaume-Uni, 10~£ à 60~£'], ['Poland, from 50 zł, 1 filter', 'Pologne, dès 50 zł, 1 filtre'],
  ['Alerts for Off-White: Calm, every 30 minutes', 'Alertes de Off-White~: calme, toutes les 30 minutes'], ['Every line is a find from the last 30 minutes. Taller is cheaper, bright ones send an alert.', 'Chaque ligne est une trouvaille des 30 dernières minutes. Plus haute = moins chère, les claires envoient une alerte.'],
  ['Pro watches 5 searches for €24.99 a month. Or delete one below.', 'Pro surveille 5 recherches pour 24,99~€ par mois. Ou supprimes-en une ci-dessous.'],
  ['Its brand and size filters are kept.', 'Filtres gardés~: marque et taille.'], ['Its brand, size and condition filters are kept.', 'Filtres gardés~: marque, taille et état.'],
  ['From a Vinted link, with its brand filter. Want other filters? Paste a new link in the words field.', 'Depuis un lien Vinted, filtres gardés~: marque. D’autres filtres~? Colle un nouveau lien dans le champ des mots.'],
  ['We cannot read the "not_known" filter in this link yet. Remove that filter on Vinted and copy the link again.', 'On ne sait pas lire le filtre «~not_known~» de ce lien. Retire ce filtre sur Vinted et copie à nouveau le lien.'],
  ['This is not a Vinted link. Run the search on Vinted and copy the address of the results page. Paste a new link in the words field.', 'Ce n’est pas un lien Vinted. Fais la recherche sur Vinted et copie l’adresse de la page de résultats. Colle un nouveau lien dans le champ des mots.'],
  ['2,528 listings from 2,281 sellers in the 14 days to 7 décembre. Half of them ask €20 to €60.', '2~528 annonces de 2~281 vendeurs sur les 14 jours jusqu’au 7 décembre. La moitié demande entre 20~€ et 60~€.'],
  ['120 new finds of your search this week, 8% cheaper than last week. Half of them ask €20 to €60.', '120 nouvelles trouvailles de ta recherche cette semaine, 8~% moins cher que la semaine passée. La moitié demande entre 20~€ et 60~€.'],
  [', very good: usually', ', très bon état~: d’habitude'], [': usually', '~: d’habitude'], ['Cheaper than 7 in 10 sellers', 'Moins cher que 7 vendeurs sur 10'], ['€10 under usual, a good price', '10~€ sous le prix habituel, un bon prix'], ['Alert me under €25', 'M’alerter sous 25~€'],
  ['Every line is about 40 listings, spread the way their prices are. Asking prices, not sold prices. From vinted.be.', 'Chaque ligne représente environ 40 annonces, réparties comme leurs prix. Prix demandés, pas les prix réellement payés. De vinted.be.'],
  ['You paid €270 for them. €30 profit on what you sold.', 'Tu as payé 270~€. 30~€ de bénéfice sur tes ventes.'], ['3 items for €120. Sellers usually ask €180 for them. €30 profit on what you sold.', '3 articles pour 120~€. Les vendeurs demandent d’habitude 180~€. 30~€ de bénéfice sur tes ventes.'],
  ['On 1 sold item, before fees and postage.', 'Sur 1 article vendu, avant frais et envoi.'], ['On 2 of 3 sold items, after the costs you filled in.', 'Sur 2 des 3 articles vendus, après les frais que tu as indiqués.'], ['Sold for €8 less than you paid', 'Vendu 8~€ de moins que payé'], ['With you for 61 days', 'Chez toi depuis 61 jours'],
  ['We found 1,240 items for you since 19 décembre. You bought 2 for €290, €15 under the usual price.', 'On a trouvé 1~240 articles pour toi depuis le 19 décembre. Tu en as acheté 2 pour 290~€, 15~€ sous le prix habituel.'], ['You bought 2 for €290.', 'Tu en as acheté 2 pour 290~€.'],
  ['Every bright line is one item you bought. Green is sold. Lines from the side were bought earlier.', 'Chaque ligne claire est un article acheté. Vert = vendu. Les lignes venues du côté ont été achetées avant.'],
  ['Your streak began on lundi 21 décembre. jeudi 24 décembre is forgiven: one missed day a week is fine. Your longest is 9 days.', 'Ta série a commencé le lundi 21 décembre. Le jeudi 24 décembre est pardonné~: un jour manqué par semaine, ça va. Ta plus longue série~: 9 jours.'],
  ['12 finds, bought 1 item for €40, sold 2 items for €90. You did not look in', '12 trouvailles, 1 article acheté pour 40~€, 2 articles vendus pour 90~€. Tu n’es pas passé'],
  ['Finds reach you in 2 places', 'Tes trouvailles arrivent à 2 endroits'], ['2 other computers', '2 autres ordinateurs'], ['€3.99 once, runs until 5 janvier', '3,99~€ une fois, jusqu’au 5 janvier'], ['€24.99 a month, ends on 7 décembre', '24,99~€ par mois, se termine le 7 décembre'],
  ['2 days left. After that we check only while this page is open.', 'Encore 2 jours. Ensuite, on vérifie seulement quand cette page est ouverte.'], ['62 of your 1,422 finds in the last 7 days came between 23:00 and 08:00.', '62 de tes 1~422 trouvailles des 7 derniers jours sont arrivées entre 23:00 et 08:00.'],
  ['Off. Finds do not reach this phone.', 'Désactivé. Rien n’arrive sur ce téléphone.'], ['Deleted Off-White', 'Recherche supprimée~: Off-White'], ['Watching nike dunk low', 'Surveillance lancée~: nike dunk low'], ['Watching', 'Veille active'], ['We found 1 item for you since 19 décembre. You bought 1 for €12.', 'On a trouvé 1 article pour toi depuis le 19 décembre. Tu en as acheté 1 pour 12~€.'], ['€52 \u2192 €59', '52~€ \u2192 59~€'], ['1,240', '1~240']
];
let bad = 0;
for (const [en, want] of cases) { const got = t(en), w = want.replace(/~/g, '\u00a0'); if (got !== w) { bad++; console.log('FAIL', JSON.stringify(en), '\n  got ', JSON.stringify(got), '\n  want', JSON.stringify(w)); } if (t(got) !== got) { bad++; console.log('CHANGED TWICE', JSON.stringify(got), '->', JSON.stringify(t(got))); } }
const F = g.SNYPD_I18N_MORE.fr, all = Object.values(F.texts).concat(F.patterns.map(p => p[1])).join('\n').toLowerCase();
for (const w of [/instantan/, /temps réel/, /le plus rapide/, /(^|[^a-zà-ÿ])sûr/, /autorisé par vinted/, /prix de vente/, /se vend à/, /~/]) if (w.test(all)) { bad++; console.log('BANNED WORD in French text:', w); }
/* a plain space before ? ! : ; would let the mark fall on the next line */
for (const v of Object.values(F.texts).concat(F.patterns.map(p => p[1]))) if (/[^\s\d] [?!;»]| : |« /.test(v)) { bad++; console.log('PLAIN SPACE before a mark:', v); }
console.log(bad ? bad + ' problem(s)' : 'all ' + cases.length + ' sentences right, no banned words'); process.exit(bad ? 1 : 0);
