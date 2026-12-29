# -*- coding: utf-8 -*-
"""Dutch wording of the homepage. Read by ops/seo/gen_home_lang.py (see home_fr.py for the rules).
Informal "je", as on the Dutch guide pages. The app itself (sign-up, dashboard, cookie bar) is English."""
NB = '&nbsp;'
LANG = 'nl'
PATH = '/nl'
OUT = 'nl/index.html'
OG_LOCALE = 'nl_NL'
THOUSANDS = '.'
EURO_FIRST = True
ASOF = 'Per %s %s %s'
MONTHS = ['jan.', 'feb.', 'mrt.', 'apr.', 'mei', 'juni', 'juli', 'aug.', 'sept.', 'okt.', 'nov.', 'dec.']

TITLE = 'SNYPD - Vinted bot en monitor: melding bij nieuwe artikelen'
DESCRIPTION = 'Krijg een pushmelding zodra een nieuw Vinted-artikel bij je zoekopdracht past, ongeveer elke 30 seconden tot een minuut. Geen Vinted-login. Gratis starten.'
OG_ALT = 'SNYPD - Vinted bot en monitor, melding bij nieuwe artikelen'
LD = {
    'SNYPD is a Vinted monitor from Belgium that checks your Vinted searches about every 30 seconds to a minute and sends a push alert when a new matching listing appears; it never logs in to your Vinted account and never buys for you.':
        'SNYPD is een Vinted-monitor uit België die je Vinted-zoekopdrachten ongeveer elke 30 seconden tot een minuut controleert en een pushmelding stuurt zodra een nieuw artikel past; het logt nooit in op je Vinted-account en koopt nooit voor jou.',
    'Vinted alert bot and monitor for resellers: watches your saved Vinted searches and alerts you when a new matching listing appears. It never logs in to your Vinted account and never buys for you.':
        'Vinted bot en monitor voor resellers: houdt je Vinted-zoekopdrachten in de gaten en meldt het zodra een nieuw artikel past. Het logt nooit in op je Vinted-account en koopt nooit voor jou.',
    '"inLanguage": "en"': '"inLanguage": "nl"',
}

LINKS = {
    '/': '/nl',
    '/support': '/nl/support',
    '/vinted-bot': '/nl/vinted-bot',
    '/vinted-saved-search-alerts': '/nl/vinted-melding-nieuwe-artikelen',
    '/vinted-notifications-not-working': '/nl/vinted-meldingen-werken-niet',
    '/vinted-saved-searches': '/nl/vinted-opgeslagen-zoekopdrachten',
    '/vinted-price-drop-notifications': '/nl/vinted-melding-prijs-verlaagd',
    '/vinted-bot-comparison': '/nl/vinted-bot-vergelijken',
    '/vinted-price-guide': '/nl/vinted-prijzen',
    '/vinted-price-guide/nike-dunk-low': '/nl/vinted-prijzen/nike-dunk-low',
}
LINK_SWAP = {'/nl/vinted-bot': '/vinted-bot'}

# placeholder, aria-label, alt and title texts
ATTRS = {'Main': 'Hoofdmenu',
 'Pause motion': 'Beweging pauzeren',
 'Menu': 'Menu',
 'Item or Vinted link': 'Artikel of Vinted-link',
 'Max price': 'Max. prijs',
 'Reviews': 'Reviews',
 'SNYPD in numbers': 'SNYPD in cijfers',
 'Black polo shirt with the word Munich on the chest': 'Zwart poloshirt met het woord Munich op de borst',
 'Would you buy it?': 'Zou jij het kopen?',
 'Nike Dunk Low': 'Nike Dunk Low',
 'Guides': 'Gidsen'}

