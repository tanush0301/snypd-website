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

ATTRS = {
    'e.g. jordan 1 travis scott': 'bv. jordan 1 travis scott',
    'Max price': 'Max. prijs',
    'Maximum price (optional)': 'Maximumprijs (optioneel)',
    'A SNYPD feed card: Polo Ralph Lauren cable knit jumper, 12 euros, cheaper than 82% of this hunt\'s finds this week':
        'Een kaart uit de SNYPD-feed: Polo Ralph Lauren kabeltrui, 12 euro, goedkoper dan 82% van de vondsten van deze zoekopdracht deze week',
    'Play the 14 second video': 'Speel de video van 14 seconden af',
    'Palace hoodie: typical asking price per day from 15 Oct 2026 to 24 Nov 2026, with the normal range and the number of listings':
        'Palace hoodie: typische vraagprijs per dag van 15 okt. 2026 tot 24 nov. 2026, met de normale marge en het aantal artikelen',
    'Legal': 'Juridisch',
    'Menu': 'Menu',
    'SNYPD': 'SNYPD',
}

JS = [
    ("btn.textContent = 'PAUSE MOTION';", "btn.textContent = 'ANIMATIE PAUZEREN';"),
    ("paused ? 'PLAY MOTION' : 'PAUSE MOTION'", "paused ? 'ANIMATIE STARTEN' : 'ANIMATIE PAUZEREN'"),
    ("'&#8635; REPLAY'", "'&#8635; OPNIEUW'"),
    ("'e.g. nike dunk'", "'bv. nike dunk'"),
    ("return '€' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + (p[1] ? '.' + p[1] : '');",
     "return '€\\u00a0' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + (p[1] ? ',' + p[1] : '');"),
    ("['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']",
     "['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']"),
    ("return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' to ' + Number(b[2])",
     "return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' t/m ' + Number(b[2])"),
    ("String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + ' listings · vinted.be'",
     "String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + ' artikelen · vinted.be'"),
    ("it.name.en", "(it.name.nl || it.name.en)"),
    ("a.name.en < b.name.en", "(a.name.nl || a.name.en) < (b.name.nl || b.name.en)"),
    ("byId[id].name.en", "(byId[id].name.nl || byId[id].name.en)"),
    ("it.url.en", "(it.url.nl || it.url.en)"),
    ("{ sneakers: 'Sneakers', clothing: 'Clothing', accessories: 'Bags, watches, jewellery' }",
     "{ sneakers: 'Sneakers', clothing: 'Kleding', accessories: 'Tassen, horloges, sieraden' }"),
    ("'This demo covers ' + items.length + ' items of the free price guide.'",
     "'Deze demo bevat de ' + items.length + ' artikelen uit de gratis prijsgids.'"),
    ("open ? 'CLOSE' : 'MENU'", "open ? 'SLUIT' : 'MENU'"),
    ("['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']",
     "['jan.', 'feb.', 'mrt.', 'apr.', 'mei', 'juni', 'juli', 'aug.', 'sept.', 'okt.', 'nov.', 'dec.']"),
    ("function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }",
     "function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.'); }"),
    ("'As of ' + when.getUTCDate()", "'Per ' + when.getUTCDate()"),
]

KEEP = {
    'SNYPD', 'DISCORD', 'Discord', 'MENU', 'SOLO', 'KICKSTART', 'PRO', 'ELITE', 'FAQ', 'Cookies', 'Sneakers', 'START',
    'polo ralph lauren knit', 'Nike Dunk Low', 'The North Face 1996 Nuptse', 'Stussy T-shirt', 'New Balance 990',
    'Palace hoodie', 'Vinted Bot (DE)', 'Bot Vinted (FR)', 'Bot Vinted (IT)', 'Bot de Vinted (ES)', 'Bot Vinted (PL)',
    'Vinted bot (SV)', 'Carhartt Detroit jacket', 'HUNT PASS', 'Jordan 1 Low Travis Scott &mdash;', 'Contact',
}

