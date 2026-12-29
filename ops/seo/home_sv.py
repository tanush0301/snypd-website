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

# placeholder, aria-label, alt and title texts
ATTRS = {'Main': 'Huvudmeny',
 'Pause motion': 'Pausa rörelsen',
 'Menu': 'Meny',
 'Item or Vinted link': 'Sak eller Vinted-länk',
 'Max price': 'Maxpris',
 'Reviews': 'Omdömen',
 'SNYPD in numbers': 'SNYPD i siffror',
 'Black polo shirt with the word Munich on the chest': 'Svart pikétröja med ordet Munich på bröstet',
 'Would you buy it?': 'Skulle du köpa den?',
 'Nike Dunk Low': 'Nike Dunk Low',
 'Guides': 'Guider'}

# every text the page's scripts show; same names and {fields} as window.TX in index.html
TX = {'loc': 'sv-SE',
 'dec': ',',
 'eur': '{n}\xa0€',
 'usual': '{p} vanligt',
 'deal': 'Första månaden {p} med FAST50, t.o.m. 5 jan.',
 'one': '1 sökning',
 'many': '{n} sökningar',
 'passlen': '{p} en gång, 30 dagar',
 'newfind': 'nytt fynd',
 'good': 'Bra öga.',
 'fair': 'Rimligt.',
 'vote': 'Det är <em>{a} under</em> de vanliga {b}.',
 'items': [['Kabelstickad tröja', 'Mycket bra'],
           ['Tröja med knappar', 'Bra'],
           ['Träningsjacka', 'Mycket bra'],
           ['Dunjacka', 'Bra'],
           ['Läderväska', 'Ny med etikett'],
           ['Pikétröja Munich', 'Mycket bra']],
 'under': '{p} under',
 'underfull': '{p} under vanligt pris',
 'now': 'nu',
 'justnow': 'nyss',
 'ago': '{n} min sedan',
 'example': 'exempel',
 'sample': 'exempel',
 'mkt': '{i}: oftast {p}',
 'half': 'Hälften begär {a} till {b}.',
 'three4': '{p}: billigare än 3 av 4 säljare',
 'max': 'max {n}',
 'any': 'alla priser',
 'lim': 'under|below',
 'paste': 'Registrera dig först och klistra sedan in din Vinted-länk. Då behålls alla filter.',
 'bad': 'Skriv priset som en siffra, till exempel 25.',
 'low': 'Lägsta gränsen är 1.',
 'whole': 'Gränser är hela belopp just nu, så vi använder {p}.',
 'read': 'Läst från din länk: {q} på {s}.',
 'readf': 'Läst från din länk: {q} på {s}, med dina filter.',
 'ask': 'Är {n} ditt maxpris? Skriv det i prisrutan.',
 'abroad': 'Max {p}, på {s}.',
 'said': 'Maxpris {p}, läst från det du skrev.',
 'usually': 'Säljare begär oftast {p} för {i}.',
 'quart': 'Minst 1 av 4 annonser låg på {p} eller mindre.',
 'quartu': 'Minst 1 av 4 annonser låg under {p}.',
 'use': 'Använd {p} som max',
 'short': 'Sak eller länk',
 'first': 'Skriv först vad du letar efter.',
 'seen': '{n} annonser på vinted.be, {w}',
 'win': '{a} - {b}',
 'alert': 'Avisera under {p}',
 'from': 'Från {n} begärda priser på vinted.be, {w}. Avgifter ingår inte.',
 'slider': '{m} %, betala som mest {p}, oftast {u}',
 'more': 'Fler artiklar',
 'play': 'Starta rörelsen',
 'pause': 'Pausa rörelsen',
 'tags': ['Nike Dunk Low',
          'Levi’s 501',
          'Carhartt Detroit-jacka',
          'Longchamp Le Pliage',
          'Seiko 5',
          'Patagonia-fleece',
          'Adidas Samba',
          'Pandora-armband',
          'Dickies 874',
          'Jordan 1 Mid'],
 'nf': '1 fynd',
 'nfs': '{n} fynd',
 'every': 'Varje fynd',
 'cheap': 'Bara billiga'}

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
 'Vinted Bot (DE)',
 'Vinted bot (NL)'}

