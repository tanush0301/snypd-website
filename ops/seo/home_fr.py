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

# placeholder, aria-label, alt and title texts
ATTRS = {'Main': 'Menu principal',
 'Pause motion': 'Arrêter l’animation',
 'Menu': 'Menu',
 'Item or Vinted link': 'Article ou lien Vinted',
 'Max price': 'Prix max',
 'Reviews': 'Avis',
 'SNYPD in numbers': 'SNYPD en chiffres',
 'Black polo shirt with the word Munich on the chest': 'Polo noir avec le mot Munich sur la poitrine',
 'Would you buy it?': 'Tu l’achèterais&nbsp;?',
 'Nike Dunk Low': 'Nike Dunk Low',
 'Guides': 'Guides'}

# every text the page's scripts show; same names and {fields} as window.TX in index.html
TX = {'loc': 'fr-FR',
 'dec': ',',
 'eur': '{n}\xa0€',
 'usual': '{p} habituel',
 'deal': 'Premier mois {p} avec FAST50, jusqu’au 5 janv.',
 'one': '1 recherche',
 'many': '{n} recherches',
 'passlen': '{p} une fois, 30 jours',
 'newfind': 'trouvé',
 'good': 'Bien vu.',
 'fair': 'Ça se défend.',
 'vote': 'C’est <em>{a} de moins</em> que le prix habituel de {b}.',
 'items': [['Pull torsadé', 'Très bon état'],
           ['Pull col boutonné', 'Bon état'],
           ['Veste zippée', 'Très bon état'],
           ['Doudoune', 'Bon état'],
           ['Sac en cuir', 'Neuf avec étiquette'],
           ['Polo Munich', 'Très bon état']],
 'under': '{p} de moins',
 'underfull': '{p} sous le prix habituel',
 'now': 'maintenant',
 'justnow': 'à l’instant',
 'ago': 'il y a {n} min',
 'example': 'exemple',
 'sample': 'exemple',
 'mkt': '{i}\xa0: d’habitude {p}',
 'half': 'La moitié demande entre {a} et {b}.',
 'three4': '{p}\xa0: moins cher que 3 vendeurs sur 4',
 'max': 'max {n}',
 'any': 'tous les prix',
 'lim': 'moins de|sous|under|below',
 'paste': 'Inscris-toi d’abord, puis colle ton lien Vinted. Tous ses filtres sont gardés.',
 'bad': 'Écris le prix en chiffres, par exemple 25.',
 'low': 'La limite minimale est 1.',
 'whole': 'Les limites sont en montants entiers pour l’instant, on prend donc {p}.',
 'read': 'Lu dans ton lien\xa0: {q} sur {s}.',
 'readf': 'Lu dans ton lien\xa0: {q} sur {s}, avec tes filtres.',
 'ask': '{n}, c’est ton prix max\xa0? Écris-le dans le champ du prix.',
 'abroad': 'Max {p}, sur {s}.',
 'said': 'Prix max {p}, lu dans ce que tu as tapé.',
 'usually': 'Les vendeurs demandent d’habitude {p} pour {i}.',
 'quart': 'Au moins 1 annonce sur 4 était à {p} ou moins.',
 'quartu': 'Au moins 1 annonce sur 4 était sous {p}.',
 'use': 'Prendre {p} comme max',
 'short': 'Article ou lien',
 'first': 'Écris d’abord ce que tu cherches.',
 'seen': '{n} annonces sur vinted.be, {w}',
 'win': 'du {a} au {b}',
 'alert': 'Alerte-moi sous {p}',
 'from': 'D’après {n} prix demandés sur vinted.be, {w}. Frais non compris.',
 'slider': '{m}\xa0%, paie au maximum {p}, prix habituel {u}',
 'more': 'Plus d’articles',
 'play': 'Relancer l’animation',
 'pause': 'Arrêter l’animation',
 'tags': ['Nike Dunk Low',
          'Levi’s 501',
          'Veste Carhartt Detroit',
          'Longchamp Le Pliage',
          'Seiko 5',
          'Polaire Patagonia',
          'Adidas Samba',
          'Bracelet Pandora',
          'Dickies 874',
          'Jordan 1 Mid'],
 'nf': '1 trouvaille',
 'nfs': '{n} trouvailles',
 'every': 'Chaque trouvaille',
 'cheap': 'Les moins chères'}