# every text the page's scripts show; same names and {fields} as window.TX in index.html
TX = {'loc': 'nl-NL',
 'dec': ',',
 'eur': '€\xa0{n}',
 'usual': '{p} normaal',
 'deal': 'Eerste maand {p} met FAST50, t/m 5 jan.',
 'one': '1 zoekopdracht',
 'many': '{n} zoekopdrachten',
 'passlen': '{p} eenmalig, 30 dagen',
 'newfind': 'nieuw',
 'good': 'Goed gezien.',
 'fair': 'Kan ik inkomen.',
 'vote': 'Het is <em>{a} onder</em> de normale {b}.',
 'items': [['Kabeltrui', 'Heel goed'],
           ['Trui met knoopjes', 'Goed'],
           ['Trainingsjack', 'Heel goed'],
           ['Pufferjas', 'Goed'],
           ['Leren tas', 'Nieuw met kaartje'],
           ['Poloshirt Munich', 'Heel goed']],
 'under': '{p} onder normaal',
 'underfull': '{p} onder de normale prijs',
 'now': 'nu',
 'justnow': 'zojuist',
 'ago': '{n} min geleden',
 'example': 'voorbeeld',
 'sample': 'voorbeelddata',
 'mkt': '{i}: meestal {p}',
 'half': 'De helft vraagt {a} tot {b}.',
 'three4': '{p}: goedkoper dan 3 van de 4 verkopers',
 'max': 'max. {n}',
 'any': 'elke prijs',
 'lim': 'onder|under|below',
 'paste': 'Meld je eerst aan en plak dan je Vinted-link. Zo blijven alle filters bewaard.',
 'bad': 'Typ de prijs als getal, bijvoorbeeld 25.',
 'low': 'De laagste limiet is 1.',
 'whole': 'Limieten zijn voorlopig hele bedragen, dus we nemen {p}.',
 'read': 'Gelezen uit je link: {q} op {s}.',
 'readf': 'Gelezen uit je link: {q} op {s}, met je filters.',
 'ask': 'Is {n} je maximumprijs? Typ die dan in het prijsvak.',
 'abroad': 'Max. {p}, op {s}.',
 'said': 'Maximumprijs {p}, gelezen uit wat je typte.',
 'usually': 'Verkopers vragen meestal {p} voor {i}.',
 'quart': 'Minstens 1 op de 4 artikelen kostte {p} of minder.',
 'quartu': 'Minstens 1 op de 4 artikelen kostte minder dan {p}.',
 'use': 'Neem {p} als maximum',
 'short': 'Artikel of link',
 'first': 'Typ eerst wat je zoekt.',
 'seen': '{n} artikelen op vinted.be, {w}',
 'win': '{a} t/m {b}',
 'alert': 'Meld alles onder {p}',
 'from': 'Op basis van {n} vraagprijzen op vinted.be, {w}. Zonder kosten.',
 'slider': '{m}%, betaal maximaal {p}, normaal {u}',
 'more': 'Meer artikelen',
 'play': 'Beweging starten',
 'pause': 'Beweging pauzeren',
 'tags': ['Nike Dunk Low',
          'Levi’s 501',
          'Carhartt Detroit jas',
          'Longchamp Le Pliage',
          'Seiko 5',
          'Patagonia fleece',
          'Adidas Samba',
          'Pandora armband',
          'Dickies 874',
          'Jordan 1 Mid'],
 'nf': '1 vondst',
 'nfs': '{n} vondsten',
 'every': 'Elke vondst',
 'cheap': 'Alleen goedkope'}

# exact script text -> other script text (none needed since 27 Dec 2026: the texts live in TX)
JS = []

# text pieces that stay as they are (names, sites, product words)
KEEP = {'Bot Vinted (FR)',
 'Bot Vinted (IT)',
 'Bot Vinted (PL)',
 'Bot de Vinted (ES)',
 'Contact',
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
 'Vinted bot (SV)'}

