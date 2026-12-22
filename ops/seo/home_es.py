# -*- coding: utf-8 -*-
"""Spanish wording of the homepage. Read by ops/seo/gen_home_lang.py (see home_fr.py for the rules).
Informal "tu", as on the Spanish guide pages. The app itself (sign-up, dashboard, cookie bar) is English.
There is no Spanish price guide: those links stay on the English guide and say so."""
NB = '&nbsp;'
LANG = 'es'
PATH = '/es'
OUT = 'es/index.html'
OG_LOCALE = 'es_ES'
THOUSANDS = '.'
ASOF = 'Datos del %s %s %s'
MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic']

TITLE = 'SNYPD - Bot y monitor de Vinted: alertas de anuncios nuevos'
DESCRIPTION = 'Recibe una alerta push cuando un anuncio nuevo de Vinted encaja con tu búsqueda, aproximadamente cada 30 segundos a un minuto. Sin login en Vinted. Gratis.'
OG_ALT = 'SNYPD - Bot y monitor de Vinted, alertas de anuncios nuevos'
LD = {
    'SNYPD is a Vinted monitor from Belgium that checks your Vinted searches about every 30 seconds to a minute and sends a push alert when a new matching listing appears; it never logs in to your Vinted account and never buys for you.':
        'SNYPD es un monitor de Vinted de Bélgica que revisa tus búsquedas de Vinted aproximadamente cada 30 segundos a un minuto y envía una notificación push cuando aparece un anuncio nuevo que encaja; nunca inicia sesión en tu cuenta de Vinted y nunca compra por ti.',
    'Vinted alert bot and monitor for resellers: watches your saved Vinted searches and alerts you when a new matching listing appears. It never logs in to your Vinted account and never buys for you.':
        'Bot y monitor de Vinted para revendedores: vigila tus búsquedas de Vinted y te avisa cuando aparece un anuncio nuevo que encaja. Nunca inicia sesión en tu cuenta de Vinted y nunca compra por ti.',
    '"inLanguage": "en"': '"inLanguage": "es"',
}

LINKS = {
    '/': '/es',
    '/support': '/es/support',
    '/vinted-bot': '/es/bot-vinted',
    '/vinted-saved-search-alerts': '/es/alertas-vinted-nuevos-anuncios',
    '/vinted-notifications-not-working': '/es/notificaciones-vinted-no-funcionan',
    '/vinted-saved-searches': '/es/vinted-busquedas-guardadas',
    '/vinted-bot-comparison': '/es/comparativa-bots-vinted',
    '/vinted-price-checker': '/es/comprobar-precio-vinted',
    '/vinted-sold-items': '/es/vinted-ver-articulos-vendidos',
}
LINK_SWAP = {'/es/bot-vinted': '/vinted-bot'}

ATTRS = {
    'e.g. jordan 1 travis scott': 'p. ej. jordan 1 travis scott',
    'Max price': 'Precio m&aacute;x.',
    'Maximum price (optional)': 'Precio m&aacute;ximo (opcional)',
    'A SNYPD feed card: Polo Ralph Lauren cable knit jumper, 12 euros, cheaper than 82% of this hunt\'s finds this week':
        'Una tarjeta del feed de SNYPD: jersey de ochos Polo Ralph Lauren, 12 euros, m&aacute;s barato que el 82% de los anuncios encontrados por esta b&uacute;squeda esta semana',
    'Play the 14 second video': 'Reproducir el v&iacute;deo de 14 segundos',
    'Palace hoodie: typical asking price per day from 15 Oct 2026 to 24 Nov 2026, with the normal range and the number of listings':
        'Palace hoodie: precio pedido t&iacute;pico por d&iacute;a del 15 oct 2026 al 24 nov 2026, con el rango normal y el n&uacute;mero de anuncios',
    'Legal': 'Legal',
    'Menu': 'Men&uacute;',
    'SNYPD': 'SNYPD',
}

