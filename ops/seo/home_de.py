# -*- coding: utf-8 -*-
"""German wording of the homepage. Read by ops/seo/gen_home_lang.py (see home_fr.py for the rules).
Informal "du", as on the German guide pages. The app itself (sign-up, dashboard, cookie bar) is English."""
NB = '&nbsp;'
LANG = 'de'
PATH = '/de'
OUT = 'de/index.html'
OG_LOCALE = 'de_DE'
THOUSANDS = '.'
ASOF = 'Stand: %s. %s %s'
MONTHS = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.']

TITLE = 'SNYPD - Vinted Bot und Monitor: Benachrichtigung bei neuen Anzeigen'
DESCRIPTION = ('Vinted Bot und Monitor für Reseller: SNYPD beobachtet deine Suchen und meldet sich, sobald eine neue '
               'Anzeige passt. Kein Autobuy, kein Vinted-Login nötig. Kostenloser Tarif.')
OG_ALT = 'SNYPD - Vinted Bot und Monitor, Benachrichtigung bei neuen Anzeigen'
LD = {
    'SNYPD is a Vinted monitor from Belgium that checks your Vinted searches about every 30 seconds to a minute and sends a push alert when a new matching listing appears; it never logs in to your Vinted account and never buys for you.':
        'SNYPD ist ein Vinted-Monitor aus Belgien, der deine Vinted-Suchen etwa alle 30 Sekunden bis eine Minute prüft und eine Push-Benachrichtigung schickt, sobald eine neue Anzeige passt; es meldet sich nie in deinem Vinted-Konto an und kauft nie für dich.',
    'Vinted alert bot and monitor for resellers: watches your saved Vinted searches and alerts you when a new matching listing appears. It never logs in to your Vinted account and never buys for you.':
        'Vinted Bot und Monitor für Reseller: beobachtet deine Vinted-Suchen und benachrichtigt dich, sobald eine neue Anzeige passt. Es meldet sich nie in deinem Vinted-Konto an und kauft nie für dich.',
    '"inLanguage": "en"': '"inLanguage": "de"',
}

LINKS = {
    '/': '/de',
    '/support': '/de/support',
    '/vinted-bot': '/de/vinted-bot',
    '/vinted-saved-search-alerts': '/de/vinted-benachrichtigung-neue-artikel',
    '/vinted-notifications-not-working': '/de/vinted-benachrichtigung-funktioniert-nicht',
    '/vinted-saved-searches': '/de/vinted-gespeicherte-suchen',
    '/vinted-price-drop-notifications': '/de/vinted-preis-gesenkt-benachrichtigung',
    '/vinted-bot-comparison': '/de/vinted-bot-vergleich',
    '/vinted-price-guide': '/de/vinted-preise',
    '/vinted-price-guide/nike-dunk-low': '/de/vinted-preise/nike-dunk-low',
    '/vinted-price-checker': '/de/vinted-preis-checker',
    '/vinted-sold-items': '/de/vinted-verkaufte-artikel-sehen',
}
LINK_SWAP = {'/de/vinted-bot': '/vinted-bot'}

ATTRS = {
    'e.g. jordan 1 travis scott': 'z. B. jordan 1 travis scott',
    'Max price': 'Max. Preis',
    'Maximum price (optional)': 'Höchstpreis (optional)',
    'A SNYPD feed card: Polo Ralph Lauren cable knit jumper, 12 euros, cheaper than 82% of this hunt\'s finds this week':
        'Eine Karte aus dem SNYPD-Feed: Polo Ralph Lauren Zopfstrickpullover, 12 Euro, günstiger als 82' + NB + '% der Funde dieser Suche in dieser Woche',
    'Play the 14 second video': 'Das 14-Sekunden-Video abspielen',
    'Palace hoodie: typical asking price per day from 15 Oct 2026 to 24 Nov 2026, with the normal range and the number of listings':
        'Palace hoodie: typischer Angebotspreis pro Tag vom 15. Okt. 2026 bis 24. Nov. 2026, mit der normalen Spanne und der Zahl der Anzeigen',
    'Legal': 'Rechtliches',
    'Menu': 'Menü',
    'SNYPD': 'SNYPD',
}