T = {
    'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': TITLE,
    'HOW IT WORKS': 'ZO WERKT HET',
    'PRICING': 'PRIJZEN',
    'PRICE GUIDE': 'PRIJSGIDS',
    'COMPARE': 'VERGELIJKEN',
    'LOG IN': 'INLOGGEN',
    'START FREE': 'GRATIS START',
    'YOU&rsquo;RE NOT SLOW. YOU&rsquo;RE OUTNUMBERED.': 'JE BENT NIET TRAAG. ZE ZIJN MET MEER.',
    'New Vinted listings,': 'Nieuwe Vinted-artikelen,',
    'sent to you.': 'naar jou gestuurd.',
    'New: your search starts in seconds, on every paid plan and during your free trial.':
        'Nieuw: je zoekopdracht start binnen seconden, met elk betaald abonnement en tijdens je gratis proefperiode.',
    '50% off your first month with FAST50, until 5 January':
        '50% korting op je eerste maand met FAST50, tot en met 5 januari',
    'SNYPD checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'SNYPD controleert je Vinted-zoekopdrachten ongeveer elke 30 seconden tot een minuut. Drukke zoekopdrachten krijgen een prijsbeoordeling.',
    'Checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'Controleert je Vinted-zoekopdrachten ongeveer elke 30 seconden tot een minuut. Drukke zoekopdrachten krijgen een prijsbeoordeling.',
    'SNYPD &middot; now': 'SNYPD &middot; nu',
    'SAMPLE': 'VOORBEELD',
    'New find': 'Nieuwe vondst',
    "Cheaper than 76% of this week's finds": 'Goedkoper dan 76% van de vondsten van deze week',
    'WHAT ARE YOU HUNTING?': 'WAT ZOEK JE?',
    'WATCH IT FOR ME': 'HOUD HET VOOR MIJ IN DE GATEN',
    'WATCH IT': 'VOLGEN',
    'CONTINUE WITH GOOGLE': 'DOORGAAN MET GOOGLE',
    'accounts &middot;': 'accounts &middot;',
    'purchases logged by users': 'aankopen genoteerd door gebruikers',
    '(27 Nov 2026)': '(27 nov. 2026)',
    'Free for 3 days: your first search runs 24/7 with alerts. No card.':
        '3 dagen gratis: je eerste zoekopdracht loopt 24/7 met meldingen. Geen kaart.',
    'Then from &euro;3.99. No Vinted password needed.': 'Daarna vanaf &euro;' + NB + '3,99. Geen Vinted-wachtwoord nodig.',
    '14 SECONDS &middot; NO SOUND': '14 SECONDEN &middot; ZONDER GELUID',
    '&#9654; PLAY': '&#9654; AFSPELEN',
    'A new find lands in your feed': 'Een nieuwe vondst komt in je feed',
    'Rated against this week&rsquo;s finds': 'Beoordeeld tegenover de vondsten van deze week',
    'You buy on Vinted yourself': 'Je koopt zelf op Vinted',
    'Built by a Belgian sneaker reseller:': 'Gebouwd door een Belgische sneaker-reseller:',
    '150+ sales, 3.8k Instagram followers. Made in the open with resellers on':
        'meer dan 150 verkopen, 3,8k Instagram-volgers. Openlijk gemaakt met resellers op',
    'accounts': 'accounts',
    'purchases logged by users with &ldquo;I bought it&rdquo;': 'aankopen genoteerd door gebruikers met &ldquo;I bought it&rdquo;',
    'between checks (measured median)': 'tussen twee controles (gemeten mediaan)',
    "listings matched to users' searches": 'artikelen die pasten bij zoekopdrachten van gebruikers',
    'Vinted logins: public listings only': 'Vinted-logins: alleen openbare artikelen',
    '&ldquo;The whole sniper is working great&rdquo;': '&ldquo;De hele sniper werkt super&rdquo;',
    'Pro customer &middot; on Discord, 8 Nov 2026': 'Pro-klant &middot; op Discord, 8 nov. 2026 &middot; vertaald uit het Engels',
    '&ldquo;Your website is genuinely impressive for a tool that&rsquo;s only been around for a month.&rdquo;':
        '&ldquo;Jullie website is echt indrukwekkend voor een tool die pas een maand bestaat.&rdquo;',
    'Reseller, used the free trial &middot; on Discord, 14 Nov 2026': 'Reseller, gebruikte de gratis proefperiode &middot; op Discord, 14 nov. 2026 &middot; vertaald uit het Engels',
    '&ldquo;Getting into an item&rsquo;s listing takes just one click, which makes the whole experience really smooth and efficient.&rdquo;':
        '&ldquo;Je zit met &eacute;&eacute;n klik op de pagina van een artikel, wat het geheel heel vlot en effici&euml;nt maakt.&rdquo;',
    'Alerts where you want them': 'Meldingen waar jij ze wilt',
    'Push on your phone or computer, or in your own private Discord thread. Discord alerts come with every paid plan, the Hunt Pass and a running trial.':
        'Als pushmelding op je telefoon of computer, of in je eigen priv&eacute;thread op Discord. Discord-meldingen zitten in elk betaald plan, de Hunt Pass en een lopende proefperiode.',
    'Every Vinted site in Europe and the US': 'Elke Vinted-site in Europa en de VS',
    '26 sites, from vinted.fr and vinted.co.uk to vinted.com. Paste a search link from yours.':
        '26 sites, van vinted.nl en vinted.be tot vinted.com. Plak een zoeklink van die van jou.',
    'Phone and computer': 'Telefoon en computer',
    'A web app for iPhone, Android, Windows and Mac. Nothing to download from a store.':
        'Een webapp voor iPhone, Android, Windows en Mac. Niets te downloaden uit een store.',
    'Three steps. Then your phone does the watching.': 'Drie stappen. Daarna let je telefoon voor je op.',
    'Set it up once. This is what each step looks like.': 'Stel het &eacute;&eacute;n keer in. Zo ziet elke stap eruit.',
    'Max &euro;25': 'Max. &euro;' + NB + '25',
    'Say what you want': 'Zeg wat je zoekt',
    'A few words and a max price, or a Vinted search link.': 'Een paar woorden en een maximumprijs, of een Vinted-zoeklink.',
    'checked &middot; nothing new': 'gecontroleerd &middot; niets nieuws',
    'checked &middot; 1 new find': 'gecontroleerd &middot; 1 nieuwe vondst',
    'SNYPD checks Vinted': 'SNYPD controleert Vinted',
    'About every 30 seconds to a minute, around the clock.': 'Ongeveer elke 30 seconden tot een minuut, dag en nacht.',
    'Polo Ralph Lauren cable knit &mdash;': 'Polo Ralph Lauren kabeltrui &mdash;',
    'Cheaper than 82% of this week&rsquo;s finds': 'Goedkoper dan 82% van de vondsten van deze week',
    'Open on Vinted &rarr;': 'Openen op Vinted &rarr;',
    'You get the alert': 'Jij krijgt de melding',
    'You buy on Vinted. SNYPD never buys or messages for you.': 'Je koopt op Vinted. SNYPD koopt nooit voor jou en stuurt geen berichten.',
    'START FREE &middot; NO CARD': 'GRATIS STARTEN &middot; GEEN KAART',
    'Pick how long you need it.': 'Kies hoe lang je het nodig hebt.',
    'ONE ITEM &middot; NO SUBSCRIPTION': 'E&Eacute;N ARTIKEL &middot; GEEN ABONNEMENT',
    'once': 'eenmalig',
    '1 search &middot; 24/7 for 30 days &middot; paid once, no subscription': '1 zoekopdracht &middot; 30 dagen 24/7 &middot; eenmalig betaald, geen abonnement',
    'GET HUNT PASS': 'NEEM DE HUNT PASS',
    'ONE SEARCH, ALWAYS ON': 'E&Eacute;N ZOEKOPDRACHT, ALTIJD AAN',
    '/ mo': '/ maand',
    '1 search &middot; runs 24/7, even with your dashboard closed': '1 zoekopdracht &middot; loopt 24/7, ook met je dashboard dicht',
    'START SOLO': 'KIES SOLO',
    'TWO SEARCHES': 'TWEE ZOEKOPDRACHTEN',
    '2 searches &middot; runs 24/7, even with your dashboard closed': '2 zoekopdrachten &middot; lopen 24/7, ook met je dashboard dicht',
    'START KICKSTART': 'KIES KICKSTART',
    'FOR RESELLERS &middot; MOST COMPLETE': 'VOOR RESELLERS &middot; MEEST COMPLEET',
    '/ mo &middot; VAT incl.': '/ maand &middot; incl. btw',
    '5 active Vinted searches': '5 actieve Vinted-zoekopdrachten',
    ', running 24/7': ', die 24/7 lopen',
    'Price rating and &ldquo;only the cheap ones&rdquo; alerts': 'Prijsbeoordeling en meldingen &ldquo;alleen de goedkope&rdquo;',
    "Check a price, What's moving, weekly report": 'Prijs checken, Wat beweegt, weekrapport',
    'START PRO': 'KIES PRO',
    'HEAVY RESELLING': 'VEEL RESELLEN',
    'Everything in Pro + 10 searches': 'Alles van Pro + 10 zoekopdrachten',
    'START ELITE': 'KIES ELITE',
    'Not sure yet?': 'Nog niet zeker?',
    '1 search &middot; 24/7 for 3 days, then while your dashboard is open &middot; free Discord':
        '1 zoekopdracht &middot; 3 dagen 24/7, daarna zolang je dashboard open is &middot; gratis Discord',
    '. No card.': '. Geen kaart.',
    'Compare all plans &rarr;': 'Vergelijk alle plannen &rarr;',
    'VAT included. Card &middot; Apple Pay &middot; Google Pay.': 'Incl. btw. Kaart &middot; Apple Pay &middot; Google Pay.',
    'TRY IT &middot; NO SIGN-UP': 'PROBEER HET &middot; ZONDER ACCOUNT',
    'What is it worth on Vinted? Check a price.': 'Wat is het waard op Vinted? Check een prijs.',
    'Pick an item, set your margin, see the most you should pay.': 'Kies een artikel, stel je marge in en zie wat je maximaal moet betalen.',
    'ITEM': 'ARTIKEL',
    '2,528 listings &middot; vinted.be &middot; 23 November to 7 December 2026': '2.528 artikelen &middot; vinted.be &middot; 23 november t/m 7 december 2026',
    'QUICK SALE': 'SNELLE VERKOOP',
    'a quarter of listings ask less': 'een kwart van de artikelen vraagt minder',
    'TYPICAL': 'TYPISCH',
    'half ask less, half ask more': 'de helft vraagt minder, de helft meer',
    'PATIENT': 'MET GEDULD',
    'a quarter of listings ask more': 'een kwart van de artikelen vraagt meer',
    'Your margin': 'Je marge',
    'Pay at most': 'Betaal maximaal',
    'ALERT ME UNDER': 'MELD HET ONDER',
    'PRICES BY CONDITION': 'PRIJZEN PER STAAT',
    'All 35 items in the free Vinted price guide &rarr;': 'Alle 35 artikelen in de gratis Vinted-prijsgids &rarr;',
    'Vinted Market Report, November 2026: 629,839 listings &rarr;': 'Vinted Market Report, november 2026: 629.839 artikelen (EN) &rarr;',
    'This demo covers the items of the free price guide.': 'Deze demo bevat de artikelen uit de gratis prijsgids.',
    'During the free trial you get 10 of these.': 'Tijdens de gratis proefperiode krijg je er 10.',
    'FOR RESELLERS': 'VOOR RESELLERS',
    'Know the price before you buy.': 'Ken de prijs voor je koopt.',
    'A price rating on your finds.': 'Een prijsbeoordeling bij je vondsten.',
    'Each new find is compared with what your search found this week, in the same condition.':
        'Elke nieuwe vondst wordt vergeleken met wat je zoekopdracht deze week vond, in dezelfde staat.',
    'PAID PLANS &middot; TRIAL': 'BETAALDE PLANNEN &middot; PROEFPERIODE',
    'Check a price.': 'Prijs checken.',
    'Type any item: quick-sale, typical and patient price by condition.':
        'Typ een artikel: prijs voor snelle verkoop, typische prijs en prijs met geduld, per staat.',
    'PRO &middot; ELITE &middot; 10 IN THE TRIAL': 'PRO &middot; ELITE &middot; 10 IN DE PROEFPERIODE',
    "What's moving.": 'Wat beweegt.',
    'About 200 popular items, followed every day: where sellers now ask more, or less.':
        'Ongeveer 200 populaire artikelen, elke dag gevolgd: waar verkopers nu meer vragen, of minder.',
    'PRO &middot; ELITE &middot; TRIAL': 'PRO &middot; ELITE &middot; PROEFPERIODE',
    'What&rsquo;s moving': 'Wat beweegt',
    'EU asking prices (EUR) &middot; board of 24 Nov 2026': 'Vraagprijzen EU (EUR) &middot; overzicht van 24 nov. 2026',
    'ASKING PRICES RISING': 'VRAAGPRIJZEN STIJGEN',
    'Jackets &amp; coats': 'Jassen',
    'Tops &amp; knitwear': 'Tops &amp; truien',
    'ASKING PRICES FALLING': 'VRAAGPRIJZEN DALEN',
    'Columbia jacket': 'Columbia jas',
    'Ralph Lauren jumper': 'Ralph Lauren trui',
    '70 items were on the board that day; 6 more were hidden because their mix of listings changed too much to call a direction.':
        '70 artikelen stonden die dag in het overzicht; 6 andere waren verborgen omdat hun mix van artikelen te veel veranderde om een richting te noemen.',
    '15 Oct 2026 to 24 Nov 2026 &middot;': '15 okt. 2026 t/m 24 nov. 2026 &middot;',
    '15 Oct 2026': '15 okt. 2026',
    '24 Nov 2026': '24 nov. 2026',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen.':
        'Lijn: typische vraagprijs. Band: normale marge (de middelste helft van de vraagprijzen). Staven: geziene artikelen.',
    'Typical now': 'Typisch nu',
    'Normal range': 'Normale marge',
    'Listings (7 days)': 'Artikelen (7 dagen)',
    'Sellers': 'Verkopers',
    'Sellers now ask 11% less than 8 to 21 days ago. Cheaper to source than it was; harder to sell at the old price.':
        'Verkopers vragen nu 11% minder dan 8 tot 21 dagen geleden. Goedkoper in te kopen dan voorheen; moeilijker te verkopen tegen de oude prijs.',
    'SHOW THE 5-WEEK CHART': 'TOON DE GRAFIEK VAN 5 WEKEN',
    'TRY IT FREE &middot; NO CARD': 'PROBEER GRATIS &middot; GEEN KAART',
    'FOR RESELLERS &middot; STOCK': 'VOOR RESELLERS &middot; VOORRAAD',
    'Know what you hold and what you made.': 'Weet wat je hebt liggen en wat je verdiende.',
    'A stock list inside your SNYPD dashboard: what you bought, what it cost, what it sold for.':
        'Een voorraadlijst in je SNYPD-dashboard: wat je kocht, wat het kostte, voor hoeveel het verkocht werd.',
    'STOCK &middot; NOVEMBER': 'VOORRAAD &middot; NOVEMBER',
    'BOUGHT': 'GEKOCHT',
    'SOLD': 'VERKOCHT',
    'COSTS': 'KOSTEN',
    'PROFIT': 'WINST',
    'Polo Ralph Lauren cable knit': 'Polo Ralph Lauren kabeltrui',
    'in stock': 'op voorraad',
    '2 sold &middot; 1 in stock': '2 verkocht &middot; 1 op voorraad',
    'Profit this month': 'Winst deze maand',
    'Every item, one list': 'Elk artikel, &eacute;&eacute;n lijst',
    'Add an item with its buy price, or import a CSV or Excel file. A find you claim in your feed lands in the list by itself.':
        'Voeg een artikel toe met de aankoopprijs, of importeer een CSV- of Excel-bestand. Een vondst die je in je feed als gekocht markeert, komt vanzelf in de lijst.',
    'Profit per item and per month': 'Winst per artikel en per maand',
    'Mark an item sold and see the profit after the fees and costs you entered, added up per month.':
        'Markeer een artikel als verkocht en zie de winst na de kosten die je invulde, opgeteld per maand.',
    'Your numbers are the ones you type in. SNYPD does not read your Vinted account.':
        'Je cijfers zijn de cijfers die je zelf invult. SNYPD leest je Vinted-account niet.',
    'FREE &middot; DISCORD': 'GRATIS &middot; DISCORD',
    'Free Vinted deals, by brand.': 'Gratis Vinted-deals, per merk.',
    'Branded finds priced below what the same search usually shows, posted in the SNYPD Discord about 30 minutes after SNYPD users get them.': 'Merkvondsten die goedkoper zijn dan wat dezelfde zoekopdracht meestal toont, geplaatst in de SNYPD-Discord ongeveer 30 minuten nadat SNYPD-gebruikers ze krijgen.',
    '#RALPH-LAUREN': '#RALPH-LAUREN',
    'Very good': 'Heel goed',
    'Good': 'Goed',
    "Cheaper than 81% of this week's finds": 'Goedkoper dan 81% van de vondsten van deze week',
    "Cheaper than 77% of this week's finds": 'Goedkoper dan 77% van de vondsten van deze week',
    'JOIN THE DISCORD': 'WORD LID VAN DE DISCORD',
    'Free to join. No SNYPD account needed. Asking prices only.': 'Gratis. Geen SNYPD-account nodig. Alleen vraagprijzen.',
    'QUESTIONS': 'VRAGEN',
    'Before you start.': 'Voor je begint.',
    'Does SNYPD touch my Vinted account?': 'Komt SNYPD aan mijn Vinted-account?',
    'No. It reads public listings only. It never logs in, buys or messages.':
        'Nee. Het leest alleen openbare artikelen. Het logt nooit in, koopt nooit en stuurt geen berichten.',
    'Why does an alert have no price rating?': 'Waarom heeft een melding geen prijsbeoordeling?',
    'The rating needs 30 finds in the same condition in one week. A busy search gets there in a day or two. A narrow one, like one exact item in one size, often has fewer. The alert still arrives, just without the rating.':
        'De beoordeling heeft 30 vondsten in dezelfde staat in &eacute;&eacute;n week nodig. Een drukke zoekopdracht haalt dat in een dag of twee. Een smalle, zoals &eacute;&eacute;n exact artikel in &eacute;&eacute;n maat, heeft er vaak minder. De melding komt toch, alleen zonder beoordeling.',
    'Are these the prices items sold for?': 'Zijn dit de prijzen waarvoor artikelen verkocht zijn?',
    'No. They are asking prices of listings SNYPD saw. Vinted does not publish what items sell for, so SNYPD does not show sale prices or guess them.':
        'Nee. Het zijn vraagprijzen van artikelen die SNYPD zag. Vinted publiceert geen verkoopprijzen, dus SNYPD toont ze niet en raadt ze niet.',
    'Does it run with my laptop closed?': 'Loopt het met mijn laptop dicht?',
    'Paid plans, always. Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Betaalde plannen: altijd. Free: 24/7 in de eerste 3 dagen nadat je je eerste zoekopdracht opslaat, daarna alleen zolang je dashboard open is.',
    'What happens when the free days end?': 'Wat gebeurt er als de gratis dagen voorbij zijn?',
    'Nothing is charged: SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.':
        'Er wordt niets afgeschreven: SNYPD heeft geen kaart van jou. Je zoekopdracht loopt dan alleen zolang je dashboard open is, tot je een plan kiest.',
    'How do I cancel?': 'Hoe zeg ik op?',
    'Plans are billed monthly through Whop. Cancel any time; access runs to the end of the paid month. The Hunt Pass is one payment and ends by itself.':
        'Plannen worden maandelijks via Whop afgerekend. Je kunt altijd opzeggen; je toegang loopt tot het einde van de betaalde maand. De Hunt Pass is &eacute;&eacute;n betaling en stopt vanzelf.',
    'Can I get my money back?': 'Kan ik mijn geld terugkrijgen?',
    'Yes. A full refund on the first payment of a plan, within 14 days.': 'Ja. Volledige terugbetaling van de eerste betaling van een plan, binnen 14 dagen.',
    'How do I get extra free days?': 'Hoe krijg ik extra gratis dagen?',
    'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days of 24/7 checking and they get 2.':
        'Nodig een vriend uit met de link op je Account-pagina. Zodra zijn eerste zoekopdracht een artikel vindt, binnen 7 dagen na aanmelding, krijg jij 3 extra dagen 24/7 controle en hij 2.',
    'Alerts on iPhone?': 'Meldingen op iPhone?',
    'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts.':
        'Zet SNYPD eerst vanuit Safari op je beginscherm. Apple eist dat voor webmeldingen.',
    'Something else? Read the': 'Iets anders? Lees de',
    'full FAQ': 'volledige FAQ (EN)',
    'or ask on': 'of vraag het op',
    'Let it watch for you.': 'Laat het voor je opletten.',
    'Free account, no card.': 'Gratis account, geen kaart.',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · NIET VERBONDEN AAN VINTED',
    'Reads public listings only.': 'Leest alleen openbare artikelen.',
    'Support': 'Hulp',
    'Vinted bot': 'Vinted bot',
    'Vinted monitor': 'Vinted monitor (EN)',
    'Vinted bot UK': 'Vinted bot UK (EN)',
    'Vinted bot USA': 'Vinted bot USA (EN)',
    'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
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
    'Privacy': 'Privacy (EN)',
    'Terms': 'Voorwaarden (EN)',
    'Cookie settings': 'Cookie-instellingen',
    'Free plan, no card.': 'Gratis plan, geen kaart.',
}