# exact script text -> other script text (none needed since 27 Dec 2026: the texts live in TX)
JS = []

# text pieces that stay as they are (names, sites, product words)
KEEP = {'Bot Vinted (IT)',
 'Bot Vinted (PL)',
 'Bot de Vinted (ES)',
 'Discord',
 'Elite',
 'FAQ',
 'Kickstart',
 'Pro',
 'SNYPD_',
 'Solo',
 'Stock',
 'The North Face Nuptse 1996',
 'Trustpilot',
 'Vinted Bot (DE)',
 'Vinted bot (NL)',
 'Vinted bot (SV)'}

T = {'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': 'SNYPD - Bot Vinted et alertes pour les nouvelles annonces',
 'Skip to content': 'Aller au contenu',
 'How it works': 'Comment ça marche',
 'Pricing': 'Tarifs',
 'For resellers': 'Pour revendeurs',
 'Price guide': 'Guide des prix',
 'Questions': 'Questions',
 'Log in': 'Se connecter',
 'Start free': 'Essai gratuit',
 'Pause motion': 'Arrêter l’animation',
 'Sample data': 'Exemple',
 'Finds': 'Trouvailles',
 'Prices': 'Prix',
 'Bought': 'Achats',
 'Watching': 'Actif',
 '6 fresh finds': '6 nouveautés',
 '5 searches, checked just now': '5 recherches, tout juste vérifiées',
 'All': 'Tout',
 'cable knit jumper': 'pull torsadé',
 'track top': 'veste zippée',
 'leather purse': 'sac en cuir',
 'puffer jacket': 'doudoune',
 'polo shirt': 'polo',
 '5 searches running': '5 recherches actives',
 'Your finds land here.': 'Tes trouvailles arrivent ici.',
 'Each one with its photo, its price and a link to the listing on Vinted.': 'Chacune avec sa photo, son prix et un lien vers l’annonce sur Vinted.',
 'usually asked': 'prix habituel',
 'Half ask': 'La moitié demande',
 'Price rating': 'Note de prix',
 'Starts once your search has 30 finds in the same condition in a week.': 'Démarre dès que ta recherche compte 30 trouvailles dans le même état en une semaine.',
 'Checking starts when you do.': 'La surveillance démarre avec toi.',
 'SNYPD watches Vinted for you': 'SNYPD surveille Vinted pour toi',
 'Type what you want. You get an alert when a new listing matches.': 'Tape ce que tu cherches. On t’alerte à chaque nouvelle annonce.',
 'What are you hunting?': 'Que cherches-tu&nbsp;?',
 'Max price, optional': 'Prix max, facultatif',
 'Watch it for me': 'Surveille pour moi',
 'Free for 3 days, no card, no Vinted password.': '3 jours gratuits, sans carte ni mot de passe Vinted.',
 'Continue with Google': 'Continuer avec Google',
 '98% of push alerts sent within 5 seconds of a find': '98&nbsp;% des alertes push envoyées dans les 5 secondes après une trouvaille',
 'Checked all day and all night': 'Vérifié jour et nuit',
 'About every 30 seconds to a minute, also while you sleep.': 'Environ toutes les 30 secondes à une minute, même quand tu dors.',
 'Know if the price is good': 'Sache si le prix est bon',
 'See what sellers usually ask, and how many of them want more than the price you found.': 'Vois ce que les vendeurs demandent d’habitude, et combien veulent plus que le prix que tu as trouvé.',
 'Alerts go out within seconds': 'Les alertes partent en quelques secondes',
 'On your phone, computer or Discord. One tap opens the listing, and you buy on Vinted yourself.': 'Sur ton téléphone, ton ordinateur ou Discord. Un geste ouvre '
                                                                                                   'l’annonce, et tu achètes toi-même sur Vinted.',
 '&ldquo;Saves time that would otherwise need to be spent refreshing vinted&rdquo;': '«&nbsp;Fait gagner le temps qu’on passerait sinon à rafraîchir Vinted&nbsp;»',
 '&ldquo;I bought the pro subscription and it paid itself off pretty much immediately&rdquo;': '«&nbsp;J’ai pris l’abonnement Pro et il s’est remboursé presque tout de '
                                                                                               'suite&nbsp;»',
 'insetpinches, Pro customer, on Whop, December 2026': 'insetpinches, abonnement Pro, sur Whop, décembre 2026, traduit de l’anglais',
 'Found with SNYPD, bought on Vinted': 'Trouvé avec SNYPD, acheté sur Vinted',
 'By 26 December, 106 people had marked a find as bought.': 'Au 26 décembre, 106 personnes avaient marqué une trouvaille comme achetée.',
 'Three of their finds:': 'Trois exemples&nbsp;:',
 'Supreme colour-block hoodie': 'Sweat à capuche Supreme bicolore',
 '19 December': '19 décembre',
 'PlayStation 4 Slim with 4 games': 'PlayStation 4 Slim avec 4 jeux',
 '16 December': '16 décembre',
 '14 December': '14 décembre',
 '&ldquo;I get ads [listings] in seconds everytime from Vinted.&rdquo;': '«&nbsp;Je reçois à chaque fois les annonces de Vinted en quelques secondes.&nbsp;»',
 'snkrs, Kickstart customer, on Whop': 'snkrs, abonnement Kickstart, sur Whop, traduit de l’anglais',
 '&ldquo;Vinted monitoring is working better then expected!! Also the Market research tool is of big help.&rdquo;': '«&nbsp;La surveillance de Vinted marche mieux que '
                                                                                                                    'prévu&nbsp;!! L’outil d’étude de marché aide aussi '
                                                                                                                    'beaucoup.&nbsp;»',
 'amad, on Whop': 'amad, sur Whop, traduit de l’anglais',
 'See us on Trustpilot': 'Voir sur Trustpilot',
 'Read them in full on Whop': 'Les lire en entier sur Whop (EN)',
 'How many things are you hunting?': 'Combien de choses cherches-tu&nbsp;?',
 'Each one gets its own search, day and night.': 'Chacune a sa propre recherche, jour et nuit.',
 'Searches': 'Recherches',
 'Start with 1 free search': 'Commence avec 1 recherche gratuite',
 '3 days free. No card, no payment upfront.': '3 jours gratuits. Sans carte, rien à payer d’avance.',
 'Just one item?': 'Un seul article&nbsp;?',
 'Hunt Pass': 'Pass 30 jours',
 'once, 30 days': 'une fois, 30 jours',
 'For one item you want. One search, day and night. Ends by itself.': 'Pour un article précis. Une recherche, jour et nuit. S’arrête tout seul.',
 'Get the pass': 'Prendre le pass',
 'a month': 'par mois',
 'One search, day and night.': 'Une recherche, jour et nuit.',
 'Choose Solo': 'Choisir Solo',
 'Two searches, plus the paid Discord channels.': 'Deux recherches, plus les salons Discord payants.',
 'Choose Kickstart': 'Choisir Kickstart',
 'For resellers: five searches, price checks and the Market board.': 'Pour revendeurs&nbsp;: cinq recherches, vérification des prix et tableau du marché.',
 'Choose Pro': 'Choisir Pro',
 'Ten searches, with everything in Pro.': 'Dix recherches, avec tout ce qu’il y a dans Pro.',
 'Choose Elite': 'Choisir Elite',
 'FAST50 takes half off the first month of Solo, Kickstart, Pro or Elite until 5 January.': 'FAST50&nbsp;: moitié prix sur le premier mois de Solo, Kickstart, Pro ou '
                                                                                            'Elite, jusqu’au 5 janvier.',
 'Compare all plans': 'Comparer tous les plans',
 'Know your top price before you buy': 'Connais ton prix max avant d’acheter',
 'For resellers, built by a sneaker reseller in Belgium. Pick an item and a margin, and see the most you should pay.': 'Pour revendeurs, créé par un revendeur de '
                                                                                                                       'sneakers en Belgique. Choisis un article et une '
                                                                                                                       'marge, et vois le maximum à payer.',
 'Pay at most': 'Paie au maximum',
 'Margin you want': 'Marge voulue',
 'Alert me under &euro;21': 'Alerte-moi sous 21&nbsp;&euro;',
 'From 2,528 asking prices on vinted.be, 23 Nov to 7 Dec 2026. Fees not included.': 'D’après 2 528 prix demandés sur vinted.be, du 23 nov. au 7 déc. 2026. Frais non '
                                                                                    'compris.',
 'Market board': 'Tableau du marché',
 'About 200 popular items, followed every day.': 'Environ 200 articles populaires, suivis chaque jour.',
 'What you bought, sold and made, from the costs you enter.': 'Ce que tu as acheté, vendu et gagné, d’après les frais que tu saisis.',
 'Price checks come with Pro and Elite, plus 10 in the free trial.': 'La vérification des prix est comprise dans Pro et Elite, plus 10 pendant l’essai gratuit.',
 'listings matched to users&rsquo; searches': 'annonces correspondant aux recherches des utilisateurs',
 'accounts': 'comptes',
 '25 December 2026': '25 décembre 2026',
 'Vinted sites': 'sites Vinted',
 'across Europe and the US': 'en Europe et aux États-Unis',
 'See real finds in our Discord': 'Vois de vraies trouvailles sur notre Discord',
 'The best find every hour. Once a day everyone votes: worth it, or too much?': 'La meilleure trouvaille chaque heure. Une fois par jour, tout le monde vote&nbsp;: '
                                                                                'bonne affaire ou trop cher&nbsp;?',
 'Join the Discord': 'Rejoindre le Discord',
 'Free, no SNYPD account needed. Finds go up about 30 minutes after our users get them.': 'Gratuit, sans compte SNYPD, en anglais. Les trouvailles sont publiées environ '
                                                                                          '30 minutes après nos utilisateurs.',
 'Example find': 'Exemple',
 'Munich polo shirt, very good': 'Polo Munich, très bon état',
 'Worth it': 'Bonne affaire',
 'Too much': 'Trop cher',
 'Your call. The usual asking price shows after you vote.': 'À toi de juger. Le prix habituel s’affiche après ton vote.',
 'Before you start': 'Avant de commencer',
 'How fast is it?': 'C’est rapide&nbsp;?',
 'Each search is checked about every 30 seconds to a minute. When something new matches, the alert goes out within seconds. Of 23,695 phone and computer alerts between 19 and 26 December 2026, 98% left within 5 seconds of the find. Vinted itself can take a few minutes to show a new listing in its search.': 'Chaque '
                                                                                                                                                                                                                                                                                                                    'recherche '
                                                                                                                                                                                                                                                                                                                    'est '
                                                                                                                                                                                                                                                                                                                    'vérifiée '
                                                                                                                                                                                                                                                                                                                    'environ '
                                                                                                                                                                                                                                                                                                                    'toutes '
                                                                                                                                                                                                                                                                                                                    'les '
                                                                                                                                                                                                                                                                                                                    '30 '
                                                                                                                                                                                                                                                                                                                    'secondes '
                                                                                                                                                                                                                                                                                                                    'à '
                                                                                                                                                                                                                                                                                                                    'une '
                                                                                                                                                                                                                                                                                                                    'minute. '
                                                                                                                                                                                                                                                                                                                    'Dès '
                                                                                                                                                                                                                                                                                                                    'que '
                                                                                                                                                                                                                                                                                                                    'quelque '
                                                                                                                                                                                                                                                                                                                    'chose '
                                                                                                                                                                                                                                                                                                                    'correspond, '
                                                                                                                                                                                                                                                                                                                    'l’alerte '
                                                                                                                                                                                                                                                                                                                    'part '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'quelques '
                                                                                                                                                                                                                                                                                                                    'secondes. '
                                                                                                                                                                                                                                                                                                                    'Sur '
                                                                                                                                                                                                                                                                                                                    '23 '
                                                                                                                                                                                                                                                                                                                    '695 '
                                                                                                                                                                                                                                                                                                                    'alertes '
                                                                                                                                                                                                                                                                                                                    'envoyées '
                                                                                                                                                                                                                                                                                                                    'sur '
                                                                                                                                                                                                                                                                                                                    'téléphone '
                                                                                                                                                                                                                                                                                                                    'et '
                                                                                                                                                                                                                                                                                                                    'ordinateur '
                                                                                                                                                                                                                                                                                                                    'entre '
                                                                                                                                                                                                                                                                                                                    'le '
                                                                                                                                                                                                                                                                                                                    '19 '
                                                                                                                                                                                                                                                                                                                    'et '
                                                                                                                                                                                                                                                                                                                    'le '
                                                                                                                                                                                                                                                                                                                    '26 '
                                                                                                                                                                                                                                                                                                                    'décembre '
                                                                                                                                                                                                                                                                                                                    '2026, '
                                                                                                                                                                                                                                                                                                                    '98&nbsp;% '
                                                                                                                                                                                                                                                                                                                    'sont '
                                                                                                                                                                                                                                                                                                                    'parties '
                                                                                                                                                                                                                                                                                                                    'dans '
                                                                                                                                                                                                                                                                                                                    'les '
                                                                                                                                                                                                                                                                                                                    '5 '
                                                                                                                                                                                                                                                                                                                    'secondes '
                                                                                                                                                                                                                                                                                                                    'après '
                                                                                                                                                                                                                                                                                                                    'la '
                                                                                                                                                                                                                                                                                                                    'trouvaille. '
                                                                                                                                                                                                                                                                                                                    'Vinted '
                                                                                                                                                                                                                                                                                                                    'peut '
                                                                                                                                                                                                                                                                                                                    'mettre '
                                                                                                                                                                                                                                                                                                                    'quelques '
                                                                                                                                                                                                                                                                                                                    'minutes '
                                                                                                                                                                                                                                                                                                                    'à '
                                                                                                                                                                                                                                                                                                                    'afficher '
                                                                                                                                                                                                                                                                                                                    'une '
                                                                                                                                                                                                                                                                                                                    'nouvelle '
                                                                                                                                                                                                                                                                                                                    'annonce '
                                                                                                                                                                                                                                                                                                                    'dans '
                                                                                                                                                                                                                                                                                                                    'sa '
                                                                                                                                                                                                                                                                                                                    'recherche.',
 'Does SNYPD touch my Vinted account?': 'SNYPD touche-t-il à mon compte Vinted&nbsp;?',
 'No. It reads public listings only and never asks for your Vinted password. It never logs in, buys or sends messages.': 'Non. Il lit uniquement les annonces publiques '
                                                                                                                         'et ne demande jamais ton mot de passe Vinted. '
                                                                                                                         'Il ne se connecte pas, n’achète rien et '
                                                                                                                         'n’envoie aucun message.',
 'What happens after the 3 free days?': 'Que se passe-t-il après les 3 jours gratuits&nbsp;?',
 'Nothing is charged, because SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.': 'Rien n’est débité, puisque '
                                                                                                                                            'SNYPD n’a pas ta carte. Ta '
                                                                                                                                            'recherche tourne ensuite '
                                                                                                                                            'seulement tant que ton '
                                                                                                                                            'tableau de bord est ouvert, '
                                                                                                                                            'jusqu’à ce que tu '
                                                                                                                                            'choisisses un plan.',
 'How do alerts work on iPhone?': 'Comment marchent les alertes sur iPhone&nbsp;?',
 'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts. Discord alerts work without it.': 'Ajoute d’abord SNYPD à ton écran d’accueil '
                                                                                                                         'depuis Safari. Apple l’exige pour les alertes '
                                                                                                                         'web. Les alertes Discord marchent sans cela.',
 'Can I get my alerts in Discord?': 'Puis-je recevoir mes alertes sur Discord&nbsp;?',
 'Yes, with every paid plan, the Hunt Pass and during your free days. They land in a private thread of your own in our server. Busy searches are sent in batches there, so phone alerts are quicker. Kickstart, Pro and Elite also open the paid channels.': 'Oui, '
                                                                                                                                                                                                                                                             'avec '
                                                                                                                                                                                                                                                             'chaque '
                                                                                                                                                                                                                                                             'plan '
                                                                                                                                                                                                                                                             'payant, '
                                                                                                                                                                                                                                                             'le '
                                                                                                                                                                                                                                                             'Pass '
                                                                                                                                                                                                                                                             '30 '
                                                                                                                                                                                                                                                             'jours '
                                                                                                                                                                                                                                                             'et '
                                                                                                                                                                                                                                                             'pendant '
                                                                                                                                                                                                                                                             'tes '
                                                                                                                                                                                                                                                             'jours '
                                                                                                                                                                                                                                                             'gratuits. '
                                                                                                                                                                                                                                                             'Elles '
                                                                                                                                                                                                                                                             'arrivent '
                                                                                                                                                                                                                                                             'dans '
                                                                                                                                                                                                                                                             'un '
                                                                                                                                                                                                                                                             'fil '
                                                                                                                                                                                                                                                             'privé, '
                                                                                                                                                                                                                                                             'rien '
                                                                                                                                                                                                                                                             'qu’à '
                                                                                                                                                                                                                                                             'toi, '
                                                                                                                                                                                                                                                             'sur '
                                                                                                                                                                                                                                                             'notre '
                                                                                                                                                                                                                                                             'serveur. '
                                                                                                                                                                                                                                                             'Les '
                                                                                                                                                                                                                                                             'recherches '
                                                                                                                                                                                                                                                             'actives '
                                                                                                                                                                                                                                                             'y '
                                                                                                                                                                                                                                                             'sont '
                                                                                                                                                                                                                                                             'envoyées '
                                                                                                                                                                                                                                                             'par '
                                                                                                                                                                                                                                                             'lots, '
                                                                                                                                                                                                                                                             'donc '
                                                                                                                                                                                                                                                             'les '
                                                                                                                                                                                                                                                             'alertes '
                                                                                                                                                                                                                                                             'sur '
                                                                                                                                                                                                                                                             'téléphone '
                                                                                                                                                                                                                                                             'sont '
                                                                                                                                                                                                                                                             'plus '
                                                                                                                                                                                                                                                             'rapides. '
                                                                                                                                                                                                                                                             'Kickstart, '
                                                                                                                                                                                                                                                             'Pro '
                                                                                                                                                                                                                                                             'et '
                                                                                                                                                                                                                                                             'Elite '
                                                                                                                                                                                                                                                             'ouvrent '
                                                                                                                                                                                                                                                             'aussi '
                                                                                                                                                                                                                                                             'les '
                                                                                                                                                                                                                                                             'salons '
                                                                                                                                                                                                                                                             'payants.',
 'Can I filter by size or brand?': 'Puis-je filtrer par taille ou par marque&nbsp;?',
 'Yes. Search on Vinted with your filters, copy the link and paste it in the box on this page. SNYPD keeps the size, brand, condition and price.': 'Oui. Cherche sur '
                                                                                                                                                   'Vinted avec tes '
                                                                                                                                                   'filtres, copie le '
                                                                                                                                                   'lien et colle-le '
                                                                                                                                                   'dans le champ de '
                                                                                                                                                   'cette page. SNYPD '
                                                                                                                                                   'garde la taille, la '
                                                                                                                                                   'marque, l’état et le '
                                                                                                                                                   'prix.',
 'Are these the prices items sold for?': 'Ce sont les prix auxquels les articles se sont vendus&nbsp;?',
 'No. They are the asking prices of listings SNYPD saw. Vinted does not publish what items sell for.': 'Non. Ce sont les prix demandés des annonces que SNYPD a vues. '
                                                                                                       'Vinted ne publie pas les prix de vente.',
 'Can I get my money back?': 'Puis-je me faire rembourser&nbsp;?',
 'Yes. A full refund on the first payment of a plan, within 14 days.': 'Oui. Remboursement intégral du premier paiement d’un plan, dans les 14 jours.',
 'How do I get extra free days?': 'Comment avoir des jours gratuits en plus&nbsp;?',
 'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days and they get 2.': 'Invite '
                                                                                                                                                                   'un '
                                                                                                                                                                   'ami '
                                                                                                                                                                   'avec '
                                                                                                                                                                   'le '
                                                                                                                                                                   'lien '
                                                                                                                                                                   'de '
                                                                                                                                                                   'ta '
                                                                                                                                                                   'page '
                                                                                                                                                                   'Compte. '
                                                                                                                                                                   'Dès '
                                                                                                                                                                   'que '
                                                                                                                                                                   'sa '
                                                                                                                                                                   'première '
                                                                                                                                                                   'recherche '
                                                                                                                                                                   'trouve '
                                                                                                                                                                   'une '
                                                                                                                                                                   'annonce, '
                                                                                                                                                                   'dans '
                                                                                                                                                                   'les '
                                                                                                                                                                   '7 '
                                                                                                                                                                   'jours '
                                                                                                                                                                   'après '
                                                                                                                                                                   'son '
                                                                                                                                                                   'inscription, '
                                                                                                                                                                   'tu '
                                                                                                                                                                   'reçois '
                                                                                                                                                                   '3 '
                                                                                                                                                                   'jours '
                                                                                                                                                                   'de '
                                                                                                                                                                   'plus '
                                                                                                                                                                   'et '
                                                                                                                                                                   'cette '
                                                                                                                                                                   'personne '
                                                                                                                                                                   '2.',
 'How do I cancel?': 'Comment résilier&nbsp;?',
 'Any time, through Whop, which handles the payments. You keep access until the end of the paid month. The Hunt Pass ends by itself.': 'Quand tu veux, via Whop, qui '
                                                                                                                                       'gère les paiements. Tu gardes '
                                                                                                                                       'l’accès jusqu’à la fin du mois '
                                                                                                                                       'payé. Le Pass 30 jours s’arrête '
                                                                                                                                       'tout seul.',
 'Your first search is free for 3 days. No card.': 'Ta première recherche est gratuite pendant 3 jours. Sans carte.',
 'Not ready yet?': 'Tu hésites encore&nbsp;?',
 'SNYPD, a Vinted alert bot made in Belgium. Not affiliated with Vinted.': 'SNYPD, un bot d’alertes Vinted fait en Belgique. Non affilié à Vinted.',
 'Compare': 'Comparatif',
 'Cookie settings': 'Réglages des cookies',
 'More about Vinted alerts and prices': 'En savoir plus sur les alertes et les prix Vinted',
 'Vinted bot': 'Bot Vinted',
 'Vinted bot UK': 'Vinted bot UK (EN)',
 'Vinted bot USA': 'Vinted bot USA (EN)',
 'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
 'Vinted monitor': 'Monitor Vinted',
 'Vinted notifications': 'Notifications Vinted',
 'Vinted notifications not working': 'Notifications Vinted qui ne marchent pas',
 'Vinted saved searches': 'Recherches enregistr&eacute;es Vinted',
 'Vinted price drop alerts': 'Alertes de baisse de prix Vinted',
 'Vinted bots compared': 'Comparatif des bots Vinted',
 'Vinted price guide': 'Guide des prix Vinted',
 'Vinted price checker': 'Estimer un prix Vinted',
 'Can you see sold items on Vinted?': 'Voir les articles vendus sur Vinted&nbsp;?',
 'Vinted market report': 'Rapport du march&eacute; Vinted',
 'Vinted deals': 'Vinted deals (EN)',
 'Vinted fees': 'Frais Vinted',
 'Bot Vinted (FR)': 'Vinted bot (EN)',
 'Support': 'Aide',
 'Privacy': 'Confidentialit&eacute;',
 'Terms': 'Conditions',
 'Contact': 'Contact'}
# the footer's "Bot Vinted (FR)" link becomes the link back to the English bot page
LINK_SWAP = {'/fr/bot-vinted': '/vinted-bot'}
