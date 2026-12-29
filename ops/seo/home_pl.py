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

# placeholder, aria-label, alt and title texts
ATTRS = {'Main': 'Menu główne',
 'Pause motion': 'Zatrzymaj ruch',
 'Menu': 'Menu',
 'Item or Vinted link': 'Rzecz lub link Vinted',
 'Max price': 'Cena maks.',
 'Reviews': 'Opinie',
 'SNYPD in numbers': 'SNYPD w liczbach',
 'Black polo shirt with the word Munich on the chest': 'Czarne polo z napisem Munich na piersi',
 'Would you buy it?': 'Warto to kupić?',
 'Nike Dunk Low': 'Nike Dunk Low',
 'Guides': 'Poradniki'}

# every text the page's scripts show; same names and {fields} as window.TX in index.html
TX = {'loc': 'pl-PL',
 'dec': ',',
 'eur': '{n}\xa0€',
 'usual': 'zwykle {p}',
 'deal': 'Pierwszy miesiąc {p} z FAST50, do 5 sty',
 'one': '1 wyszukiwanie',
 'many': '{n} wyszukiwań',
 'passlen': '{p} raz, 30 dni',
 'newfind': 'nowe',
 'good': 'Dobre oko.',
 'fair': 'Rozumiem.',
 'vote': 'To <em>{a} mniej</em> niż zwykłe {b}.',
 'items': [['Sweter w warkocze', 'Bardzo dobry'],
           ['Sweter z guzikami', 'Dobry'],
           ['Bluza na zamek', 'Bardzo dobry'],
           ['Kurtka puchowa', 'Dobry'],
           ['Skórzana torebka', 'Nowa z metką'],
           ['Polo Munich', 'Bardzo dobry']],
 'under': '{p} taniej',
 'underfull': '{p} taniej niż zwykle',
 'now': 'teraz',
 'justnow': 'przed chwilą',
 'ago': '{n} min temu',
 'example': 'przykład',
 'sample': 'przykład',
 'mkt': '{i}: zwykle {p}',
 'half': 'Połowa chce od {a} do {b}.',
 'three4': '{p}: taniej niż u 3 z 4 sprzedających',
 'max': 'maks. {n}',
 'any': 'każda cena',
 'lim': 'poniżej|under|below',
 'paste': 'Najpierw się zarejestruj, potem wklej link z Vinted. Wtedy zostaną wszystkie filtry.',
 'bad': 'Wpisz cenę jako liczbę, na przykład 25.',
 'low': 'Najniższy limit to 1.',
 'whole': 'Na razie limity są w pełnych kwotach, więc bierzemy {p}.',
 'read': 'Odczytane z linku: {q} na {s}.',
 'readf': 'Odczytane z linku: {q} na {s}, z twoimi filtrami.',
 'ask': 'Czy {n} to twoja cena maksymalna? Wpisz ją w pole ceny.',
 'abroad': 'Maks. {p}, na {s}.',
 'said': 'Cena maksymalna {p}, odczytana z twojego wpisu.',
 'usually': 'Sprzedający żądają zwykle {p} za {i}.',
 'quart': 'Co najmniej 1 na 4 ogłoszenia kosztowało {p} lub mniej.',
 'quartu': 'Co najmniej 1 na 4 ogłoszenia kosztowało mniej niż {p}.',
 'use': 'Ustaw {p} jako maksimum',
 'short': 'Rzecz lub link',
 'first': 'Najpierw wpisz, czego szukasz.',
 'seen': '{n} ogłoszeń na vinted.be, {w}',
 'win': '{a} - {b}',
 'alert': 'Powiadom poniżej {p}',
 'from': 'Na podstawie {n} cen ofertowych na vinted.be, {w}. Bez opłat.',
 'slider': '{m}%, zapłać najwyżej {p}, zwykle {u}',
 'more': 'Więcej rzeczy',
 'play': 'Włącz ruch',
 'pause': 'Zatrzymaj ruch',
 'tags': ['Nike Dunk Low',
          'Levi’s 501',
          'Kurtka Carhartt Detroit',
          'Longchamp Le Pliage',
          'Seiko 5',
          'Polar Patagonia',
          'Adidas Samba',
          'Bransoletka Pandora',
          'Dickies 874',
          'Jordan 1 Mid'],
 'nf': '1 okazja',
 'nfs': '{n} okazje',
 'every': 'Każda okazja',
 'cheap': 'Tylko tanie'}

