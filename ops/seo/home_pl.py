# -*- coding: utf-8 -*-
"""Polish wording of the homepage. Read by ops/seo/gen_home_lang.py (see home_fr.py for the rules).
Informal "ty", as on the Polish guide pages. The app itself (sign-up, dashboard, cookie bar) is English.
There is no Polish price guide: those links stay on the English guide and say so."""
NB = '&nbsp;'
LANG = 'pl'
PATH = '/pl'
OUT = 'pl/index.html'
OG_LOCALE = 'pl_PL'
THOUSANDS = '&nbsp;'
ASOF = 'Stan na %s %s %s'
MONTHS = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru']

TITLE = 'SNYPD - Bot i monitor Vinted: powiadomienia o nowych ogłoszeniach'
DESCRIPTION = 'Powiadomienie push, gdy nowe ogłoszenie na Vinted pasuje do twojego wyszukiwania, mniej więcej co 30 sekund do minuty. Bez logowania do Vinted. Za darmo.'
OG_ALT = 'SNYPD - Bot i monitor Vinted, powiadomienia o nowych ogłoszeniach'
LD = {
    'SNYPD is a Vinted monitor from Belgium that checks your Vinted searches about every 30 seconds to a minute and sends a push alert when a new matching listing appears; it never logs in to your Vinted account and never buys for you.':
        'SNYPD to monitor Vinted z Belgii, który sprawdza twoje wyszukiwania Vinted mniej więcej co 30 sekund do minuty i wysyła powiadomienie push, gdy pojawi się nowe pasujące ogłoszenie; nigdy nie loguje się na twoje konto Vinted i nigdy nie kupuje za ciebie.',
    'Vinted alert bot and monitor for resellers: watches your saved Vinted searches and alerts you when a new matching listing appears. It never logs in to your Vinted account and never buys for you.':
        'Bot i monitor Vinted dla resellerów: pilnuje twoich wyszukiwań Vinted i daje znać, gdy pojawi się nowe pasujące ogłoszenie. Nigdy nie loguje się na twoje konto Vinted i nigdy nie kupuje za ciebie.',
    '"inLanguage": "en"': '"inLanguage": "pl"',
}

LINKS = {
    '/': '/pl',
    '/support': '/pl/support',
    '/vinted-bot': '/pl/bot-vinted',
    '/vinted-saved-search-alerts': '/pl/powiadomienia-vinted-nowe-ogloszenia',
    '/vinted-saved-searches': '/pl/vinted-zapisane-wyszukiwania',
}
LINK_SWAP = {'/pl/bot-vinted': '/vinted-bot'}

ATTRS = {
    'e.g. jordan 1 travis scott': 'np. jordan 1 travis scott',
    'Max price': 'Cena maks.',
    'Maximum price (optional)': 'Cena maksymalna (opcjonalnie)',
    'A SNYPD feed card: Polo Ralph Lauren cable knit jumper, 12 euros, cheaper than 82% of this hunt\'s finds this week':
        'Karta z feedu SNYPD: sweter w warkocze Polo Ralph Lauren, 12 euro, tańszy niż 82% ogłoszeń znalezionych przez to wyszukiwanie w tym tygodniu',
    'Play the 14 second video': 'Odtwórz 14-sekundowe wideo',
    'Palace hoodie: typical asking price per day from 15 Oct 2026 to 24 Nov 2026, with the normal range and the number of listings':
        'Palace hoodie: typowa cena ofertowa na dzień od 15 paź 2026 do 24 lis 2026, z normalnym zakresem i liczbą ogłoszeń',
    'Legal': 'Informacje prawne',
    'Menu': 'Menu',
    'SNYPD': 'SNYPD',
}

