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

ATTRS = {
    'e.g. jordan 1 travis scott': 'es. jordan 1 travis scott',
    'Max price': 'Prezzo max',
    'Maximum price (optional)': 'Prezzo massimo (facoltativo)',
    'A SNYPD feed card: Polo Ralph Lauren cable knit jumper, 12 euros, cheaper than 82% of this hunt\'s finds this week':
        'Una scheda del feed SNYPD: maglione a trecce Polo Ralph Lauren, 12 euro, meno caro dell\'82% degli annunci trovati da questa ricerca questa settimana',
    'Play the 14 second video': 'Riproduci il video di 14 secondi',
    'Palace hoodie: typical asking price per day from 15 Oct 2026 to 24 Nov 2026, with the normal range and the number of listings':
        'Palace hoodie: prezzo richiesto tipico per giorno dal 15 ott 2026 al 24 nov 2026, con la fascia normale e il numero di annunci',
    'Legal': 'Note legali',
    'Menu': 'Menu',
    'SNYPD': 'SNYPD',
}

JS = [
    ("btn.textContent = 'PAUSE MOTION';", "btn.textContent = 'FERMA ANIMAZIONE';"),
    ("paused ? 'PLAY MOTION' : 'PAUSE MOTION'", "paused ? 'AVVIA ANIMAZIONE' : 'FERMA ANIMAZIONE'"),
    ("'&#8635; REPLAY'", "'&#8635; RIVEDI'"),
    ("'e.g. nike dunk'", "'es. nike dunk'"),
    ("return '€' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + (p[1] ? '.' + p[1] : '');",
     "return p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + (p[1] ? ',' + p[1] : '') + '\\u00a0€';"),
    ("['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']",
     "['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']"),
    ("return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' to ' + Number(b[2])",
     "return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' - ' + Number(b[2])"),
    ("String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + ' listings · vinted.be'",
     "String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + ' annunci · vinted.be'"),
    ("it.name.en", "(it.name.it || it.name.en)"),
    ("a.name.en < b.name.en", "(a.name.it || a.name.en) < (b.name.it || b.name.en)"),
    ("byId[id].name.en", "(byId[id].name.it || byId[id].name.en)"),
    ("it.url.en", "(it.url.it || it.url.en)"),
    ("{ sneakers: 'Sneakers', clothing: 'Clothing', accessories: 'Bags, watches, jewellery' }",
     "{ sneakers: 'Sneakers', clothing: 'Abbigliamento', accessories: 'Borse, orologi, gioielli' }"),
    ("'This demo covers ' + items.length + ' items of the free price guide.'",
     "'Questa demo copre i ' + items.length + ' articoli della guida prezzi gratuita.'"),
    ("open ? 'CLOSE' : 'MENU'", "open ? 'CHIUDI' : 'MENU'"),
    ("['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']",
     "['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']"),
    ("function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }",
     "function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.'); }"),
    ("'As of ' + when.getUTCDate()", "'Al ' + when.getUTCDate()"),
]

KEEP = {
    'SNYPD', 'DISCORD', 'Discord', 'MENU', 'SOLO', 'KICKSTART', 'PRO', 'ELITE', 'FAQ', 'Cookies', 'Sneakers',
    'polo ralph lauren knit', 'Nike Dunk Low', 'The North Face 1996 Nuptse', 'Stussy T-shirt', 'New Balance 990',
    'Palace hoodie', 'Vinted Bot (DE)', 'Bot Vinted (FR)', 'Vinted bot (NL)', 'Bot de Vinted (ES)', 'Bot Vinted (PL)',
    'Vinted bot (SV)', 'Carhartt Detroit jacket', 'HUNT PASS', 'Jordan 1 Low Travis Scott &mdash;', 'Privacy',
}