T = {'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': 'SNYPD - Vinted bot en monitor: melding bij nieuwe artikelen',
 'Skip to content': 'Naar de inhoud',
 'How it works': 'Zo werkt het',
 'Pricing': 'Prijzen',
 'For resellers': 'Voor resellers',
 'Price guide': 'Prijsgids',
 'Questions': 'Vragen',
 'Log in': 'Inloggen',
 'Start free': 'Gratis start',
 'Pause motion': 'Beweging pauzeren',
 'Sample data': 'Voorbeelddata',
 'Finds': 'Vondsten',
 'Prices': 'Prijzen',
 'Bought': 'Gekocht',
 'Watching': 'Actief',
 '6 fresh finds': '6 nieuwe vondsten',
 '5 searches, checked just now': '5 zoekopdrachten, net gecheckt',
 'All': 'Alles',
 'cable knit jumper': 'kabeltrui',
 'track top': 'trainingsjack',
 'leather purse': 'leren tas',
 'puffer jacket': 'pufferjas',
 'polo shirt': 'poloshirt',
 '5 searches running': '5 actieve zoekopdrachten',
 'Your finds land here.': 'Hier komen je vondsten.',
 'Each one with its photo, its price and a link to the listing on Vinted.': 'Elk met foto, prijs en een link naar het artikel op Vinted.',
 'usually asked': 'meestal gevraagd',
 'Half ask': 'De helft vraagt',
 'Price rating': 'Prijsbeoordeling',
 'Starts once your search has 30 finds in the same condition in a week.': 'Start zodra je zoekopdracht 30 vondsten in dezelfde staat in een week heeft.',
 'Checking starts when you do.': 'Het checken begint als jij begint.',
 'SNYPD watches Vinted for you': 'SNYPD volgt Vinted voor jou',
 'Type what you want. You get an alert when a new listing matches.': 'Typ wat je zoekt. Past er iets nieuws, dan krijg je een melding.',
 'What are you hunting?': 'Wat zoek je?',
 'Max price, optional': 'Maximumprijs, optioneel',
 'Watch it for me': 'Volg het voor mij',
 'Free for 3 days, no card, no Vinted password.': '3 dagen gratis. Geen kaart of Vinted-wachtwoord.',
 'Continue with Google': 'Doorgaan met Google',
 '98% of push alerts sent within 5 seconds of a find': '98% van de pushmeldingen vertrekt binnen 5 seconden na een vondst',
 'Checked all day and all night': 'Dag en nacht gecheckt',
 'About every 30 seconds to a minute, also while you sleep.': 'Ongeveer elke 30 seconden tot een minuut, ook als je slaapt.',
 'Know if the price is good': 'Zie of de prijs goed is',
 'See what sellers usually ask, and how many of them want more than the price you found.': 'Zie wat verkopers meestal vragen, en hoeveel er meer willen dan de prijs die jij vond.',
 'Alerts go out within seconds': 'Meldingen vertrekken binnen seconden',
 'On your phone, computer or Discord. One tap opens the listing, and you buy on Vinted yourself.': 'Op je telefoon, computer of Discord. Eén tik opent het artikel, en '
                                                                                                   'je koopt zelf op Vinted.',
 '&ldquo;Saves time that would otherwise need to be spent refreshing vinted&rdquo;': '“Bespaart tijd die je anders kwijt bent aan Vinted verversen”',
 '&ldquo;I bought the pro subscription and it paid itself off pretty much immediately&rdquo;': '“Ik nam het Pro-abonnement en het betaalde zichzelf vrijwel meteen '
                                                                                               'terug”',
 'insetpinches, Pro customer, on Whop, December 2026': 'insetpinches, Pro-plan, op Whop, december 2026, vertaald uit het Engels',
 'Found with SNYPD, bought on Vinted': 'Gevonden met SNYPD, gekocht op Vinted',
 'By 26 December, 106 people had marked a find as bought.': 'Op 26 december hadden 106 mensen een vondst als gekocht gemarkeerd.',
 'Three of their finds:': 'Drie ervan:',
 'Supreme colour-block hoodie': 'Supreme hoodie, meerkleurig',
 '19 December': '19 december',
 'PlayStation 4 Slim with 4 games': 'PlayStation 4 Slim met 4 games',
 '16 December': '16 december',
 '14 December': '14 december',
 '&ldquo;I get ads [listings] in seconds everytime from Vinted.&rdquo;': '“Ik krijg de advertenties van Vinted elke keer binnen seconden.”',
 'snkrs, Kickstart customer, on Whop': 'snkrs, Kickstart-plan, op Whop, vertaald uit het Engels',
 '&ldquo;Vinted monitoring is working better then expected!! Also the Market research tool is of big help.&rdquo;': '“Het volgen van Vinted werkt beter dan verwacht!! '
                                                                                                                    'Ook de tool voor marktonderzoek helpt enorm.”',
 'amad, on Whop': 'amad, op Whop, vertaald uit het Engels',
 'See us on Trustpilot': 'Bekijk ons op Trustpilot',
 'Read them in full on Whop': 'Lees ze volledig op Whop (EN)',
 'How many things are you hunting?': 'Hoeveel dingen zoek je?',
 'Each one gets its own search, day and night.': 'Elk krijgt een eigen zoekopdracht, dag en nacht.',
 'Searches': 'Zoekopdrachten',
 'Start with 1 free search': 'Start met 1 gratis zoekopdracht',
 '3 days free. No card, no payment upfront.': '3 dagen gratis. Geen kaart, niets vooraf betalen.',
 'Just one item?': 'Maar één artikel?',
 'Hunt Pass': 'Hunt Pass',
 'once, 30 days': 'eenmalig, 30 dagen',
 'For one item you want. One search, day and night. Ends by itself.': 'Voor één artikel dat je wilt. Eén zoekopdracht, dag en nacht. Stopt vanzelf.',
 'Get the pass': 'Neem de pass',
 'a month': 'per maand',
 'One search, day and night.': 'Eén zoekopdracht, dag en nacht.',
 'Choose Solo': 'Kies Solo',
 'Two searches, plus the paid Discord channels.': 'Twee zoekopdrachten, plus de betaalde Discord-kanalen.',
 'Choose Kickstart': 'Kies Kickstart',
 'For resellers: five searches, price checks and the Market board.': 'Voor resellers: vijf zoekopdrachten, prijschecks en het marktoverzicht.',
 'Choose Pro': 'Kies Pro',
 'Ten searches, with everything in Pro.': 'Tien zoekopdrachten, met alles uit Pro.',
 'Choose Elite': 'Kies Elite',
 'FAST50 takes half off the first month of Solo, Kickstart, Pro or Elite until 5 January.': 'FAST50 halveert de eerste maand van Solo, Kickstart, Pro of Elite, tot en '
                                                                                            'met 5 januari.',
 'Compare all plans': 'Vergelijk alle plannen',
 'Know your top price before you buy': 'Ken je maximumprijs voor je koopt',
 'For resellers, built by a sneaker reseller in Belgium. Pick an item and a margin, and see the most you should pay.': 'Voor resellers, gebouwd door een '
                                                                                                                       'sneaker-reseller in België. Kies een artikel en '
                                                                                                                       'een marge, en zie wat je maximaal moet betalen.',
 'Pay at most': 'Betaal maximaal',
 'Margin you want': 'Gewenste marge',
 'Alert me under &euro;21': 'Meld alles onder &euro;&nbsp;21',
 'From 2,528 asking prices on vinted.be, 23 Nov to 7 Dec 2026. Fees not included.': 'Op basis van 2.528 vraagprijzen op vinted.be, 23 nov. t/m 7 dec. 2026. Zonder '
                                                                                    'kosten.',
 'Market board': 'Marktoverzicht',
 'About 200 popular items, followed every day.': 'Ongeveer 200 populaire artikelen, elke dag gevolgd.',
 'What you bought, sold and made, from the costs you enter.': 'Wat je kocht, verkocht en verdiende, op basis van de kosten die je invult.',
 'Price checks come with Pro and Elite, plus 10 in the free trial.': 'Prijschecks zitten in Pro en Elite, plus 10 in de gratis proefperiode.',
 'listings matched to users&rsquo; searches': 'artikelen die pasten bij zoekopdrachten van gebruikers',
 'accounts': 'accounts',
 '25 December 2026': '25 december 2026',
 'Vinted sites': 'Vinted-sites',
 'across Europe and the US': 'in Europa en de VS',
 'See real finds in our Discord': 'Bekijk echte vondsten in onze Discord',
 'The best find every hour. Once a day everyone votes: worth it, or too much?': 'Elk uur de beste vondst. Eén keer per dag stemt iedereen: de moeite of te duur?',
 'Join the Discord': 'Naar de Discord',
 'Free, no SNYPD account needed. Finds go up about 30 minutes after our users get them.': 'Gratis, geen SNYPD-account nodig, in het Engels. Vondsten verschijnen '
                                                                                          'ongeveer 30 minuten na onze gebruikers.',
 'Example find': 'Voorbeeld',
 'Munich polo shirt, very good': 'Poloshirt Munich, heel goed',
 'Worth it': 'De moeite',
 'Too much': 'Te duur',
 'Your call. The usual asking price shows after you vote.': 'Aan jou. De normale vraagprijs verschijnt nadat je stemt.',
 'Before you start': 'Voor je begint',
 'How fast is it?': 'Hoe snel is het?',
 'Each search is checked about every 30 seconds to a minute. When something new matches, the alert goes out within seconds. Of 23,695 phone and computer alerts between 19 and 26 December 2026, 98% left within 5 seconds of the find. Vinted itself can take a few minutes to show a new listing in its search.': 'Elke '
                                                                                                                                                                                                                                                                                                                    'zoekopdracht '
                                                                                                                                                                                                                                                                                                                    'wordt '
                                                                                                                                                                                                                                                                                                                    'ongeveer '
                                                                                                                                                                                                                                                                                                                    'elke '
                                                                                                                                                                                                                                                                                                                    '30 '
                                                                                                                                                                                                                                                                                                                    'seconden '
                                                                                                                                                                                                                                                                                                                    'tot '
                                                                                                                                                                                                                                                                                                                    'een '
                                                                                                                                                                                                                                                                                                                    'minuut '
                                                                                                                                                                                                                                                                                                                    'gecheckt. '
                                                                                                                                                                                                                                                                                                                    'Past '
                                                                                                                                                                                                                                                                                                                    'er '
                                                                                                                                                                                                                                                                                                                    'iets '
                                                                                                                                                                                                                                                                                                                    'nieuws, '
                                                                                                                                                                                                                                                                                                                    'dan '
                                                                                                                                                                                                                                                                                                                    'vertrekt '
                                                                                                                                                                                                                                                                                                                    'de '
                                                                                                                                                                                                                                                                                                                    'melding '
                                                                                                                                                                                                                                                                                                                    'binnen '
                                                                                                                                                                                                                                                                                                                    'seconden. '
                                                                                                                                                                                                                                                                                                                    'Van '
                                                                                                                                                                                                                                                                                                                    '23.695 '
                                                                                                                                                                                                                                                                                                                    'meldingen '
                                                                                                                                                                                                                                                                                                                    'op '
                                                                                                                                                                                                                                                                                                                    'telefoon '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'computer '
                                                                                                                                                                                                                                                                                                                    'tussen '
                                                                                                                                                                                                                                                                                                                    '19 '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    '26 '
                                                                                                                                                                                                                                                                                                                    'december '
                                                                                                                                                                                                                                                                                                                    '2026 '
                                                                                                                                                                                                                                                                                                                    'vertrok '
                                                                                                                                                                                                                                                                                                                    '98% '
                                                                                                                                                                                                                                                                                                                    'binnen '
                                                                                                                                                                                                                                                                                                                    '5 '
                                                                                                                                                                                                                                                                                                                    'seconden '
                                                                                                                                                                                                                                                                                                                    'na '
                                                                                                                                                                                                                                                                                                                    'de '
                                                                                                                                                                                                                                                                                                                    'vondst. '
                                                                                                                                                                                                                                                                                                                    'Vinted '
                                                                                                                                                                                                                                                                                                                    'zelf '
                                                                                                                                                                                                                                                                                                                    'kan '
                                                                                                                                                                                                                                                                                                                    'een '
                                                                                                                                                                                                                                                                                                                    'paar '
                                                                                                                                                                                                                                                                                                                    'minuten '
                                                                                                                                                                                                                                                                                                                    'nodig '
                                                                                                                                                                                                                                                                                                                    'hebben '
                                                                                                                                                                                                                                                                                                                    'om '
                                                                                                                                                                                                                                                                                                                    'een '
                                                                                                                                                                                                                                                                                                                    'nieuw '
                                                                                                                                                                                                                                                                                                                    'artikel '
                                                                                                                                                                                                                                                                                                                    'in '
                                                                                                                                                                                                                                                                                                                    'de '
                                                                                                                                                                                                                                                                                                                    'zoekresultaten '
                                                                                                                                                                                                                                                                                                                    'te '
                                                                                                                                                                                                                                                                                                                    'tonen.',
 'Does SNYPD touch my Vinted account?': 'Komt SNYPD aan mijn Vinted-account?',
 'No. It reads public listings only and never asks for your Vinted password. It never logs in, buys or sends messages.': 'Nee. Het leest alleen openbare artikelen en '
                                                                                                                         'vraagt nooit je Vinted-wachtwoord. Het logt '
                                                                                                                         'nooit in, koopt niets en stuurt geen '
                                                                                                                         'berichten.',
 'What happens after the 3 free days?': 'Wat gebeurt er na de 3 gratis dagen?',
 'Nothing is charged, because SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.': 'Er wordt niets '
                                                                                                                                            'afgeschreven, want SNYPD '
                                                                                                                                            'heeft geen kaart van jou. '
                                                                                                                                            'Je zoekopdracht loopt dan '
                                                                                                                                            'alleen zolang je dashboard '
                                                                                                                                            'open is, tot je een plan '
                                                                                                                                            'kiest.',
 'How do alerts work on iPhone?': 'Hoe werken meldingen op iPhone?',
 'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts. Discord alerts work without it.': 'Zet SNYPD eerst via Safari op je beginscherm. '
                                                                                                                         'Apple vereist dat voor webmeldingen. '
                                                                                                                         'Discord-meldingen werken zonder.',
 'Can I get my alerts in Discord?': 'Kan ik mijn meldingen in Discord krijgen?',
 'Yes, with every paid plan, the Hunt Pass and during your free days. They land in a private thread of your own in our server. Busy searches are sent in batches there, so phone alerts are quicker. Kickstart, Pro and Elite also open the paid channels.': 'Ja, '
                                                                                                                                                                                                                                                             'met '
                                                                                                                                                                                                                                                             'elk '
                                                                                                                                                                                                                                                             'betaald '
                                                                                                                                                                                                                                                             'plan, '
                                                                                                                                                                                                                                                             'de '
                                                                                                                                                                                                                                                             'Hunt '
                                                                                                                                                                                                                                                             'Pass '
                                                                                                                                                                                                                                                             'en '
                                                                                                                                                                                                                                                             'tijdens '
                                                                                                                                                                                                                                                             'je '
                                                                                                                                                                                                                                                             'gratis '
                                                                                                                                                                                                                                                             'dagen. '
                                                                                                                                                                                                                                                             'Ze '
                                                                                                                                                                                                                                                             'komen '
                                                                                                                                                                                                                                                             'in '
                                                                                                                                                                                                                                                             'een '
                                                                                                                                                                                                                                                             'privédraad '
                                                                                                                                                                                                                                                             'van '
                                                                                                                                                                                                                                                             'jou '
                                                                                                                                                                                                                                                             'alleen '
                                                                                                                                                                                                                                                             'op '
                                                                                                                                                                                                                                                             'onze '
                                                                                                                                                                                                                                                             'server. '
                                                                                                                                                                                                                                                             'Drukke '
                                                                                                                                                                                                                                                             'zoekopdrachten '
                                                                                                                                                                                                                                                             'worden '
                                                                                                                                                                                                                                                             'daar '
                                                                                                                                                                                                                                                             'gebundeld '
                                                                                                                                                                                                                                                             'verstuurd, '
                                                                                                                                                                                                                                                             'dus '
                                                                                                                                                                                                                                                             'op '
                                                                                                                                                                                                                                                             'je '
                                                                                                                                                                                                                                                             'telefoon '
                                                                                                                                                                                                                                                             'gaat '
                                                                                                                                                                                                                                                             'het '
                                                                                                                                                                                                                                                             'sneller. '
                                                                                                                                                                                                                                                             'Kickstart, '
                                                                                                                                                                                                                                                             'Pro '
                                                                                                                                                                                                                                                             'en '
                                                                                                                                                                                                                                                             'Elite '
                                                                                                                                                                                                                                                             'openen '
                                                                                                                                                                                                                                                             'ook '
                                                                                                                                                                                                                                                             'de '
                                                                                                                                                                                                                                                             'betaalde '
                                                                                                                                                                                                                                                             'kanalen.',
 'Can I filter by size or brand?': 'Kan ik filteren op maat of merk?',
 'Yes. Search on Vinted with your filters, copy the link and paste it in the box on this page. SNYPD keeps the size, brand, condition and price.': 'Ja. Zoek op Vinted '
                                                                                                                                                   'met je filters, '
                                                                                                                                                   'kopieer de link en '
                                                                                                                                                   'plak hem in het vak '
                                                                                                                                                   'op deze pagina. '
                                                                                                                                                   'SNYPD bewaart maat, '
                                                                                                                                                   'merk, staat en '
                                                                                                                                                   'prijs.',
 'Are these the prices items sold for?': 'Zijn dit de prijzen waarvoor artikelen verkocht zijn?',
 'No. They are the asking prices of listings SNYPD saw. Vinted does not publish what items sell for.': 'Nee. Het zijn vraagprijzen van artikelen die SNYPD zag. Vinted '
                                                                                                       'publiceert geen verkoopprijzen.',
 'Can I get my money back?': 'Kan ik mijn geld terugkrijgen?',
 'Yes. A full refund on the first payment of a plan, within 14 days.': 'Ja. Volledige terugbetaling van de eerste betaling van een plan, binnen 14 dagen.',
 'How do I get extra free days?': 'Hoe krijg ik extra gratis dagen?',
 'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days and they get 2.': 'Nodig '
                                                                                                                                                                   'een '
                                                                                                                                                                   'vriend '
                                                                                                                                                                   'uit '
                                                                                                                                                                   'met '
                                                                                                                                                                   'de '
                                                                                                                                                                   'link '
                                                                                                                                                                   'op '
                                                                                                                                                                   'je '
                                                                                                                                                                   'accountpagina. '
                                                                                                                                                                   'Zodra '
                                                                                                                                                                   'de '
                                                                                                                                                                   'eerste '
                                                                                                                                                                   'zoekopdracht '
                                                                                                                                                                   'iets '
                                                                                                                                                                   'vindt, '
                                                                                                                                                                   'binnen '
                                                                                                                                                                   '7 '
                                                                                                                                                                   'dagen '
                                                                                                                                                                   'na '
                                                                                                                                                                   'aanmelding, '
                                                                                                                                                                   'krijg '
                                                                                                                                                                   'jij '
                                                                                                                                                                   '3 '
                                                                                                                                                                   'extra '
                                                                                                                                                                   'dagen '
                                                                                                                                                                   'en '
                                                                                                                                                                   'je '
                                                                                                                                                                   'vriend '
                                                                                                                                                                   '2.',
 'How do I cancel?': 'Hoe zeg ik op?',
 'Any time, through Whop, which handles the payments. You keep access until the end of the paid month. The Hunt Pass ends by itself.': 'Wanneer je wilt, via Whop, dat '
                                                                                                                                       'de betalingen regelt. Je houdt '
                                                                                                                                       'toegang tot het einde van de '
                                                                                                                                       'betaalde maand. De Hunt Pass '
                                                                                                                                       'stopt vanzelf.',
 'Your first search is free for 3 days. No card.': 'Je eerste zoekopdracht is 3 dagen gratis. Geen kaart.',
 'Not ready yet?': 'Nog niet klaar?',
 'SNYPD, a Vinted alert bot made in Belgium. Not affiliated with Vinted.': 'SNYPD, een Vinted-bot voor meldingen uit België. Niet verbonden aan Vinted.',
 'Compare': 'Vergelijking',
 'Cookie settings': 'Cookie-instellingen',
 'More about Vinted alerts and prices': 'Meer over Vinted-meldingen en prijzen',
 'Vinted bot': 'Vinted bot',
 'Vinted bot UK': 'Vinted bot UK (EN)',
 'Vinted bot USA': 'Vinted bot USA (EN)',
 'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
 'Vinted monitor': 'Vinted monitor (EN)',
 'Vinted notifications': 'Vinted-meldingen',
 'Vinted notifications not working': 'Vinted-meldingen werken niet',
 'Vinted saved searches': 'Opgeslagen zoekopdrachten op Vinted',
 'Vinted price drop alerts': 'Melding bij prijsverlaging',
 'Vinted bots compared': 'Vinted bots vergeleken',
 'Vinted price guide': 'Vinted-prijsgids',
 'Vinted price checker': 'Vinted price checker (EN)',
 'Can you see sold items on Vinted?': 'Sold items on Vinted (EN)',
 'Vinted market report': 'Vinted market report (EN)',
 'Vinted deals': 'Vinted deals (EN)',
 'Vinted fees': 'Vinted fees (EN)',
 'Vinted bot (NL)': 'Vinted bot (EN)',
 'Support': 'Hulp',
 'Privacy': 'Privacy (EN)',
 'Terms': 'Voorwaarden (EN)'}

