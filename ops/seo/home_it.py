# -*- coding: utf-8 -*-
"""Italian wording of the homepage. Read by ops/seo/gen_home_lang.py (see home_fr.py for the rules).
Informal "tu", as on the Italian guide pages. The app itself (sign-up, dashboard, cookie bar) is English."""
NB = '&nbsp;'
LANG = 'it'
PATH = '/it'
OUT = 'it/index.html'
OG_LOCALE = 'it_IT'
THOUSANDS = '.'
ASOF = 'Al %s %s %s'
MONTHS = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']

TITLE = 'SNYPD - Bot e monitor Vinted: avvisi per i nuovi annunci'
DESCRIPTION = 'Ricevi una notifica push quando un nuovo annuncio Vinted corrisponde alla tua ricerca, circa ogni 30 secondi - un minuto. Nessun login Vinted. Inizia gratis.'
OG_ALT = 'SNYPD - Bot e monitor Vinted, avvisi per i nuovi annunci'
LD = {
    'SNYPD is a Vinted monitor from Belgium that checks your Vinted searches about every 30 seconds to a minute and sends a push alert when a new matching listing appears; it never logs in to your Vinted account and never buys for you.':
        'SNYPD è un monitor Vinted dal Belgio che controlla le tue ricerche Vinted circa ogni 30 secondi - un minuto e invia una notifica push quando compare un nuovo annuncio adatto; non accede mai al tuo account Vinted e non compra mai al posto tuo.',
    'Vinted alert bot and monitor for resellers: watches your saved Vinted searches and alerts you when a new matching listing appears. It never logs in to your Vinted account and never buys for you.':
        'Bot e monitor Vinted per reseller: controlla le tue ricerche Vinted e ti avvisa quando compare un nuovo annuncio adatto. Non accede mai al tuo account Vinted e non compra mai al posto tuo.',
    '"inLanguage": "en"': '"inLanguage": "it"',
}

LINKS = {
    '/': '/it',
    '/support': '/it/support',
    '/vinted-bot': '/it/bot-vinted',
    '/vinted-saved-search-alerts': '/it/notifiche-vinted-nuovi-annunci',
    '/vinted-notifications-not-working': '/it/notifiche-vinted-non-funzionano',
    '/vinted-saved-searches': '/it/vinted-ricerche-salvate',
    '/vinted-bot-comparison': '/it/confronto-bot-vinted',
    '/vinted-price-guide': '/it/prezzi-vinted',
    '/vinted-price-guide/nike-dunk-low': '/it/prezzi-vinted/nike-dunk-low',
    '/vinted-price-checker': '/it/stima-prezzo-vinted',
    '/vinted-sold-items': '/it/vinted-vedere-articoli-venduti',
}
LINK_SWAP = {'/it/bot-vinted': '/vinted-bot'}

# placeholder, aria-label, alt and title texts
ATTRS = {'Main': 'Menu principale',
 'Pause motion': 'Ferma l’animazione',
 'Menu': 'Menu',
 'Item or Vinted link': 'Articolo o link Vinted',
 'Max price': 'Prezzo max',
 'Reviews': 'Recensioni',
 'SNYPD in numbers': 'SNYPD in numeri',
 'Black polo shirt with the word Munich on the chest': 'Polo nera con la scritta Munich sul petto',
 'Would you buy it?': 'Lo compreresti?',
 'Nike Dunk Low': 'Nike Dunk Low',
 'Guides': 'Guide'}

