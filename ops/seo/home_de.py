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
DESCRIPTION = 'Push-Benachrichtigung, sobald eine neue Vinted-Anzeige zu deiner Suche passt, etwa alle 30 Sekunden bis eine Minute geprüft. Kein Vinted-Login. Kostenlos.'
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

# placeholder, aria-label, alt and title texts
ATTRS = {'Main': 'Hauptmenü',
 'Pause motion': 'Bewegung anhalten',
 'Menu': 'Menü',
 'Item or Vinted link': 'Artikel oder Vinted-Link',
 'Max price': 'Max. Preis',
 'Reviews': 'Bewertungen',
 'SNYPD in numbers': 'SNYPD in Zahlen',
 'Black polo shirt with the word Munich on the chest': 'Schwarzes Poloshirt mit dem Wort Munich auf der Brust',
 'Would you buy it?': 'Würdest du es kaufen?',
 'Nike Dunk Low': 'Nike Dunk Low',
 'Guides': 'Ratgeber'}

# every text the page's scripts show; same names and {fields} as window.TX in index.html
TX = {'loc': 'de-DE',
 'dec': ',',
 'eur': '{n}\xa0€',
 'usual': '{p} üblich',
 'deal': 'Erster Monat {p} mit FAST50, bis 5. Jan.',
 'one': '1 Suche',
 'many': '{n} Suchen',
 'passlen': '{p} einmalig, 30 Tage',
 'newfind': 'neuer Fund',
 'good': 'Gutes Auge.',
 'fair': 'Kann man so sehen.',
 'vote': 'Das sind <em>{a} unter</em> den üblichen {b}.',
 'items': [['Zopfstrickpullover', 'Sehr gut'],
           ['Strickpulli', 'Gut'],
           ['Trainingsjacke', 'Sehr gut'],
           ['Pufferjacke', 'Gut'],
           ['Ledertasche', 'Neu mit Etikett'],
           ['Poloshirt Munich', 'Sehr gut']],
 'under': '{p} unter üblich',
 'underfull': '{p} unter dem üblichen Preis',
 'now': 'jetzt',
 'justnow': 'gerade eben',
 'ago': 'vor {n} Min.',
 'example': 'Beispiel',
 'sample': 'Beispieldaten',
 'mkt': '{i}: meist {p}',
 'half': 'Die Hälfte verlangt {a} bis {b}.',
 'three4': '{p}: günstiger als 3 von 4 Verkäufern',
 'max': 'max. {n}',
 'any': 'jeder Preis',
 'lim': 'unter|under|below',
 'paste': 'Melde dich erst an und füg dann deinen Vinted-Link ein. So bleiben alle Filter erhalten.',
 'bad': 'Gib den Preis als Zahl ein, zum Beispiel 25.',
 'low': 'Das niedrigste Limit ist 1.',
 'whole': 'Limits gehen derzeit nur in ganzen Beträgen, wir nehmen also {p}.',
 'read': 'Aus deinem Link gelesen: {q} auf {s}.',
 'readf': 'Aus deinem Link gelesen: {q} auf {s}, mit deinen Filtern.',
 'ask': 'Ist {n} dein Höchstpreis? Dann schreib ihn ins Preisfeld.',
 'abroad': 'Max. {p}, auf {s}.',
 'said': 'Höchstpreis {p}, aus deiner Eingabe gelesen.',
 'usually': 'Verkäufer verlangen meist {p} für {i}.',
 'quart': 'Mindestens 1 von 4 Anzeigen lag bei {p} oder weniger.',
 'quartu': 'Mindestens 1 von 4 Anzeigen lag unter {p}.',
 'use': '{p} als Höchstpreis nehmen',
 'short': 'Artikel oder Link',
 'first': 'Schreib zuerst, was du suchst.',
 'seen': '{n} Anzeigen auf vinted.be, {w}',
 'win': '{a} bis {b}',
 'alert': 'Melde alles unter {p}',
 'from': 'Aus {n} Angebotspreisen auf vinted.be, {w}. Ohne Gebühren.',
 'slider': '{m} %, zahl höchstens {p}, üblich {u}',
 'more': 'Mehr Artikel',
 'play': 'Bewegung starten',
 'pause': 'Bewegung anhalten',
 'tags': ['Nike Dunk Low',
          'Levi’s 501',
          'Carhartt Detroit Jacke',
          'Longchamp Le Pliage',
          'Seiko 5',
          'Patagonia Fleece',
          'Adidas Samba',
          'Pandora Armband',
          'Dickies 874',
          'Jordan 1 Mid'],
 'nf': '1 Fund',
 'nfs': '{n} Funde',
 'every': 'Jeder Fund',
 'cheap': 'Nur günstige'}