JS = [
    ("btn.textContent = 'PAUSE MOTION';", "btn.textContent = 'ANIMATION ANHALTEN';"),
    ("paused ? 'PLAY MOTION' : 'PAUSE MOTION'", "paused ? 'ANIMATION STARTEN' : 'ANIMATION ANHALTEN'"),
    ("'&#8635; REPLAY'", "'&#8635; NOCHMAL'"),
    ("'e.g. nike dunk'", "'z. B. nike dunk'"),
    ("return '€' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + (p[1] ? '.' + p[1] : '');",
     "return p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + (p[1] ? ',' + p[1] : '') + '\\u00a0€';"),
    ("['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']",
     "['Januar', 'Februar', 'M\\u00e4rz', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']"),
    ("return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' to ' + Number(b[2]) + ' ' + MON",
     "return Number(a[2]) + '. ' + MON[Number(a[1]) - 1] + ' bis ' + Number(b[2]) + '. ' + MON"),
    ("String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + ' listings · vinted.be'",
     "String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + ' Anzeigen · vinted.be'"),
    ("it.name.en", "(it.name.de || it.name.en)"),
    ("a.name.en < b.name.en", "(a.name.de || a.name.en) < (b.name.de || b.name.en)"),
    ("byId[id].name.en", "(byId[id].name.de || byId[id].name.en)"),
    ("it.url.en", "(it.url.de || it.url.en)"),
    ("{ sneakers: 'Sneakers', clothing: 'Clothing', accessories: 'Bags, watches, jewellery' }",
     "{ sneakers: 'Sneaker', clothing: 'Kleidung', accessories: 'Taschen, Uhren, Schmuck' }"),
    ("'This demo covers ' + items.length + ' items of the free price guide.'",
     "'Diese Demo umfasst die ' + items.length + ' Artikel des kostenlosen Preisguides.'"),
    ("open ? 'CLOSE' : 'MENU'", "open ? 'ZU' : 'MEN\\u00dc'"),
    ("['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']",
     "['Jan.', 'Feb.', 'M\\u00e4rz', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.']"),
    ("function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }",
     "function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.'); }"),
    ("'As of ' + when.getUTCDate() + ' '", "'Stand: ' + when.getUTCDate() + '. '"),
]

KEEP = {
    'SNYPD', 'DISCORD', 'Discord', 'SOLO', 'KICKSTART', 'PRO', 'ELITE', 'FAQ', 'Cookies',
    'polo ralph lauren knit', 'Nike Dunk Low', 'The North Face 1996 Nuptse', 'Stussy T-shirt', 'New Balance 990',
    'Palace hoodie', 'Vinted bot (NL)', 'Bot Vinted (FR)', 'Bot Vinted (IT)', 'Bot de Vinted (ES)', 'Bot Vinted (PL)',
    'Vinted bot (SV)', 'Carhartt Detroit jacket', 'HUNT PASS',
}