T = {'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': 'SNYPD - Vinted-bot och bevakning: aviseringar om nya annonser',
 'Skip to content': 'Till innehållet',
 'How it works': 'Så funkar det',
 'Pricing': 'Priser',
 'For resellers': 'För resellers',
 'Price guide': 'Prisguide (EN)',
 'Questions': 'Frågor',
 'Log in': 'Logga in',
 'Start free': 'Testa gratis',
 'Pause motion': 'Pausa rörelsen',
 'Sample data': 'Exempeldata',
 'Finds': 'Fynd',
 'Prices': 'Priser',
 'Bought': 'Köpt',
 'Watching': 'Aktiv',
 '6 fresh finds': '6 nya fynd',
 '5 searches, checked just now': '5 sökningar, kollade nyss',
 'All': 'Alla',
 'cable knit jumper': 'kabelstickad tröja',
 'track top': 'träningsjacka',
 'leather purse': 'läderväska',
 'puffer jacket': 'dunjacka',
 'polo shirt': 'pikétröja',
 '5 searches running': '5 sökningar igång',
 'Your finds land here.': 'Här landar dina fynd.',
 'Each one with its photo, its price and a link to the listing on Vinted.': 'Varje fynd med bild, pris och länk till annonsen på Vinted.',
 'usually asked': 'brukar begäras',
 'Half ask': 'Hälften begär',
 'Price rating': 'Prisbetyg',
 'Starts once your search has 30 finds in the same condition in a week.': 'Startar när din sökning har 30 fynd i samma skick på en vecka.',
 'Checking starts when you do.': 'Bevakningen startar när du gör det.',
 'SNYPD watches Vinted for you': 'SNYPD bevakar Vinted åt dig',
 'Type what you want. You get an alert when a new listing matches.': 'Skriv vad du söker. Du får en avisering när en ny annons matchar.',
 'What are you hunting?': 'Vad letar du efter?',
 'Max price, optional': 'Maxpris, valfritt',
 'Watch it for me': 'Bevaka det åt mig',
 'Free for 3 days, no card, no Vinted password.': 'Gratis i 3 dagar, inget kort, inget Vinted-lösenord.',
 'Continue with Google': 'Fortsätt med Google',
 '98% of push alerts sent within 5 seconds of a find': '98 % av push-aviseringarna skickas inom 5 sekunder efter ett fynd',
 'Checked all day and all night': 'Kollas dag och natt',
 'About every 30 seconds to a minute, also while you sleep.': 'Ungefär var 30:e sekund till en gång i minuten, även när du sover.',
 'Know if the price is good': 'Se om priset är bra',
 'See what sellers usually ask, and how many of them want more than the price you found.': 'Se vad säljare brukar begära och hur många som vill ha mer än priset du hittat.',
 'Alerts go out within seconds': 'Aviseringar skickas inom sekunder',
 'On your phone, computer or Discord. One tap opens the listing, and you buy on Vinted yourself.': 'I mobilen, datorn eller Discord. Ett tryck öppnar annonsen, och du '
                                                                                                   'köper själv på Vinted.',
 '&ldquo;Saves time that would otherwise need to be spent refreshing vinted&rdquo;': '”Sparar tiden man annars lägger på att uppdatera Vinted”',
 '&ldquo;I bought the pro subscription and it paid itself off pretty much immediately&rdquo;': '”Jag köpte Pro-abonnemanget och det betalade sig nästan direkt”',
 'insetpinches, Pro customer, on Whop, December 2026': 'insetpinches, Pro-plan, på Whop, december 2026, översatt från engelska',
 'Found with SNYPD, bought on Vinted': 'Hittat med SNYPD, köpt på Vinted',
 'By 26 December, 106 people had marked a find as bought.': 'Den 26 december hade 106 personer markerat ett fynd som köpt.',
 'Three of their finds:': 'Tre av dem:',
 'Supreme colour-block hoodie': 'Supreme-hoodie i flera färger',
 '19 December': '19 december',
 'PlayStation 4 Slim with 4 games': 'PlayStation 4 Slim med 4 spel',
 '16 December': '16 december',
 '14 December': '14 december',
 '&ldquo;I get ads [listings] in seconds everytime from Vinted.&rdquo;': '”Jag får annonserna från Vinted på några sekunder varje gång.”',
 'snkrs, Kickstart customer, on Whop': 'snkrs, Kickstart-plan, på Whop, översatt från engelska',
 '&ldquo;Vinted monitoring is working better then expected!! Also the Market research tool is of big help.&rdquo;': '”Bevakningen av Vinted funkar bättre än väntat!! '
                                                                                                                    'Verktyget för marknadsanalys är också till stor '
                                                                                                                    'hjälp.”',
 'amad, on Whop': 'amad, på Whop, översatt från engelska',
 'See us on Trustpilot': 'Se oss på Trustpilot',
 'Read them in full on Whop': 'Läs dem i sin helhet på Whop (EN)',
 'How many things are you hunting?': 'Hur många saker letar du efter?',
 'Each one gets its own search, day and night.': 'Var och en får sin egen sökning, dag och natt.',
 'Searches': 'Sökningar',
 'Start with 1 free search': 'Börja med 1 gratis sökning',
 '3 days free. No card, no payment upfront.': 'Gratis i 3 dagar. Inget kort, ingen betalning i förskott.',
 'Just one item?': 'Bara en sak?',
 'Hunt Pass': 'Hunt Pass',
 'once, 30 days': 'en gång, 30 dagar',
 'For one item you want. One search, day and night. Ends by itself.': 'För en sak du vill ha. En sökning, dag och natt. Tar slut av sig själv.',
 'Get the pass': 'Skaffa passet',
 'a month': 'i månaden',
 'One search, day and night.': 'En sökning, dag och natt.',
 'Choose Solo': 'Välj Solo',
 'Two searches, plus the paid Discord channels.': 'Två sökningar, plus betalkanalerna på Discord.',
 'Choose Kickstart': 'Välj Kickstart',
 'For resellers: five searches, price checks and the Market board.': 'För resellers: fem sökningar, priskoll och marknadstavlan.',
 'Choose Pro': 'Välj Pro',
 'Ten searches, with everything in Pro.': 'Tio sökningar, med allt i Pro.',
 'Choose Elite': 'Välj Elite',
 'FAST50 takes half off the first month of Solo, Kickstart, Pro or Elite until 5 January.': 'FAST50 halverar första månaden av Solo, Kickstart, Pro eller Elite, till '
                                                                                            'och med 5 januari.',
 'Compare all plans': 'Jämför alla planer',
 'Know your top price before you buy': 'Känn till ditt maxpris innan du köper',
 'For resellers, built by a sneaker reseller in Belgium. Pick an item and a margin, and see the most you should pay.': 'För resellers, byggt av en sneaker-reseller i '
                                                                                                                       'Belgien. Välj en artikel och en marginal, och se '
                                                                                                                       'vad du som mest bör betala.',
 'Pay at most': 'Betala som mest',
 'Margin you want': 'Marginal du vill ha',
 'Alert me under &euro;21': 'Avisera under 21&nbsp;&euro;',
 'From 2,528 asking prices on vinted.be, 23 Nov to 7 Dec 2026. Fees not included.': 'Från 2 528 begärda priser på vinted.be, 23 nov. - 7 dec. 2026. Avgifter ingår inte.',
 'Market board': 'Marknadstavla',
 'About 200 popular items, followed every day.': 'Omkring 200 populära artiklar, följs varje dag.',
 'What you bought, sold and made, from the costs you enter.': 'Vad du köpt, sålt och tjänat, utifrån kostnaderna du anger.',
 'Price checks come with Pro and Elite, plus 10 in the free trial.': 'Priskoll ingår i Pro och Elite, plus 10 under gratisperioden.',
 'listings matched to users&rsquo; searches': 'annonser som matchade användarnas sökningar',
 'accounts': 'konton',
 '25 December 2026': '25 december 2026',
 'Vinted sites': 'Vinted-sajter',
 'across Europe and the US': 'i Europa och USA',
 'See real finds in our Discord': 'Se riktiga fynd i vår Discord',
 'The best find every hour. Once a day everyone votes: worth it, or too much?': 'Bästa fyndet varje timme. En gång om dagen röstar alla: värt det eller för dyrt?',
 'Join the Discord': 'Gå med i Discord',
 'Free, no SNYPD account needed. Finds go up about 30 minutes after our users get them.': 'Gratis, inget SNYPD-konto behövs, på engelska. Fynden läggs upp cirka 30 '
                                                                                          'minuter efter att våra användare fått dem.',
 'Example find': 'Exempel',
 'Munich polo shirt, very good': 'Pikétröja Munich, mycket bra',
 'Worth it': 'Värt det',
 'Too much': 'För dyrt',
 'Your call. The usual asking price shows after you vote.': 'Du avgör. Det vanliga priset visas när du har röstat.',
 'Before you start': 'Innan du börjar',
 'How fast is it?': 'Hur snabbt går det?',
 'Each search is checked about every 30 seconds to a minute. When something new matches, the alert goes out within seconds. Of 23,695 phone and computer alerts between 19 and 26 December 2026, 98% left within 5 seconds of the find. Vinted itself can take a few minutes to show a new listing in its search.': 'Varje '
                                                                                                                                                                                                                                                                                                                    'sökning '
                                                                                                                                                                                                                                                                                                                    'kollas '
                                                                                                                                                                                                                                                                                                                    'ungefär '
                                                                                                                                                                                                                                                                                                                    'var '
                                                                                                                                                                                                                                                                                                                    '30:e '
                                                                                                                                                                                                                                                                                                                    'sekund '
                                                                                                                                                                                                                                                                                                                    'till '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'gång '
                                                                                                                                                                                                                                                                                                                    'i '
                                                                                                                                                                                                                                                                                                                    'minuten. '
                                                                                                                                                                                                                                                                                                                    'När '
                                                                                                                                                                                                                                                                                                                    'något '
                                                                                                                                                                                                                                                                                                                    'nytt '
                                                                                                                                                                                                                                                                                                                    'matchar '
                                                                                                                                                                                                                                                                                                                    'skickas '
                                                                                                                                                                                                                                                                                                                    'aviseringen '
                                                                                                                                                                                                                                                                                                                    'inom '
                                                                                                                                                                                                                                                                                                                    'sekunder. '
                                                                                                                                                                                                                                                                                                                    'Av '
                                                                                                                                                                                                                                                                                                                    '23 '
                                                                                                                                                                                                                                                                                                                    '695 '
                                                                                                                                                                                                                                                                                                                    'aviseringar '
                                                                                                                                                                                                                                                                                                                    'till '
                                                                                                                                                                                                                                                                                                                    'mobil '
                                                                                                                                                                                                                                                                                                                    'och '
                                                                                                                                                                                                                                                                                                                    'dator '
                                                                                                                                                                                                                                                                                                                    'mellan '
                                                                                                                                                                                                                                                                                                                    '19 '
                                                                                                                                                                                                                                                                                                                    'och '
                                                                                                                                                                                                                                                                                                                    '26 '
                                                                                                                                                                                                                                                                                                                    'december '
                                                                                                                                                                                                                                                                                                                    '2026 '
                                                                                                                                                                                                                                                                                                                    'skickades '
                                                                                                                                                                                                                                                                                                                    '98 '
                                                                                                                                                                                                                                                                                                                    '% '
                                                                                                                                                                                                                                                                                                                    'inom '
                                                                                                                                                                                                                                                                                                                    '5 '
                                                                                                                                                                                                                                                                                                                    'sekunder '
                                                                                                                                                                                                                                                                                                                    'efter '
                                                                                                                                                                                                                                                                                                                    'fyndet. '
                                                                                                                                                                                                                                                                                                                    'Vinted '
                                                                                                                                                                                                                                                                                                                    'självt '
                                                                                                                                                                                                                                                                                                                    'kan '
                                                                                                                                                                                                                                                                                                                    'behöva '
                                                                                                                                                                                                                                                                                                                    'några '
                                                                                                                                                                                                                                                                                                                    'minuter '
                                                                                                                                                                                                                                                                                                                    'för '
                                                                                                                                                                                                                                                                                                                    'att '
                                                                                                                                                                                                                                                                                                                    'visa '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'ny '
                                                                                                                                                                                                                                                                                                                    'annons '
                                                                                                                                                                                                                                                                                                                    'i '
                                                                                                                                                                                                                                                                                                                    'sökningen.',
 'Does SNYPD touch my Vinted account?': 'Rör SNYPD mitt Vinted-konto?',
 'No. It reads public listings only and never asks for your Vinted password. It never logs in, buys or sends messages.': 'Nej. Det läser bara offentliga annonser och '
                                                                                                                         'frågar aldrig efter ditt Vinted-lösenord. Det '
                                                                                                                         'loggar aldrig in, köper inget och skickar inga '
                                                                                                                         'meddelanden.',
 'What happens after the 3 free days?': 'Vad händer efter de 3 gratisdagarna?',
 'Nothing is charged, because SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.': 'Inget dras, eftersom SNYPD '
                                                                                                                                            'inte har något kort från '
                                                                                                                                            'dig. Din sökning körs då '
                                                                                                                                            'bara medan panelen är '
                                                                                                                                            'öppen, tills du väljer en '
                                                                                                                                            'plan.',
 'How do alerts work on iPhone?': 'Hur funkar aviseringar på iPhone?',
 'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts. Discord alerts work without it.': 'Lägg först till SNYPD på hemskärmen från '
                                                                                                                         'Safari. Apple kräver det för webbaviseringar. '
                                                                                                                         'Discord-aviseringar funkar utan det.',
 'Can I get my alerts in Discord?': 'Kan jag få aviseringar i Discord?',
 'Yes, with every paid plan, the Hunt Pass and during your free days. They land in a private thread of your own in our server. Busy searches are sent in batches there, so phone alerts are quicker. Kickstart, Pro and Elite also open the paid channels.': 'Ja, '
                                                                                                                                                                                                                                                             'med '
                                                                                                                                                                                                                                                             'varje '
                                                                                                                                                                                                                                                             'betald '
                                                                                                                                                                                                                                                             'plan, '
                                                                                                                                                                                                                                                             'Hunt '
                                                                                                                                                                                                                                                             'Pass '
                                                                                                                                                                                                                                                             'och '
                                                                                                                                                                                                                                                             'under '
                                                                                                                                                                                                                                                             'dina '
                                                                                                                                                                                                                                                             'gratisdagar. '
                                                                                                                                                                                                                                                             'De '
                                                                                                                                                                                                                                                             'hamnar '
                                                                                                                                                                                                                                                             'i '
                                                                                                                                                                                                                                                             'en '
                                                                                                                                                                                                                                                             'privat '
                                                                                                                                                                                                                                                             'tråd '
                                                                                                                                                                                                                                                             'som '
                                                                                                                                                                                                                                                             'bara '
                                                                                                                                                                                                                                                             'är '
                                                                                                                                                                                                                                                             'din '
                                                                                                                                                                                                                                                             'på '
                                                                                                                                                                                                                                                             'vår '
                                                                                                                                                                                                                                                             'server. '
                                                                                                                                                                                                                                                             'Sökningar '
                                                                                                                                                                                                                                                             'med '
                                                                                                                                                                                                                                                             'mycket '
                                                                                                                                                                                                                                                             'trafik '
                                                                                                                                                                                                                                                             'skickas '
                                                                                                                                                                                                                                                             'där '
                                                                                                                                                                                                                                                             'i '
                                                                                                                                                                                                                                                             'omgångar, '
                                                                                                                                                                                                                                                             'så '
                                                                                                                                                                                                                                                             'i '
                                                                                                                                                                                                                                                             'mobilen '
                                                                                                                                                                                                                                                             'går '
                                                                                                                                                                                                                                                             'det '
                                                                                                                                                                                                                                                             'snabbare. '
                                                                                                                                                                                                                                                             'Kickstart, '
                                                                                                                                                                                                                                                             'Pro '
                                                                                                                                                                                                                                                             'och '
                                                                                                                                                                                                                                                             'Elite '
                                                                                                                                                                                                                                                             'öppnar '
                                                                                                                                                                                                                                                             'också '
                                                                                                                                                                                                                                                             'betalkanalerna.',
 'Can I filter by size or brand?': 'Kan jag filtrera på storlek eller märke?',
 'Yes. Search on Vinted with your filters, copy the link and paste it in the box on this page. SNYPD keeps the size, brand, condition and price.': 'Ja. Sök på Vinted '
                                                                                                                                                   'med dina filter, '
                                                                                                                                                   'kopiera länken och '
                                                                                                                                                   'klistra in den i '
                                                                                                                                                   'rutan på den här '
                                                                                                                                                   'sidan. SNYPD '
                                                                                                                                                   'behåller storlek, '
                                                                                                                                                   'märke, skick och '
                                                                                                                                                   'pris.',
 'Are these the prices items sold for?': 'Är det här priserna som artiklarna såldes för?',
 'No. They are the asking prices of listings SNYPD saw. Vinted does not publish what items sell for.': 'Nej. Det är begärda priser i annonser som SNYPD såg. Vinted '
                                                                                                       'publicerar inte vad artiklar säljs för.',
 'Can I get my money back?': 'Kan jag få pengarna tillbaka?',
 'Yes. A full refund on the first payment of a plan, within 14 days.': 'Ja. Full återbetalning av första betalningen för en plan, inom 14 dagar.',
 'How do I get extra free days?': 'Hur får jag fler gratisdagar?',
 'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days and they get 2.': 'Bjud '
                                                                                                                                                                   'in '
                                                                                                                                                                   'en '
                                                                                                                                                                   'vän '
                                                                                                                                                                   'med '
                                                                                                                                                                   'länken '
                                                                                                                                                                   'på '
                                                                                                                                                                   'din '
                                                                                                                                                                   'kontosida. '
                                                                                                                                                                   'När '
                                                                                                                                                                   'vännens '
                                                                                                                                                                   'första '
                                                                                                                                                                   'sökning '
                                                                                                                                                                   'hittar '
                                                                                                                                                                   'en '
                                                                                                                                                                   'annons, '
                                                                                                                                                                   'inom '
                                                                                                                                                                   '7 '
                                                                                                                                                                   'dagar '
                                                                                                                                                                   'efter '
                                                                                                                                                                   'registreringen, '
                                                                                                                                                                   'får '
                                                                                                                                                                   'du 3 '
                                                                                                                                                                   'extra '
                                                                                                                                                                   'dagar '
                                                                                                                                                                   'och '
                                                                                                                                                                   'vännen '
                                                                                                                                                                   '2.',
 'How do I cancel?': 'Hur säger jag upp?',
 'Any time, through Whop, which handles the payments. You keep access until the end of the paid month. The Hunt Pass ends by itself.': 'När du vill, via Whop, som '
                                                                                                                                       'sköter betalningarna. Du har '
                                                                                                                                       'kvar åtkomsten till slutet av '
                                                                                                                                       'den betalda månaden. Hunt Pass '
                                                                                                                                       'tar slut av sig självt.',
 'Your first search is free for 3 days. No card.': 'Din första sökning är gratis i 3 dagar. Inget kort.',
 'Not ready yet?': 'Inte redo än?',
 'SNYPD, a Vinted alert bot made in Belgium. Not affiliated with Vinted.': 'SNYPD, en Vinted-bot för aviseringar, gjord i Belgien. Inte ansluten till Vinted.',
 'Compare': 'Compare (EN)',
 'Cookie settings': 'Cookie-inställningar',
 'More about Vinted alerts and prices': 'Mer om Vinted-aviseringar och priser',
 'Vinted bot': 'Vinted-bot',
 'Vinted bot UK': 'Vinted bot UK (EN)',
 'Vinted bot USA': 'Vinted bot USA (EN)',
 'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
 'Vinted monitor': 'Vinted monitor (EN)',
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
 'Support': 'Hjälp',
 'Privacy': 'Integritet (EN)',
 'Terms': 'Villkor (EN)',
 'Contact': 'Kontakt'}