JS = [
    ("btn.textContent = 'PAUSE MOTION';", "btn.textContent = 'PAUSAR ANIMACI\\u00d3N';"),
    ("paused ? 'PLAY MOTION' : 'PAUSE MOTION'", "paused ? 'INICIAR ANIMACI\\u00d3N' : 'PAUSAR ANIMACI\\u00d3N'"),
    ("'&#8635; REPLAY'", "'&#8635; REPETIR'"),
    ("'e.g. nike dunk'", "'p. ej. nike dunk'"),
    ("return '€' + p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + (p[1] ? '.' + p[1] : '');",
     "return p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + (p[1] ? ',' + p[1] : '') + '\\u00a0€';"),
    ("['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']",
     "['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']"),
    ("return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' to ' + Number(b[2])",
     "return Number(a[2]) + ' ' + MON[Number(a[1]) - 1] + ' - ' + Number(b[2])"),
    ("String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') + ' listings · vinted.be'",
     "String(it.n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + ' anuncios · vinted.be'"),
    ("it.name.en", "(it.name.es || it.name.en)"),
    ("a.name.en < b.name.en", "(a.name.es || a.name.en) < (b.name.es || b.name.en)"),
    ("byId[id].name.en", "(byId[id].name.es || byId[id].name.en)"),
    ("it.url.en", "(it.url.es || it.url.en)"),
    ("{ sneakers: 'Sneakers', clothing: 'Clothing', accessories: 'Bags, watches, jewellery' }",
     "{ sneakers: 'Zapatillas', clothing: 'Ropa', accessories: 'Bolsos, relojes, joyas' }"),
    ("'This demo covers ' + items.length + ' items of the free price guide.'",
     "'Esta demo cubre los ' + items.length + ' art\\u00edculos de la gu\\u00eda de precios gratuita.'"),
    ("open ? 'CLOSE' : 'MENU'", "open ? 'CERRAR' : 'MEN\\u00da'"),
    ("['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']",
     "['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic']"),
    ("function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }",
     "function groupThousands(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.'); }"),
    ("'As of ' + when.getUTCDate()", "'Datos del ' + when.getUTCDate()"),
]

KEEP = {
    'SNYPD', 'DISCORD', 'Discord', 'SOLO', 'KICKSTART', 'PRO', 'ELITE', 'FAQ', 'Cookies', 'Sneakers',
    'polo ralph lauren knit', 'Nike Dunk Low', 'The North Face 1996 Nuptse', 'Stussy T-shirt', 'New Balance 990',
    'Palace hoodie', 'Vinted Bot (DE)', 'Bot Vinted (FR)', 'Vinted bot (NL)', 'Bot Vinted (IT)', 'Bot Vinted (PL)',
    'Vinted bot (SV)', 'Carhartt Detroit jacket', 'HUNT PASS', 'Jordan 1 Low Travis Scott &mdash;',
}