# exact script text -> other script text (none needed since 27 Dec 2026: the texts live in TX)
JS = []

# text pieces that stay as they are (names, sites, product words)
KEEP = {'Bot Vinted (FR)',
 'Bot Vinted (IT)',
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

T = {'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': 'SNYPD - Bot i monitor Vinted: powiadomienia o nowych ogłoszeniach',
 'Skip to content': 'Przejdź do treści',
 'How it works': 'Jak to działa',
 'Pricing': 'Cennik',
 'For resellers': 'Dla resellerów',
 'Price guide': 'Przewodnik cen (EN)',
 'Questions': 'Pytania',
 'Log in': 'Zaloguj',
 'Start free': 'Za darmo',
 'Pause motion': 'Zatrzymaj ruch',
 'Sample data': 'Przykładowe dane',
 'Finds': 'Okazje',
 'Prices': 'Ceny',
 'Bought': 'Kupione',
 'Watching': 'Aktywne',
 '6 fresh finds': '6 nowych okazji',
 '5 searches, checked just now': '5 wyszukiwań, sprawdzone przed chwilą',
 'All': 'Wszystkie',
 'cable knit jumper': 'sweter w warkocze',
 'track top': 'bluza na zamek',
 'leather purse': 'skórzana torebka',
 'puffer jacket': 'kurtka puchowa',
 'polo shirt': 'koszulka polo',
 '5 searches running': '5 aktywnych wyszukiwań',
 'Your finds land here.': 'Tu trafią twoje okazje.',
 'Each one with its photo, its price and a link to the listing on Vinted.': 'Każda ze zdjęciem, ceną i linkiem do ogłoszenia na Vinted.',
 'usually asked': 'zwykła cena',
 'Half ask': 'Połowa żąda',
 'Price rating': 'Ocena ceny',
 'Starts once your search has 30 finds in the same condition in a week.': 'Rusza, gdy wyszukiwanie ma 30 okazji w tym samym stanie w ciągu tygodnia.',
 'Checking starts when you do.': 'Sprawdzanie zacznie się razem z tobą.',
 'SNYPD watches Vinted for you': 'SNYPD pilnuje Vinted za ciebie',
 'Type what you want. You get an alert when a new listing matches.': 'Wpisz, czego szukasz. Damy znać, gdy pojawi się nowe ogłoszenie.',
 'What are you hunting?': 'Czego szukasz?',
 'Max price, optional': 'Cena maksymalna, opcjonalnie',
 'Watch it for me': 'Pilnuj tego za mnie',
 'Free for 3 days, no card, no Vinted password.': '3 dni za darmo, bez karty i bez hasła do Vinted.',
 'Continue with Google': 'Kontynuuj z Google',
 '98% of push alerts sent within 5 seconds of a find': '98% powiadomień push wysłanych w ciągu 5 sekund od znalezienia',
 'Checked all day and all night': 'Sprawdzane dzień i noc',
 'About every 30 seconds to a minute, also while you sleep.': 'Mniej więcej co 30 sekund do minuty, także gdy śpisz.',
 'Know if the price is good': 'Wiesz, czy cena jest dobra',
 'See what sellers usually ask, and how many of them want more than the price you found.': 'Zobacz, ile zwykle chcą sprzedający i ilu z nich chce więcej niż cena, którą widzisz.',
 'Alerts go out within seconds': 'Powiadomienia wychodzą w kilka sekund',
 'On your phone, computer or Discord. One tap opens the listing, and you buy on Vinted yourself.': 'Na telefonie, komputerze lub Discordzie. Jedno dotknięcie otwiera '
                                                                                                   'ogłoszenie, a kupujesz już na Vinted.',
 '&ldquo;Saves time that would otherwise need to be spent refreshing vinted&rdquo;': '„Oszczędza czas, który inaczej poszedłby na odświeżanie Vinted”',
 '&ldquo;I bought the pro subscription and it paid itself off pretty much immediately&rdquo;': '„Zakup subskrypcji Pro zwrócił się praktycznie od razu”',
 'insetpinches, Pro customer, on Whop, December 2026': 'insetpinches, plan Pro, na Whop, grudzień 2026, przetłumaczone z angielskiego',
 'Found with SNYPD, bought on Vinted': 'Znalezione z SNYPD, kupione na Vinted',
 'By 26 December, 106 people had marked a find as bought.': 'Do 26 grudnia 106 osób oznaczyło okazję jako kupioną.',
 'Three of their finds:': 'Trzy z nich:',
 'Supreme colour-block hoodie': 'Bluza Supreme color block',
 '19 December': '19 grudnia',
 'PlayStation 4 Slim with 4 games': 'PlayStation 4 Slim z 4 grami',
 '16 December': '16 grudnia',
 '14 December': '14 grudnia',
 '&ldquo;I get ads [listings] in seconds everytime from Vinted.&rdquo;': '„Za każdym razem dostaję ogłoszenia z Vinted w kilka sekund.”',
 'snkrs, Kickstart customer, on Whop': 'snkrs, plan Kickstart, na Whop, przetłumaczone z angielskiego',
 '&ldquo;Vinted monitoring is working better then expected!! Also the Market research tool is of big help.&rdquo;': '„Monitorowanie Vinted działa lepiej, niż można było '
                                                                                                                    'oczekiwać!! Narzędzie do badania rynku też bardzo '
                                                                                                                    'pomaga.”',
 'amad, on Whop': 'amad, na Whop, przetłumaczone z angielskiego',
 'See us on Trustpilot': 'Zobacz nas na Trustpilot',
 'Read them in full on Whop': 'Przeczytaj całość na Whop (EN)',
 'How many things are you hunting?': 'Ilu rzeczy szukasz?',
 'Each one gets its own search, day and night.': 'Każda ma własne wyszukiwanie, dzień i noc.',
 'Searches': 'Wyszukiwania',
 'Start with 1 free search': 'Zacznij od 1 darmowego wyszukiwania',
 '3 days free. No card, no payment upfront.': '3 dni za darmo. Bez karty, bez płatności z góry.',
 'Just one item?': 'Tylko jedna rzecz?',
 'Hunt Pass': 'Hunt Pass',
 'once, 30 days': 'jednorazowo, 30 dni',
 'For one item you want. One search, day and night. Ends by itself.': 'Na jedną rzecz, której szukasz. Jedno wyszukiwanie, dzień i noc. Kończy się samo.',
 'Get the pass': 'Weź Hunt Pass',
 'a month': 'miesięcznie',
 'One search, day and night.': 'Jedno wyszukiwanie, dzień i noc.',
 'Choose Solo': 'Wybierz Solo',
 'Two searches, plus the paid Discord channels.': 'Dwa wyszukiwania i płatne kanały na Discordzie.',
 'Choose Kickstart': 'Wybierz Kickstart',
 'For resellers: five searches, price checks and the Market board.': 'Dla resellerów: pięć wyszukiwań, sprawdzanie cen i tablica rynku.',
 'Choose Pro': 'Wybierz Pro',
 'Ten searches, with everything in Pro.': 'Dziesięć wyszukiwań i wszystko z planu Pro.',
 'Choose Elite': 'Wybierz Elite',
 'FAST50 takes half off the first month of Solo, Kickstart, Pro or Elite until 5 January.': 'FAST50 obniża o połowę pierwszy miesiąc Solo, Kickstart, Pro lub Elite, do '
                                                                                            '5 stycznia.',
 'Compare all plans': 'Porównaj wszystkie plany',
 'Know your top price before you buy': 'Poznaj swoją cenę maksymalną, zanim kupisz',
 'For resellers, built by a sneaker reseller in Belgium. Pick an item and a margin, and see the most you should pay.': 'Dla resellerów, stworzone przez resellera '
                                                                                                                       'sneakersów z Belgii. Wybierz rzecz i marżę, a '
                                                                                                                       'zobaczysz, ile najwyżej zapłacić.',
 'Pay at most': 'Zapłać najwyżej',
 'Margin you want': 'Marża, jaką chcesz',
 'Alert me under &euro;21': 'Powiadom poniżej 21&nbsp;&euro;',
 'From 2,528 asking prices on vinted.be, 23 Nov to 7 Dec 2026. Fees not included.': 'Na podstawie 2528 cen ofertowych na vinted.be, 23 lis - 7 gru 2026. Bez opłat.',
 'Market board': 'Tablica rynku',
 'About 200 popular items, followed every day.': 'Około 200 popularnych rzeczy, śledzonych codziennie.',
 'What you bought, sold and made, from the costs you enter.': 'Twoje zakupy, sprzedaż i zysk, według wpisanych kosztów.',
 'Price checks come with Pro and Elite, plus 10 in the free trial.': 'Sprawdzanie cen jest w Pro i Elite, plus 10 w okresie próbnym.',
 'listings matched to users&rsquo; searches': 'ogłoszeń dopasowanych do wyszukiwań użytkowników',
 'accounts': 'kont',
 '25 December 2026': '25 grudnia 2026',
 'Vinted sites': 'serwisów Vinted',
 'across Europe and the US': 'w Europie i USA',
 'See real finds in our Discord': 'Zobacz prawdziwe okazje na naszym Discordzie',
 'The best find every hour. Once a day everyone votes: worth it, or too much?': 'Co godzinę najlepsza okazja. Raz dziennie wszyscy głosują: warto czy za drogo?',
 'Join the Discord': 'Dołącz do Discorda',
 'Free, no SNYPD account needed. Finds go up about 30 minutes after our users get them.': 'Za darmo, bez konta SNYPD, po angielsku. Okazje pojawiają się około 30 minut '
                                                                                          'po naszych użytkownikach.',
 'Example find': 'Przykład',
 'Munich polo shirt, very good': 'Polo Munich, bardzo dobry',
 'Worth it': 'Warto',
 'Too much': 'Za drogo',
 'Your call. The usual asking price shows after you vote.': 'Twój wybór. Zwykła cena pokaże się po głosie.',
 'Before you start': 'Zanim zaczniesz',
 'How fast is it?': 'Jak szybko to działa?',
 'Each search is checked about every 30 seconds to a minute. When something new matches, the alert goes out within seconds. Of 23,695 phone and computer alerts between 19 and 26 December 2026, 98% left within 5 seconds of the find. Vinted itself can take a few minutes to show a new listing in its search.': 'Każde '
                                                                                                                                                                                                                                                                                                                    'wyszukiwanie '
                                                                                                                                                                                                                                                                                                                    'jest '
                                                                                                                                                                                                                                                                                                                    'sprawdzane '
                                                                                                                                                                                                                                                                                                                    'mniej '
                                                                                                                                                                                                                                                                                                                    'więcej '
                                                                                                                                                                                                                                                                                                                    'co '
                                                                                                                                                                                                                                                                                                                    '30 '
                                                                                                                                                                                                                                                                                                                    'sekund '
                                                                                                                                                                                                                                                                                                                    'do '
                                                                                                                                                                                                                                                                                                                    'minuty. '
                                                                                                                                                                                                                                                                                                                    'Gdy '
                                                                                                                                                                                                                                                                                                                    'coś '
                                                                                                                                                                                                                                                                                                                    'pasuje, '
                                                                                                                                                                                                                                                                                                                    'powiadomienie '
                                                                                                                                                                                                                                                                                                                    'wychodzi '
                                                                                                                                                                                                                                                                                                                    'w '
                                                                                                                                                                                                                                                                                                                    'kilka '
                                                                                                                                                                                                                                                                                                                    'sekund. '
                                                                                                                                                                                                                                                                                                                    'Z '
                                                                                                                                                                                                                                                                                                                    '23 '
                                                                                                                                                                                                                                                                                                                    '695 '
                                                                                                                                                                                                                                                                                                                    'powiadomień '
                                                                                                                                                                                                                                                                                                                    'na '
                                                                                                                                                                                                                                                                                                                    'telefon '
                                                                                                                                                                                                                                                                                                                    'i '
                                                                                                                                                                                                                                                                                                                    'komputer '
                                                                                                                                                                                                                                                                                                                    'między '
                                                                                                                                                                                                                                                                                                                    '19 '
                                                                                                                                                                                                                                                                                                                    'a '
                                                                                                                                                                                                                                                                                                                    '26 '
                                                                                                                                                                                                                                                                                                                    'grudnia '
                                                                                                                                                                                                                                                                                                                    '2026 '
                                                                                                                                                                                                                                                                                                                    '98% '
                                                                                                                                                                                                                                                                                                                    'wyszło '
                                                                                                                                                                                                                                                                                                                    'w '
                                                                                                                                                                                                                                                                                                                    'ciągu '
                                                                                                                                                                                                                                                                                                                    '5 '
                                                                                                                                                                                                                                                                                                                    'sekund '
                                                                                                                                                                                                                                                                                                                    'od '
                                                                                                                                                                                                                                                                                                                    'znalezienia. '
                                                                                                                                                                                                                                                                                                                    'Samo '
                                                                                                                                                                                                                                                                                                                    'Vinted '
                                                                                                                                                                                                                                                                                                                    'może '
                                                                                                                                                                                                                                                                                                                    'potrzebować '
                                                                                                                                                                                                                                                                                                                    'kilku '
                                                                                                                                                                                                                                                                                                                    'minut, '
                                                                                                                                                                                                                                                                                                                    'by '
                                                                                                                                                                                                                                                                                                                    'pokazać '
                                                                                                                                                                                                                                                                                                                    'nowe '
                                                                                                                                                                                                                                                                                                                    'ogłoszenie '
                                                                                                                                                                                                                                                                                                                    'w '
                                                                                                                                                                                                                                                                                                                    'wyszukiwarce.',
 'Does SNYPD touch my Vinted account?': 'Czy SNYPD dotyka mojego konta Vinted?',
 'No. It reads public listings only and never asks for your Vinted password. It never logs in, buys or sends messages.': 'Nie. Czyta tylko publiczne ogłoszenia i nigdy '
                                                                                                                         'nie prosi o hasło do Vinted. Nigdy się nie '
                                                                                                                         'loguje, nie kupuje i nie wysyła wiadomości.',
 'What happens after the 3 free days?': 'Co się dzieje po 3 darmowych dniach?',
 'Nothing is charged, because SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.': 'Nic nie jest pobierane, bo '
                                                                                                                                            'SNYPD nie ma twojej karty. '
                                                                                                                                            'Wyszukiwanie działa wtedy '
                                                                                                                                            'tylko przy otwartym panelu, '
                                                                                                                                            'dopóki nie wybierzesz '
                                                                                                                                            'planu.',
 'How do alerts work on iPhone?': 'Jak działają powiadomienia na iPhonie?',
 'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts. Discord alerts work without it.': 'Najpierw dodaj SNYPD do ekranu początkowego w '
                                                                                                                         'Safari. Apple wymaga tego do powiadomień z '
                                                                                                                         'sieci. Powiadomienia na Discordzie działają '
                                                                                                                         'bez tego.',
 'Can I get my alerts in Discord?': 'Czy mogę dostawać powiadomienia na Discordzie?',
 'Yes, with every paid plan, the Hunt Pass and during your free days. They land in a private thread of your own in our server. Busy searches are sent in batches there, so phone alerts are quicker. Kickstart, Pro and Elite also open the paid channels.': 'Tak, '
                                                                                                                                                                                                                                                             'w '
                                                                                                                                                                                                                                                             'każdym '
                                                                                                                                                                                                                                                             'płatnym '
                                                                                                                                                                                                                                                             'planie, '
                                                                                                                                                                                                                                                             'z '
                                                                                                                                                                                                                                                             'Hunt '
                                                                                                                                                                                                                                                             'Pass '
                                                                                                                                                                                                                                                             'i '
                                                                                                                                                                                                                                                             'w '
                                                                                                                                                                                                                                                             'darmowe '
                                                                                                                                                                                                                                                             'dni. '
                                                                                                                                                                                                                                                             'Trafiają '
                                                                                                                                                                                                                                                             'do '
                                                                                                                                                                                                                                                             'prywatnego '
                                                                                                                                                                                                                                                             'wątku '
                                                                                                                                                                                                                                                             'tylko '
                                                                                                                                                                                                                                                             'dla '
                                                                                                                                                                                                                                                             'ciebie '
                                                                                                                                                                                                                                                             'na '
                                                                                                                                                                                                                                                             'naszym '
                                                                                                                                                                                                                                                             'serwerze. '
                                                                                                                                                                                                                                                             'Aktywne '
                                                                                                                                                                                                                                                             'wyszukiwania '
                                                                                                                                                                                                                                                             'są '
                                                                                                                                                                                                                                                             'tam '
                                                                                                                                                                                                                                                             'wysyłane '
                                                                                                                                                                                                                                                             'w '
                                                                                                                                                                                                                                                             'paczkach, '
                                                                                                                                                                                                                                                             'więc '
                                                                                                                                                                                                                                                             'na '
                                                                                                                                                                                                                                                             'telefonie '
                                                                                                                                                                                                                                                             'jest '
                                                                                                                                                                                                                                                             'szybciej. '
                                                                                                                                                                                                                                                             'Kickstart, '
                                                                                                                                                                                                                                                             'Pro '
                                                                                                                                                                                                                                                             'i '
                                                                                                                                                                                                                                                             'Elite '
                                                                                                                                                                                                                                                             'otwierają '
                                                                                                                                                                                                                                                             'też '
                                                                                                                                                                                                                                                             'płatne '
                                                                                                                                                                                                                                                             'kanały.',
 'Can I filter by size or brand?': 'Czy mogę filtrować po rozmiarze lub marce?',
 'Yes. Search on Vinted with your filters, copy the link and paste it in the box on this page. SNYPD keeps the size, brand, condition and price.': 'Tak. Wyszukaj na '
                                                                                                                                                   'Vinted ze swoimi '
                                                                                                                                                   'filtrami, skopiuj '
                                                                                                                                                   'link i wklej go w '
                                                                                                                                                   'pole na tej stronie. '
                                                                                                                                                   'SNYPD zachowa '
                                                                                                                                                   'rozmiar, markę, stan '
                                                                                                                                                   'i cenę.',
 'Are these the prices items sold for?': 'Czy to ceny, za które przedmioty się sprzedały?',
 'No. They are the asking prices of listings SNYPD saw. Vinted does not publish what items sell for.': 'Nie. To ceny ofertowe z ogłoszeń, które widział SNYPD. Vinted '
                                                                                                       'nie publikuje cen sprzedaży.',
 'Can I get my money back?': 'Czy mogę odzyskać pieniądze?',
 'Yes. A full refund on the first payment of a plan, within 14 days.': 'Tak. Pełny zwrot pierwszej płatności za plan, w ciągu 14 dni.',
 'How do I get extra free days?': 'Jak zdobyć dodatkowe darmowe dni?',
 'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days and they get 2.': 'Zaproś '
                                                                                                                                                                   'kogoś '
                                                                                                                                                                   'linkiem '
                                                                                                                                                                   'ze '
                                                                                                                                                                   'strony '
                                                                                                                                                                   'konta. '
                                                                                                                                                                   'Gdy '
                                                                                                                                                                   'pierwsze '
                                                                                                                                                                   'wyszukiwanie '
                                                                                                                                                                   'tej '
                                                                                                                                                                   'osoby '
                                                                                                                                                                   'znajdzie '
                                                                                                                                                                   'ogłoszenie '
                                                                                                                                                                   'w '
                                                                                                                                                                   'ciągu '
                                                                                                                                                                   '7 '
                                                                                                                                                                   'dni '
                                                                                                                                                                   'od '
                                                                                                                                                                   'rejestracji, '
                                                                                                                                                                   'dostajesz '
                                                                                                                                                                   '3 '
                                                                                                                                                                   'dni '
                                                                                                                                                                   'więcej, '
                                                                                                                                                                   'a '
                                                                                                                                                                   'ona '
                                                                                                                                                                   '2.',
 'How do I cancel?': 'Jak zrezygnować?',
 'Any time, through Whop, which handles the payments. You keep access until the end of the paid month. The Hunt Pass ends by itself.': 'Kiedy chcesz, przez Whop, który '
                                                                                                                                       'obsługuje płatności. Dostęp masz '
                                                                                                                                       'do końca opłaconego miesiąca. '
                                                                                                                                       'Hunt Pass kończy się sam.',
 'Your first search is free for 3 days. No card.': 'Pierwsze wyszukiwanie jest darmowe przez 3 dni. Bez karty.',
 'Not ready yet?': 'Jeszcze nie teraz?',
 'SNYPD, a Vinted alert bot made in Belgium. Not affiliated with Vinted.': 'SNYPD, bot z powiadomieniami o Vinted, stworzony w Belgii. Niepowiązany z Vinted.',
 'Compare': 'Compare (EN)',
 'Cookie settings': 'Ustawienia cookies',
 'More about Vinted alerts and prices': 'Więcej o powiadomieniach i cenach na Vinted',
 'Vinted bot': 'Bot Vinted',
 'Vinted bot UK': 'Vinted bot UK (EN)',
 'Vinted bot USA': 'Vinted bot USA (EN)',
 'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
 'Vinted monitor': 'Vinted monitor (EN)',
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
 'Support': 'Pomoc',
 'Privacy': 'Prywatność (EN)',
 'Terms': 'Regulamin (EN)',
 'Contact': 'Kontakt'}