T = {
    'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': TITLE,
    'HOW IT WORKS': 'COME FUNZIONA',
    'PRICING': 'PREZZI',
    'PRICE GUIDE': 'GUIDA PREZZI',
    'COMPARE': 'CONFRONTO',
    'LOG IN': 'ACCEDI',
    'START FREE': 'PROVA GRATIS',
    'START': 'PROVA',
    'YOU&rsquo;RE NOT SLOW. YOU&rsquo;RE OUTNUMBERED.': 'NON SEI LENTO. SONO IN TANTI.',
    'New Vinted listings,': 'I nuovi annunci Vinted,',
    'sent to you.': 'inviati a te.',
    'New: your search starts in seconds, on every paid plan and during your free trial.':
        'Novit&agrave;: la tua ricerca parte in pochi secondi, con ogni piano a pagamento e durante la prova gratuita.',
    '50% off your first month with FAST50, until 5 January':
        '50% di sconto sul primo mese con FAST50, fino al 5 gennaio',
    'SNYPD checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'SNYPD controlla le tue ricerche Vinted circa ogni 30 secondi - un minuto. Le ricerche molto attive ricevono una valutazione del prezzo.',
    'Checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'Controlla le tue ricerche Vinted circa ogni 30 secondi - un minuto. Le ricerche molto attive ricevono una valutazione del prezzo.',
    'SNYPD &middot; now': 'SNYPD &middot; ora',
    'SAMPLE': 'ESEMPIO',
    'New find': 'Nuovo annuncio trovato',
    "Cheaper than 76% of this week's finds": 'Meno caro del 76% degli annunci trovati questa settimana',
    'WHAT ARE YOU HUNTING?': 'COSA CERCHI?',
    'WATCH IT FOR ME': 'TIENILO D&rsquo;OCCHIO PER ME',
    'WATCH IT': 'SEGUI',
    'CONTINUE WITH GOOGLE': 'CONTINUA CON GOOGLE',
    'accounts &middot;': 'account &middot;',
    'purchases logged by users': 'acquisti registrati dagli utenti',
    '(27 Nov 2026)': '(27 nov 2026)',
    'Free for 3 days: your first search runs 24/7 with alerts. No card.':
        'Gratis per 3 giorni: la tua prima ricerca gira 24/7 con avvisi. Senza carta.',
    'Then from &euro;3.99. No Vinted password needed.': 'Poi da 3,99' + NB + '&euro;. Nessuna password Vinted richiesta.',
    '14 SECONDS &middot; NO SOUND': '14 SECONDI &middot; SENZA AUDIO',
    '&#9654; PLAY': '&#9654; RIPRODUCI',
    'A new find lands in your feed': 'Un nuovo annuncio arriva nel tuo feed',
    'Rated against this week&rsquo;s finds': 'Valutato rispetto agli annunci trovati questa settimana',
    'You buy on Vinted yourself': 'Compri tu stesso su Vinted',
    'Built by a Belgian sneaker reseller:': 'Creato da un reseller belga di sneaker:',
    '150+ sales, 3.8k Instagram followers. Made in the open with resellers on':
        'oltre 150 vendite, 3,8k follower su Instagram. Sviluppato apertamente con i reseller su',
    'accounts': 'account',
    'purchases logged by users with &ldquo;I bought it&rdquo;': 'acquisti registrati dagli utenti con &ldquo;I bought it&rdquo;',
    'between checks (measured median)': 'tra due controlli (mediana misurata)',
    "listings matched to users' searches": 'annunci corrispondenti alle ricerche degli utenti',
    'Vinted logins: public listings only': 'login Vinted: solo annunci pubblici',
    '&ldquo;The whole sniper is working great&rdquo;': '&ldquo;Tutto lo sniper funziona alla grande&rdquo;',
    'Pro customer &middot; on Discord, 8 Nov 2026': 'Cliente Pro &middot; su Discord, 8 nov 2026 &middot; tradotto dall&rsquo;inglese',
    '&ldquo;Your website is genuinely impressive for a tool that&rsquo;s only been around for a month.&rdquo;':
        '&ldquo;Il vostro sito &egrave; davvero notevole per uno strumento che esiste da appena un mese.&rdquo;',
    'Reseller, used the free trial &middot; on Discord, 14 Nov 2026': 'Reseller, ha usato la prova gratuita &middot; su Discord, 14 nov 2026 &middot; tradotto dall&rsquo;inglese',
    '&ldquo;Getting into an item&rsquo;s listing takes just one click, which makes the whole experience really smooth and efficient.&rdquo;':
        '&ldquo;Per aprire l&rsquo;annuncio di un articolo basta un clic, e questo rende tutto davvero fluido ed efficiente.&rdquo;',
    'Alerts where you want them': 'Avvisi dove li vuoi tu',
    'Push on your phone or computer, or in your own private Discord thread. Discord alerts come with every paid plan, the Hunt Pass and a running trial.':
        'Notifiche push su telefono o computer, oppure nel tuo thread privato su Discord. Gli avvisi Discord sono inclusi in ogni piano a pagamento, nell&rsquo;Hunt Pass e nella prova in corso.',
    'Every Vinted site in Europe and the US': 'Tutti i siti Vinted in Europa e negli USA',
    '26 sites, from vinted.fr and vinted.co.uk to vinted.com. Paste a search link from yours.':
        '26 siti, da vinted.it e vinted.fr a vinted.com. Incolla un link di ricerca dal tuo.',
    'Phone and computer': 'Telefono e computer',
    'A web app for iPhone, Android, Windows and Mac. Nothing to download from a store.':
        'Una web app per iPhone, Android, Windows e Mac. Niente da scaricare da uno store.',
    'Three steps. Then your phone does the watching.': 'Tre passi. Poi ci pensa il tuo telefono.',
    'Set it up once. This is what each step looks like.': 'Lo imposti una volta. Ecco come appare ogni passo.',
    'Max &euro;25': 'Max 25' + NB + '&euro;',
    'Say what you want': 'D&igrave; cosa cerchi',
    'A few words and a max price, or a Vinted search link.': 'Qualche parola e un prezzo massimo, oppure un link di ricerca Vinted.',
    'checked &middot; nothing new': 'controllato &middot; niente di nuovo',
    'checked &middot; 1 new find': 'controllato &middot; 1 nuovo annuncio',
    'SNYPD checks Vinted': 'SNYPD controlla Vinted',
    'About every 30 seconds to a minute, around the clock.': 'Circa ogni 30 secondi - un minuto, giorno e notte.',
    'Polo Ralph Lauren cable knit &mdash;': 'Maglione a trecce Polo Ralph Lauren &mdash;',
    'Cheaper than 82% of this week&rsquo;s finds': 'Meno caro dell&rsquo;82% degli annunci trovati questa settimana',
    'Open on Vinted &rarr;': 'Apri su Vinted &rarr;',
    'You get the alert': 'Ricevi l&rsquo;avviso',
    'You buy on Vinted. SNYPD never buys or messages for you.': 'Compri tu su Vinted. SNYPD non compra e non scrive mai al posto tuo.',
    'START FREE &middot; NO CARD': 'PROVA GRATIS &middot; SENZA CARTA',
    'Pick how long you need it.': 'Scegli per quanto tempo ti serve.',
    'ONE ITEM &middot; NO SUBSCRIPTION': 'UN ARTICOLO &middot; SENZA ABBONAMENTO',
    'once': 'una tantum',
    '1 search &middot; 24/7 for 30 days &middot; paid once, no subscription': '1 ricerca &middot; 24/7 per 30 giorni &middot; un solo pagamento, senza abbonamento',
    'GET HUNT PASS': 'PRENDI L&rsquo;HUNT PASS',
    'ONE SEARCH, ALWAYS ON': 'UNA RICERCA, SEMPRE ATTIVA',
    '/ mo': '/ mese',
    '1 search &middot; runs 24/7, even with your dashboard closed': '1 ricerca &middot; gira 24/7, anche con la dashboard chiusa',
    'START SOLO': 'SCEGLI SOLO',
    'TWO SEARCHES': 'DUE RICERCHE',
    '2 searches &middot; runs 24/7, even with your dashboard closed': '2 ricerche &middot; girano 24/7, anche con la dashboard chiusa',
    'START KICKSTART': 'SCEGLI KICKSTART',
    'FOR RESELLERS &middot; MOST COMPLETE': 'PER RESELLER &middot; IL PI&Ugrave; COMPLETO',
    '/ mo &middot; VAT incl.': '/ mese &middot; IVA incl.',
    '5 active Vinted searches': '5 ricerche Vinted attive',
    ', running 24/7': ', attive 24/7',
    'Price rating and &ldquo;only the cheap ones&rdquo; alerts': 'Valutazione del prezzo e avvisi &ldquo;solo i meno cari&rdquo;',
    "Check a price, What's moving, weekly report": 'Controlla un prezzo, Cosa si muove, report settimanale',
    'START PRO': 'SCEGLI PRO',
    'HEAVY RESELLING': 'RESELLING INTENSO',
    'Everything in Pro + 10 searches': 'Tutto di Pro + 10 ricerche',
    'START ELITE': 'SCEGLI ELITE',
    'Not sure yet?': 'Non sei ancora sicuro?',
    '1 search &middot; 24/7 for 3 days, then while your dashboard is open &middot; free Discord':
        '1 ricerca &middot; 24/7 per 3 giorni, poi finch&eacute; la dashboard &egrave; aperta &middot; Discord gratuito',
    '. No card.': '. Senza carta.',
    'Compare all plans &rarr;': 'Confronta tutti i piani &rarr;',
    'VAT included. Card &middot; Apple Pay &middot; Google Pay.': 'IVA inclusa. Carta &middot; Apple Pay &middot; Google Pay.',
    'TRY IT &middot; NO SIGN-UP': 'PROVALO &middot; SENZA ACCOUNT',
    'What is it worth on Vinted? Check a price.': 'Quanto vale su Vinted? Controlla un prezzo.',
    'Pick an item, set your margin, see the most you should pay.': 'Scegli un articolo, imposta il tuo margine e vedi quanto pagare al massimo.',
    'ITEM': 'ARTICOLO',
    '2,528 listings &middot; vinted.be &middot; 23 November to 7 December 2026': '2.528 annunci &middot; vinted.be &middot; 23 novembre - 7 dicembre 2026',
    'QUICK SALE': 'VENDITA RAPIDA',
    'a quarter of listings ask less': 'un quarto degli annunci chiede meno',
    'TYPICAL': 'TIPICO',
    'half ask less, half ask more': 'met&agrave; chiede meno, met&agrave; chiede di pi&ugrave;',
    'PATIENT': 'CON PAZIENZA',
    'a quarter of listings ask more': 'un quarto degli annunci chiede di pi&ugrave;',
    'Your margin': 'Il tuo margine',
    'Pay at most': 'Paga al massimo',
    'ALERT ME UNDER': 'AVVISAMI SOTTO',
    'PRICES BY CONDITION': 'PREZZI PER CONDIZIONE',
    'All 35 items in the free Vinted price guide &rarr;': 'Le 4 guide prezzi Vinted in italiano &rarr;',
    'Vinted Market Report, November 2026: 629,839 listings &rarr;': 'Vinted Market Report, novembre 2026: 629.839 annunci (EN) &rarr;',
    'This demo covers the items of the free price guide.': 'Questa demo copre gli articoli della guida prezzi gratuita.',
    'During the free trial you get 10 of these.': 'Durante la prova gratuita ne hai 10.',
    'FOR RESELLERS': 'PER RESELLER',
    'Know the price before you buy.': 'Conosci il prezzo prima di comprare.',
    'A price rating on your finds.': 'Una valutazione del prezzo sui tuoi annunci.',
    'Each new find is compared with what your search found this week, in the same condition.':
        'Ogni nuovo annuncio &egrave; confrontato con quelli trovati dalla tua ricerca questa settimana, nella stessa condizione.',
    'PAID PLANS &middot; TRIAL': 'PIANI A PAGAMENTO &middot; PROVA',
    'Check a price.': 'Controlla un prezzo.',
    'Type any item: quick-sale, typical and patient price by condition.':
        'Scrivi un articolo: prezzo per vendita rapida, tipico e con pazienza, per condizione.',
    'PRO &middot; ELITE &middot; 10 IN THE TRIAL': 'PRO &middot; ELITE &middot; 10 NELLA PROVA',
    "What's moving.": 'Cosa si muove.',
    'About 200 popular items, followed every day: where sellers now ask more, or less.':
        'Circa 200 articoli popolari, seguiti ogni giorno: dove i venditori ora chiedono di pi&ugrave;, o di meno.',
    'PRO &middot; ELITE &middot; TRIAL': 'PRO &middot; ELITE &middot; PROVA',
    'What&rsquo;s moving': 'Cosa si muove',
    'EU asking prices (EUR) &middot; board of 24 Nov 2026': 'Prezzi richiesti UE (EUR) &middot; quadro del 24 nov 2026',
    'ASKING PRICES RISING': 'PREZZI RICHIESTI IN SALITA',
    'Jackets &amp; coats': 'Giacche e cappotti',
    'Tops &amp; knitwear': 'Top e maglieria',
    'ASKING PRICES FALLING': 'PREZZI RICHIESTI IN CALO',
    'Columbia jacket': 'Giacca Columbia',
    'Ralph Lauren jumper': 'Maglione Ralph Lauren',
    '70 items were on the board that day; 6 more were hidden because their mix of listings changed too much to call a direction.':
        'Quel giorno c&rsquo;erano 70 articoli nel quadro; altri 6 erano nascosti perch&eacute; il loro mix di annunci era cambiato troppo per indicare una direzione.',
    '15 Oct 2026 to 24 Nov 2026 &middot;': '15 ott 2026 - 24 nov 2026 &middot;',
    '15 Oct 2026': '15 ott 2026',
    '24 Nov 2026': '24 nov 2026',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen.':
        'Linea: prezzo richiesto tipico. Fascia: intervallo normale (la met&agrave; centrale dei prezzi richiesti). Barre: annunci visti.',
    'Typical now': 'Tipico ora',
    'Normal range': 'Fascia normale',
    'Listings (7 days)': 'Annunci (7 giorni)',
    'Sellers': 'Venditori',
    'Sellers now ask 11% less than 8 to 21 days ago. Cheaper to source than it was; harder to sell at the old price.':
        'I venditori ora chiedono l&rsquo;11% in meno rispetto a 8-21 giorni fa. Meno caro da comprare di prima; pi&ugrave; difficile da vendere al vecchio prezzo.',
    'SHOW THE 5-WEEK CHART': 'MOSTRA IL GRAFICO DI 5 SETTIMANE',
    'TRY IT FREE &middot; NO CARD': 'PROVA GRATIS &middot; SENZA CARTA',
    'FOR RESELLERS &middot; STOCK': 'PER RESELLER &middot; MAGAZZINO',
    'Know what you hold and what you made.': 'Sai cosa hai in magazzino e quanto hai guadagnato.',
    'A stock list inside your SNYPD dashboard: what you bought, what it cost, what it sold for.':
        'Una lista di magazzino nella tua dashboard SNYPD: cosa hai comprato, quanto &egrave; costato, a quanto &egrave; stato venduto.',
    'STOCK &middot; NOVEMBER': 'MAGAZZINO &middot; NOVEMBRE',
    'BOUGHT': 'COMPRATI',
    'SOLD': 'VENDUTI',
    'COSTS': 'COSTI',
    'PROFIT': 'PROFITTO',
    'Polo Ralph Lauren cable knit': 'Maglione a trecce Polo Ralph Lauren',
    'in stock': 'in magazzino',
    '2 sold &middot; 1 in stock': '2 venduti &middot; 1 in magazzino',
    'Profit this month': 'Profitto di questo mese',
    'Every item, one list': 'Ogni articolo, una sola lista',
    'Add an item with its buy price, or import a CSV or Excel file. A find you claim in your feed lands in the list by itself.':
        'Aggiungi un articolo con il prezzo d&rsquo;acquisto, oppure importa un file CSV o Excel. Un annuncio che segni come comprato nel feed entra nella lista da solo.',
    'Profit per item and per month': 'Profitto per articolo e per mese',
    'Mark an item sold and see the profit after the fees and costs you entered, added up per month.':
        'Segna un articolo come venduto e vedi il profitto al netto delle commissioni e dei costi che hai inserito, sommato per mese.',
    'Your numbers are the ones you type in. SNYPD does not read your Vinted account.':
        'I numeri sono quelli che inserisci tu. SNYPD non legge il tuo account Vinted.',
    'FREE &middot; DISCORD': 'GRATIS &middot; DISCORD',
    'Free Vinted deals, by brand.': 'Offerte Vinted gratis, per marca.',
    'Branded finds priced below what the same search usually shows, posted in the SNYPD Discord about 30 minutes after SNYPD users get them.': 'Annunci di marca a un prezzo pi&ugrave; basso di quello che la stessa ricerca mostra di solito, pubblicati sul Discord di SNYPD circa 30 minuti dopo che gli utenti SNYPD li hanno ricevuti.',
    '#RALPH-LAUREN': '#RALPH-LAUREN',
    'Very good': 'Ottime condizioni',
    'Good': 'Buone condizioni',
    "Cheaper than 81% of this week's finds": 'Meno caro dell&rsquo;81% degli annunci trovati questa settimana',
    "Cheaper than 77% of this week's finds": 'Meno caro del 77% degli annunci trovati questa settimana',
    'JOIN THE DISCORD': 'ENTRA NEL DISCORD',
    'Free to join. No SNYPD account needed. Asking prices only.': 'Gratis. Non serve un account SNYPD. Solo prezzi richiesti.',
    'QUESTIONS': 'DOMANDE',
    'Before you start.': 'Prima di iniziare.',
    'Does SNYPD touch my Vinted account?': 'SNYPD tocca il mio account Vinted?',
    'No. It reads public listings only. It never logs in, buys or messages.':
        'No. Legge solo annunci pubblici. Non accede, non compra e non invia messaggi, mai.',
    'Why does an alert have no price rating?': 'Perch&eacute; un avviso non ha la valutazione del prezzo?',
    'The rating needs 30 finds in the same condition in one week. A busy search gets there in a day or two. A narrow one, like one exact item in one size, often has fewer. The alert still arrives, just without the rating.':
        'La valutazione richiede 30 annunci trovati nella stessa condizione in una settimana. Una ricerca molto attiva ci arriva in un giorno o due. Una ricerca stretta, come un articolo preciso in una sola taglia, spesso ne ha meno. L&rsquo;avviso arriva comunque, solo senza valutazione.',
    'Are these the prices items sold for?': 'Sono i prezzi a cui gli articoli sono stati venduti?',
    'No. They are asking prices of listings SNYPD saw. Vinted does not publish what items sell for, so SNYPD does not show sale prices or guess them.':
        'No. Sono i prezzi richiesti negli annunci che SNYPD ha visto. Vinted non pubblica i prezzi di vendita, quindi SNYPD non li mostra e non li stima.',
    'Does it run with my laptop closed?': 'Funziona con il portatile chiuso?',
    'Paid plans, always. Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Piani a pagamento: sempre. Free: 24/7 nei primi 3 giorni dopo aver salvato la prima ricerca, poi solo finch&eacute; la dashboard &egrave; aperta.',
    'What happens when the free days end?': 'Cosa succede quando finiscono i giorni gratuiti?',
    'Nothing is charged: SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.':
        'Non viene addebitato nulla: SNYPD non ha una tua carta. La tua ricerca gira poi solo finch&eacute; la dashboard &egrave; aperta, finch&eacute; non scegli un piano.',
    'How do I cancel?': 'Come disdico?',
    'Plans are billed monthly through Whop. Cancel any time; access runs to the end of the paid month. The Hunt Pass is one payment and ends by itself.':
        'I piani sono fatturati ogni mese tramite Whop. Puoi disdire quando vuoi; l&rsquo;accesso resta fino alla fine del mese pagato. L&rsquo;Hunt Pass &egrave; un solo pagamento e termina da solo.',
    'Can I get my money back?': 'Posso riavere i miei soldi?',
    'Yes. A full refund on the first payment of a plan, within 14 days.': 'S&igrave;. Rimborso completo del primo pagamento di un piano, entro 14 giorni.',
    'How do I get extra free days?': 'Come ottengo giorni gratuiti in pi&ugrave;?',
    'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days of 24/7 checking and they get 2.':
        'Invita un amico con il link nella tua pagina Account. Quando la sua prima ricerca trova un annuncio, entro 7 giorni dall&rsquo;iscrizione, tu ricevi 3 giorni in pi&ugrave; di controllo 24/7 e lui 2.',
    'Alerts on iPhone?': 'Avvisi su iPhone?',
    'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts.':
        'Aggiungi prima SNYPD alla schermata Home da Safari. Apple lo richiede per gli avvisi web.',
    'Something else? Read the': 'Altro? Leggi le',
    'full FAQ': 'FAQ complete (EN)',
    'or ask on': 'o chiedi su',
    'Let it watch for you.': 'Lascia che controlli per te.',
    'Free account, no card.': 'Account gratuito, senza carta.',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · NON AFFILIATO A VINTED',
    'Reads public listings only.': 'Legge solo annunci pubblici.',
    'Support': 'Assistenza',
    'Contact': 'Contatti',
    'Vinted bot': 'Bot Vinted',
    'Vinted monitor': 'Vinted monitor (EN)',
    'Vinted bot UK': 'Vinted bot UK (EN)',
    'Vinted bot USA': 'Vinted bot USA (EN)',
    'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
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
    'Terms': 'Termini (EN)',
    'Cookie settings': 'Impostazioni cookie',
    'Free plan, no card.': 'Piano gratuito, senza carta.',
}
