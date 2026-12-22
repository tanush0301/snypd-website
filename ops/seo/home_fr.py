# -*- coding: utf-8 -*-
"""French wording of the homepage. Read by ops/seo/gen_home_lang.py, which copies index.html to fr/index.html
and replaces every text piece. Keys are the English text exactly as it stands in index.html (entities included).
A text piece with letters that is neither here nor in KEEP stops the build, so new English text can never
reach the French page unnoticed. NB = no-break space before ? ! : ; as French typography wants."""
NB = '&nbsp;'
LANG = 'fr'
PATH = '/fr'
OUT = 'fr/index.html'
OG_LOCALE = 'fr_FR'
ASOF = 'Au %s %s %s'
MONTHS = ['janv.', 'f&eacute;vr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'ao&ucirc;t', 'sept.', 'oct.', 'nov.', 'd&eacute;c.']

TITLE = 'SNYPD - Bot Vinted et alertes pour les nouvelles annonces'
DESCRIPTION = 'Reçois une alerte push quand une nouvelle annonce Vinted correspond à ta recherche, environ toutes les 30 secondes à une minute. Sans connexion Vinted. Gratuit.'
OG_ALT = 'SNYPD - bot et monitor Vinted, alertes pour les nouvelles annonces'
LD = {
    'SNYPD is a Vinted monitor from Belgium that checks your Vinted searches about every 30 seconds to a minute and sends a push alert when a new matching listing appears; it never logs in to your Vinted account and never buys for you.':
        'SNYPD est un monitor Vinted belge qui vérifie tes recherches Vinted environ toutes les 30 secondes à une minute et envoie une alerte push quand une nouvelle annonce correspond ; il ne se connecte jamais à ton compte Vinted et n’achète jamais à ta place.',
    'Vinted alert bot and monitor for resellers: watches your saved Vinted searches and alerts you when a new matching listing appears. It never logs in to your Vinted account and never buys for you.':
        'Bot d’alertes et monitor Vinted pour les revendeurs : il surveille tes recherches Vinted et te prévient quand une nouvelle annonce correspond. Il ne se connecte jamais à ton compte Vinted et n’achète jamais à ta place.',
    '"inLanguage": "en"': '"inLanguage": "fr"',
    '"name": "Hunt Pass"': '"name": "Pass 30 jours"',
}

# English href -> French href (only pages that exist in French; the rest keep their English address)
LINKS = {
    '/': '/fr',
    '/faq': '/fr/faq',
    '/support': '/fr/support',
    '/vinted-bot': '/fr/bot-vinted',
    '/vinted-monitor': '/fr/monitor-vinted',
    '/vinted-saved-search-alerts': '/fr/alertes-recherche-vinted',
    '/vinted-notifications-not-working': '/fr/notification-vinted-ne-fonctionne-pas',
    '/vinted-saved-searches': '/fr/recherches-enregistrees-vinted',
    '/vinted-price-drop-notifications': '/fr/vinted-notification-baisse-de-prix',
    '/vinted-bot-comparison': '/fr/comparatif-bot-vinted',
    '/vinted-price-guide': '/fr/guide-prix-vinted',
    '/vinted-price-guide/nike-dunk-low': '/fr/guide-prix-vinted/nike-dunk-low',
    '/vinted-price-checker': '/fr/estimer-prix-vinted',
    '/vinted-sold-items': '/fr/vinted-voir-articles-vendus',
    '/vinted-market-report': '/fr/rapport-marche-vinted',
    '/vinted-market-report/november-2026': '/fr/rapport-marche-vinted/novembre-2026',
    '/vinted-fees': '/fr/frais-vinted',
}

ATTRS = {
    'e.g. jordan 1 travis scott': 'ex. jordan 1 travis scott',
    'Max price': 'Prix max',
    'Maximum price (optional)': 'Prix maximum (facultatif)',
    'A SNYPD feed card: Polo Ralph Lauren cable knit jumper, 12 euros, cheaper than 82% of this hunt\'s finds this week':
        'Une carte du fil SNYPD' + NB + ': pull torsad&eacute; Polo Ralph Lauren, 12 euros, moins cher que 82' + NB + '% des trouvailles de cette recherche cette semaine',
    'Play the 14 second video': 'Lire la vid&eacute;o de 14 secondes',
    'Palace hoodie: typical asking price per day from 15 Oct 2026 to 24 Nov 2026, with the normal range and the number of listings':
        'Palace hoodie' + NB + ': prix demand&eacute; typique par jour du 15 oct. 2026 au 24 nov. 2026, avec la fourchette normale et le nombre d&rsquo;annonces',
    'Legal': 'Mentions l&eacute;gales',
    'Menu': 'Menu',
    'SNYPD': 'SNYPD',
}

# exact script text -> French script text; each must occur at least once
JS = [
    ("btn.textContent = 'PAUSE MOTION';", "btn.textContent = 'ARR\\u00caTER L\\u2019ANIMATION';"),
    ("paused ? 'PLAY MOTION' : 'PAUSE MOTION'", "paused ? 'RELANCER L\\u2019ANIMATION' : 'ARR\\u00caTER L\\u2019ANIMATION'"),
    ("'&#8635; REPLAY'", "'&#8635; REVOIR'"),
    ("'e.g. nike dunk'", "'ex. nike dunk'"),
    ("return '€' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + (p[1] ? '.' + p[1] : '');",
     "return p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u202f') + (p[1] ? ',' + p[1] : '') + '\\u00a0€';"),
    ("['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']",
     "['janvier', 'f\\u00e9vrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'ao\\u00fbt', 'septembre', 'octobre', 'novembre', 'd\\u00e9cembre']"),
    ("return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' to ' + Number(b[2])",
     "return 'du ' + Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' au ' + Number(b[2])"),
    ("String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + ' listings · vinted.be'",
     "String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u202f') + ' annonces · vinted.be'"),
    ("it.name.en", "(it.name.fr || it.name.en)"),
    ("a.name.en < b.name.en", "(a.name.fr || a.name.en) < (b.name.fr || b.name.en)"),
    ("byId[id].name.en", "(byId[id].name.fr || byId[id].name.en)"),
    ("it.url.en", "(it.url.fr || it.url.en)"),
    ("{ sneakers: 'Sneakers', clothing: 'Clothing', accessories: 'Bags, watches, jewellery' }",
     "{ sneakers: 'Sneakers', clothing: 'V\\u00eatements', accessories: 'Sacs, montres, bijoux' }"),
    ("'This demo covers ' + items.length + ' items of the free price guide.'",
     "'Cette d\\u00e9mo couvre les ' + items.length + ' articles du guide des prix gratuit.'"),
    ("open ? 'CLOSE' : 'MENU'", "open ? 'FERMER' : 'MENU'"),
    ("['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']",
     "['janv.', 'f\\u00e9vr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'ao\\u00fbt', 'sept.', 'oct.', 'nov.', 'd\\u00e9c.']"),
    ("function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }",
     "function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u202f'); }"),
    ("'As of ' + when.getUTCDate()", "'Au ' + when.getUTCDate()"),
]

# text pieces that stay as they are (names, sites, product words)
KEEP = {
    'SNYPD', 'DISCORD', 'Discord', 'MENU', 'SOLO', 'KICKSTART', 'PRO', 'ELITE', 'FAQ', 'Cookies', 'Sneakers',
    'polo ralph lauren knit', 'Nike Dunk Low', 'The North Face 1996 Nuptse', 'Stussy T-shirt', 'New Balance 990',
    'Palace hoodie', 'Vinted bot (NL)', 'Vinted Bot (DE)', 'Bot Vinted (IT)', 'Bot de Vinted (ES)', 'Bot Vinted (PL)',
    'Vinted bot (SV)', 'Carhartt Detroit jacket',
}

T = {
    'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': TITLE,
    'HOW IT WORKS': 'COMMENT &Ccedil;A MARCHE',
    'PRICING': 'TARIFS',
    'PRICE GUIDE': 'GUIDE DES PRIX',
    'COMPARE': 'COMPARATIF',
    'LOG IN': 'SE CONNECTER',
    # short on purpose: the long form pushed the phone navigation bar past the screen edge (375 and 390 px)
    'START FREE': 'ESSAI GRATUIT',
    # shown under 340 px only; "COMMENCER" ran 6 px past the edge of a 320 px screen
    'START': 'ESSAI',
    'YOU&rsquo;RE NOT SLOW. YOU&rsquo;RE OUTNUMBERED.': 'TU N&rsquo;ES PAS LENT. ILS SONT PLUS NOMBREUX.',
    'New Vinted listings,': 'Les nouvelles annonces Vinted,',
    'sent to you.': 'envoy&eacute;es chez toi.',
    'New: your search starts in seconds, on every paid plan and during your free trial.':
        'Nouveau&nbsp;: ta recherche d&eacute;marre en quelques secondes, avec chaque abonnement payant et pendant ton essai gratuit.',
    '50% off your first month with FAST50, until 5 January':
        '-50&nbsp;% sur ton premier mois avec FAST50, jusqu&rsquo;au 5 janvier',
    'SNYPD checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'SNYPD v&eacute;rifie tes recherches Vinted environ toutes les 30 secondes &agrave; une minute. Les recherches actives re&ccedil;oivent une note de prix.',
    'Checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'V&eacute;rifie tes recherches Vinted environ toutes les 30 secondes &agrave; une minute. Les recherches actives re&ccedil;oivent une note de prix.',
    'SNYPD &middot; now': 'SNYPD &middot; maintenant',
    'SAMPLE': 'EXEMPLE',
    'New find': 'Nouvelle trouvaille',
    'Jordan 1 Low Travis Scott &mdash;': 'Jordan 1 Low Travis Scott &mdash;',
    "Cheaper than 76% of this week's finds": 'Moins cher que 76' + NB + '% des trouvailles de la semaine',
    'WHAT ARE YOU HUNTING?': 'QUE CHERCHES-TU' + NB + '?',
    'WATCH IT FOR ME': 'SURVEILLE POUR MOI',
    'WATCH IT': 'SURVEILLER',
    'CONTINUE WITH GOOGLE': 'CONTINUER AVEC GOOGLE',
    'accounts &middot;': 'comptes &middot;',
    'purchases logged by users': 'achats not&eacute;s par les utilisateurs',
    '(27 Nov 2026)': '(27 nov. 2026)',
    'Free for 3 days: your first search runs 24/7 with alerts. No card.':
        'Gratuit pendant 3 jours' + NB + ': ta premi&egrave;re recherche tourne 24h/24 avec alertes. Sans carte.',
    'Then from &euro;3.99. No Vinted password needed.': 'Ensuite d&egrave;s 3,99' + NB + '&euro;. Aucun mot de passe Vinted demand&eacute;.',
    '14 SECONDS &middot; NO SOUND': '14 SECONDES &middot; SANS SON',
    '&#9654; PLAY': '&#9654; LIRE',
    'A new find lands in your feed': 'Une nouvelle trouvaille arrive dans ton fil',
    'Rated against this week&rsquo;s finds': 'Not&eacute;e par rapport aux trouvailles de la semaine',
    'You buy on Vinted yourself': 'Tu ach&egrave;tes toi-m&ecirc;me sur Vinted',
    'Built by a Belgian sneaker reseller:': 'Cr&eacute;&eacute; par un revendeur de sneakers belge' + NB + ':',
    '150+ sales, 3.8k Instagram followers. Made in the open with resellers on':
        'plus de 150 ventes, 3,8' + NB + 'k abonn&eacute;s Instagram. Construit ouvertement avec des revendeurs sur',
    'accounts': 'comptes',
    'purchases logged by users with &ldquo;I bought it&rdquo;': 'achats not&eacute;s par les utilisateurs avec &laquo;' + NB + 'Je l&rsquo;ai achet&eacute;' + NB + '&raquo;',
    'between checks (measured median)': 'entre deux v&eacute;rifications (m&eacute;diane mesur&eacute;e)',
    "listings matched to users' searches": 'annonces correspondant aux recherches des utilisateurs',
    'Vinted logins: public listings only': 'connexion &agrave; Vinted' + NB + ': annonces publiques uniquement',
    '&ldquo;The whole sniper is working great&rdquo;': '&laquo;' + NB + 'Tout le sniper fonctionne tr&egrave;s bien' + NB + '&raquo;',
    'Pro customer &middot; on Discord, 8 Nov 2026': 'Client Pro &middot; sur Discord, 8 nov. 2026 &middot; traduit de l&rsquo;anglais',
    '&ldquo;Your website is genuinely impressive for a tool that&rsquo;s only been around for a month.&rdquo;':
        '&laquo;' + NB + 'Votre site est vraiment impressionnant pour un outil qui n&rsquo;existe que depuis un mois.' + NB + '&raquo;',
    'Reseller, used the free trial &middot; on Discord, 14 Nov 2026': 'Revendeur, a utilis&eacute; l&rsquo;essai gratuit &middot; sur Discord, 14 nov. 2026 &middot; traduit de l&rsquo;anglais',
    '&ldquo;Getting into an item&rsquo;s listing takes just one click, which makes the whole experience really smooth and efficient.&rdquo;':
        '&laquo;' + NB + 'On arrive sur l&rsquo;annonce d&rsquo;un article en un seul clic, ce qui rend l&rsquo;ensemble vraiment fluide et efficace.' + NB + '&raquo;',
    'Alerts where you want them': 'Les alertes l&agrave; o&ugrave; tu les veux',
    'Push on your phone or computer, or in your own private Discord thread. Discord alerts come with every paid plan, the Hunt Pass and a running trial.':
        'En push sur ton t&eacute;l&eacute;phone ou ton ordinateur, ou dans ton fil Discord priv&eacute;. Les alertes Discord sont comprises dans chaque plan payant, le Pass 30 jours et un essai en cours.',
    'Every Vinted site in Europe and the US': 'Tous les sites Vinted d&rsquo;Europe et des &Eacute;tats-Unis',
    '26 sites, from vinted.fr and vinted.co.uk to vinted.com. Paste a search link from yours.':
        '26 sites, de vinted.fr et vinted.co.uk &agrave; vinted.com. Colle un lien de recherche du tien.',
    'Phone and computer': 'T&eacute;l&eacute;phone et ordinateur',
    'A web app for iPhone, Android, Windows and Mac. Nothing to download from a store.':
        'Une application web pour iPhone, Android, Windows et Mac. Rien &agrave; t&eacute;l&eacute;charger sur un store.',
    'Three steps. Then your phone does the watching.': 'Trois &eacute;tapes. Ensuite ton t&eacute;l&eacute;phone surveille pour toi.',
    'Set it up once. This is what each step looks like.': 'Tu r&egrave;gles une fois. Voici &agrave; quoi ressemble chaque &eacute;tape.',
    'Max &euro;25': 'Max 25' + NB + '&euro;',
    'Say what you want': 'Dis ce que tu cherches',
    'A few words and a max price, or a Vinted search link.': 'Quelques mots et un prix max, ou un lien de recherche Vinted.',
    'checked &middot; nothing new': 'v&eacute;rifi&eacute; &middot; rien de nouveau',
    'checked &middot; 1 new find': 'v&eacute;rifi&eacute; &middot; 1 nouvelle trouvaille',
    'SNYPD checks Vinted': 'SNYPD v&eacute;rifie Vinted',
    'About every 30 seconds to a minute, around the clock.': 'Environ toutes les 30 secondes &agrave; une minute, jour et nuit.',
    'Polo Ralph Lauren cable knit &mdash;': 'Pull torsad&eacute; Polo Ralph Lauren &mdash;',
    'Cheaper than 82% of this week&rsquo;s finds': 'Moins cher que 82' + NB + '% des trouvailles de la semaine',
    'Open on Vinted &rarr;': 'Ouvrir sur Vinted &rarr;',
    'You get the alert': 'Tu re&ccedil;ois l&rsquo;alerte',
    'You buy on Vinted. SNYPD never buys or messages for you.': 'Tu ach&egrave;tes sur Vinted. SNYPD n&rsquo;ach&egrave;te jamais et n&rsquo;envoie aucun message &agrave; ta place.',
    'START FREE &middot; NO CARD': 'COMMENCER GRATUITEMENT &middot; SANS CARTE',
    'Pick how long you need it.': 'Choisis pour combien de temps.',
    'ONE ITEM &middot; NO SUBSCRIPTION': 'UN ARTICLE &middot; SANS ABONNEMENT',
    'HUNT PASS': 'PASS 30 JOURS',
    'once': 'en une fois',
    '1 search &middot; 24/7 for 30 days &middot; paid once, no subscription': '1 recherche &middot; 24h/24 pendant 30 jours &middot; pay&eacute; une fois, sans abonnement',
    'GET HUNT PASS': 'PRENDRE LE PASS',
    'ONE SEARCH, ALWAYS ON': 'UNE RECHERCHE, TOUJOURS ACTIVE',
    '/ mo': '/ mois',
    '1 search &middot; runs 24/7, even with your dashboard closed': '1 recherche &middot; tourne 24h/24, m&ecirc;me tableau de bord ferm&eacute;',
    'START SOLO': 'CHOISIR SOLO',
    'TWO SEARCHES': 'DEUX RECHERCHES',
    '2 searches &middot; runs 24/7, even with your dashboard closed': '2 recherches &middot; tournent 24h/24, m&ecirc;me tableau de bord ferm&eacute;',
    'START KICKSTART': 'CHOISIR KICKSTART',
    'FOR RESELLERS &middot; MOST COMPLETE': 'POUR LES REVENDEURS &middot; LE PLUS COMPLET',
    '/ mo &middot; VAT incl.': '/ mois &middot; TVA incl.',
    '5 active Vinted searches': '5 recherches Vinted actives',
    ', running 24/7': ', qui tournent 24h/24',
    'Price rating and &ldquo;only the cheap ones&rdquo; alerts': 'Note de prix et alertes &laquo;' + NB + 'seulement les moins chers' + NB + '&raquo;',
    "Check a price, What's moving, weekly report": 'V&eacute;rifier un prix, Ce qui bouge, rapport hebdomadaire',
    'START PRO': 'CHOISIR PRO',
    'HEAVY RESELLING': 'REVENTE INTENSIVE',
    'Everything in Pro + 10 searches': 'Tout Pro + 10 recherches',
    'START ELITE': 'CHOISIR ELITE',
    'Not sure yet?': 'Pas encore s&ucirc;r' + NB + '?',
    '1 search &middot; 24/7 for 3 days, then while your dashboard is open &middot; free Discord':
        '1 recherche &middot; 24h/24 pendant 3 jours, puis tant que ton tableau de bord est ouvert &middot; Discord gratuit',
    '. No card.': '. Sans carte.',
    'Compare all plans &rarr;': 'Comparer tous les plans &rarr;',
    'VAT included. Card &middot; Apple Pay &middot; Google Pay.': 'TVA incluse. Carte &middot; Apple Pay &middot; Google Pay.',
    'TRY IT &middot; NO SIGN-UP': 'ESSAIE &middot; SANS INSCRIPTION',
    'What is it worth on Vinted? Check a price.': 'Combien &ccedil;a vaut sur Vinted' + NB + '? V&eacute;rifie un prix.',
    'Pick an item, set your margin, see the most you should pay.': 'Choisis un article, r&egrave;gle ta marge, vois le maximum &agrave; payer.',
    'ITEM': 'ARTICLE',
    '2,528 listings &middot; vinted.be &middot; 23 November to 7 December 2026': '2&#8239;528 annonces &middot; vinted.be &middot; du 23 novembre au 7 décembre 2026',
    'QUICK SALE': 'VENTE RAPIDE',
    'a quarter of listings ask less': 'un quart des annonces demandent moins',
    'TYPICAL': 'TYPIQUE',
    'half ask less, half ask more': 'la moiti&eacute; demandent moins, la moiti&eacute; plus',
    'PATIENT': 'PATIENT',
    'a quarter of listings ask more': 'un quart des annonces demandent plus',
    'Your margin': 'Ta marge',
    'Pay at most': 'Paie au maximum',
    'ALERT ME UNDER': 'ALERTE-MOI SOUS',
    'PRICES BY CONDITION': 'PRIX SELON L&rsquo;&Eacute;TAT',
    'All 35 items in the free Vinted price guide &rarr;': 'Les 35 articles du guide des prix Vinted gratuit &rarr;',
    'Vinted Market Report, November 2026: 629,839 listings &rarr;': 'Rapport du march&eacute; Vinted, novembre 2026' + NB + ': 629&#8239;839 annonces &rarr;',
    'This demo covers the items of the free price guide.': 'Cette d&eacute;mo couvre les articles du guide des prix gratuit.',
    'During the free trial you get 10 of these.': 'Pendant l&rsquo;essai gratuit, tu en as 10.',
    'FOR RESELLERS': 'POUR LES REVENDEURS',
    'Know the price before you buy.': 'Connais le prix avant d&rsquo;acheter.',
    'A price rating on your finds.': 'Une note de prix sur tes trouvailles.',
    'Each new find is compared with what your search found this week, in the same condition.':
        'Chaque nouvelle trouvaille est compar&eacute;e &agrave; ce que ta recherche a trouv&eacute; cette semaine, dans le m&ecirc;me &eacute;tat.',
    'PAID PLANS &middot; TRIAL': 'PLANS PAYANTS &middot; ESSAI',
    'Check a price.': 'V&eacute;rifier un prix.',
    'Type any item: quick-sale, typical and patient price by condition.':
        'Tape n&rsquo;importe quel article' + NB + ': prix de vente rapide, typique et patient selon l&rsquo;&eacute;tat.',
    'PRO &middot; ELITE &middot; 10 IN THE TRIAL': 'PRO &middot; ELITE &middot; 10 PENDANT L&rsquo;ESSAI',
    "What's moving.": 'Ce qui bouge.',
    'About 200 popular items, followed every day: where sellers now ask more, or less.':
        'Environ 200 articles populaires, suivis chaque jour' + NB + ': l&agrave; o&ugrave; les vendeurs demandent plus, ou moins.',
    'PRO &middot; ELITE &middot; TRIAL': 'PRO &middot; ELITE &middot; ESSAI',
    'What&rsquo;s moving': 'Ce qui bouge',
    'EU asking prices (EUR) &middot; board of 24 Nov 2026': 'Prix demand&eacute;s UE (EUR) &middot; tableau du 24 nov. 2026',
    'ASKING PRICES RISING': 'PRIX DEMAND&Eacute;S EN HAUSSE',
    'Jackets &amp; coats': 'Vestes et manteaux',
    'Tops &amp; knitwear': 'Hauts et mailles',
    'ASKING PRICES FALLING': 'PRIX DEMAND&Eacute;S EN BAISSE',
    'Columbia jacket': 'Veste Columbia',
    'Ralph Lauren jumper': 'Pull Ralph Lauren',
    '70 items were on the board that day; 6 more were hidden because their mix of listings changed too much to call a direction.':
        '70 articles &eacute;taient au tableau ce jour-l&agrave;' + NB + '; 6 autres &eacute;taient masqu&eacute;s parce que leur m&eacute;lange d&rsquo;annonces avait trop chang&eacute; pour donner une tendance.',
    '15 Oct 2026 to 24 Nov 2026 &middot;': 'du 15 oct. 2026 au 24 nov. 2026 &middot;',
    '15 Oct 2026': '15 oct. 2026',
    '24 Nov 2026': '24 nov. 2026',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen.':
        'Ligne' + NB + ': prix demand&eacute; typique. Bande' + NB + ': fourchette normale (la moiti&eacute; centrale des prix demand&eacute;s). Barres' + NB + ': annonces vues.',
    'Typical now': 'Typique aujourd&rsquo;hui',
    'Normal range': 'Fourchette normale',
    'Listings (7 days)': 'Annonces (7 jours)',
    'Sellers': 'Vendeurs',
    'Sellers now ask 11% less than 8 to 21 days ago. Cheaper to source than it was; harder to sell at the old price.':
        'Les vendeurs demandent 11' + NB + '% de moins qu&rsquo;il y a 8 &agrave; 21 jours. Moins cher &agrave; trouver qu&rsquo;avant' + NB + '; plus difficile &agrave; vendre &agrave; l&rsquo;ancien prix.',
    'SHOW THE 5-WEEK CHART': 'AFFICHER LE GRAPHIQUE SUR 5 SEMAINES',
    'TRY IT FREE &middot; NO CARD': 'ESSAIE GRATUITEMENT &middot; SANS CARTE',
    'FOR RESELLERS &middot; STOCK': 'POUR LES REVENDEURS &middot; STOCK',
    'Know what you hold and what you made.': 'Sache ce que tu as en stock et ce que tu as gagn&eacute;.',
    'A stock list inside your SNYPD dashboard: what you bought, what it cost, what it sold for.':
        'Une liste de stock dans ton tableau de bord SNYPD' + NB + ': ce que tu as achet&eacute;, ce que &ccedil;a a co&ucirc;t&eacute;, &agrave; combien &ccedil;a s&rsquo;est vendu.',
    'STOCK &middot; NOVEMBER': 'STOCK &middot; NOVEMBRE',
    'BOUGHT': 'ACHAT',
    'SOLD': 'VENTE',
    'COSTS': 'FRAIS',
    'PROFIT': 'B&Eacute;N&Eacute;FICE',
    'Polo Ralph Lauren cable knit': 'Pull torsad&eacute; Polo Ralph Lauren',
    'in stock': 'en stock',
    '2 sold &middot; 1 in stock': '2 vendus &middot; 1 en stock',
    'Profit this month': 'B&eacute;n&eacute;fice ce mois-ci',
    'Every item, one list': 'Tous tes articles, une seule liste',
    'Add an item with its buy price, or import a CSV or Excel file. A find you claim in your feed lands in the list by itself.':
        'Ajoute un article avec son prix d&rsquo;achat, ou importe un fichier CSV ou Excel. Une trouvaille que tu marques comme achet&eacute;e dans ton fil arrive toute seule dans la liste.',
    'Profit per item and per month': 'B&eacute;n&eacute;fice par article et par mois',
    'Mark an item sold and see the profit after the fees and costs you entered, added up per month.':
        'Marque un article comme vendu et vois le b&eacute;n&eacute;fice apr&egrave;s les frais que tu as saisis, additionn&eacute; par mois.',
    'Your numbers are the ones you type in. SNYPD does not read your Vinted account.':
        'Tes chiffres sont ceux que tu saisis. SNYPD ne lit pas ton compte Vinted.',
    'FREE &middot; DISCORD': 'GRATUIT &middot; DISCORD',
    'Free Vinted deals, by brand.': 'Des bons plans Vinted gratuits, par marque.',
    'Branded finds priced below what the same search usually shows, posted in the SNYPD Discord about 30 minutes after SNYPD users get them.': 'Des trouvailles de marque moins ch&egrave;res que ce que la m&ecirc;me recherche affiche d&rsquo;habitude, publi&eacute;es sur le Discord SNYPD environ 30 minutes apr&egrave;s que les utilisateurs SNYPD les ont re&ccedil;ues.',
    '#RALPH-LAUREN': '#RALPH-LAUREN',
    'Very good': 'Tr&egrave;s bon &eacute;tat',
    'Good': 'Bon &eacute;tat',
    "Cheaper than 81% of this week's finds": 'Moins cher que 81' + NB + '% des trouvailles de la semaine',
    "Cheaper than 77% of this week's finds": 'Moins cher que 77' + NB + '% des trouvailles de la semaine',
    'JOIN THE DISCORD': 'REJOINDRE LE DISCORD',
    'Free to join. No SNYPD account needed. Asking prices only.': 'Gratuit. Pas besoin de compte SNYPD. Prix demand&eacute;s uniquement.',
    'QUESTIONS': 'QUESTIONS',
    'Before you start.': 'Avant de commencer.',
    'Does SNYPD touch my Vinted account?': 'SNYPD touche-t-il &agrave; mon compte Vinted' + NB + '?',
    'No. It reads public listings only. It never logs in, buys or messages.':
        'Non. Il lit uniquement les annonces publiques. Il ne se connecte jamais, n&rsquo;ach&egrave;te jamais et n&rsquo;envoie aucun message.',
    'Why does an alert have no price rating?': 'Pourquoi une alerte n&rsquo;a-t-elle pas de note de prix' + NB + '?',
    'The rating needs 30 finds in the same condition in one week. A busy search gets there in a day or two. A narrow one, like one exact item in one size, often has fewer. The alert still arrives, just without the rating.':
        'La note demande 30 trouvailles dans le m&ecirc;me &eacute;tat en une semaine. Une recherche active y arrive en un jour ou deux. Une recherche pr&eacute;cise, comme un article exact dans une seule taille, en a souvent moins. L&rsquo;alerte arrive quand m&ecirc;me, simplement sans la note.',
    'Are these the prices items sold for?': 'Ce sont les prix auxquels les articles se sont vendus' + NB + '?',
    'No. They are asking prices of listings SNYPD saw. Vinted does not publish what items sell for, so SNYPD does not show sale prices or guess them.':
        'Non. Ce sont les prix demand&eacute;s des annonces que SNYPD a vues. Vinted ne publie pas les prix de vente, donc SNYPD ne les affiche pas et ne les devine pas.',
    'Does it run with my laptop closed?': '&Ccedil;a tourne avec mon ordinateur ferm&eacute;' + NB + '?',
    'Paid plans, always. Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Plans payants, toujours. Free' + NB + ': 24h/24 pendant les 3 premiers jours apr&egrave;s l&rsquo;enregistrement de ta premi&egrave;re recherche, puis seulement tant que ton tableau de bord est ouvert.',
    'What happens when the free days end?': 'Que se passe-t-il &agrave; la fin des jours gratuits' + NB + '?',
    'Nothing is charged: SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.':
        'Rien n&rsquo;est d&eacute;bit&eacute;' + NB + ': SNYPD n&rsquo;a aucune carte &agrave; toi. Ta recherche tourne ensuite seulement tant que ton tableau de bord est ouvert, jusqu&rsquo;&agrave; ce que tu choisisses un plan.',
    'How do I cancel?': 'Comment r&eacute;silier' + NB + '?',
    'Plans are billed monthly through Whop. Cancel any time; access runs to the end of the paid month. The Hunt Pass is one payment and ends by itself.':
        'Les plans sont factur&eacute;s chaque mois via Whop. Tu r&eacute;silies quand tu veux' + NB + '; l&rsquo;acc&egrave;s dure jusqu&rsquo;&agrave; la fin du mois pay&eacute;. Le Pass 30 jours est un paiement unique et s&rsquo;arr&ecirc;te tout seul.',
    'Can I get my money back?': 'Puis-je &ecirc;tre rembours&eacute;' + NB + '?',
    'Yes. A full refund on the first payment of a plan, within 14 days.': 'Oui. Remboursement int&eacute;gral du premier paiement d&rsquo;un plan, dans les 14 jours.',
    'How do I get extra free days?': 'Comment avoir des jours gratuits en plus' + NB + '?',
    'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days of 24/7 checking and they get 2.':
        'Invite un ami avec le lien de ta page Compte. D&egrave;s que sa premi&egrave;re recherche trouve une annonce, dans les 7 jours apr&egrave;s son inscription, tu re&ccedil;ois 3 jours de v&eacute;rification 24h/24 en plus et lui 2.',
    'Alerts on iPhone?': 'Des alertes sur iPhone' + NB + '?',
    'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts.':
        'Ajoute d&rsquo;abord SNYPD &agrave; ton &eacute;cran d&rsquo;accueil depuis Safari. Apple l&rsquo;exige pour les alertes web.',
    'Something else? Read the': 'Autre chose' + NB + '? Lis la',
    'full FAQ': 'FAQ compl&egrave;te',
    'or ask on': 'ou demande sur',
    'Let it watch for you.': 'Laisse-le surveiller pour toi.',
    'Free account, no card.': 'Compte gratuit, sans carte.',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · NON AFFILI&Eacute; &Agrave; VINTED',
    'Reads public listings only.': 'Lit uniquement les annonces publiques.',
    'Support': 'Aide',
    'Vinted bot': 'Bot Vinted',
    'Vinted monitor': 'Monitor Vinted',
    'Vinted bot UK': 'Vinted bot UK (EN)',
    'Vinted bot USA': 'Vinted bot USA (EN)',
    'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
    'Vinted notifications': 'Notifications Vinted',
    'Vinted notifications not working': 'Notifications Vinted qui ne marchent pas',
    'Vinted saved searches': 'Recherches enregistr&eacute;es Vinted',
    'Vinted price drop alerts': 'Alertes de baisse de prix Vinted',
    'Vinted bots compared': 'Comparatif des bots Vinted',
    'Vinted price guide': 'Guide des prix Vinted',
    'Vinted price checker': 'Estimer un prix Vinted',
    'Can you see sold items on Vinted?': 'Voir les articles vendus sur Vinted' + NB + '?',
    'Vinted market report': 'Rapport du march&eacute; Vinted',
    'Vinted deals': 'Vinted deals (EN)',
    'Vinted fees': 'Frais Vinted',
    'Bot Vinted (FR)': 'Vinted bot (EN)',
    'Privacy': 'Confidentialit&eacute;',
    'Terms': 'Conditions',
    'Contact': 'Contact',
    'Cookie settings': 'R&eacute;glages des cookies',
    'Free plan, no card.': 'Plan gratuit, sans carte.',
}
# the footer's "Bot Vinted (FR)" link becomes the link back to the English bot page
LINK_SWAP = {'/fr/bot-vinted': '/vinted-bot'}