JS = [
    ("btn.textContent = 'PAUSE MOTION';", "btn.textContent = 'ZATRZYMAJ ANIMACJĘ';"),
    ("paused ? 'PLAY MOTION' : 'PAUSE MOTION'", "paused ? 'WŁĄCZ ANIMACJĘ' : 'ZATRZYMAJ ANIMACJĘ'"),
    ("'&#8635; REPLAY'", "'&#8635; JESZCZE RAZ'"),
    ("'e.g. nike dunk'", "'np. nike dunk'"),
    ("return '€' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + (p[1] ? '.' + p[1] : '');",
     "return p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0') + (p[1] ? ',' + p[1] : '') + '\\u00a0€';"),
    ("['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']",
     "['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia']"),
    ("return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' to ' + Number(b[2])",
     "return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' - ' + Number(b[2])"),
    ("String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + ' listings · vinted.be'",
     "String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0') + ' ogłoszeń · vinted.be'"),
    ("it.name.en", "(it.name.pl || it.name.en)"),
    ("a.name.en < b.name.en", "(a.name.pl || a.name.en) < (b.name.pl || b.name.en)"),
    ("byId[id].name.en", "(byId[id].name.pl || byId[id].name.en)"),
    ("it.url.en", "(it.url.pl || it.url.en)"),
    ("{ sneakers: 'Sneakers', clothing: 'Clothing', accessories: 'Bags, watches, jewellery' }",
     "{ sneakers: 'Sneakersy', clothing: 'Odzież', accessories: 'Torebki, zegarki, biżuteria' }"),
    ("'This demo covers ' + items.length + ' items of the free price guide.'",
     "'To demo obejmuje ' + items.length + ' przedmioty z darmowego przewodnika cenowego.'"),
    ("open ? 'CLOSE' : 'MENU'", "open ? 'ZAMKNIJ' : 'MENU'"),
    ("['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']",
     "['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru']"),
    ("function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }",
     "function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'); }"),
    ("'As of ' + when.getUTCDate()", "'Stan na ' + when.getUTCDate()"),
]

KEEP = {
    'SNYPD', 'DISCORD', 'Discord', 'MENU', 'SOLO', 'KICKSTART', 'PRO', 'ELITE', 'FAQ', 'Cookies', 'Sneakers', 'START',
    'polo ralph lauren knit', 'Nike Dunk Low', 'The North Face 1996 Nuptse', 'Stussy T-shirt', 'New Balance 990',
    'Palace hoodie', 'Vinted Bot (DE)', 'Bot Vinted (FR)', 'Vinted bot (NL)', 'Bot Vinted (IT)', 'Bot de Vinted (ES)',
    'Vinted bot (SV)', 'Carhartt Detroit jacket', 'HUNT PASS', 'Jordan 1 Low Travis Scott &mdash;',
}

