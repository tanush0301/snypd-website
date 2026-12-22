# -*- coding: utf-8 -*-
"""Swedish wording of the homepage. Read by ops/seo/gen_home_lang.py (see home_fr.py for the rules).
Informal "du", as on the Swedish guide pages. The app itself (sign-up, dashboard, cookie bar) is English.
There is no Swedish price guide: those links stay on the English guide and say so."""
NB = '&nbsp;'
LANG = 'sv'
PATH = '/sv'
OUT = 'sv/index.html'
OG_LOCALE = 'sv_SE'
THOUSANDS = '&nbsp;'
ASOF = 'Uppdaterad %s %s %s'
MONTHS = ['jan.', 'feb.', 'mars', 'apr.', 'maj', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.']

TITLE = 'SNYPD - Vinted-bot och bevakning: aviseringar om nya annonser'
DESCRIPTION = 'Få en pushavisering när en ny Vinted-annons matchar din sökning, ungefär var 30:e sekund till en gång i minuten. Ingen Vinted-inloggning. Gratis att börja.'
OG_ALT = 'SNYPD - Vinted-bot och bevakning, aviseringar om nya annonser'
LD = {
    'SNYPD is a Vinted monitor from Belgium that checks your Vinted searches about every 30 seconds to a minute and sends a push alert when a new matching listing appears; it never logs in to your Vinted account and never buys for you.':
        'SNYPD är en Vinted-bevakning från Belgien som kontrollerar dina Vinted-sökningar ungefär var 30:e sekund till en gång i minuten och skickar en pushavisering när en ny passande annons dyker upp; den loggar aldrig in på ditt Vinted-konto och köper aldrig åt dig.',
    'Vinted alert bot and monitor for resellers: watches your saved Vinted searches and alerts you when a new matching listing appears. It never logs in to your Vinted account and never buys for you.':
        'Vinted-bot och bevakning för resellers: håller koll på dina Vinted-sökningar och säger till när en ny passande annons dyker upp. Den loggar aldrig in på ditt Vinted-konto och köper aldrig åt dig.',
    '"inLanguage": "en"': '"inLanguage": "sv"',
}

LINKS = {
    '/': '/sv',
    '/support': '/sv/support',
    '/vinted-bot': '/sv/vinted-bot',
    '/vinted-saved-search-alerts': '/sv/vinted-bevakning',
    '/vinted-saved-searches': '/sv/vinted-sparade-sokningar',
}
LINK_SWAP = {'/sv/vinted-bot': '/vinted-bot'}

ATTRS = {
    'e.g. jordan 1 travis scott': 't.ex. jordan 1 travis scott',
    'Max price': 'Maxpris',
    'Maximum price (optional)': 'Maxpris (valfritt)',
    'A SNYPD feed card: Polo Ralph Lauren cable knit jumper, 12 euros, cheaper than 82% of this hunt\'s finds this week':
        'Ett kort ur SNYPD-flödet: kabelstickad tröja från Polo Ralph Lauren, 12 euro, billigare än 82% av den här sökningens fynd den här veckan',
    'Play the 14 second video': 'Spela upp videon på 14 sekunder',
    'Palace hoodie: typical asking price per day from 15 Oct 2026 to 24 Nov 2026, with the normal range and the number of listings':
        'Palace hoodie: typiskt begärt pris per dag från 15 okt. 2026 till 24 nov. 2026, med det normala intervallet och antalet annonser',
    'Legal': 'Juridiskt',
    'Menu': 'Meny',
    'SNYPD': 'SNYPD',
}

JS = [
    ("btn.textContent = 'PAUSE MOTION';", "btn.textContent = 'PAUSA ANIMATION';"),
    ("paused ? 'PLAY MOTION' : 'PAUSE MOTION'", "paused ? 'STARTA ANIMATION' : 'PAUSA ANIMATION'"),
    ("'&#8635; REPLAY'", "'&#8635; SPELA IGEN'"),
    ("'e.g. nike dunk'", "'t.ex. nike dunk'"),
    ("return '€' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + (p[1] ? '.' + p[1] : '');",
     "return p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0') + (p[1] ? ',' + p[1] : '') + '\\u00a0€';"),
    ("['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']",
     "['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']"),
    ("return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' to ' + Number(b[2])",
     "return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' - ' + Number(b[2])"),
    ("String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + ' listings · vinted.be'",
     "String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0') + ' annonser · vinted.be'"),
    ("it.name.en", "(it.name.sv || it.name.en)"),
    ("a.name.en < b.name.en", "(a.name.sv || a.name.en) < (b.name.sv || b.name.en)"),
    ("byId[id].name.en", "(byId[id].name.sv || byId[id].name.en)"),
    ("it.url.en", "(it.url.sv || it.url.en)"),
    ("{ sneakers: 'Sneakers', clothing: 'Clothing', accessories: 'Bags, watches, jewellery' }",
     "{ sneakers: 'Sneakers', clothing: 'Kläder', accessories: 'Väskor, klockor, smycken' }"),
    ("'This demo covers ' + items.length + ' items of the free price guide.'",
     "'Den här demon omfattar de ' + items.length + ' artiklarna i den kostnadsfria prisguiden.'"),
    ("open ? 'CLOSE' : 'MENU'", "open ? 'STÄNG' : 'MENY'"),
    ("['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']",
     "['jan.', 'feb.', 'mars', 'apr.', 'maj', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.']"),
    ("function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }",
     "function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'); }"),
    ("'As of ' + when.getUTCDate()", "'Uppdaterad ' + when.getUTCDate()"),
]

KEEP = {
    'SNYPD', 'DISCORD', 'Discord', 'SOLO', 'KICKSTART', 'PRO', 'ELITE', 'FAQ', 'Cookies', 'Sneakers', 'START',
    'polo ralph lauren knit', 'Nike Dunk Low', 'The North Face 1996 Nuptse', 'Stussy T-shirt', 'New Balance 990',
    'Palace hoodie', 'Vinted Bot (DE)', 'Bot Vinted (FR)', 'Vinted bot (NL)', 'Bot Vinted (IT)', 'Bot de Vinted (ES)',
    'Bot Vinted (PL)', 'Carhartt Detroit jacket', 'HUNT PASS', 'Jordan 1 Low Travis Scott &mdash;',
}

T = {
    'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': TITLE,
    'HOW IT WORKS': 'SÅ FUNKAR DET',
    'PRICING': 'PRISER',
    'PRICE GUIDE': 'PRICE GUIDE (EN)',
    'COMPARE': 'COMPARE (EN)',
    'LOG IN': 'LOGGA IN',
    'START FREE': 'TESTA GRATIS',
    'MENU': 'MENY',
    'YOU&rsquo;RE NOT SLOW. YOU&rsquo;RE OUTNUMBERED.': 'DU ÄR INTE LÅNGSAM. DE ÄR FLER.',
    'New Vinted listings,': 'Nya Vinted-annonser,',
    'sent to you.': 'skickade till dig.',
    'New: your search starts in seconds, on every paid plan and during your free trial.':
        'Nyhet: din sökning startar inom några sekunder, med alla betalplaner och under din gratis provperiod.',
    '50% off your first month with FAST50, until 5 January':
        '50&nbsp;% rabatt på första månaden med FAST50, till och med 5 januari',
    'SNYPD checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'SNYPD kontrollerar dina Vinted-sökningar ungefär var 30:e sekund till en gång i minuten. Livliga sökningar får ett prisbetyg.',
    'Checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'Kontrollerar dina Vinted-sökningar ungefär var 30:e sekund till en gång i minuten. Livliga sökningar får ett prisbetyg.',
    'SNYPD &middot; now': 'SNYPD &middot; nu',
    'SAMPLE': 'EXEMPEL',
    'New find': 'Nytt fynd',
    "Cheaper than 76% of this week's finds": 'Billigare än 76% av veckans fynd',
    'WHAT ARE YOU HUNTING?': 'VAD LETAR DU EFTER?',
    'WATCH IT FOR ME': 'BEVAKA DET ÅT MIG',
    'WATCH IT': 'BEVAKA',
    'CONTINUE WITH GOOGLE': 'FORTSÄTT MED GOOGLE',
    'accounts &middot;': 'konton &middot;',
    'purchases logged by users': 'köp noterade av användare',
    '(27 Nov 2026)': '(27 nov. 2026)',
    'Free for 3 days: your first search runs 24/7 with alerts. No card.':
        'Gratis i 3 dagar: din första sökning körs dygnet runt med aviseringar. Inget kort.',
    'Then from &euro;3.99. No Vinted password needed.': 'Därefter från 3,99' + NB + '&euro;. Inget Vinted-lösenord behövs.',
    '14 SECONDS &middot; NO SOUND': '14 SEKUNDER &middot; UTAN LJUD',
    '&#9654; PLAY': '&#9654; SPELA',
    'A new find lands in your feed': 'Ett nytt fynd hamnar i ditt flöde',
    'Rated against this week&rsquo;s finds': 'Betygsatt mot veckans fynd',
    'You buy on Vinted yourself': 'Du köper själv på Vinted',
    'Built by a Belgian sneaker reseller:': 'Byggt av en belgisk sneaker-reseller:',
    '150+ sales, 3.8k Instagram followers. Made in the open with resellers on':
        'över 150 försäljningar, 3,8k följare på Instagram. Utvecklat öppet tillsammans med resellers på',
    'accounts': 'konton',
    'purchases logged by users with &ldquo;I bought it&rdquo;': 'köp noterade av användare med &ldquo;I bought it&rdquo;',
    'between checks (measured median)': 'mellan kontrollerna (uppmätt median)',
    "listings matched to users' searches": 'annonser som matchade användarnas sökningar',
    'Vinted logins: public listings only': 'Vinted-inloggningar: bara offentliga annonser',
    '&ldquo;The whole sniper is working great&rdquo;': '&ldquo;Hela snipern fungerar jättebra&rdquo;',
    'Pro customer &middot; on Discord, 8 Nov 2026': 'Pro-kund &middot; på Discord, 8 nov. 2026 &middot; översatt från engelska',
    '&ldquo;Your website is genuinely impressive for a tool that&rsquo;s only been around for a month.&rdquo;':
        '&ldquo;Er webbplats är verkligen imponerande för ett verktyg som bara har funnits i en månad.&rdquo;',
    'Reseller, used the free trial &middot; on Discord, 14 Nov 2026': 'Reseller, använde gratisperioden &middot; på Discord, 14 nov. 2026 &middot; översatt från engelska',
    '&ldquo;Getting into an item&rsquo;s listing takes just one click, which makes the whole experience really smooth and efficient.&rdquo;':
        '&ldquo;Det krävs bara ett klick för att komma till en artikels annons, vilket gör allt riktigt smidigt och effektivt.&rdquo;',
    'Alerts where you want them': 'Aviseringar där du vill ha dem',
    'Push on your phone or computer, or in your own private Discord thread. Discord alerts come with every paid plan, the Hunt Pass and a running trial.':
        'Push i mobilen eller på datorn, eller i din egen privata Discord-tråd. Discord-aviseringar ingår i alla betalda planer, Hunt Pass och en pågående provperiod.',
    'Every Vinted site in Europe and the US': 'Alla Vinted-sajter i Europa och USA',
    '26 sites, from vinted.fr and vinted.co.uk to vinted.com. Paste a search link from yours.':
        '26 sajter, från vinted.se och vinted.fr till vinted.com. Klistra in en söklänk från din.',
    'Phone and computer': 'Mobil och dator',
    'A web app for iPhone, Android, Windows and Mac. Nothing to download from a store.':
        'En webbapp för iPhone, Android, Windows och Mac. Inget att ladda ner från en butik.',
    'Three steps. Then your phone does the watching.': 'Tre steg. Sedan håller mobilen koll åt dig.',
    'Set it up once. This is what each step looks like.': 'Ställ in det en gång. Så här ser varje steg ut.',
    'Max &euro;25': 'Max 25' + NB + '&euro;',
    'Say what you want': 'Säg vad du letar efter',
    'A few words and a max price, or a Vinted search link.': 'Några ord och ett maxpris, eller en söklänk från Vinted.',
    'checked &middot; nothing new': 'kontrollerat &middot; inget nytt',
    'checked &middot; 1 new find': 'kontrollerat &middot; 1 nytt fynd',
    'SNYPD checks Vinted': 'SNYPD kontrollerar Vinted',
    'About every 30 seconds to a minute, around the clock.': 'Ungefär var 30:e sekund till en gång i minuten, dygnet runt.',
    'Polo Ralph Lauren cable knit &mdash;': 'Kabelstickad tröja Polo Ralph Lauren &mdash;',
    'Cheaper than 82% of this week&rsquo;s finds': 'Billigare än 82% av veckans fynd',
    'Open on Vinted &rarr;': 'Öppna på Vinted &rarr;',
    'You get the alert': 'Du får aviseringen',
    'You buy on Vinted. SNYPD never buys or messages for you.': 'Du köper på Vinted. SNYPD köper aldrig och skickar aldrig meddelanden åt dig.',
    'START FREE &middot; NO CARD': 'TESTA GRATIS &middot; INGET KORT',
    'Pick how long you need it.': 'Välj hur länge du behöver det.',
    'ONE ITEM &middot; NO SUBSCRIPTION': 'EN ARTIKEL &middot; INGET ABONNEMANG',
    'once': 'engångsbelopp',
    '1 search &middot; 24/7 for 30 days &middot; paid once, no subscription': '1 sökning &middot; dygnet runt i 30 dagar &middot; en betalning, inget abonnemang',
    'GET HUNT PASS': 'SKAFFA HUNT PASS',
    'ONE SEARCH, ALWAYS ON': 'EN SÖKNING, ALLTID PÅ',
    '/ mo': '/ mån',
    '1 search &middot; runs 24/7, even with your dashboard closed': '1 sökning &middot; körs dygnet runt, även när panelen är stängd',
    'START SOLO': 'VÄLJ SOLO',
    'TWO SEARCHES': 'TVÅ SÖKNINGAR',
    '2 searches &middot; runs 24/7, even with your dashboard closed': '2 sökningar &middot; körs dygnet runt, även när panelen är stängd',
    'START KICKSTART': 'VÄLJ KICKSTART',
    'FOR RESELLERS &middot; MOST COMPLETE': 'FÖR RESELLERS &middot; MEST KOMPLETT',
    '/ mo &middot; VAT incl.': '/ mån &middot; inkl. moms',
    '5 active Vinted searches': '5 aktiva Vinted-sökningar',
    ', running 24/7': ', som körs dygnet runt',
    'Price rating and &ldquo;only the cheap ones&rdquo; alerts': 'Prisbetyg och aviseringar &ldquo;bara de billiga&rdquo;',
    "Check a price, What's moving, weekly report": 'Kolla ett pris, Vad som rör sig, veckorapport',
    'START PRO': 'VÄLJ PRO',
    'HEAVY RESELLING': 'MYCKET RESELLING',
    'Everything in Pro + 10 searches': 'Allt i Pro + 10 sökningar',
    'START ELITE': 'VÄLJ ELITE',
    'Not sure yet?': 'Inte säker än?',
    '1 search &middot; 24/7 for 3 days, then while your dashboard is open &middot; free Discord':
        '1 sökning &middot; dygnet runt i 3 dagar, sedan medan panelen är öppen &middot; gratis Discord',
    '. No card.': '. Inget kort.',
    'Compare all plans &rarr;': 'Jämför alla planer &rarr;',
    'VAT included. Card &middot; Apple Pay &middot; Google Pay.': 'Inkl. moms. Kort &middot; Apple Pay &middot; Google Pay.',
    'TRY IT &middot; NO SIGN-UP': 'TESTA &middot; UTAN KONTO',
    'What is it worth on Vinted? Check a price.': 'Vad är det värt på Vinted? Kolla ett pris.',
    'Pick an item, set your margin, see the most you should pay.': 'Välj en artikel, ange din marginal och se vad du som mest bör betala.',
    'ITEM': 'ARTIKEL',
    '2,528 listings &middot; vinted.be &middot; 23 November to 7 December 2026': '2&nbsp;528 annonser &middot; vinted.be &middot; 23 november - 7 december 2026',
    'QUICK SALE': 'SNABB FÖRSÄLJNING',
    'a quarter of listings ask less': 'en fjärdedel av annonserna begär mindre',
    'TYPICAL': 'TYPISKT',
    'half ask less, half ask more': 'hälften begär mindre, hälften mer',
    'PATIENT': 'MED TÅLAMOD',
    'a quarter of listings ask more': 'en fjärdedel av annonserna begär mer',
    'Your margin': 'Din marginal',
    'Pay at most': 'Betala som mest',
    'ALERT ME UNDER': 'AVISERA UNDER',
    'PRICES BY CONDITION': 'PRISER PER SKICK (EN)',
    'All 35 items in the free Vinted price guide &rarr;': 'Alla 35 artiklar i den kostnadsfria Vinted-prisguiden (EN) &rarr;',
    'Vinted Market Report, November 2026: 629,839 listings &rarr;': 'Vinted Market Report, november 2026: 629&nbsp;839 annonser (EN) &rarr;',
    'This demo covers the items of the free price guide.': 'Den här demon omfattar artiklarna i den kostnadsfria prisguiden.',
    'During the free trial you get 10 of these.': 'Under gratisperioden får du 10 sådana.',
    'FOR RESELLERS': 'FÖR RESELLERS',
    'Know the price before you buy.': 'Känn till priset innan du köper.',
    'A price rating on your finds.': 'Ett prisbetyg på dina fynd.',
    'Each new find is compared with what your search found this week, in the same condition.':
        'Varje nytt fynd jämförs med vad din sökning hittade den här veckan, i samma skick.',
    'PAID PLANS &middot; TRIAL': 'BETALDA PLANER &middot; PROVPERIOD',
    'Check a price.': 'Kolla ett pris.',
    'Type any item: quick-sale, typical and patient price by condition.':
        'Skriv en artikel: pris för snabb försäljning, typiskt pris och pris med tålamod, per skick.',
    'PRO &middot; ELITE &middot; 10 IN THE TRIAL': 'PRO &middot; ELITE &middot; 10 I PROVPERIODEN',
    "What's moving.": 'Vad som rör sig.',
    'About 200 popular items, followed every day: where sellers now ask more, or less.':
        'Omkring 200 populära artiklar som följs varje dag: var säljare nu begär mer, eller mindre.',
    'PRO &middot; ELITE &middot; TRIAL': 'PRO &middot; ELITE &middot; PROVPERIOD',
    'What&rsquo;s moving': 'Vad som rör sig',
    'EU asking prices (EUR) &middot; board of 24 Nov 2026': 'Begärda priser EU (EUR) &middot; översikt från 24 nov. 2026',
    'ASKING PRICES RISING': 'BEGÄRDA PRISER STIGER',
    'Jackets &amp; coats': 'Jackor och kappor',
    'Tops &amp; knitwear': 'Toppar och stickat',
    'ASKING PRICES FALLING': 'BEGÄRDA PRISER SJUNKER',
    'Columbia jacket': 'Columbia-jacka',
    'Ralph Lauren jumper': 'Ralph Lauren-tröja',
    '70 items were on the board that day; 6 more were hidden because their mix of listings changed too much to call a direction.':
        '70 artiklar fanns i översikten den dagen; 6 till var dolda eftersom deras blandning av annonser ändrades för mycket för att ange en riktning.',
    '15 Oct 2026 to 24 Nov 2026 &middot;': '15 okt. 2026 - 24 nov. 2026 &middot;',
    '15 Oct 2026': '15 okt. 2026',
    '24 Nov 2026': '24 nov. 2026',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen.':
        'Linje: typiskt begärt pris. Band: normalt intervall (den mittersta hälften av de begärda priserna). Staplar: sedda annonser.',
    'Typical now': 'Typiskt nu',
    'Normal range': 'Normalt intervall',
    'Listings (7 days)': 'Annonser (7 dagar)',
    'Sellers': 'Säljare',
    'Sellers now ask 11% less than 8 to 21 days ago. Cheaper to source than it was; harder to sell at the old price.':
        'Säljare begär nu 11% mindre än för 8 till 21 dagar sedan. Billigare att köpa in än tidigare; svårare att sälja till det gamla priset.',
    'SHOW THE 5-WEEK CHART': 'VISA DIAGRAMMET FÖR 5 VECKOR',
    'TRY IT FREE &middot; NO CARD': 'TESTA GRATIS &middot; INGET KORT',
    'FOR RESELLERS &middot; STOCK': 'FÖR RESELLERS &middot; LAGER',
    'Know what you hold and what you made.': 'Vet vad du har i lager och vad du tjänade.',
    'A stock list inside your SNYPD dashboard: what you bought, what it cost, what it sold for.':
        'En lagerlista i din SNYPD-panel: vad du köpte, vad det kostade, vad det såldes för.',
    'STOCK &middot; NOVEMBER': 'LAGER &middot; NOVEMBER',
    'BOUGHT': 'KÖPT',
    'SOLD': 'SÅLT',
    'COSTS': 'KOSTNADER',
    'PROFIT': 'VINST',
    'Polo Ralph Lauren cable knit': 'Kabelstickad tröja Polo Ralph Lauren',
    'in stock': 'i lager',
    '2 sold &middot; 1 in stock': '2 sålda &middot; 1 i lager',
    'Profit this month': 'Vinst den här månaden',
    'Every item, one list': 'Varje artikel, en lista',
    'Add an item with its buy price, or import a CSV or Excel file. A find you claim in your feed lands in the list by itself.':
        'Lägg till en artikel med inköpspriset, eller importera en CSV- eller Excel-fil. Ett fynd som du markerar som köpt i flödet hamnar i listan av sig självt.',
    'Profit per item and per month': 'Vinst per artikel och per månad',
    'Mark an item sold and see the profit after the fees and costs you entered, added up per month.':
        'Markera en artikel som såld och se vinsten efter de avgifter och kostnader du angav, summerad per månad.',
    'Your numbers are the ones you type in. SNYPD does not read your Vinted account.':
        'Dina siffror är de du själv skriver in. SNYPD läser inte ditt Vinted-konto.',
    'FREE &middot; DISCORD': 'GRATIS &middot; DISCORD',
    'Free Vinted deals, by brand.': 'Gratis Vinted-fynd, per märke.',
    'Branded finds priced below what the same search usually shows, posted in the SNYPD Discord about 30 minutes after SNYPD users get them.': 'Märkesfynd som är billigare än vad samma sökning brukar visa, upplagda i SNYPD:s Discord ungefär 30 minuter efter att SNYPD-användare har fått dem.',
    '#RALPH-LAUREN': '#RALPH-LAUREN',
    'Very good': 'Mycket bra',
    'Good': 'Bra',
    "Cheaper than 81% of this week's finds": 'Billigare än 81% av veckans fynd',
    "Cheaper than 77% of this week's finds": 'Billigare än 77% av veckans fynd',
    'JOIN THE DISCORD': 'GÅ MED I DISCORD',
    'Free to join. No SNYPD account needed. Asking prices only.': 'Gratis. Inget SNYPD-konto behövs. Endast begärda priser.',
    'QUESTIONS': 'FRÅGOR',
    'Before you start.': 'Innan du börjar.',
    'Does SNYPD touch my Vinted account?': 'Rör SNYPD mitt Vinted-konto?',
    'No. It reads public listings only. It never logs in, buys or messages.':
        'Nej. Det läser bara offentliga annonser. Det loggar aldrig in, köper aldrig och skickar inga meddelanden.',
    'Why does an alert have no price rating?': 'Varför saknar en avisering prisbetyg?',
    'The rating needs 30 finds in the same condition in one week. A busy search gets there in a day or two. A narrow one, like one exact item in one size, often has fewer. The alert still arrives, just without the rating.':
        'Betyget kräver 30 fynd i samma skick under en vecka. En livlig sökning når dit på en dag eller två. En smal sökning, som en exakt artikel i en storlek, har ofta färre. Aviseringen kommer ändå, bara utan betyg.',
    'Are these the prices items sold for?': 'Är det här priserna som artiklarna såldes för?',
    'No. They are asking prices of listings SNYPD saw. Vinted does not publish what items sell for, so SNYPD does not show sale prices or guess them.':
        'Nej. Det är begärda priser i annonser som SNYPD såg. Vinted publicerar inte vad artiklar säljs för, så SNYPD visar inga försäljningspriser och gissar dem inte.',
    'Does it run with my laptop closed?': 'Körs det när min laptop är stängd?',
    'Paid plans, always. Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Betalda planer: alltid. Free: dygnet runt de första 3 dagarna efter att du sparat din första sökning, sedan bara medan panelen är öppen.',
    'What happens when the free days end?': 'Vad händer när gratisdagarna tar slut?',
    'Nothing is charged: SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.':
        'Inget dras: SNYPD har inget kort från dig. Din sökning körs då bara medan panelen är öppen, tills du väljer en plan.',
    'How do I cancel?': 'Hur säger jag upp?',
    'Plans are billed monthly through Whop. Cancel any time; access runs to the end of the paid month. The Hunt Pass is one payment and ends by itself.':
        'Planerna debiteras varje månad via Whop. Säg upp när du vill; åtkomsten gäller till slutet av den betalda månaden. Hunt Pass är en betalning och upphör av sig självt.',
    'Can I get my money back?': 'Kan jag få pengarna tillbaka?',
    'Yes. A full refund on the first payment of a plan, within 14 days.': 'Ja. Full återbetalning av den första betalningen för en plan, inom 14 dagar.',
    'How do I get extra free days?': 'Hur får jag extra gratisdagar?',
    'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days of 24/7 checking and they get 2.':
        'Bjud in en vän med länken på din Account-sida. När vännens första sökning hittar en annons, inom 7 dagar efter registreringen, får du 3 extra dagar med kontroll dygnet runt och vännen 2.',
    'Alerts on iPhone?': 'Aviseringar på iPhone?',
    'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts.':
        'Lägg först till SNYPD på hemskärmen från Safari. Apple kräver det för webbaviseringar.',
    'Something else? Read the': 'Något annat? Läs vår',
    'full FAQ': 'fullständiga FAQ (EN)',
    'or ask on': 'eller fråga på',
    'Let it watch for you.': 'Låt det bevaka åt dig.',
    'Free account, no card.': 'Gratis konto, inget kort.',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · INTE KOPPLAT TILL VINTED',
    'Reads public listings only.': 'Läser bara offentliga annonser.',
    'Support': 'Hjälp',
    'Contact': 'Kontakt',
    'Vinted bot': 'Vinted-bot',
    'Vinted monitor': 'Vinted monitor (EN)',
    'Vinted bot UK': 'Vinted bot UK (EN)',
    'Vinted bot USA': 'Vinted bot USA (EN)',
    'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
    'Vinted notifications': 'Vinted-bevakning',
    'Vinted notifications not working': 'Vinted notifications not working (EN)',
    'Vinted saved searches': 'Sparade sökningar på Vinted',
    'Vinted price drop alerts': 'Vinted price drop alerts (EN)',
    'Vinted bots compared': 'Vinted bots compared (EN)',
    'Vinted price guide': 'Vinted price guide (EN)',
    'Vinted price checker': 'Vinted price checker (EN)',
    'Can you see sold items on Vinted?': 'Sold items on Vinted (EN)',
    'Vinted market report': 'Vinted market report (EN)',
    'Vinted deals': 'Vinted deals (EN)',
    'Vinted fees': 'Vinted fees (EN)',
    'Vinted bot (SV)': 'Vinted bot (EN)',
    'Privacy': 'Integritet (EN)',
    'Terms': 'Villkor (EN)',
    'Cookie settings': 'Cookie-inställningar',
    'Free plan, no card.': 'Gratisplan, inget kort.',
}