# exact script text -> other script text (none needed since 27 Dec 2026: the texts live in TX)
JS = []

# text pieces that stay as they are (names, sites, product words)
KEEP = {'Bot Vinted (FR)',
 'Bot Vinted (IT)',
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
 'Vinted bot (NL)',
 'Vinted bot (SV)'}

T = {'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': 'SNYPD - Vinted Bot und Monitor: Benachrichtigung bei neuen Anzeigen',
 'Skip to content': 'Zum Inhalt',
 'How it works': 'So geht’s',
 'Pricing': 'Preise',
 'For resellers': 'Für Reseller',
 'Price guide': 'Preisguide',
 'Questions': 'Fragen',
 'Log in': 'Login',
 'Start free': 'Gratis testen',
 'Pause motion': 'Bewegung anhalten',
 'Sample data': 'Beispieldaten',
 'Finds': 'Funde',
 'Prices': 'Preise',
 'Bought': 'Gekauft',
 'Watching': 'Aktiv',
 '6 fresh finds': '6 neue Funde',
 '5 searches, checked just now': '5 Suchen, gerade geprüft',
 'All': 'Alle',
 'cable knit jumper': 'Zopfpullover',
 'track top': 'Trainingsjacke',
 'leather purse': 'Ledertasche',
 'puffer jacket': 'Pufferjacke',
 'polo shirt': 'Poloshirt',
 '5 searches running': '5 Suchen laufen',
 'Your finds land here.': 'Hier landen deine Funde.',
 'Each one with its photo, its price and a link to the listing on Vinted.': 'Jeder mit Foto, Preis und Link zur Anzeige auf Vinted.',
 'usually asked': 'üblicher Preis',
 'Half ask': 'Die Hälfte verlangt',
 'Price rating': 'Preisbewertung',
 'Starts once your search has 30 finds in the same condition in a week.': 'Startet, sobald deine Suche 30 Funde im gleichen Zustand in einer Woche hat.',
 'Checking starts when you do.': 'Die Suche startet, wenn du startest.',
 'SNYPD watches Vinted for you': 'SNYPD checkt Vinted für dich',
 'Type what you want. You get an alert when a new listing matches.': 'Tipp ein, was du suchst. Passt eine neue Anzeige, melden wir uns.',
 'What are you hunting?': 'Was suchst du?',
 'Max price, optional': 'Höchstpreis, optional',
 'Watch it for me': 'Für mich beobachten',
 'Free for 3 days, no card, no Vinted password.': '3 Tage gratis, ohne Karte und Vinted-Passwort.',
 'Continue with Google': 'Weiter mit Google',
 '98% of push alerts sent within 5 seconds of a find': '98 % der Push-Nachrichten gehen binnen 5 Sekunden nach einem Fund raus',
 'Checked all day and all night': 'Geprüft bei Tag und Nacht',
 'About every 30 seconds to a minute, also while you sleep.': 'Etwa alle 30 Sekunden bis eine Minute, auch während du schläfst.',
 'Know if the price is good': 'Sieh, ob der Preis gut ist',
 'See what sellers usually ask, and how many of them want more than the price you found.': 'Sieh, was Verkäufer meist verlangen und wie viele mehr wollen als den Preis, den du gefunden hast.',
 'Alerts go out within seconds': 'Alerts gehen in Sekunden raus',
 'On your phone, computer or Discord. One tap opens the listing, and you buy on Vinted yourself.': 'Auf Handy, Computer oder Discord. Einmal tippen öffnet die Anzeige, '
                                                                                                   'kaufen tust du selbst auf Vinted.',
 '&ldquo;Saves time that would otherwise need to be spent refreshing vinted&rdquo;': '„Spart die Zeit, die man sonst mit dem Aktualisieren von Vinted verbringt“',
 '&ldquo;I bought the pro subscription and it paid itself off pretty much immediately&rdquo;': '„Ich habe das Pro-Abo gekauft und es hat sich praktisch gleich bezahlt '
                                                                                               'gemacht“',
 'insetpinches, Pro customer, on Whop, December 2026': 'insetpinches, Pro-Tarif, auf Whop, Dezember 2026, aus dem Englischen',
 'Found with SNYPD, bought on Vinted': 'Mit SNYPD gefunden, auf Vinted gekauft',
 'By 26 December, 106 people had marked a find as bought.': 'Bis zum 26. Dezember hatten 106 Personen einen Fund als gekauft markiert.',
 'Three of their finds:': 'Drei davon:',
 'Supreme colour-block hoodie': 'Supreme Hoodie, mehrfarbig',
 '19 December': '19. Dezember',
 'PlayStation 4 Slim with 4 games': 'PlayStation 4 Slim mit 4 Spielen',
 '16 December': '16. Dezember',
 '14 December': '14. Dezember',
 '&ldquo;I get ads [listings] in seconds everytime from Vinted.&rdquo;': '„Ich bekomme die Anzeigen von Vinted jedes Mal in Sekunden.“',
 'snkrs, Kickstart customer, on Whop': 'snkrs, Kickstart-Tarif, auf Whop, aus dem Englischen',
 '&ldquo;Vinted monitoring is working better then expected!! Also the Market research tool is of big help.&rdquo;': '„Die Vinted-Überwachung läuft besser als erwartet!! '
                                                                                                                    'Auch das Marktforschungs-Tool hilft sehr.“',
 'amad, on Whop': 'amad, auf Whop, aus dem Englischen',
 'See us on Trustpilot': 'Auf Trustpilot ansehen',
 'Read them in full on Whop': 'Ganz lesen auf Whop (EN)',
 'How many things are you hunting?': 'Wie viele Dinge suchst du?',
 'Each one gets its own search, day and night.': 'Jedes bekommt seine eigene Suche, Tag und Nacht.',
 'Searches': 'Suchen',
 'Start with 1 free search': 'Mit 1 Gratis-Suche starten',
 '3 days free. No card, no payment upfront.': '3 Tage kostenlos. Ohne Karte, keine Vorauszahlung.',
 'Just one item?': 'Nur ein Artikel?',
 'Hunt Pass': 'Hunt Pass',
 'once, 30 days': 'einmalig, 30 Tage',
 'For one item you want. One search, day and night. Ends by itself.': 'Für einen Artikel, den du willst. Eine Suche, Tag und Nacht. Endet von selbst.',
 'Get the pass': 'Pass holen',
 'a month': 'im Monat',
 'One search, day and night.': 'Eine Suche, Tag und Nacht.',
 'Choose Solo': 'Solo wählen',
 'Two searches, plus the paid Discord channels.': 'Zwei Suchen, dazu die Discord-Kanäle für Zahler.',
 'Choose Kickstart': 'Kickstart wählen',
 'For resellers: five searches, price checks and the Market board.': 'Für Reseller: fünf Suchen, Preis-Checks und die Marktübersicht.',
 'Choose Pro': 'Pro wählen',
 'Ten searches, with everything in Pro.': 'Zehn Suchen, mit allem aus Pro.',
 'Choose Elite': 'Elite wählen',
 'FAST50 takes half off the first month of Solo, Kickstart, Pro or Elite until 5 January.': 'FAST50 halbiert den ersten Monat von Solo, Kickstart, Pro oder Elite, bis '
                                                                                            '5. Januar.',
 'Compare all plans': 'Alle Tarife vergleichen',
 'Know your top price before you buy': 'Kenn deinen Höchstpreis, bevor du kaufst',
 'For resellers, built by a sneaker reseller in Belgium. Pick an item and a margin, and see the most you should pay.': 'Für Reseller, gebaut von einem Sneaker-Reseller '
                                                                                                                       'aus Belgien. Wähl einen Artikel und eine Marge '
                                                                                                                       'und sieh, was du höchstens zahlen solltest.',
 'Pay at most': 'Zahl höchstens',
 'Margin you want': 'Gewünschte Marge',
 'Alert me under &euro;21': 'Melde alles unter 21&nbsp;&euro;',
 'From 2,528 asking prices on vinted.be, 23 Nov to 7 Dec 2026. Fees not included.': 'Aus 2.528 Angebotspreisen auf vinted.be, 23. Nov. bis 7. Dez. 2026. Ohne Gebühren.',
 'Market board': 'Marktübersicht',
 'About 200 popular items, followed every day.': 'Rund 200 beliebte Artikel, täglich verfolgt.',
 'What you bought, sold and made, from the costs you enter.': 'Was du gekauft, verkauft und verdient hast, nach deinen eigenen Angaben.',
 'Price checks come with Pro and Elite, plus 10 in the free trial.': 'Preis-Checks gibt es mit Pro und Elite, dazu 10 in der Testphase.',
 'listings matched to users&rsquo; searches': 'Anzeigen, die zu Suchen der Nutzer passten',
 'accounts': 'Konten',
 '25 December 2026': '25. Dezember 2026',
 'Vinted sites': 'Vinted-Seiten',
 'across Europe and the US': 'in Europa und den USA',
 'See real finds in our Discord': 'Sieh echte Funde in unserem Discord',
 'The best find every hour. Once a day everyone votes: worth it, or too much?': 'Jede Stunde der beste Fund. Einmal am Tag stimmen alle ab: lohnt sich oder zu teuer?',
 'Join the Discord': 'Zum Discord',
 'Free, no SNYPD account needed. Finds go up about 30 minutes after our users get them.': 'Kostenlos, ohne SNYPD-Konto, auf Englisch. Funde erscheinen etwa 30 Minuten, '
                                                                                          'nachdem unsere Nutzer sie bekommen.',
 'Example find': 'Beispiel',
 'Munich polo shirt, very good': 'Poloshirt Munich, sehr gut',
 'Worth it': 'Lohnt sich',
 'Too much': 'Zu teuer',
 'Your call. The usual asking price shows after you vote.': 'Deine Meinung zählt. Der übliche Preis erscheint nach deiner Stimme.',
 'Before you start': 'Bevor du startest',
 'How fast is it?': 'Wie schnell ist es?',
 'Each search is checked about every 30 seconds to a minute. When something new matches, the alert goes out within seconds. Of 23,695 phone and computer alerts between 19 and 26 December 2026, 98% left within 5 seconds of the find. Vinted itself can take a few minutes to show a new listing in its search.': 'Jede '
                                                                                                                                                                                                                                                                                                                    'Suche '
                                                                                                                                                                                                                                                                                                                    'wird '
                                                                                                                                                                                                                                                                                                                    'etwa '
                                                                                                                                                                                                                                                                                                                    'alle '
                                                                                                                                                                                                                                                                                                                    '30 '
                                                                                                                                                                                                                                                                                                                    'Sekunden '
                                                                                                                                                                                                                                                                                                                    'bis '
                                                                                                                                                                                                                                                                                                                    'eine '
                                                                                                                                                                                                                                                                                                                    'Minute '
                                                                                                                                                                                                                                                                                                                    'geprüft. '
                                                                                                                                                                                                                                                                                                                    'Passt '
                                                                                                                                                                                                                                                                                                                    'etwas '
                                                                                                                                                                                                                                                                                                                    'Neues, '
                                                                                                                                                                                                                                                                                                                    'geht '
                                                                                                                                                                                                                                                                                                                    'die '
                                                                                                                                                                                                                                                                                                                    'Benachrichtigung '
                                                                                                                                                                                                                                                                                                                    'in '
                                                                                                                                                                                                                                                                                                                    'Sekunden '
                                                                                                                                                                                                                                                                                                                    'raus. '
                                                                                                                                                                                                                                                                                                                    'Von '
                                                                                                                                                                                                                                                                                                                    '23.695 '
                                                                                                                                                                                                                                                                                                                    'Benachrichtigungen '
                                                                                                                                                                                                                                                                                                                    'an '
                                                                                                                                                                                                                                                                                                                    'Handy '
                                                                                                                                                                                                                                                                                                                    'und '
                                                                                                                                                                                                                                                                                                                    'Computer '
                                                                                                                                                                                                                                                                                                                    'zwischen '
                                                                                                                                                                                                                                                                                                                    'dem '
                                                                                                                                                                                                                                                                                                                    '19. '
                                                                                                                                                                                                                                                                                                                    'und '
                                                                                                                                                                                                                                                                                                                    '26. '
                                                                                                                                                                                                                                                                                                                    'Dezember '
                                                                                                                                                                                                                                                                                                                    '2026 '
                                                                                                                                                                                                                                                                                                                    'gingen '
                                                                                                                                                                                                                                                                                                                    '98 '
                                                                                                                                                                                                                                                                                                                    '% '
                                                                                                                                                                                                                                                                                                                    'binnen '
                                                                                                                                                                                                                                                                                                                    '5 '
                                                                                                                                                                                                                                                                                                                    'Sekunden '
                                                                                                                                                                                                                                                                                                                    'nach '
                                                                                                                                                                                                                                                                                                                    'dem '
                                                                                                                                                                                                                                                                                                                    'Fund '
                                                                                                                                                                                                                                                                                                                    'raus. '
                                                                                                                                                                                                                                                                                                                    'Vinted '
                                                                                                                                                                                                                                                                                                                    'selbst '
                                                                                                                                                                                                                                                                                                                    'braucht '
                                                                                                                                                                                                                                                                                                                    'manchmal '
                                                                                                                                                                                                                                                                                                                    'ein '
                                                                                                                                                                                                                                                                                                                    'paar '
                                                                                                                                                                                                                                                                                                                    'Minuten, '
                                                                                                                                                                                                                                                                                                                    'bis '
                                                                                                                                                                                                                                                                                                                    'eine '
                                                                                                                                                                                                                                                                                                                    'neue '
                                                                                                                                                                                                                                                                                                                    'Anzeige '
                                                                                                                                                                                                                                                                                                                    'in '
                                                                                                                                                                                                                                                                                                                    'der '
                                                                                                                                                                                                                                                                                                                    'Suche '
                                                                                                                                                                                                                                                                                                                    'erscheint.',
 'Does SNYPD touch my Vinted account?': 'Greift SNYPD auf mein Vinted-Konto zu?',
 'No. It reads public listings only and never asks for your Vinted password. It never logs in, buys or sends messages.': 'Nein. Es liest nur öffentliche Anzeigen und '
                                                                                                                         'fragt nie nach deinem Vinted-Passwort. Es '
                                                                                                                         'loggt sich nie ein, kauft nichts und schreibt '
                                                                                                                         'keine Nachrichten.',
 'What happens after the 3 free days?': 'Was passiert nach den 3 kostenlosen Tagen?',
 'Nothing is charged, because SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.': 'Es wird nichts abgebucht, '
                                                                                                                                            'denn SNYPD hat keine Karte '
                                                                                                                                            'von dir. Deine Suche läuft '
                                                                                                                                            'dann nur, solange dein '
                                                                                                                                            'Dashboard offen ist, bis du '
                                                                                                                                            'einen Tarif wählst.',
 'How do alerts work on iPhone?': 'Wie funktionieren Benachrichtigungen auf dem iPhone?',
 'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts. Discord alerts work without it.': 'Leg SNYPD zuerst über Safari auf den '
                                                                                                                         'Home-Bildschirm. Apple verlangt das für '
                                                                                                                         'Web-Benachrichtigungen. Auf Discord geht es '
                                                                                                                         'auch ohne.',
 'Can I get my alerts in Discord?': 'Kann ich Benachrichtigungen in Discord bekommen?',
 'Yes, with every paid plan, the Hunt Pass and during your free days. They land in a private thread of your own in our server. Busy searches are sent in batches there, so phone alerts are quicker. Kickstart, Pro and Elite also open the paid channels.': 'Ja, '
                                                                                                                                                                                                                                                             'mit '
                                                                                                                                                                                                                                                             'jedem '
                                                                                                                                                                                                                                                             'bezahlten '
                                                                                                                                                                                                                                                             'Tarif, '
                                                                                                                                                                                                                                                             'dem '
                                                                                                                                                                                                                                                             'Hunt '
                                                                                                                                                                                                                                                             'Pass '
                                                                                                                                                                                                                                                             'und '
                                                                                                                                                                                                                                                             'in '
                                                                                                                                                                                                                                                             'deinen '
                                                                                                                                                                                                                                                             'kostenlosen '
                                                                                                                                                                                                                                                             'Tagen. '
                                                                                                                                                                                                                                                             'Sie '
                                                                                                                                                                                                                                                             'landen '
                                                                                                                                                                                                                                                             'in '
                                                                                                                                                                                                                                                             'einem '
                                                                                                                                                                                                                                                             'privaten '
                                                                                                                                                                                                                                                             'Thread '
                                                                                                                                                                                                                                                             'nur '
                                                                                                                                                                                                                                                             'für '
                                                                                                                                                                                                                                                             'dich '
                                                                                                                                                                                                                                                             'auf '
                                                                                                                                                                                                                                                             'unserem '
                                                                                                                                                                                                                                                             'Server. '
                                                                                                                                                                                                                                                             'Bei '
                                                                                                                                                                                                                                                             'aktiven '
                                                                                                                                                                                                                                                             'Suchen '
                                                                                                                                                                                                                                                             'kommen '
                                                                                                                                                                                                                                                             'sie '
                                                                                                                                                                                                                                                             'dort '
                                                                                                                                                                                                                                                             'gebündelt, '
                                                                                                                                                                                                                                                             'aufs '
                                                                                                                                                                                                                                                             'Handy '
                                                                                                                                                                                                                                                             'geht '
                                                                                                                                                                                                                                                             'es '
                                                                                                                                                                                                                                                             'also '
                                                                                                                                                                                                                                                             'schneller. '
                                                                                                                                                                                                                                                             'Kickstart, '
                                                                                                                                                                                                                                                             'Pro '
                                                                                                                                                                                                                                                             'und '
                                                                                                                                                                                                                                                             'Elite '
                                                                                                                                                                                                                                                             'öffnen '
                                                                                                                                                                                                                                                             'auch '
                                                                                                                                                                                                                                                             'die '
                                                                                                                                                                                                                                                             'Kanäle '
                                                                                                                                                                                                                                                             'für '
                                                                                                                                                                                                                                                             'Zahler.',
 'Can I filter by size or brand?': 'Kann ich nach Größe oder Marke filtern?',
 'Yes. Search on Vinted with your filters, copy the link and paste it in the box on this page. SNYPD keeps the size, brand, condition and price.': 'Ja. Such auf Vinted '
                                                                                                                                                   'mit deinen Filtern, '
                                                                                                                                                   'kopier den Link und '
                                                                                                                                                   'füg ihn in das Feld '
                                                                                                                                                   'auf dieser Seite '
                                                                                                                                                   'ein. SNYPD übernimmt '
                                                                                                                                                   'Größe, Marke, '
                                                                                                                                                   'Zustand und Preis.',
 'Are these the prices items sold for?': 'Sind das die Preise, zu denen Artikel verkauft wurden?',
 'No. They are the asking prices of listings SNYPD saw. Vinted does not publish what items sell for.': 'Nein. Es sind Angebotspreise der Anzeigen, die SNYPD gesehen '
                                                                                                       'hat. Vinted veröffentlicht keine Verkaufspreise.',
 'Can I get my money back?': 'Bekomme ich mein Geld zurück?',
 'Yes. A full refund on the first payment of a plan, within 14 days.': 'Ja. Volle Erstattung der ersten Zahlung eines Tarifs, innerhalb von 14 Tagen.',
 'How do I get extra free days?': 'Wie bekomme ich mehr kostenlose Tage?',
 'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days and they get 2.': 'Lade '
                                                                                                                                                                   'jemanden '
                                                                                                                                                                   'mit '
                                                                                                                                                                   'dem '
                                                                                                                                                                   'Link '
                                                                                                                                                                   'auf '
                                                                                                                                                                   'deiner '
                                                                                                                                                                   'Kontoseite '
                                                                                                                                                                   'ein. '
                                                                                                                                                                   'Findet '
                                                                                                                                                                   'die '
                                                                                                                                                                   'erste '
                                                                                                                                                                   'Suche '
                                                                                                                                                                   'dieser '
                                                                                                                                                                   'Person '
                                                                                                                                                                   'binnen '
                                                                                                                                                                   '7 '
                                                                                                                                                                   'Tagen '
                                                                                                                                                                   'nach '
                                                                                                                                                                   'der '
                                                                                                                                                                   'Anmeldung '
                                                                                                                                                                   'eine '
                                                                                                                                                                   'Anzeige, '
                                                                                                                                                                   'bekommst '
                                                                                                                                                                   'du 3 '
                                                                                                                                                                   'Tage '
                                                                                                                                                                   'extra '
                                                                                                                                                                   'und '
                                                                                                                                                                   'sie '
                                                                                                                                                                   '2.',
 'How do I cancel?': 'Wie kündige ich?',
 'Any time, through Whop, which handles the payments. You keep access until the end of the paid month. The Hunt Pass ends by itself.': 'Jederzeit über Whop, das die '
                                                                                                                                       'Zahlungen abwickelt. Du behältst '
                                                                                                                                       'den Zugang bis zum Ende des '
                                                                                                                                       'bezahlten Monats. Der Hunt Pass '
                                                                                                                                       'endet von selbst.',
 'Your first search is free for 3 days. No card.': 'Deine erste Suche ist 3 Tage kostenlos. Ohne Karte.',
 'Not ready yet?': 'Noch nicht bereit?',
 'SNYPD, a Vinted alert bot made in Belgium. Not affiliated with Vinted.': 'SNYPD, ein Vinted-Bot für Benachrichtigungen aus Belgien. Nicht mit Vinted verbunden.',
 'Compare': 'Vergleich',
 'Cookie settings': 'Cookie-Einstellungen',
 'More about Vinted alerts and prices': 'Mehr zu Vinted-Benachrichtigungen und Preisen',
 'Vinted bot': 'Vinted Bot',
 'Vinted bot UK': 'Vinted bot UK (EN)',
 'Vinted bot USA': 'Vinted bot USA (EN)',
 'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
 'Vinted monitor': 'Vinted monitor (EN)',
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
 'Support': 'Hilfe',
 'Privacy': 'Datenschutz (EN)',
 'Terms': 'AGB (EN)',
 'Contact': 'Kontakt'}