T = {
    'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': TITLE,
    'HOW IT WORKS': 'JAK TO DZIAŁA',
    'PRICING': 'CENNIK',
    'PRICE GUIDE': 'PRICE GUIDE (EN)',
    'COMPARE': 'COMPARE (EN)',
    'LOG IN': 'ZALOGUJ',
    'START FREE': 'ZA DARMO',
    'YOU&rsquo;RE NOT SLOW. YOU&rsquo;RE OUTNUMBERED.': 'NIE JESTEŚ WOLNY. ICH JEST WIĘCEJ.',
    'New Vinted listings,': 'Nowe ogłoszenia Vinted,',
    'sent to you.': 'wysyłane do ciebie.',
    'New: your search starts in seconds, on every paid plan and during your free trial.':
        'Nowość: wyszukiwanie startuje w kilka sekund, w każdym płatnym planie i podczas darmowego okresu próbnego.',
    '50% off your first month with FAST50, until 5 January':
        '50% zniżki na pierwszy miesiąc z kodem FAST50, do 5 stycznia',
    'SNYPD checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'SNYPD sprawdza twoje wyszukiwania Vinted mniej więcej co 30 sekund do minuty. Ruchliwe wyszukiwania dostają ocenę ceny.',
    'Checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'Sprawdza twoje wyszukiwania Vinted mniej więcej co 30 sekund do minuty. Ruchliwe wyszukiwania dostają ocenę ceny.',
    'SNYPD &middot; now': 'SNYPD &middot; teraz',
    'SAMPLE': 'PRZYKŁAD',
    'New find': 'Nowe znalezisko',
    "Cheaper than 76% of this week's finds": 'Taniej niż 76% znalezisk z tego tygodnia',
    'WHAT ARE YOU HUNTING?': 'CZEGO SZUKASZ?',
    'WATCH IT FOR ME': 'PILNUJ TEGO ZA MNIE',
    'WATCH IT': 'PILNUJ',
    'CONTINUE WITH GOOGLE': 'KONTYNUUJ Z GOOGLE',
    'accounts &middot;': 'kont &middot;',
    'purchases logged by users': 'zakupy odnotowane przez użytkowników',
    '(27 Nov 2026)': '(27 lis 2026)',
    'Free for 3 days: your first search runs 24/7 with alerts. No card.':
        'Za darmo przez 3 dni: twoje pierwsze wyszukiwanie działa 24/7 z powiadomieniami. Bez karty.',
    'Then from &euro;3.99. No Vinted password needed.': 'Potem od 3,99' + NB + '&euro;. Hasło do Vinted nie jest potrzebne.',
    '14 SECONDS &middot; NO SOUND': '14 SEKUND &middot; BEZ DŹWIĘKU',
    '&#9654; PLAY': '&#9654; ODTWÓRZ',
    'A new find lands in your feed': 'Nowe znalezisko trafia do twojego feedu',
    'Rated against this week&rsquo;s finds': 'Oceniane na tle znalezisk z tego tygodnia',
    'You buy on Vinted yourself': 'Kupujesz na Vinted samodzielnie',
    'Built by a Belgian sneaker reseller:': 'Stworzone przez belgijskiego resellera sneakersów:',
    '150+ sales, 3.8k Instagram followers. Made in the open with resellers on':
        'ponad 150 sprzedaży, 3,8 tys. obserwujących na Instagramie. Rozwijane otwarcie z resellerami na',
    'accounts': 'kont',
    'purchases logged by users with &ldquo;I bought it&rdquo;': 'zakupy odnotowane przez użytkowników przyciskiem &ldquo;I bought it&rdquo;',
    'between checks (measured median)': 'między sprawdzeniami (zmierzona mediana)',
    "listings matched to users' searches": 'ogłoszeń dopasowanych do wyszukiwań użytkowników',
    'Vinted logins: public listings only': 'logowań do Vinted: tylko publiczne ogłoszenia',
    '&ldquo;The whole sniper is working great&rdquo;': '&ldquo;Cały sniper działa świetnie&rdquo;',
    'Pro customer &middot; on Discord, 8 Nov 2026': 'Klient Pro &middot; na Discordzie, 8 lis 2026 &middot; przetłumaczone z angielskiego',
    '&ldquo;Your website is genuinely impressive for a tool that&rsquo;s only been around for a month.&rdquo;':
        '&ldquo;Wasza strona robi naprawdę duże wrażenie jak na narzędzie, które istnieje dopiero miesiąc.&rdquo;',
    'Reseller, used the free trial &middot; on Discord, 14 Nov 2026': 'Reseller, korzystał z darmowego okresu próbnego &middot; na Discordzie, 14 lis 2026 &middot; przetłumaczone z angielskiego',
    '&ldquo;Getting into an item&rsquo;s listing takes just one click, which makes the whole experience really smooth and efficient.&rdquo;':
        '&ldquo;Wejście w ogłoszenie przedmiotu to jedno kliknięcie, dzięki czemu wszystko działa naprawdę płynnie i sprawnie.&rdquo;',
    'Alerts where you want them': 'Powiadomienia tam, gdzie chcesz',
    'Push on your phone or computer, or in your own private Discord thread. Discord alerts come with every paid plan, the Hunt Pass and a running trial.':
        'Push na telefonie lub komputerze albo w twoim prywatnym wątku na Discordzie. Powiadomienia na Discordzie są w każdym płatnym planie, w Hunt Pass i w trwającym okresie próbnym.',
    'Every Vinted site in Europe and the US': 'Każda strona Vinted w Europie i USA',
    '26 sites, from vinted.fr and vinted.co.uk to vinted.com. Paste a search link from yours.':
        '26 stron, od vinted.pl i vinted.fr po vinted.com. Wklej link wyszukiwania ze swojej.',
    'Phone and computer': 'Telefon i komputer',
    'A web app for iPhone, Android, Windows and Mac. Nothing to download from a store.':
        'Aplikacja webowa na iPhone&rsquo;a, Androida, Windowsa i Maca. Nic do pobrania ze sklepu.',
    'Three steps. Then your phone does the watching.': 'Trzy kroki. Potem pilnuje twój telefon.',
    'Set it up once. This is what each step looks like.': 'Ustawiasz raz. Tak wygląda każdy krok.',
    'Max &euro;25': 'Maks. 25' + NB + '&euro;',
    'Say what you want': 'Powiedz, czego szukasz',
    'A few words and a max price, or a Vinted search link.': 'Kilka słów i cena maksymalna albo link wyszukiwania Vinted.',
    'checked &middot; nothing new': 'sprawdzono &middot; nic nowego',
    'checked &middot; 1 new find': 'sprawdzono &middot; 1 nowe znalezisko',
    'SNYPD checks Vinted': 'SNYPD sprawdza Vinted',
    'About every 30 seconds to a minute, around the clock.': 'Mniej więcej co 30 sekund do minuty, przez całą dobę.',
    'Polo Ralph Lauren cable knit &mdash;': 'Sweter w warkocze Polo Ralph Lauren &mdash;',
    'Cheaper than 82% of this week&rsquo;s finds': 'Taniej niż 82% znalezisk z tego tygodnia',
    'Open on Vinted &rarr;': 'Otwórz na Vinted &rarr;',
    'You get the alert': 'Dostajesz powiadomienie',
    'You buy on Vinted. SNYPD never buys or messages for you.': 'Kupujesz na Vinted. SNYPD nigdy nie kupuje ani nie pisze za ciebie.',
    'START FREE &middot; NO CARD': 'ZACZNIJ ZA DARMO &middot; BEZ KARTY',
    'Pick how long you need it.': 'Wybierz, na jak długo tego potrzebujesz.',
    'ONE ITEM &middot; NO SUBSCRIPTION': 'JEDEN PRZEDMIOT &middot; BEZ SUBSKRYPCJI',
    'once': 'jednorazowo',
    '1 search &middot; 24/7 for 30 days &middot; paid once, no subscription': '1 wyszukiwanie &middot; 24/7 przez 30 dni &middot; jedna płatność, bez subskrypcji',
    'GET HUNT PASS': 'WEŹ HUNT PASS',
    'ONE SEARCH, ALWAYS ON': 'JEDNO WYSZUKIWANIE, ZAWSZE WŁĄCZONE',
    '/ mo': '/ mies.',
    '1 search &middot; runs 24/7, even with your dashboard closed': '1 wyszukiwanie &middot; działa 24/7, także przy zamkniętym panelu',
    'START SOLO': 'WYBIERZ SOLO',
    'TWO SEARCHES': 'DWA WYSZUKIWANIA',
    '2 searches &middot; runs 24/7, even with your dashboard closed': '2 wyszukiwania &middot; działają 24/7, także przy zamkniętym panelu',
    'START KICKSTART': 'WYBIERZ KICKSTART',
    'FOR RESELLERS &middot; MOST COMPLETE': 'DLA RESELLERÓW &middot; NAJPEŁNIEJSZY',
    '/ mo &middot; VAT incl.': '/ mies. &middot; z VAT',
    '5 active Vinted searches': '5 aktywnych wyszukiwań Vinted',
    ', running 24/7': ', działających 24/7',
    'Price rating and &ldquo;only the cheap ones&rdquo; alerts': 'Ocena ceny i powiadomienia &ldquo;tylko te tanie&rdquo;',
    "Check a price, What's moving, weekly report": 'Sprawdź cenę, Co się rusza, raport tygodniowy',
    'START PRO': 'WYBIERZ PRO',
    'HEAVY RESELLING': 'INTENSYWNY RESELLING',
    'Everything in Pro + 10 searches': 'Wszystko z Pro + 10 wyszukiwań',
    'START ELITE': 'WYBIERZ ELITE',
    'Not sure yet?': 'Jeszcze nie masz pewności?',
    '1 search &middot; 24/7 for 3 days, then while your dashboard is open &middot; free Discord':
        '1 wyszukiwanie &middot; 24/7 przez 3 dni, potem gdy panel jest otwarty &middot; darmowy Discord',
    '. No card.': '. Bez karty.',
    'Compare all plans &rarr;': 'Porównaj wszystkie plany &rarr;',
    'VAT included. Card &middot; Apple Pay &middot; Google Pay.': 'Z VAT. Karta &middot; Apple Pay &middot; Google Pay.',
    'TRY IT &middot; NO SIGN-UP': 'WYPRÓBUJ &middot; BEZ KONTA',
    'What is it worth on Vinted? Check a price.': 'Ile to jest warte na Vinted? Sprawdź cenę.',
    'Pick an item, set your margin, see the most you should pay.': 'Wybierz przedmiot, ustaw marżę i zobacz, ile najwięcej warto zapłacić.',
    'ITEM': 'PRZEDMIOT',
    '2,528 listings &middot; vinted.be &middot; 23 November to 7 December 2026': '2&nbsp;528 ogłoszeń &middot; vinted.be &middot; 23 listopada - 7 grudnia 2026',
    'QUICK SALE': 'SZYBKA SPRZEDAŻ',
    'a quarter of listings ask less': 'jedna czwarta ogłoszeń ma niższą cenę',
    'TYPICAL': 'TYPOWO',
    'half ask less, half ask more': 'połowa ma niższą cenę, połowa wyższą',
    'PATIENT': 'CIERPLIWIE',
    'a quarter of listings ask more': 'jedna czwarta ogłoszeń ma wyższą cenę',
    'Your margin': 'Twoja marża',
    'Pay at most': 'Zapłać najwyżej',
    'ALERT ME UNDER': 'POWIADOM PONIŻEJ',
    'PRICES BY CONDITION': 'CENY WEDŁUG STANU (EN)',
    'All 35 items in the free Vinted price guide &rarr;': 'Wszystkie 35 przedmiot&oacute;w w darmowym przewodniku cenowym Vinted (EN) &rarr;',
    'Vinted Market Report, November 2026: 629,839 listings &rarr;': 'Vinted Market Report, listopad 2026: 629&nbsp;839 ogłoszeń (EN) &rarr;',
    'This demo covers the items of the free price guide.': 'To demo obejmuje przedmioty z darmowego przewodnika cenowego.',
    'During the free trial you get 10 of these.': 'W darmowym okresie próbnym masz ich 10.',
    'FOR RESELLERS': 'DLA RESELLERÓW',
    'Know the price before you buy.': 'Poznaj cenę, zanim kupisz.',
    'A price rating on your finds.': 'Ocena ceny przy twoich znaleziskach.',
    'Each new find is compared with what your search found this week, in the same condition.':
        'Każde nowe znalezisko jest porównywane z tym, co twoje wyszukiwanie znalazło w tym tygodniu, w tym samym stanie.',
    'PAID PLANS &middot; TRIAL': 'PŁATNE PLANY &middot; OKRES PRÓBNY',
    'Check a price.': 'Sprawdź cenę.',
    'Type any item: quick-sale, typical and patient price by condition.':
        'Wpisz dowolny przedmiot: cena na szybką sprzedaż, typowa i dla cierpliwych, według stanu.',
    'PRO &middot; ELITE &middot; 10 IN THE TRIAL': 'PRO &middot; ELITE &middot; 10 W OKRESIE PRÓBNYM',
    "What's moving.": 'Co się rusza.',
    'About 200 popular items, followed every day: where sellers now ask more, or less.':
        'Około 200 popularnych przedmiotów śledzonych codziennie: gdzie sprzedający żądają teraz więcej, a gdzie mniej.',
    'PRO &middot; ELITE &middot; TRIAL': 'PRO &middot; ELITE &middot; OKRES PRÓBNY',
    'What&rsquo;s moving': 'Co się rusza',
    'EU asking prices (EUR) &middot; board of 24 Nov 2026': 'Ceny ofertowe UE (EUR) &middot; tablica z 24 lis 2026',
    'ASKING PRICES RISING': 'CENY OFERTOWE ROSNĄ',
    'Jackets &amp; coats': 'Kurtki i płaszcze',
    'Tops &amp; knitwear': 'Topy i dzianiny',
    'ASKING PRICES FALLING': 'CENY OFERTOWE SPADAJĄ',
    'Columbia jacket': 'Kurtka Columbia',
    'Ralph Lauren jumper': 'Sweter Ralph Lauren',
    '70 items were on the board that day; 6 more were hidden because their mix of listings changed too much to call a direction.':
        'Tego dnia na tablicy było 70 przedmiotów; 6 kolejnych ukryto, bo ich zestaw ogłoszeń zmienił się zbyt mocno, by wskazać kierunek.',
    '15 Oct 2026 to 24 Nov 2026 &middot;': '15 paź 2026 - 24 lis 2026 &middot;',
    '15 Oct 2026': '15 paź 2026',
    '24 Nov 2026': '24 lis 2026',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen.':
        'Linia: typowa cena ofertowa. Pasmo: normalny zakres (środkowa połowa cen ofertowych). Słupki: widziane ogłoszenia.',
    'Typical now': 'Typowo teraz',
    'Normal range': 'Normalny zakres',
    'Listings (7 days)': 'Ogłoszenia (7 dni)',
    'Sellers': 'Sprzedający',
    'Sellers now ask 11% less than 8 to 21 days ago. Cheaper to source than it was; harder to sell at the old price.':
        'Sprzedający żądają teraz o 11% mniej niż 8 do 21 dni temu. Taniej kupić niż wcześniej; trudniej sprzedać po starej cenie.',
    'SHOW THE 5-WEEK CHART': 'POKAŻ WYKRES Z 5 TYGODNI',
    'TRY IT FREE &middot; NO CARD': 'WYPRÓBUJ ZA DARMO &middot; BEZ KARTY',
    'FOR RESELLERS &middot; STOCK': 'DLA RESELLERÓW &middot; MAGAZYN',
    'Know what you hold and what you made.': 'Wiesz, co masz na stanie i ile zarobiłeś.',
    'A stock list inside your SNYPD dashboard: what you bought, what it cost, what it sold for.':
        'Lista magazynowa w twoim panelu SNYPD: co kupiłeś, ile kosztowało, za ile się sprzedało.',
    'STOCK &middot; NOVEMBER': 'MAGAZYN &middot; LISTOPAD',
    'BOUGHT': 'KUPIONE',
    'SOLD': 'SPRZEDANE',
    'COSTS': 'KOSZTY',
    'PROFIT': 'ZYSK',
    'Polo Ralph Lauren cable knit': 'Sweter w warkocze Polo Ralph Lauren',
    'in stock': 'na stanie',
    '2 sold &middot; 1 in stock': '2 sprzedane &middot; 1 na stanie',
    'Profit this month': 'Zysk w tym miesiącu',
    'Every item, one list': 'Każdy przedmiot, jedna lista',
    'Add an item with its buy price, or import a CSV or Excel file. A find you claim in your feed lands in the list by itself.':
        'Dodaj przedmiot z ceną zakupu albo zaimportuj plik CSV lub Excel. Znalezisko, które oznaczysz w feedzie jako kupione, samo trafia na listę.',
    'Profit per item and per month': 'Zysk na przedmiot i na miesiąc',
    'Mark an item sold and see the profit after the fees and costs you entered, added up per month.':
        'Oznacz przedmiot jako sprzedany i zobacz zysk po opłatach i kosztach, które wpisałeś, zsumowany dla każdego miesiąca.',
    'Your numbers are the ones you type in. SNYPD does not read your Vinted account.':
        'Twoje liczby to te, które sam wpisujesz. SNYPD nie czyta twojego konta Vinted.',
    'FREE &middot; DISCORD': 'ZA DARMO &middot; DISCORD',
    'Free Vinted deals, by brand.': 'Darmowe okazje z Vinted, według marki.',
    'Branded finds priced below what the same search usually shows, posted in the SNYPD Discord about 30 minutes after SNYPD users get them.': 'Markowe znaleziska tańsze niż to, co zwykle pokazuje to samo wyszukiwanie, publikowane na Discordzie SNYPD około 30 minut po tym, jak dostaną je użytkownicy SNYPD.',
    '#RALPH-LAUREN': '#RALPH-LAUREN',
    'Very good': 'Bardzo dobry',
    'Good': 'Dobry',
    "Cheaper than 81% of this week's finds": 'Taniej niż 81% znalezisk z tego tygodnia',
    "Cheaper than 77% of this week's finds": 'Taniej niż 77% znalezisk z tego tygodnia',
    'JOIN THE DISCORD': 'DOŁĄCZ DO DISCORDA',
    'Free to join. No SNYPD account needed. Asking prices only.': 'Za darmo. Konto SNYPD nie jest potrzebne. Tylko ceny ofertowe.',
    'QUESTIONS': 'PYTANIA',
    'Before you start.': 'Zanim zaczniesz.',
    'Does SNYPD touch my Vinted account?': 'Czy SNYPD dotyka mojego konta Vinted?',
    'No. It reads public listings only. It never logs in, buys or messages.':
        'Nie. Czyta tylko publiczne ogłoszenia. Nigdy się nie loguje, nie kupuje i nie wysyła wiadomości.',
    'Why does an alert have no price rating?': 'Dlaczego powiadomienie nie ma oceny ceny?',
    'The rating needs 30 finds in the same condition in one week. A busy search gets there in a day or two. A narrow one, like one exact item in one size, often has fewer. The alert still arrives, just without the rating.':
        'Ocena wymaga 30 znalezisk w tym samym stanie w ciągu tygodnia. Ruchliwe wyszukiwanie osiąga to w dzień lub dwa. Wąskie, na przykład jeden konkretny przedmiot w jednym rozmiarze, często ma ich mniej. Powiadomienie i tak przychodzi, tylko bez oceny.',
    'Are these the prices items sold for?': 'Czy to ceny, za które przedmioty się sprzedały?',
    'No. They are asking prices of listings SNYPD saw. Vinted does not publish what items sell for, so SNYPD does not show sale prices or guess them.':
        'Nie. To ceny ofertowe z ogłoszeń, które widział SNYPD. Vinted nie publikuje cen sprzedaży, więc SNYPD ich nie pokazuje ani nie zgaduje.',
    'Does it run with my laptop closed?': 'Czy działa przy zamkniętym laptopie?',
    'Paid plans, always. Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Płatne plany: zawsze. Free: 24/7 przez pierwsze 3 dni od zapisania pierwszego wyszukiwania, potem tylko gdy panel jest otwarty.',
    'What happens when the free days end?': 'Co się dzieje, gdy darmowe dni się kończą?',
    'Nothing is charged: SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.':
        'Nic nie jest pobierane: SNYPD nie ma twojej karty. Twoje wyszukiwanie działa wtedy tylko przy otwartym panelu, dopóki nie wybierzesz planu.',
    'How do I cancel?': 'Jak zrezygnować?',
    'Plans are billed monthly through Whop. Cancel any time; access runs to the end of the paid month. The Hunt Pass is one payment and ends by itself.':
        'Plany są rozliczane co miesiąc przez Whop. Możesz zrezygnować w każdej chwili; dostęp trwa do końca opłaconego miesiąca. Hunt Pass to jedna płatność i kończy się sam.',
    'Can I get my money back?': 'Czy mogę odzyskać pieniądze?',
    'Yes. A full refund on the first payment of a plan, within 14 days.': 'Tak. Pełny zwrot pierwszej płatności za plan, w ciągu 14 dni.',
    'How do I get extra free days?': 'Jak dostać dodatkowe darmowe dni?',
    'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days of 24/7 checking and they get 2.':
        'Zaproś znajomego linkiem ze strony Account. Gdy jego pierwsze wyszukiwanie znajdzie ogłoszenie, w ciągu 7 dni od rejestracji, ty dostajesz 3 dodatkowe dni sprawdzania 24/7, a znajomy 2.',
    'Alerts on iPhone?': 'Powiadomienia na iPhonie?',
    'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts.':
        'Najpierw dodaj SNYPD do ekranu początkowego z Safari. Apple wymaga tego dla powiadomień webowych.',
    'Something else? Read the': 'Coś jeszcze? Przeczytaj',
    'full FAQ': 'pełne FAQ (EN)',
    'or ask on': 'albo zapytaj na',
    'Let it watch for you.': 'Niech pilnuje za ciebie.',
    'Free account, no card.': 'Darmowe konto, bez karty.',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · NIEPOWIĄZANE Z VINTED',
    'Reads public listings only.': 'Czyta tylko publiczne ogłoszenia.',
    'Support': 'Pomoc',
    'Contact': 'Kontakt',
    'Vinted bot': 'Bot Vinted',
    'Vinted monitor': 'Vinted monitor (EN)',
    'Vinted bot UK': 'Vinted bot UK (EN)',
    'Vinted bot USA': 'Vinted bot USA (EN)',
    'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
    'Vinted notifications': 'Powiadomienia Vinted',
    'Vinted notifications not working': 'Vinted notifications not working (EN)',
    'Vinted saved searches': 'Zapisane wyszukiwania na Vinted',
    'Vinted price drop alerts': 'Vinted price drop alerts (EN)',
    'Vinted bots compared': 'Vinted bots compared (EN)',
    'Vinted price guide': 'Vinted price guide (EN)',
    'Vinted price checker': 'Vinted price checker (EN)',
    'Can you see sold items on Vinted?': 'Sold items on Vinted (EN)',
    'Vinted market report': 'Vinted market report (EN)',
    'Vinted deals': 'Vinted deals (EN)',
    'Vinted fees': 'Vinted fees (EN)',
    'Bot Vinted (PL)': 'Vinted bot (EN)',
    'Privacy': 'Prywatność (EN)',
    'Terms': 'Regulamin (EN)',
    'Cookie settings': 'Ustawienia cookies',
    'Free plan, no card.': 'Darmowy plan, bez karty.',
}