# every text the page's scripts show; same names and {fields} as window.TX in index.html
TX = {'loc': 'it-IT',
 'dec': ',',
 'eur': '{n}\xa0€',
 'usual': '{p} di solito',
 'deal': 'Primo mese {p} con FAST50, fino al 5 gen',
 'one': '1 ricerca',
 'many': '{n} ricerche',
 'passlen': '{p} una tantum, 30 giorni',
 'newfind': 'nuovo',
 'good': 'Buon occhio.',
 'fair': 'Ci sta.',
 'vote': 'Sono <em>{a} in meno</em> dei soliti {b}.',
 'items': [['Maglione a trecce', 'Ottimo'],
           ['Maglia con bottoni', 'Buono'],
           ['Giacca con zip', 'Ottimo'],
           ['Piumino', 'Buono'],
           ['Borsa in pelle', 'Nuovo con etichetta'],
           ['Polo Munich', 'Ottimo']],
 'under': '{p} in meno',
 'underfull': '{p} sotto il prezzo solito',
 'now': 'ora',
 'justnow': 'proprio ora',
 'ago': '{n} min fa',
 'example': 'esempio',
 'sample': 'esempio',
 'mkt': '{i}: di solito {p}',
 'half': 'La metà chiede da {a} a {b}.',
 'three4': '{p}: meno caro di 3 venditori su 4',
 'max': 'max {n}',
 'any': 'ogni prezzo',
 'lim': 'sotto|meno di|under|below',
 'paste': 'Prima registrati, poi incolla il tuo link Vinted. Così restano tutti i filtri.',
 'bad': 'Scrivi il prezzo come numero, per esempio 25.',
 'low': 'Il limite minimo è 1.',
 'whole': 'Per ora i limiti sono importi interi, quindi usiamo {p}.',
 'read': 'Letto dal tuo link: {q} su {s}.',
 'readf': 'Letto dal tuo link: {q} su {s}, con i tuoi filtri.',
 'ask': '{n} è il tuo prezzo massimo? Scrivilo nella casella del prezzo.',
 'abroad': 'Max {p}, su {s}.',
 'said': 'Prezzo massimo {p}, letto da quello che hai scritto.',
 'usually': 'Di solito i venditori chiedono {p} per {i}.',
 'quart': 'Almeno 1 annuncio su 4 era a {p} o meno.',
 'quartu': 'Almeno 1 annuncio su 4 era sotto {p}.',
 'use': 'Usa {p} come massimo',
 'short': 'Articolo o link',
 'first': 'Scrivi prima cosa cerchi.',
 'seen': '{n} annunci su vinted.be, {w}',
 'win': '{a} - {b}',
 'alert': 'Avvisami sotto {p}',
 'from': 'Da {n} prezzi richiesti su vinted.be, {w}. Commissioni escluse.',
 'slider': '{m}%, paga al massimo {p}, di solito {u}',
 'more': 'Altri articoli',
 'play': 'Riavvia l’animazione',
 'pause': 'Ferma l’animazione',
 'tags': ['Nike Dunk Low',
          'Levi’s 501',
          'Giacca Carhartt Detroit',
          'Longchamp Le Pliage',
          'Seiko 5',
          'Pile Patagonia',
          'Adidas Samba',
          'Bracciale Pandora',
          'Dickies 874',
          'Jordan 1 Mid'],
 'nf': '1 trovato',
 'nfs': '{n} trovati',
 'every': 'Ogni articolo',
 'cheap': 'Solo economici'}

# exact script text -> other script text (none needed since 27 Dec 2026: the texts live in TX)
JS = []

# text pieces that stay as they are (names, sites, product words)
KEEP = {'Bot Vinted (FR)',
 'Bot Vinted (PL)',
 'Bot de Vinted (ES)',
 'Discord',
 'Elite',
 'FAQ',
 'Kickstart',
 'Privacy',
 'Pro',
 'SNYPD_',
 'Solo',
 'Stock',
 'The North Face Nuptse 1996',
 'Trustpilot',
 'Vinted Bot (DE)',
 'Vinted bot (NL)',
 'Vinted bot (SV)'}