T = {
    'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': TITLE,
    'HOW IT WORKS': 'SO GEHT&rsquo;S',
    'PRICING': 'PREISE',
    'LOG IN': 'LOGIN',
    'START FREE': 'GRATIS TESTEN',
    'START': 'START',
    'MENU': 'MENÜ',
    'YOU&rsquo;RE NOT SLOW. YOU&rsquo;RE OUTNUMBERED.': 'DU BIST NICHT LANGSAM. DIE ANDEREN SIND MEHR.',
    'New Vinted listings,': 'Neue Vinted-Anzeigen,',
    'sent to you.': 'direkt zu dir.',
    'SNYPD checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'SNYPD prüft deine Vinted-Suchen etwa alle 30 Sekunden bis eine Minute. Aktive Suchen bekommen eine Preisbewertung.',
    'Checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'Prüft deine Vinted-Suchen etwa alle 30 Sekunden bis eine Minute. Aktive Suchen bekommen eine Preisbewertung.',
    'SNYPD &middot; now': 'SNYPD &middot; jetzt',
    'SAMPLE': 'BEISPIEL',
    'New find': 'Neuer Fund',
    'Jordan 1 Low Travis Scott &mdash;': 'Jordan 1 Low Travis Scott &mdash;',
    "Cheaper than 76% of this week's finds": 'Günstiger als 76' + NB + '% der Funde dieser Woche',
    'WHAT ARE YOU HUNTING?': 'WAS SUCHST DU?',
    'WATCH IT FOR ME': 'FÜR MICH BEOBACHTEN',
    'WATCH IT': 'BEOBACHTEN',
    'CONTINUE WITH GOOGLE': 'WEITER MIT GOOGLE',
    'accounts &middot;': 'Konten &middot;',
    'purchases logged by users': 'von Nutzern eingetragene Käufe',
    '(27 Nov 2026)': '(27. Nov. 2026)',
    'Free for 3 days: your first search runs 24/7 with alerts. No card.':
        '3 Tage kostenlos: deine erste Suche läuft rund um die Uhr mit Benachrichtigungen. Ohne Karte.',
    'Then from &euro;3.99. No Vinted password needed.': 'Danach ab 3,99' + NB + '&euro;. Kein Vinted-Passwort nötig.',
    '14 SECONDS &middot; NO SOUND': '14 SEKUNDEN &middot; OHNE TON',
    '&#9654; PLAY': '&#9654; ABSPIELEN',
    'A new find lands in your feed': 'Ein neuer Fund landet in deinem Feed',
    'Rated against this week&rsquo;s finds': 'Bewertet im Vergleich zu den Funden dieser Woche',
    'You buy on Vinted yourself': 'Du kaufst selbst auf Vinted',
    'Built by a Belgian sneaker reseller:': 'Gebaut von einem belgischen Sneaker-Reseller:',
    '150+ sales, 3.8k Instagram followers. Made in the open with resellers on':
        'über 150 Verkäufe, 3,8k Instagram-Follower. Offen entwickelt mit Resellern auf',
    'accounts': 'Konten',
    'purchases logged by users with &ldquo;I bought it&rdquo;': 'von Nutzern mit &bdquo;I bought it&ldquo; eingetragene Käufe',
    'between checks (measured median)': 'zwischen zwei Prüfungen (gemessener Median)',
    "listings matched to users' searches": 'Anzeigen, die zu Suchen der Nutzer passten',
    'Vinted logins: public listings only': 'Vinted-Logins: nur öffentliche Anzeigen',
    '&ldquo;The whole sniper is working great&rdquo;': '&bdquo;Der ganze Sniper funktioniert super&ldquo;',
    'Pro customer &middot; on Discord, 8 Nov 2026': 'Pro-Kunde &middot; auf Discord, 8. Nov. 2026 &middot; aus dem Englischen',
    '&ldquo;Your website is genuinely impressive for a tool that&rsquo;s only been around for a month.&rdquo;':
        '&bdquo;Eure Website ist wirklich beeindruckend für ein Tool, das es erst seit einem Monat gibt.&ldquo;',
    'Reseller, used the free trial &middot; on Discord, 14 Nov 2026': 'Reseller, hat die kostenlose Testphase genutzt &middot; auf Discord, 14. Nov. 2026 &middot; aus dem Englischen',
    '&ldquo;Getting into an item&rsquo;s listing takes just one click, which makes the whole experience really smooth and efficient.&rdquo;':
        '&bdquo;Zur Anzeige eines Artikels braucht es nur einen Klick, das macht alles richtig flüssig und effizient.&ldquo;',
    'Alerts where you want them': 'Benachrichtigungen, wo du sie willst',
    'Push on your phone or computer, or in your own private Discord thread. Discord alerts come with every paid plan, the Hunt Pass and a running trial.':
        'Als Push auf Handy oder Computer oder in deinem privaten Discord-Thread. Discord-Benachrichtigungen gibt es in jedem bezahlten Tarif, mit dem Hunt Pass und in der laufenden Testphase.',
    'Every Vinted site in Europe and the US': 'Jede Vinted-Seite in Europa und den USA',
    '26 sites, from vinted.fr and vinted.co.uk to vinted.com. Paste a search link from yours.':
        '26 Seiten, von vinted.de und vinted.fr bis vinted.com. Füge einen Suchlink von deiner ein.',
    'Phone and computer': 'Handy und Computer',
    'A web app for iPhone, Android, Windows and Mac. Nothing to download from a store.':
        'Eine Web-App für iPhone, Android, Windows und Mac. Kein Download aus einem Store.',
    'Three steps. Then your phone does the watching.': 'Drei Schritte. Dann passt dein Handy für dich auf.',
    'Set it up once. This is what each step looks like.': 'Einmal einrichten. So sieht jeder Schritt aus.',
    'Max &euro;25': 'Max. 25' + NB + '&euro;',
    'Say what you want': 'Sag, was du suchst',
    'A few words and a max price, or a Vinted search link.': 'Ein paar Wörter und ein Höchstpreis oder ein Vinted-Suchlink.',
    'checked &middot; nothing new': 'geprüft &middot; nichts Neues',
    'checked &middot; 1 new find': 'geprüft &middot; 1 neuer Fund',
    'SNYPD checks Vinted': 'SNYPD prüft Vinted',
    'About every 30 seconds to a minute, around the clock.': 'Etwa alle 30 Sekunden bis eine Minute, rund um die Uhr.',
    'Polo Ralph Lauren cable knit &mdash;': 'Polo Ralph Lauren Zopfstrick &mdash;',
    'Cheaper than 82% of this week&rsquo;s finds': 'Günstiger als 82' + NB + '% der Funde dieser Woche',
    'Open on Vinted &rarr;': 'Auf Vinted öffnen &rarr;',
    'You get the alert': 'Du bekommst die Benachrichtigung',
    'You buy on Vinted. SNYPD never buys or messages for you.': 'Du kaufst auf Vinted. SNYPD kauft nie für dich und schreibt keine Nachrichten.',
    'START FREE &middot; NO CARD': 'GRATIS TESTEN &middot; OHNE KARTE',
    'Pick how long you need it.': 'Wähle, wie lange du es brauchst.',
    'ONE ITEM &middot; NO SUBSCRIPTION': 'EIN ARTIKEL &middot; KEIN ABO',
    'once': 'einmalig',
    '1 search &middot; 24/7 for 30 days &middot; paid once, no subscription': '1 Suche &middot; 30 Tage rund um die Uhr &middot; einmal zahlen, kein Abo',
    'GET HUNT PASS': 'HUNT PASS HOLEN',
    'ONE SEARCH, ALWAYS ON': 'EINE SUCHE, IMMER AN',
    '/ mo': '/ Monat',
    '1 search &middot; runs 24/7, even with your dashboard closed': '1 Suche &middot; läuft rund um die Uhr, auch bei geschlossenem Dashboard',
    'START SOLO': 'SOLO WÄHLEN',
    'TWO SEARCHES': 'ZWEI SUCHEN',
    '2 searches &middot; runs 24/7, even with your dashboard closed': '2 Suchen &middot; laufen rund um die Uhr, auch bei geschlossenem Dashboard',
    'START KICKSTART': 'KICKSTART WÄHLEN',
    'FOR RESELLERS &middot; MOST COMPLETE': 'FÜR RESELLER &middot; AM UMFANGREICHSTEN',
    '/ mo &middot; VAT incl.': '/ Monat &middot; inkl. MwSt.',
    '5 active Vinted searches': '5 aktive Vinted-Suchen',
    ', running 24/7': ', rund um die Uhr',
    'Price rating and &ldquo;only the cheap ones&rdquo; alerts': 'Preisbewertung und Benachrichtigungen &bdquo;nur die günstigen&ldquo;',
    "Check a price, What's moving, weekly report": 'Preis prüfen, Was sich bewegt, Wochenbericht',
    'START PRO': 'PRO WÄHLEN',
    'HEAVY RESELLING': 'VIEL RESELLING',
    'Everything in Pro + 10 searches': 'Alles aus Pro + 10 Suchen',
    'START ELITE': 'ELITE WÄHLEN',
    'Not sure yet?': 'Noch unsicher?',
    '1 search &middot; 24/7 for 3 days, then while your dashboard is open &middot; free Discord':
        '1 Suche &middot; 3 Tage rund um die Uhr, danach solange dein Dashboard offen ist &middot; kostenloser Discord',
    '. No card.': '. Ohne Karte.',
    'Compare all plans &rarr;': 'Alle Tarife vergleichen &rarr;',
    'VAT included. Card &middot; Apple Pay &middot; Google Pay.': 'Inkl. MwSt. Karte &middot; Apple Pay &middot; Google Pay.',
    'TRY IT &middot; NO SIGN-UP': 'AUSPROBIEREN &middot; OHNE ANMELDUNG',
    'What is it worth on Vinted? Check a price.': 'Was ist es auf Vinted wert? Prüf einen Preis.',
    'Pick an item, set your margin, see the most you should pay.': 'Wähle einen Artikel, stell deine Marge ein und sieh, was du höchstens zahlen solltest.',
    'ITEM': 'ARTIKEL',
    '2,528 listings &middot; vinted.be &middot; 23 November to 7 December 2026': '2.528 Anzeigen &middot; vinted.be &middot; 23. November bis 7. Dezember 2026',
    'QUICK SALE': 'SCHNELLER VERKAUF',
    'a quarter of listings ask less': 'ein Viertel der Anzeigen verlangt weniger',
    'TYPICAL': 'TYPISCH',
    'half ask less, half ask more': 'die Hälfte verlangt weniger, die Hälfte mehr',
    'PATIENT': 'MIT GEDULD',
    'a quarter of listings ask more': 'ein Viertel der Anzeigen verlangt mehr',
    'Your margin': 'Deine Marge',
    'Pay at most': 'Zahl höchstens',
    'ALERT ME UNDER': 'BENACHRICHTIGE MICH UNTER',
    'PRICES BY CONDITION': 'PREISE NACH ZUSTAND',
    'All 35 items in the free Vinted price guide &rarr;': 'Alle 35 Artikel im kostenlosen Vinted-Preisguide &rarr;',
    'Vinted Market Report, November 2026: 629,839 listings &rarr;': 'Vinted Market Report, November 2026: 629.839 Anzeigen (EN) &rarr;',
    'This demo covers the items of the free price guide.': 'Diese Demo umfasst die Artikel des kostenlosen Preisguides.',
    'During the free trial you get 10 of these.': 'In der kostenlosen Testphase hast du 10 davon.',
    'FOR RESELLERS': 'FÜR RESELLER',
    'Know the price before you buy.': 'Kenn den Preis, bevor du kaufst.',
    'A price rating on your finds.': 'Eine Preisbewertung für deine Funde.',
    'Each new find is compared with what your search found this week, in the same condition.':
        'Jeder neue Fund wird mit dem verglichen, was deine Suche diese Woche gefunden hat, im gleichen Zustand.',
    'PAID PLANS &middot; TRIAL': 'BEZAHLTE TARIFE &middot; TESTPHASE',
    'Check a price.': 'Preis prüfen.',
    'Type any item: quick-sale, typical and patient price by condition.':
        'Gib einen beliebigen Artikel ein: Preis für schnellen Verkauf, typischer Preis und Preis mit Geduld, nach Zustand.',
    'PRO &middot; ELITE &middot; 10 IN THE TRIAL': 'PRO &middot; ELITE &middot; 10 IN DER TESTPHASE',
    "What's moving.": 'Was sich bewegt.',
    'About 200 popular items, followed every day: where sellers now ask more, or less.':
        'Rund 200 beliebte Artikel, täglich verfolgt: wo Verkäufer jetzt mehr verlangen oder weniger.',
    'PRO &middot; ELITE &middot; TRIAL': 'PRO &middot; ELITE &middot; TESTPHASE',
    'What&rsquo;s moving': 'Was sich bewegt',
    'EU asking prices (EUR) &middot; board of 24 Nov 2026': 'Angebotspreise EU (EUR) &middot; Stand 24. Nov. 2026',
    'ASKING PRICES RISING': 'ANGEBOTSPREISE STEIGEN',
    'Jackets &amp; coats': 'Jacken &amp; Mäntel',
    'Tops &amp; knitwear': 'Oberteile &amp; Strick',
    'Sneakers': 'Sneaker',
    'ASKING PRICES FALLING': 'ANGEBOTSPREISE FALLEN',
    'Columbia jacket': 'Columbia Jacke',
    'Ralph Lauren jumper': 'Ralph Lauren Pullover',
    '70 items were on the board that day; 6 more were hidden because their mix of listings changed too much to call a direction.':
        '70 Artikel standen an dem Tag auf dem Board; 6 weitere waren ausgeblendet, weil sich ihre Mischung an Anzeigen zu stark geändert hatte, um eine Richtung zu nennen.',
    '15 Oct 2026 to 24 Nov 2026 &middot;': '15. Okt. 2026 bis 24. Nov. 2026 &middot;',
    '15 Oct 2026': '15. Okt. 2026',
    '24 Nov 2026': '24. Nov. 2026',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen.':
        'Linie: typischer Angebotspreis. Band: normale Spanne (die mittlere Hälfte der Angebotspreise). Balken: gesehene Anzeigen.',
    'Typical now': 'Typisch jetzt',
    'Normal range': 'Normale Spanne',
    'Listings (7 days)': 'Anzeigen (7 Tage)',
    'Sellers': 'Verkäufer',
    'Sellers now ask 11% less than 8 to 21 days ago. Cheaper to source than it was; harder to sell at the old price.':
        'Verkäufer verlangen jetzt 11' + NB + '% weniger als vor 8 bis 21 Tagen. Günstiger einzukaufen als zuvor; schwerer zum alten Preis zu verkaufen.',
    'SHOW THE 5-WEEK CHART': '5-WOCHEN-DIAGRAMM ZEIGEN',
    'TRY IT FREE &middot; NO CARD': 'GRATIS TESTEN &middot; OHNE KARTE',
    'FOR RESELLERS &middot; STOCK': 'FÜR RESELLER &middot; BESTAND',
    'Know what you hold and what you made.': 'Wisse, was du auf Lager hast und was du verdient hast.',
    'A stock list inside your SNYPD dashboard: what you bought, what it cost, what it sold for.':
        'Eine Bestandsliste in deinem SNYPD-Dashboard: was du gekauft hast, was es gekostet hat, für wie viel es verkauft wurde.',
    'STOCK &middot; NOVEMBER': 'BESTAND &middot; NOVEMBER',
    'BOUGHT': 'EINKAUF',
    'SOLD': 'VERKAUF',
    'COSTS': 'KOSTEN',
    'PROFIT': 'GEWINN',
    'Polo Ralph Lauren cable knit': 'Polo Ralph Lauren Zopfstrick',
    'in stock': 'auf Lager',
    '2 sold &middot; 1 in stock': '2 verkauft &middot; 1 auf Lager',
    'Profit this month': 'Gewinn diesen Monat',
    'Every item, one list': 'Jeder Artikel, eine Liste',
    'Add an item with its buy price, or import a CSV or Excel file. A find you claim in your feed lands in the list by itself.':
        'Füge einen Artikel mit Kaufpreis hinzu oder importiere eine CSV- oder Excel-Datei. Ein Fund, den du in deinem Feed als gekauft markierst, landet von selbst in der Liste.',
    'Profit per item and per month': 'Gewinn pro Artikel und pro Monat',
    'Mark an item sold and see the profit after the fees and costs you entered, added up per month.':
        'Markiere einen Artikel als verkauft und sieh den Gewinn nach den Gebühren und Kosten, die du eingetragen hast, pro Monat summiert.',
    'Your numbers are the ones you type in. SNYPD does not read your Vinted account.':
        'Deine Zahlen sind die, die du eingibst. SNYPD liest dein Vinted-Konto nicht.',
    'QUESTIONS': 'FRAGEN',
    'Before you start.': 'Bevor du startest.',
    'Does SNYPD touch my Vinted account?': 'Greift SNYPD auf mein Vinted-Konto zu?',
    'No. It reads public listings only. It never logs in, buys or messages.':
        'Nein. Es liest nur öffentliche Anzeigen. Es meldet sich nie an, kauft nie und schreibt keine Nachrichten.',
    'Why does an alert have no price rating?': 'Warum hat eine Benachrichtigung keine Preisbewertung?',
    'The rating needs 30 finds in the same condition in one week. A busy search gets there in a day or two. A narrow one, like one exact item in one size, often has fewer. The alert still arrives, just without the rating.':
        'Die Bewertung braucht 30 Funde im gleichen Zustand in einer Woche. Eine aktive Suche schafft das in ein bis zwei Tagen. Eine enge Suche, etwa ein bestimmter Artikel in einer Größe, hat oft weniger. Die Benachrichtigung kommt trotzdem, nur ohne Bewertung.',
    'Are these the prices items sold for?': 'Sind das die Preise, zu denen Artikel verkauft wurden?',
    'No. They are asking prices of listings SNYPD saw. Vinted does not publish what items sell for, so SNYPD does not show sale prices or guess them.':
        'Nein. Es sind Angebotspreise der Anzeigen, die SNYPD gesehen hat. Vinted veröffentlicht keine Verkaufspreise, also zeigt SNYPD keine und schätzt sie auch nicht.',
    'Does it run with my laptop closed?': 'Läuft es, wenn mein Laptop zu ist?',
    'Paid plans, always. Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Bezahlte Tarife: immer. Free: rund um die Uhr in den ersten 3 Tagen, nachdem du deine erste Suche gespeichert hast, danach nur solange dein Dashboard offen ist.',
    'What happens when the free days end?': 'Was passiert, wenn die kostenlosen Tage enden?',
    'Nothing is charged: SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.':
        'Es wird nichts abgebucht: SNYPD hat keine Karte von dir. Deine Suche läuft dann nur, solange dein Dashboard offen ist, bis du einen Tarif wählst.',
    'How do I cancel?': 'Wie kündige ich?',
    'Plans are billed monthly through Whop. Cancel any time; access runs to the end of the paid month. The Hunt Pass is one payment and ends by itself.':
        'Tarife werden monatlich über Whop abgerechnet. Du kannst jederzeit kündigen; der Zugang läuft bis zum Ende des bezahlten Monats. Der Hunt Pass ist eine einmalige Zahlung und endet von selbst.',
    'Can I get my money back?': 'Bekomme ich mein Geld zurück?',
    'Yes. A full refund on the first payment of a plan, within 14 days.': 'Ja. Volle Rückerstattung der ersten Zahlung eines Tarifs, innerhalb von 14 Tagen.',
    'How do I get extra free days?': 'Wie bekomme ich zusätzliche kostenlose Tage?',
    'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days of 24/7 checking and they get 2.':
        'Lade einen Freund mit dem Link auf deiner Account-Seite ein. Sobald seine erste Suche eine Anzeige findet, innerhalb von 7 Tagen nach der Anmeldung, bekommst du 3 zusätzliche Tage Prüfung rund um die Uhr und er 2.',
    'Alerts on iPhone?': 'Benachrichtigungen auf dem iPhone?',
    'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts.':
        'Füge SNYPD zuerst in Safari zum Home-Bildschirm hinzu. Apple verlangt das für Web-Benachrichtigungen.',
    'Something else? Read the': 'Noch etwas? Lies die',
    'full FAQ': 'vollständige FAQ (EN)',
    'or ask on': 'oder frag auf',
    'Let it watch for you.': 'Lass es für dich aufpassen.',
    'Free account, no card.': 'Kostenloses Konto, ohne Karte.',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · NICHT MIT VINTED VERBUNDEN',
    'Reads public listings only.': 'Liest nur öffentliche Anzeigen.',
    'Support': 'Hilfe',
    'Vinted bot': 'Vinted Bot',
    'Vinted monitor': 'Vinted monitor (EN)',
    'Vinted bot UK': 'Vinted bot UK (EN)',
    'Vinted bot USA': 'Vinted bot USA (EN)',
    'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
    'Vinted notifications': 'Vinted-Benachrichtigungen',
    'Vinted notifications not working': 'Vinted-Benachrichtigung funktioniert nicht',
    'Vinted saved searches': 'Gespeicherte Suchen auf Vinted',
    'Vinted price drop alerts': 'Benachrichtigung bei Preissenkung',
    'Vinted bots compared': 'Vinted Bots im Vergleich',
    'Vinted price guide': 'Vinted-Preisguide',
    'Vinted price checker': 'Vinted Preis-Checker',
    'Can you see sold items on Vinted?': 'Verkaufte Artikel auf Vinted sehen?',
    'Vinted market report': 'Vinted market report (EN)',
    'Vinted deals': 'Vinted deals (EN)',
    'Vinted fees': 'Vinted fees (EN)',
    'Vinted Bot (DE)': 'Vinted bot (EN)',
    'Privacy': 'Datenschutz (EN)',
    'Terms': 'AGB (EN)',
    'Contact': 'Kontakt',
    'Cookie settings': 'Cookie-Einstellungen',
    'Free plan, no card.': 'Kostenloser Tarif, ohne Karte.',
}