T = {
    'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': TITLE,
    'HOW IT WORKS': 'C&Oacute;MO FUNCIONA',
    'PRICING': 'PRECIOS',
    'PRICE GUIDE': 'PRICE GUIDE (EN)',
    'COMPARE': 'COMPARATIVA',
    'LOG IN': 'ENTRAR',
    'START FREE': 'PRUEBA GRATIS',
    'START': 'PROBAR',
    'MENU': 'MEN&Uacute;',
    'YOU&rsquo;RE NOT SLOW. YOU&rsquo;RE OUTNUMBERED.': 'NO ERES LENTO. SON MUCHOS M&Aacute;S.',
    'New Vinted listings,': 'Los anuncios nuevos de Vinted,',
    'sent to you.': 'enviados a ti.',
    'New: your search starts in seconds, on every paid plan and during your free trial.':
        'Nuevo: tu b&uacute;squeda empieza en segundos, con cada plan de pago y durante tu prueba gratuita.',
    '50% off your first month with FAST50, until 5 January':
        '50&nbsp;% de descuento en tu primer mes con FAST50, hasta el 5 de enero',
    'SNYPD checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'SNYPD revisa tus b&uacute;squedas de Vinted aproximadamente cada 30 segundos a un minuto. Las b&uacute;squedas con mucho movimiento reciben una valoraci&oacute;n del precio.',
    'Checks your Vinted searches about every 30 seconds to a minute. Busy searches get a price rating.':
        'Revisa tus b&uacute;squedas de Vinted aproximadamente cada 30 segundos a un minuto. Las b&uacute;squedas con mucho movimiento reciben una valoraci&oacute;n del precio.',
    'SNYPD &middot; now': 'SNYPD &middot; ahora',
    'SAMPLE': 'EJEMPLO',
    'New find': 'Nuevo anuncio encontrado',
    "Cheaper than 76% of this week's finds": 'M&aacute;s barato que el 76% de los anuncios encontrados esta semana',
    'WHAT ARE YOU HUNTING?': '&iquest;QU&Eacute; BUSCAS?',
    'WATCH IT FOR ME': 'VIG&Iacute;LALO POR M&Iacute;',
    'WATCH IT': 'VIGILAR',
    'CONTINUE WITH GOOGLE': 'CONTINUAR CON GOOGLE',
    'accounts &middot;': 'cuentas &middot;',
    'purchases logged by users': 'compras registradas por los usuarios',
    '(27 Nov 2026)': '(27 nov 2026)',
    'Free for 3 days: your first search runs 24/7 with alerts. No card.':
        'Gratis durante 3 d&iacute;as: tu primera b&uacute;squeda funciona 24/7 con alertas. Sin tarjeta.',
    'Then from &euro;3.99. No Vinted password needed.': 'Despu&eacute;s desde 3,99' + NB + '&euro;. No hace falta tu contrase&ntilde;a de Vinted.',
    '14 SECONDS &middot; NO SOUND': '14 SEGUNDOS &middot; SIN SONIDO',
    '&#9654; PLAY': '&#9654; REPRODUCIR',
    'A new find lands in your feed': 'Un anuncio nuevo llega a tu feed',
    'Rated against this week&rsquo;s finds': 'Valorado frente a los anuncios encontrados esta semana',
    'You buy on Vinted yourself': 'Compras t&uacute; mismo en Vinted',
    'Built by a Belgian sneaker reseller:': 'Creado por un revendedor belga de zapatillas:',
    '150+ sales, 3.8k Instagram followers. Made in the open with resellers on':
        'm&aacute;s de 150 ventas, 3,8k seguidores en Instagram. Hecho abiertamente con revendedores en',
    'accounts': 'cuentas',
    'purchases logged by users with &ldquo;I bought it&rdquo;': 'compras registradas por los usuarios con &ldquo;I bought it&rdquo;',
    'between checks (measured median)': 'entre dos revisiones (mediana medida)',
    "listings matched to users' searches": 'anuncios que encajaron con b&uacute;squedas de usuarios',
    'Vinted logins: public listings only': 'inicios de sesi&oacute;n en Vinted: solo anuncios p&uacute;blicos',
    '&ldquo;The whole sniper is working great&rdquo;': '&ldquo;Todo el sniper funciona genial&rdquo;',
    'Pro customer &middot; on Discord, 8 Nov 2026': 'Cliente Pro &middot; en Discord, 8 nov 2026 &middot; traducido del ingl&eacute;s',
    '&ldquo;Your website is genuinely impressive for a tool that&rsquo;s only been around for a month.&rdquo;':
        '&ldquo;Vuestra web es realmente impresionante para una herramienta que solo lleva un mes.&rdquo;',
    'Reseller, used the free trial &middot; on Discord, 14 Nov 2026': 'Revendedor, us&oacute; la prueba gratuita &middot; en Discord, 14 nov 2026 &middot; traducido del ingl&eacute;s',
    '&ldquo;Getting into an item&rsquo;s listing takes just one click, which makes the whole experience really smooth and efficient.&rdquo;':
        '&ldquo;Entrar en el anuncio de un art&iacute;culo es solo un clic, lo que hace que todo sea muy fluido y eficiente.&rdquo;',
    'Alerts where you want them': 'Alertas donde t&uacute; quieras',
    'Push on your phone or computer, or in your own private Discord thread. Discord alerts come with every paid plan, the Hunt Pass and a running trial.':
        'Notificaciones push en tu m&oacute;vil u ordenador, o en tu propio hilo privado de Discord. Las alertas de Discord vienen con todos los planes de pago, el Hunt Pass y la prueba en curso.',
    'Every Vinted site in Europe and the US': 'Todos los sitios de Vinted en Europa y EE. UU.',
    '26 sites, from vinted.fr and vinted.co.uk to vinted.com. Paste a search link from yours.':
        '26 sitios, de vinted.es y vinted.fr a vinted.com. Pega un enlace de b&uacute;squeda del tuyo.',
    'Phone and computer': 'M&oacute;vil y ordenador',
    'A web app for iPhone, Android, Windows and Mac. Nothing to download from a store.':
        'Una app web para iPhone, Android, Windows y Mac. Nada que descargar de una tienda.',
    'Three steps. Then your phone does the watching.': 'Tres pasos. Despu&eacute;s tu m&oacute;vil vigila por ti.',
    'Set it up once. This is what each step looks like.': 'Lo configuras una vez. As&iacute; se ve cada paso.',
    'Max &euro;25': 'M&aacute;x. 25' + NB + '&euro;',
    'Say what you want': 'Di qu&eacute; buscas',
    'A few words and a max price, or a Vinted search link.': 'Unas palabras y un precio m&aacute;ximo, o un enlace de b&uacute;squeda de Vinted.',
    'checked &middot; nothing new': 'revisado &middot; nada nuevo',
    'checked &middot; 1 new find': 'revisado &middot; 1 anuncio nuevo',
    'SNYPD checks Vinted': 'SNYPD revisa Vinted',
    'About every 30 seconds to a minute, around the clock.': 'Aproximadamente cada 30 segundos a un minuto, d&iacute;a y noche.',
    'Polo Ralph Lauren cable knit &mdash;': 'Jersey de ochos Polo Ralph Lauren &mdash;',
    'Cheaper than 82% of this week&rsquo;s finds': 'M&aacute;s barato que el 82% de los anuncios encontrados esta semana',
    'Open on Vinted &rarr;': 'Abrir en Vinted &rarr;',
    'You get the alert': 'Recibes la alerta',
    'You buy on Vinted. SNYPD never buys or messages for you.': 'Compras t&uacute; en Vinted. SNYPD nunca compra ni env&iacute;a mensajes por ti.',
    'START FREE &middot; NO CARD': 'PRUEBA GRATIS &middot; SIN TARJETA',
    'Pick how long you need it.': 'Elige cu&aacute;nto tiempo lo necesitas.',
    'ONE ITEM &middot; NO SUBSCRIPTION': 'UN ART&Iacute;CULO &middot; SIN SUSCRIPCI&Oacute;N',
    'once': 'pago &uacute;nico',
    '1 search &middot; 24/7 for 30 days &middot; paid once, no subscription': '1 b&uacute;squeda &middot; 24/7 durante 30 d&iacute;as &middot; un solo pago, sin suscripci&oacute;n',
    'GET HUNT PASS': 'CONSEGUIR EL HUNT PASS',
    'ONE SEARCH, ALWAYS ON': 'UNA B&Uacute;SQUEDA, SIEMPRE ACTIVA',
    '/ mo': '/ mes',
    '1 search &middot; runs 24/7, even with your dashboard closed': '1 b&uacute;squeda &middot; funciona 24/7, incluso con tu panel cerrado',
    'START SOLO': 'ELEGIR SOLO',
    'TWO SEARCHES': 'DOS B&Uacute;SQUEDAS',
    '2 searches &middot; runs 24/7, even with your dashboard closed': '2 b&uacute;squedas &middot; funcionan 24/7, incluso con tu panel cerrado',
    'START KICKSTART': 'ELEGIR KICKSTART',
    'FOR RESELLERS &middot; MOST COMPLETE': 'PARA REVENDEDORES &middot; EL M&Aacute;S COMPLETO',
    '/ mo &middot; VAT incl.': '/ mes &middot; IVA incl.',
    '5 active Vinted searches': '5 b&uacute;squedas activas de Vinted',
    ', running 24/7': ', activas 24/7',
    'Price rating and &ldquo;only the cheap ones&rdquo; alerts': 'Valoraci&oacute;n del precio y alertas &ldquo;solo los baratos&rdquo;',
    "Check a price, What's moving, weekly report": 'Comprobar un precio, Qu&eacute; se mueve, informe semanal',
    'START PRO': 'ELEGIR PRO',
    'HEAVY RESELLING': 'REVENTA INTENSIVA',
    'Everything in Pro + 10 searches': 'Todo lo de Pro + 10 b&uacute;squedas',
    'START ELITE': 'ELEGIR ELITE',
    'Not sure yet?': '&iquest;A&uacute;n no lo tienes claro?',
    '1 search &middot; 24/7 for 3 days, then while your dashboard is open &middot; free Discord':
        '1 b&uacute;squeda &middot; 24/7 durante 3 d&iacute;as, despu&eacute;s mientras tu panel est&eacute; abierto &middot; Discord gratuito',
    '. No card.': '. Sin tarjeta.',
    'Compare all plans &rarr;': 'Comparar todos los planes &rarr;',
    'VAT included. Card &middot; Apple Pay &middot; Google Pay.': 'IVA incluido. Tarjeta &middot; Apple Pay &middot; Google Pay.',
    'TRY IT &middot; NO SIGN-UP': 'PRU&Eacute;BALO &middot; SIN CUENTA',
    'What is it worth on Vinted? Check a price.': '&iquest;Cu&aacute;nto vale en Vinted? Comprueba un precio.',
    'Pick an item, set your margin, see the most you should pay.': 'Elige un art&iacute;culo, fija tu margen y mira lo m&aacute;ximo que deber&iacute;as pagar.',
    'ITEM': 'ART&Iacute;CULO',
    '2,528 listings &middot; vinted.be &middot; 23 November to 7 December 2026': '2.528 anuncios &middot; vinted.be &middot; 23 noviembre - 7 diciembre 2026',
    'QUICK SALE': 'VENTA R&Aacute;PIDA',
    'a quarter of listings ask less': 'una cuarta parte de los anuncios pide menos',
    'TYPICAL': 'T&Iacute;PICO',
    'half ask less, half ask more': 'la mitad pide menos, la mitad pide m&aacute;s',
    'PATIENT': 'CON PACIENCIA',
    'a quarter of listings ask more': 'una cuarta parte de los anuncios pide m&aacute;s',
    'Your margin': 'Tu margen',
    'Pay at most': 'Paga como m&aacute;ximo',
    'ALERT ME UNDER': 'AV&Iacute;SAME POR DEBAJO DE',
    'PRICES BY CONDITION': 'PRECIOS POR ESTADO (EN)',
    'All 35 items in the free Vinted price guide &rarr;': 'Los 35 art&iacute;culos de la gu&iacute;a de precios de Vinted gratuita (EN) &rarr;',
    'Vinted Market Report, November 2026: 629,839 listings &rarr;': 'Vinted Market Report, noviembre 2026: 629.839 anuncios (EN) &rarr;',
    'This demo covers the items of the free price guide.': 'Esta demo cubre los art&iacute;culos de la gu&iacute;a de precios gratuita.',
    'During the free trial you get 10 of these.': 'Durante la prueba gratuita tienes 10.',
    'FOR RESELLERS': 'PARA REVENDEDORES',
    'Know the price before you buy.': 'Conoce el precio antes de comprar.',
    'A price rating on your finds.': 'Una valoraci&oacute;n del precio en tus anuncios.',
    'Each new find is compared with what your search found this week, in the same condition.':
        'Cada anuncio nuevo se compara con lo que tu b&uacute;squeda encontr&oacute; esta semana, en el mismo estado.',
    'PAID PLANS &middot; TRIAL': 'PLANES DE PAGO &middot; PRUEBA',
    'Check a price.': 'Comprobar un precio.',
    'Type any item: quick-sale, typical and patient price by condition.':
        'Escribe un art&iacute;culo: precio de venta r&aacute;pida, t&iacute;pico y con paciencia, por estado.',
    'PRO &middot; ELITE &middot; 10 IN THE TRIAL': 'PRO &middot; ELITE &middot; 10 EN LA PRUEBA',
    "What's moving.": 'Qu&eacute; se mueve.',
    'About 200 popular items, followed every day: where sellers now ask more, or less.':
        'Unos 200 art&iacute;culos populares, seguidos cada d&iacute;a: d&oacute;nde los vendedores piden ahora m&aacute;s, o menos.',
    'PRO &middot; ELITE &middot; TRIAL': 'PRO &middot; ELITE &middot; PRUEBA',
    'What&rsquo;s moving': 'Qu&eacute; se mueve',
    'EU asking prices (EUR) &middot; board of 24 Nov 2026': 'Precios pedidos UE (EUR) &middot; panel del 24 nov 2026',
    'ASKING PRICES RISING': 'PRECIOS PEDIDOS AL ALZA',
    'Jackets &amp; coats': 'Chaquetas y abrigos',
    'Tops &amp; knitwear': 'Tops y punto',
    'ASKING PRICES FALLING': 'PRECIOS PEDIDOS A LA BAJA',
    'Columbia jacket': 'Chaqueta Columbia',
    'Ralph Lauren jumper': 'Jersey Ralph Lauren',
    '70 items were on the board that day; 6 more were hidden because their mix of listings changed too much to call a direction.':
        'Ese d&iacute;a hab&iacute;a 70 art&iacute;culos en el panel; otros 6 estaban ocultos porque su mezcla de anuncios cambi&oacute; demasiado para indicar una direcci&oacute;n.',
    '15 Oct 2026 to 24 Nov 2026 &middot;': '15 oct 2026 - 24 nov 2026 &middot;',
    '15 Oct 2026': '15 oct 2026',
    '24 Nov 2026': '24 nov 2026',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen.':
        'L&iacute;nea: precio pedido t&iacute;pico. Banda: rango normal (la mitad central de los precios pedidos). Barras: anuncios vistos.',
    'Typical now': 'T&iacute;pico ahora',
    'Normal range': 'Rango normal',
    'Listings (7 days)': 'Anuncios (7 d&iacute;as)',
    'Sellers': 'Vendedores',
    'Sellers now ask 11% less than 8 to 21 days ago. Cheaper to source than it was; harder to sell at the old price.':
        'Los vendedores piden ahora un 11% menos que hace 8 a 21 d&iacute;as. M&aacute;s barato de comprar que antes; m&aacute;s dif&iacute;cil de vender al precio anterior.',
    'SHOW THE 5-WEEK CHART': 'VER EL GR&Aacute;FICO DE 5 SEMANAS',
    'TRY IT FREE &middot; NO CARD': 'PRUEBA GRATIS &middot; SIN TARJETA',
    'FOR RESELLERS &middot; STOCK': 'PARA REVENDEDORES &middot; STOCK',
    'Know what you hold and what you made.': 'Sabe qu&eacute; tienes y cu&aacute;nto ganaste.',
    'A stock list inside your SNYPD dashboard: what you bought, what it cost, what it sold for.':
        'Una lista de stock dentro de tu panel de SNYPD: qu&eacute; compraste, cu&aacute;nto cost&oacute;, por cu&aacute;nto se vendi&oacute;.',
    'STOCK &middot; NOVEMBER': 'STOCK &middot; NOVIEMBRE',
    'BOUGHT': 'COMPRADOS',
    'SOLD': 'VENDIDOS',
    'COSTS': 'COSTES',
    'PROFIT': 'BENEFICIO',
    'Polo Ralph Lauren cable knit': 'Jersey de ochos Polo Ralph Lauren',
    'in stock': 'en stock',
    '2 sold &middot; 1 in stock': '2 vendidos &middot; 1 en stock',
    'Profit this month': 'Beneficio de este mes',
    'Every item, one list': 'Cada art&iacute;culo, una sola lista',
    'Add an item with its buy price, or import a CSV or Excel file. A find you claim in your feed lands in the list by itself.':
        'A&ntilde;ade un art&iacute;culo con su precio de compra, o importa un archivo CSV o Excel. Un anuncio que marcas como comprado en tu feed entra en la lista solo.',
    'Profit per item and per month': 'Beneficio por art&iacute;culo y por mes',
    'Mark an item sold and see the profit after the fees and costs you entered, added up per month.':
        'Marca un art&iacute;culo como vendido y mira el beneficio tras las comisiones y los costes que introdujiste, sumado por mes.',
    'Your numbers are the ones you type in. SNYPD does not read your Vinted account.':
        'Tus cifras son las que t&uacute; introduces. SNYPD no lee tu cuenta de Vinted.',
    'FREE &middot; DISCORD': 'GRATIS &middot; DISCORD',
    'Free Vinted deals, by brand.': 'Chollos de Vinted gratis, por marca.',
    'Branded finds priced below what the same search usually shows, posted in the SNYPD Discord about 30 minutes after SNYPD users get them.': 'Anuncios de marca m&aacute;s baratos que lo que la misma b&uacute;squeda suele mostrar, publicados en el Discord de SNYPD unos 30 minutos despu&eacute;s de que los reciban los usuarios de SNYPD.',
    '#RALPH-LAUREN': '#RALPH-LAUREN',
    'Very good': 'Muy bueno',
    'Good': 'Bueno',
    "Cheaper than 81% of this week's finds": 'M&aacute;s barato que el 81% de los anuncios encontrados esta semana',
    "Cheaper than 77% of this week's finds": 'M&aacute;s barato que el 77% de los anuncios encontrados esta semana',
    'JOIN THE DISCORD': '&Uacute;NETE AL DISCORD',
    'Free to join. No SNYPD account needed. Asking prices only.': 'Gratis. No hace falta una cuenta de SNYPD. Solo precios pedidos.',
    'QUESTIONS': 'PREGUNTAS',
    'Before you start.': 'Antes de empezar.',
    'Does SNYPD touch my Vinted account?': '&iquest;SNYPD toca mi cuenta de Vinted?',
    'No. It reads public listings only. It never logs in, buys or messages.':
        'No. Solo lee anuncios p&uacute;blicos. Nunca inicia sesi&oacute;n, compra ni env&iacute;a mensajes.',
    'Why does an alert have no price rating?': '&iquest;Por qu&eacute; una alerta no tiene valoraci&oacute;n del precio?',
    'The rating needs 30 finds in the same condition in one week. A busy search gets there in a day or two. A narrow one, like one exact item in one size, often has fewer. The alert still arrives, just without the rating.':
        'La valoraci&oacute;n necesita 30 anuncios encontrados en el mismo estado en una semana. Una b&uacute;squeda con mucho movimiento llega en un d&iacute;a o dos. Una muy concreta, como un art&iacute;culo exacto en una sola talla, suele tener menos. La alerta llega igualmente, solo que sin valoraci&oacute;n.',
    'Are these the prices items sold for?': '&iquest;Son los precios a los que se vendieron los art&iacute;culos?',
    'No. They are asking prices of listings SNYPD saw. Vinted does not publish what items sell for, so SNYPD does not show sale prices or guess them.':
        'No. Son los precios pedidos en los anuncios que SNYPD vio. Vinted no publica por cu&aacute;nto se venden los art&iacute;culos, as&iacute; que SNYPD no muestra precios de venta ni los estima.',
    'Does it run with my laptop closed?': '&iquest;Funciona con el port&aacute;til cerrado?',
    'Paid plans, always. Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Planes de pago: siempre. Free: 24/7 durante los 3 primeros d&iacute;as tras guardar tu primera b&uacute;squeda, despu&eacute;s solo mientras tu panel est&eacute; abierto.',
    'What happens when the free days end?': '&iquest;Qu&eacute; pasa cuando terminan los d&iacute;as gratis?',
    'Nothing is charged: SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.':
        'No se cobra nada: SNYPD no tiene ninguna tarjeta tuya. Tu b&uacute;squeda funciona entonces solo mientras tu panel est&eacute; abierto, hasta que elijas un plan.',
    'How do I cancel?': '&iquest;C&oacute;mo cancelo?',
    'Plans are billed monthly through Whop. Cancel any time; access runs to the end of the paid month. The Hunt Pass is one payment and ends by itself.':
        'Los planes se cobran cada mes a trav&eacute;s de Whop. Cancela cuando quieras; el acceso sigue hasta el final del mes pagado. El Hunt Pass es un solo pago y termina solo.',
    'Can I get my money back?': '&iquest;Puedo recuperar mi dinero?',
    'Yes. A full refund on the first payment of a plan, within 14 days.': 'S&iacute;. Reembolso completo del primer pago de un plan, en un plazo de 14 d&iacute;as.',
    'How do I get extra free days?': '&iquest;C&oacute;mo consigo d&iacute;as gratis extra?',
    'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days of 24/7 checking and they get 2.':
        'Invita a un amigo con el enlace de tu p&aacute;gina Account. Cuando su primera b&uacute;squeda encuentre un anuncio, en los 7 d&iacute;as siguientes a su registro, t&uacute; recibes 3 d&iacute;as extra de revisi&oacute;n 24/7 y tu amigo 2.',
    'Alerts on iPhone?': '&iquest;Alertas en iPhone?',
    'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts.':
        'A&ntilde;ade primero SNYPD a tu pantalla de inicio desde Safari. Apple lo exige para las alertas web.',
    'Something else? Read the': '&iquest;Algo m&aacute;s? Lee las',
    'full FAQ': 'FAQ completas (EN)',
    'or ask on': 'o pregunta en',
    'Let it watch for you.': 'Deja que vigile por ti.',
    'Free account, no card.': 'Cuenta gratuita, sin tarjeta.',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · NO AFILIADO A VINTED',
    'Reads public listings only.': 'Solo lee anuncios p&uacute;blicos.',
    'Support': 'Ayuda',
    'Contact': 'Contacto',
    'Vinted bot': 'Bot de Vinted',
    'Vinted monitor': 'Vinted monitor (EN)',
    'Vinted bot UK': 'Vinted bot UK (EN)',
    'Vinted bot USA': 'Vinted bot USA (EN)',
    'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
    'Vinted notifications': 'Alertas de Vinted',
    'Vinted notifications not working': 'Las notificaciones de Vinted no funcionan',
    'Vinted saved searches': 'B&uacute;squedas guardadas en Vinted',
    'Vinted price drop alerts': 'Vinted price drop alerts (EN)',
    'Vinted bots compared': 'Comparativa de bots de Vinted',
    'Vinted price guide': 'Vinted price guide (EN)',
    'Vinted price checker': 'Comprobar precio en Vinted',
    'Can you see sold items on Vinted?': 'Ver art&iacute;culos vendidos en Vinted',
    'Vinted market report': 'Vinted market report (EN)',
    'Vinted deals': 'Vinted deals (EN)',
    'Vinted fees': 'Vinted fees (EN)',
    'Bot de Vinted (ES)': 'Vinted bot (EN)',
    'Privacy': 'Privacidad (EN)',
    'Terms': 'T&eacute;rminos (EN)',
    'Cookie settings': 'Ajustes de cookies',
    'Free plan, no card.': 'Plan gratuito, sin tarjeta.',
}