T = {'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': 'SNYPD - Bot e monitor Vinted: avvisi per i nuovi annunci',
 'Skip to content': 'Vai al contenuto',
 'How it works': 'Come funziona',
 'Pricing': 'Prezzi',
 'For resellers': 'Per reseller',
 'Price guide': 'Guida prezzi',
 'Questions': 'Domande',
 'Log in': 'Accedi',
 'Start free': 'Prova gratis',
 'Pause motion': 'Ferma l’animazione',
 'Sample data': 'Dati di esempio',
 'Finds': 'Trovati',
 'Prices': 'Prezzi',
 'Bought': 'Acquisti',
 'Watching': 'Attivo',
 '6 fresh finds': '6 novità',
 '5 searches, checked just now': '5 ricerche, controllate ora',
 'All': 'Tutti',
 'cable knit jumper': 'maglione a trecce',
 'track top': 'felpa con zip',
 'leather purse': 'borsa in pelle',
 'puffer jacket': 'piumino',
 'polo shirt': 'polo',
 '5 searches running': '5 ricerche attive',
 'Your finds land here.': 'I tuoi articoli arrivano qui.',
 'Each one with its photo, its price and a link to the listing on Vinted.': 'Ognuno con foto, prezzo e link all’annuncio su Vinted.',
 'usually asked': 'prezzo richiesto di solito',
 'Half ask': 'La metà chiede',
 'Price rating': 'Valutazione del prezzo',
 'Starts once your search has 30 finds in the same condition in a week.': 'Parte quando la tua ricerca ha 30 articoli nelle stesse condizioni in una settimana.',
 'Checking starts when you do.': 'I controlli partono quando parti tu.',
 'SNYPD watches Vinted for you': 'SNYPD controlla Vinted per te',
 'Type what you want. You get an alert when a new listing matches.': 'Scrivi cosa cerchi. Ti avvisiamo a ogni nuovo annuncio.',
 'What are you hunting?': 'Cosa cerchi?',
 'Max price, optional': 'Prezzo massimo, facoltativo',
 'Watch it for me': 'Tienilo d’occhio per me',
 'Free for 3 days, no card, no Vinted password.': '3 giorni gratis, senza carta, senza password Vinted.',
 'Continue with Google': 'Continua con Google',
 '98% of push alerts sent within 5 seconds of a find': '98% degli avvisi push inviati entro 5 secondi da un ritrovamento',
 'Checked all day and all night': 'Controllato giorno e notte',
 'About every 30 seconds to a minute, also while you sleep.': 'Circa ogni 30 secondi - un minuto, anche mentre dormi.',
 'Know if the price is good': 'Scopri se il prezzo è buono',
 'See what sellers usually ask, and how many of them want more than the price you found.': 'Vedi quanto chiedono di solito i venditori e quanti vogliono più del prezzo che hai trovato.',
 'Alerts go out within seconds': 'Gli avvisi partono in pochi secondi',
 'On your phone, computer or Discord. One tap opens the listing, and you buy on Vinted yourself.': 'Su telefono, computer o Discord. Un tocco apre l’annuncio, e compri '
                                                                                                   'tu su Vinted.',
 '&ldquo;Saves time that would otherwise need to be spent refreshing vinted&rdquo;': '«Fa risparmiare il tempo che altrimenti passeresti ad aggiornare Vinted»',
 '&ldquo;I bought the pro subscription and it paid itself off pretty much immediately&rdquo;': '«Ho preso l’abbonamento Pro e si è ripagato praticamente subito»',
 'insetpinches, Pro customer, on Whop, December 2026': 'insetpinches, piano Pro, su Whop, dicembre 2026, tradotto dall’inglese',
 'Found with SNYPD, bought on Vinted': 'Trovato con SNYPD, comprato su Vinted',
 'By 26 December, 106 people had marked a find as bought.': 'Al 26 dicembre, 106 persone avevano segnato un articolo come comprato.',
 'Three of their finds:': 'Tre esempi:',
 'Supreme colour-block hoodie': 'Felpa Supreme color block',
 '19 December': '19 dicembre',
 'PlayStation 4 Slim with 4 games': 'PlayStation 4 Slim con 4 giochi',
 '16 December': '16 dicembre',
 '14 December': '14 dicembre',
 '&ldquo;I get ads [listings] in seconds everytime from Vinted.&rdquo;': '«Ricevo ogni volta gli annunci di Vinted in pochi secondi.»',
 'snkrs, Kickstart customer, on Whop': 'snkrs, piano Kickstart, su Whop, tradotto dall’inglese',
 '&ldquo;Vinted monitoring is working better then expected!! Also the Market research tool is of big help.&rdquo;': '«Il monitoraggio di Vinted funziona meglio del '
                                                                                                                    'previsto!! Anche lo strumento di ricerca di mercato '
                                                                                                                    'aiuta molto.»',
 'amad, on Whop': 'amad, su Whop, tradotto dall’inglese',
 'See us on Trustpilot': 'Vedici su Trustpilot',
 'Read them in full on Whop': 'Leggile per intero su Whop (EN)',
 'How many things are you hunting?': 'Quante cose cerchi?',
 'Each one gets its own search, day and night.': 'Ognuna ha la sua ricerca, giorno e notte.',
 'Searches': 'Ricerche',
 'Start with 1 free search': 'Inizia con 1 ricerca gratis',
 '3 days free. No card, no payment upfront.': '3 giorni gratis. Senza carta, nessun pagamento anticipato.',
 'Just one item?': 'Un solo articolo?',
 'Hunt Pass': 'Hunt Pass',
 'once, 30 days': 'una tantum, 30 giorni',
 'For one item you want. One search, day and night. Ends by itself.': 'Per un articolo che vuoi. Una ricerca, giorno e notte. Finisce da solo.',
 'Get the pass': 'Prendi il pass',
 'a month': 'al mese',
 'One search, day and night.': 'Una ricerca, giorno e notte.',
 'Choose Solo': 'Scegli Solo',
 'Two searches, plus the paid Discord channels.': 'Due ricerche, più i canali Discord a pagamento.',
 'Choose Kickstart': 'Scegli Kickstart',
 'For resellers: five searches, price checks and the Market board.': 'Per reseller: cinque ricerche, controllo prezzi e quadro del mercato.',
 'Choose Pro': 'Scegli Pro',
 'Ten searches, with everything in Pro.': 'Dieci ricerche, con tutto quello che c’è in Pro.',
 'Choose Elite': 'Scegli Elite',
 'FAST50 takes half off the first month of Solo, Kickstart, Pro or Elite until 5 January.': 'FAST50 dimezza il primo mese di Solo, Kickstart, Pro o Elite, fino al 5 '
                                                                                            'gennaio.',
 'Compare all plans': 'Confronta tutti i piani',
 'Know your top price before you buy': 'Conosci il tuo prezzo massimo prima di comprare',
 'For resellers, built by a sneaker reseller in Belgium. Pick an item and a margin, and see the most you should pay.': 'Per reseller, creato da un reseller di sneaker '
                                                                                                                       'in Belgio. Scegli un articolo e un margine, e '
                                                                                                                       'vedi quanto pagare al massimo.',
 'Pay at most': 'Paga al massimo',
 'Margin you want': 'Margine che vuoi',
 'Alert me under &euro;21': 'Avvisami sotto 21&nbsp;&euro;',
 'From 2,528 asking prices on vinted.be, 23 Nov to 7 Dec 2026. Fees not included.': 'Da 2.528 prezzi richiesti su vinted.be, 23 nov - 7 dic 2026. Commissioni escluse.',
 'Market board': 'Quadro del mercato',
 'About 200 popular items, followed every day.': 'Circa 200 articoli popolari, seguiti ogni giorno.',
 'What you bought, sold and made, from the costs you enter.': 'Quello che hai comprato, venduto e guadagnato, dai costi che inserisci.',
 'Price checks come with Pro and Elite, plus 10 in the free trial.': 'Il controllo prezzi è in Pro ed Elite, più 10 nella prova gratuita.',
 'listings matched to users&rsquo; searches': 'annunci corrispondenti alle ricerche degli utenti',
 'accounts': 'account',
 '25 December 2026': '25 dicembre 2026',
 'Vinted sites': 'siti Vinted',
 'across Europe and the US': 'in Europa e negli USA',
 'See real finds in our Discord': 'Guarda articoli veri nel nostro Discord',
 'The best find every hour. Once a day everyone votes: worth it, or too much?': 'Il miglior articolo ogni ora. Una volta al giorno votano tutti: vale la pena o è '
                                                                                'troppo?',
 'Join the Discord': 'Entra nel Discord',
 'Free, no SNYPD account needed. Finds go up about 30 minutes after our users get them.': 'Gratis, senza account SNYPD, in inglese. Gli articoli escono circa 30 minuti '
                                                                                          'dopo i nostri utenti.',
 'Example find': 'Esempio',
 'Munich polo shirt, very good': 'Polo Munich, ottime condizioni',
 'Worth it': 'Vale la pena',
 'Too much': 'Troppo',
 'Your call. The usual asking price shows after you vote.': 'Decidi tu. Il prezzo abituale appare dopo il voto.',
 'Before you start': 'Prima di iniziare',
 'How fast is it?': 'Quanto è veloce?',
 'Each search is checked about every 30 seconds to a minute. When something new matches, the alert goes out within seconds. Of 23,695 phone and computer alerts between 19 and 26 December 2026, 98% left within 5 seconds of the find. Vinted itself can take a few minutes to show a new listing in its search.': 'Ogni '
                                                                                                                                                                                                                                                                                                                    'ricerca '
                                                                                                                                                                                                                                                                                                                    'viene '
                                                                                                                                                                                                                                                                                                                    'controllata '
                                                                                                                                                                                                                                                                                                                    'circa '
                                                                                                                                                                                                                                                                                                                    'ogni '
                                                                                                                                                                                                                                                                                                                    '30 '
                                                                                                                                                                                                                                                                                                                    'secondi '
                                                                                                                                                                                                                                                                                                                    '- '
                                                                                                                                                                                                                                                                                                                    'un '
                                                                                                                                                                                                                                                                                                                    'minuto. '
                                                                                                                                                                                                                                                                                                                    'Quando '
                                                                                                                                                                                                                                                                                                                    'esce '
                                                                                                                                                                                                                                                                                                                    'qualcosa '
                                                                                                                                                                                                                                                                                                                    'di '
                                                                                                                                                                                                                                                                                                                    'nuovo, '
                                                                                                                                                                                                                                                                                                                    'l’avviso '
                                                                                                                                                                                                                                                                                                                    'parte '
                                                                                                                                                                                                                                                                                                                    'in '
                                                                                                                                                                                                                                                                                                                    'pochi '
                                                                                                                                                                                                                                                                                                                    'secondi. '
                                                                                                                                                                                                                                                                                                                    'Su '
                                                                                                                                                                                                                                                                                                                    '23.695 '
                                                                                                                                                                                                                                                                                                                    'avvisi '
                                                                                                                                                                                                                                                                                                                    'su '
                                                                                                                                                                                                                                                                                                                    'telefono '
                                                                                                                                                                                                                                                                                                                    'e '
                                                                                                                                                                                                                                                                                                                    'computer '
                                                                                                                                                                                                                                                                                                                    'tra '
                                                                                                                                                                                                                                                                                                                    'il '
                                                                                                                                                                                                                                                                                                                    '19 '
                                                                                                                                                                                                                                                                                                                    'e '
                                                                                                                                                                                                                                                                                                                    'il '
                                                                                                                                                                                                                                                                                                                    '26 '
                                                                                                                                                                                                                                                                                                                    'dicembre '
                                                                                                                                                                                                                                                                                                                    '2026, '
                                                                                                                                                                                                                                                                                                                    'il '
                                                                                                                                                                                                                                                                                                                    '98% '
                                                                                                                                                                                                                                                                                                                    'è '
                                                                                                                                                                                                                                                                                                                    'partito '
                                                                                                                                                                                                                                                                                                                    'entro '
                                                                                                                                                                                                                                                                                                                    '5 '
                                                                                                                                                                                                                                                                                                                    'secondi '
                                                                                                                                                                                                                                                                                                                    'dal '
                                                                                                                                                                                                                                                                                                                    'ritrovamento. '
                                                                                                                                                                                                                                                                                                                    'Vinted '
                                                                                                                                                                                                                                                                                                                    'stesso '
                                                                                                                                                                                                                                                                                                                    'può '
                                                                                                                                                                                                                                                                                                                    'metterci '
                                                                                                                                                                                                                                                                                                                    'qualche '
                                                                                                                                                                                                                                                                                                                    'minuto '
                                                                                                                                                                                                                                                                                                                    'a '
                                                                                                                                                                                                                                                                                                                    'mostrare '
                                                                                                                                                                                                                                                                                                                    'un '
                                                                                                                                                                                                                                                                                                                    'nuovo '
                                                                                                                                                                                                                                                                                                                    'annuncio '
                                                                                                                                                                                                                                                                                                                    'nella '
                                                                                                                                                                                                                                                                                                                    'ricerca.',
 'Does SNYPD touch my Vinted account?': 'SNYPD tocca il mio account Vinted?',
 'No. It reads public listings only and never asks for your Vinted password. It never logs in, buys or sends messages.': 'No. Legge solo annunci pubblici e non chiede '
                                                                                                                         'mai la tua password Vinted. Non accede, non '
                                                                                                                         'compra e non invia messaggi.',
 'What happens after the 3 free days?': 'Cosa succede dopo i 3 giorni gratis?',
 'Nothing is charged, because SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.': 'Non viene addebitato nulla, '
                                                                                                                                            'perché SNYPD non ha una tua '
                                                                                                                                            'carta. La ricerca gira poi '
                                                                                                                                            'solo finché la dashboard è '
                                                                                                                                            'aperta, finché non scegli '
                                                                                                                                            'un piano.',
 'How do alerts work on iPhone?': 'Come funzionano gli avvisi su iPhone?',
 'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts. Discord alerts work without it.': 'Aggiungi prima SNYPD alla schermata Home da '
                                                                                                                         'Safari. Apple lo richiede per gli avvisi web. '
                                                                                                                         'Gli avvisi su Discord funzionano anche senza.',
 'Can I get my alerts in Discord?': 'Posso ricevere gli avvisi su Discord?',
 'Yes, with every paid plan, the Hunt Pass and during your free days. They land in a private thread of your own in our server. Busy searches are sent in batches there, so phone alerts are quicker. Kickstart, Pro and Elite also open the paid channels.': 'Sì, '
                                                                                                                                                                                                                                                             'con '
                                                                                                                                                                                                                                                             'ogni '
                                                                                                                                                                                                                                                             'piano '
                                                                                                                                                                                                                                                             'a '
                                                                                                                                                                                                                                                             'pagamento, '
                                                                                                                                                                                                                                                             'l’Hunt '
                                                                                                                                                                                                                                                             'Pass '
                                                                                                                                                                                                                                                             'e '
                                                                                                                                                                                                                                                             'durante '
                                                                                                                                                                                                                                                             'i '
                                                                                                                                                                                                                                                             'giorni '
                                                                                                                                                                                                                                                             'gratis. '
                                                                                                                                                                                                                                                             'Arrivano '
                                                                                                                                                                                                                                                             'in '
                                                                                                                                                                                                                                                             'un '
                                                                                                                                                                                                                                                             'thread '
                                                                                                                                                                                                                                                             'privato '
                                                                                                                                                                                                                                                             'tutto '
                                                                                                                                                                                                                                                             'tuo '
                                                                                                                                                                                                                                                             'sul '
                                                                                                                                                                                                                                                             'nostro '
                                                                                                                                                                                                                                                             'server. '
                                                                                                                                                                                                                                                             'Le '
                                                                                                                                                                                                                                                             'ricerche '
                                                                                                                                                                                                                                                             'molto '
                                                                                                                                                                                                                                                             'attive '
                                                                                                                                                                                                                                                             'lì '
                                                                                                                                                                                                                                                             'arrivano '
                                                                                                                                                                                                                                                             'a '
                                                                                                                                                                                                                                                             'gruppi, '
                                                                                                                                                                                                                                                             'quindi '
                                                                                                                                                                                                                                                             'sul '
                                                                                                                                                                                                                                                             'telefono '
                                                                                                                                                                                                                                                             'è '
                                                                                                                                                                                                                                                             'più '
                                                                                                                                                                                                                                                             'rapido. '
                                                                                                                                                                                                                                                             'Kickstart, '
                                                                                                                                                                                                                                                             'Pro '
                                                                                                                                                                                                                                                             'ed '
                                                                                                                                                                                                                                                             'Elite '
                                                                                                                                                                                                                                                             'aprono '
                                                                                                                                                                                                                                                             'anche '
                                                                                                                                                                                                                                                             'i '
                                                                                                                                                                                                                                                             'canali '
                                                                                                                                                                                                                                                             'a '
                                                                                                                                                                                                                                                             'pagamento.',
 'Can I filter by size or brand?': 'Posso filtrare per taglia o marca?',
 'Yes. Search on Vinted with your filters, copy the link and paste it in the box on this page. SNYPD keeps the size, brand, condition and price.': 'Sì. Cerca su Vinted '
                                                                                                                                                   'con i tuoi filtri, '
                                                                                                                                                   'copia il link e '
                                                                                                                                                   'incollalo nella '
                                                                                                                                                   'casella di questa '
                                                                                                                                                   'pagina. SNYPD '
                                                                                                                                                   'mantiene taglia, '
                                                                                                                                                   'marca, condizioni e '
                                                                                                                                                   'prezzo.',
 'Are these the prices items sold for?': 'Sono i prezzi a cui gli articoli sono stati venduti?',
 'No. They are the asking prices of listings SNYPD saw. Vinted does not publish what items sell for.': 'No. Sono i prezzi richiesti negli annunci che SNYPD ha visto. '
                                                                                                       'Vinted non pubblica i prezzi di vendita.',
 'Can I get my money back?': 'Posso riavere i miei soldi?',
 'Yes. A full refund on the first payment of a plan, within 14 days.': 'Sì. Rimborso completo del primo pagamento di un piano, entro 14 giorni.',
 'How do I get extra free days?': 'Come ottengo giorni gratis in più?',
 'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days and they get 2.': 'Invita '
                                                                                                                                                                   'un '
                                                                                                                                                                   'amico '
                                                                                                                                                                   'con '
                                                                                                                                                                   'il '
                                                                                                                                                                   'link '
                                                                                                                                                                   'nella '
                                                                                                                                                                   'pagina '
                                                                                                                                                                   'Account. '
                                                                                                                                                                   'Quando '
                                                                                                                                                                   'la '
                                                                                                                                                                   'sua '
                                                                                                                                                                   'prima '
                                                                                                                                                                   'ricerca '
                                                                                                                                                                   'trova '
                                                                                                                                                                   'un '
                                                                                                                                                                   'annuncio, '
                                                                                                                                                                   'entro '
                                                                                                                                                                   '7 '
                                                                                                                                                                   'giorni '
                                                                                                                                                                   'dall’iscrizione, '
                                                                                                                                                                   'tu '
                                                                                                                                                                   'ricevi '
                                                                                                                                                                   '3 '
                                                                                                                                                                   'giorni '
                                                                                                                                                                   'in '
                                                                                                                                                                   'più '
                                                                                                                                                                   'e '
                                                                                                                                                                   'lui '
                                                                                                                                                                   '2.',
 'How do I cancel?': 'Come disdico?',
 'Any time, through Whop, which handles the payments. You keep access until the end of the paid month. The Hunt Pass ends by itself.': 'Quando vuoi, tramite Whop, che '
                                                                                                                                       'gestisce i pagamenti. Mantieni '
                                                                                                                                       'l’accesso fino alla fine del '
                                                                                                                                       'mese pagato. L’Hunt Pass finisce '
                                                                                                                                       'da solo.',
 'Your first search is free for 3 days. No card.': 'La tua prima ricerca è gratis per 3 giorni. Senza carta.',
 'Not ready yet?': 'Preferisci aspettare?',
 'SNYPD, a Vinted alert bot made in Belgium. Not affiliated with Vinted.': 'SNYPD, un bot di avvisi per Vinted fatto in Belgio. Non affiliato a Vinted.',
 'Compare': 'Confronto',
 'Cookie settings': 'Impostazioni cookie',
 'More about Vinted alerts and prices': 'Altro su avvisi e prezzi Vinted',
 'Vinted bot': 'Bot Vinted',
 'Vinted bot UK': 'Vinted bot UK (EN)',
 'Vinted bot USA': 'Vinted bot USA (EN)',
 'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
 'Vinted monitor': 'Vinted monitor (EN)',
 'Vinted notifications': 'Notifiche Vinted',
 'Vinted notifications not working': 'Notifiche Vinted non funzionano',
 'Vinted saved searches': 'Ricerche salvate su Vinted',
 'Vinted price drop alerts': 'Vinted price drop alerts (EN)',
 'Vinted bots compared': 'Bot Vinted a confronto',
 'Vinted price guide': 'Guida prezzi Vinted',
 'Vinted price checker': 'Stima prezzo Vinted',
 'Can you see sold items on Vinted?': 'Vedere gli articoli venduti su Vinted',
 'Vinted market report': 'Vinted market report (EN)',
 'Vinted deals': 'Vinted deals (EN)',
 'Vinted fees': 'Vinted fees (EN)',
 'Bot Vinted (IT)': 'Vinted bot (EN)',
 'Support': 'Assistenza',
 'Terms': 'Termini (EN)',
 'Contact': 'Contatti'}

