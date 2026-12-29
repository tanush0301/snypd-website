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

# placeholder, aria-label, alt and title texts
ATTRS = {'Main': 'Menú principal',
 'Pause motion': 'Pausar movimiento',
 'Menu': 'Menú',
 'Item or Vinted link': 'Artículo o enlace',
 'Max price': 'Precio máx.',
 'Reviews': 'Opiniones',
 'SNYPD in numbers': 'SNYPD en cifras',
 'Black polo shirt with the word Munich on the chest': 'Polo negro con la palabra Munich en el pecho',
 'Would you buy it?': '¿Lo comprarías?',
 'Nike Dunk Low': 'Nike Dunk Low',
 'Guides': 'Guías'}

# every text the page's scripts show; same names and {fields} as window.TX in index.html
TX = {'loc': 'es-ES',
 'dec': ',',
 'eur': '{n}\xa0€',
 'usual': '{p} habitual',
 'deal': 'Primer mes {p} con FAST50, hasta el 5 ene',
 'one': '1 búsqueda',
 'many': '{n} búsquedas',
 'passlen': '{p} una vez, 30 días',
 'newfind': 'nuevo',
 'good': 'Buen ojo.',
 'fair': 'Es razonable.',
 'vote': 'Son <em>{a} menos</em> que los {b} habituales.',
 'items': [['Jersey de ochos', 'Muy bueno'],
           ['Jersey con botones', 'Bueno'],
           ['Chaqueta con cremallera', 'Muy bueno'],
           ['Plumífero', 'Bueno'],
           ['Bolso de piel', 'Nuevo con etiqueta'],
           ['Polo Munich', 'Muy bueno']],
 'under': '{p} menos',
 'underfull': '{p} menos de lo habitual',
 'now': 'ahora',
 'justnow': 'ahora mismo',
 'ago': 'hace {n} min',
 'example': 'ejemplo',
 'sample': 'ejemplo',
 'mkt': '{i}: normalmente {p}',
 'half': 'La mitad pide entre {a} y {b}.',
 'three4': '{p}: más barato que 3 de cada 4 vendedores',
 'max': 'máx. {n}',
 'any': 'cualquier precio',
 'lim': 'menos de|por debajo de|under|below',
 'paste': 'Regístrate primero y luego pega tu enlace de Vinted. Así se conservan todos los filtros.',
 'bad': 'Escribe el precio con números, por ejemplo 25.',
 'low': 'El límite mínimo es 1.',
 'whole': 'Por ahora los límites son importes enteros, así que usamos {p}.',
 'read': 'Leído de tu enlace: {q} en {s}.',
 'readf': 'Leído de tu enlace: {q} en {s}, con tus filtros.',
 'ask': '¿{n} es tu precio máximo? Escríbelo en la casilla del precio.',
 'abroad': 'Máx. {p}, en {s}.',
 'said': 'Precio máximo {p}, leído de lo que has escrito.',
 'usually': 'Los vendedores suelen pedir {p} por {i}.',
 'quart': 'Al menos 1 de cada 4 anuncios estaba a {p} o menos.',
 'quartu': 'Al menos 1 de cada 4 anuncios estaba por debajo de {p}.',
 'use': 'Usar {p} como máximo',
 'short': 'Artículo o enlace',
 'first': 'Escribe primero lo que buscas.',
 'seen': '{n} anuncios en vinted.be, {w}',
 'win': '{a} - {b}',
 'alert': 'Avísame por menos de {p}',
 'from': 'Según {n} precios pedidos en vinted.be, {w}. Comisiones no incluidas.',
 'slider': '{m} %, paga como máximo {p}, lo habitual es {u}',
 'more': 'Más artículos',
 'play': 'Reanudar movimiento',
 'pause': 'Pausar movimiento',
 'tags': ['Nike Dunk Low',
          'Levi’s 501',
          'Chaqueta Carhartt Detroit',
          'Longchamp Le Pliage',
          'Seiko 5',
          'Forro Patagonia',
          'Adidas Samba',
          'Pulsera Pandora',
          'Dickies 874',
          'Jordan 1 Mid'],
 'nf': '1 hallazgo',
 'nfs': '{n} hallazgos',
 'every': 'Cada hallazgo',
 'cheap': 'Solo baratos'}

# exact script text -> other script text (none needed since 27 Dec 2026: the texts live in TX)
JS = []

# text pieces that stay as they are (names, sites, product words)
KEEP = {'Bot Vinted (FR)',
 'Bot Vinted (IT)',
 'Bot Vinted (PL)',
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

T = {'SNYPD - Vinted Bot &amp; Monitor for New Listing Alerts': 'SNYPD - Bot y monitor de Vinted: alertas de anuncios nuevos',
 'Skip to content': 'Ir al contenido',
 'How it works': 'Cómo funciona',
 'Pricing': 'Precios',
 'For resellers': 'Para revendedores',
 'Price guide': 'Guía de precios (EN)',
 'Questions': 'Preguntas',
 'Log in': 'Entrar',
 'Start free': 'Prueba gratis',
 'Pause motion': 'Pausar movimiento',
 'Sample data': 'Datos de ejemplo',
 'Finds': 'Hallazgos',
 'Prices': 'Precios',
 'Bought': 'Compras',
 'Watching': 'Activo',
 '6 fresh finds': '6 hallazgos nuevos',
 '5 searches, checked just now': '5 búsquedas, revisadas ahora',
 'All': 'Todo',
 'cable knit jumper': 'jersey de ochos',
 'track top': 'chaqueta de chándal',
 'leather purse': 'bolso de piel',
 'puffer jacket': 'plumífero',
 'polo shirt': 'polo',
 '5 searches running': '5 búsquedas activas',
 'Your finds land here.': 'Tus hallazgos llegan aquí.',
 'Each one with its photo, its price and a link to the listing on Vinted.': 'Cada uno con su foto, su precio y un enlace al anuncio en Vinted.',
 'usually asked': 'precio habitual',
 'Half ask': 'La mitad pide',
 'Price rating': 'Valoración del precio',
 'Starts once your search has 30 finds in the same condition in a week.': 'Empieza cuando tu búsqueda tiene 30 hallazgos en el mismo estado en una semana.',
 'Checking starts when you do.': 'Las comprobaciones empiezan cuando tú empieces.',
 'SNYPD watches Vinted for you': 'SNYPD vigila Vinted por ti',
 'Type what you want. You get an alert when a new listing matches.': 'Escribe lo que buscas. Te avisamos de cada anuncio nuevo.',
 'What are you hunting?': '¿Qué buscas?',
 'Max price, optional': 'Precio máximo, opcional',
 'Watch it for me': 'Vigílalo por mí',
 'Free for 3 days, no card, no Vinted password.': '3 días gratis, sin tarjeta, sin contraseña de Vinted.',
 'Continue with Google': 'Continuar con Google',
 '98% of push alerts sent within 5 seconds of a find': '98 % de las alertas push salen en los 5 segundos tras un hallazgo',
 'Checked all day and all night': 'Revisado día y noche',
 'About every 30 seconds to a minute, also while you sleep.': 'Aproximadamente cada 30 segundos a un minuto, también mientras duermes.',
 'Know if the price is good': 'Sabe si el precio es bueno',
 'See what sellers usually ask, and how many of them want more than the price you found.': 'Mira cuánto piden normalmente los vendedores y cuántos quieren más que el precio que has encontrado.',
 'Alerts go out within seconds': 'Las alertas salen en segundos',
 'On your phone, computer or Discord. One tap opens the listing, and you buy on Vinted yourself.': 'En tu móvil, ordenador o Discord. Un toque abre el anuncio y compras '
                                                                                                   'tú en Vinted.',
 '&ldquo;Saves time that would otherwise need to be spent refreshing vinted&rdquo;': '«Ahorra el tiempo que si no pasarías actualizando Vinted»',
 '&ldquo;I bought the pro subscription and it paid itself off pretty much immediately&rdquo;': '«Compré la suscripción Pro y se pagó sola casi enseguida»',
 'insetpinches, Pro customer, on Whop, December 2026': 'insetpinches, plan Pro, en Whop, diciembre de 2026, traducido del inglés',
 'Found with SNYPD, bought on Vinted': 'Encontrado con SNYPD, comprado en Vinted',
 'By 26 December, 106 people had marked a find as bought.': 'Hasta el 26 de diciembre, 106 personas habían marcado un hallazgo como comprado.',
 'Three of their finds:': 'Tres ejemplos:',
 'Supreme colour-block hoodie': 'Sudadera Supreme bicolor',
 '19 December': '19 de diciembre',
 'PlayStation 4 Slim with 4 games': 'PlayStation 4 Slim con 4 juegos',
 '16 December': '16 de diciembre',
 '14 December': '14 de diciembre',
 '&ldquo;I get ads [listings] in seconds everytime from Vinted.&rdquo;': '«Recibo siempre los anuncios de Vinted en segundos.»',
 'snkrs, Kickstart customer, on Whop': 'snkrs, plan Kickstart, en Whop, traducido del inglés',
 '&ldquo;Vinted monitoring is working better then expected!! Also the Market research tool is of big help.&rdquo;': '«¡¡El seguimiento de Vinted funciona mejor de lo '
                                                                                                                    'esperado!! La herramienta de estudio de mercado '
                                                                                                                    'también ayuda mucho.»',
 'amad, on Whop': 'amad, en Whop, traducido del inglés',
 'See us on Trustpilot': 'Vernos en Trustpilot',
 'Read them in full on Whop': 'Leerlas completas en Whop (EN)',
 'How many things are you hunting?': '¿Cuántas cosas buscas?',
 'Each one gets its own search, day and night.': 'Cada una tiene su propia búsqueda, día y noche.',
 'Searches': 'Búsquedas',
 'Start with 1 free search': 'Empieza con 1 búsqueda gratis',
 '3 days free. No card, no payment upfront.': '3 días gratis. Sin tarjeta, sin pago por adelantado.',
 'Just one item?': '¿Solo un artículo?',
 'Hunt Pass': 'Hunt Pass',
 'once, 30 days': 'pago único, 30 días',
 'For one item you want. One search, day and night. Ends by itself.': 'Para un artículo que quieres. Una búsqueda, día y noche. Termina solo.',
 'Get the pass': 'Conseguir el pase',
 'a month': 'al mes',
 'One search, day and night.': 'Una búsqueda, día y noche.',
 'Choose Solo': 'Elegir Solo',
 'Two searches, plus the paid Discord channels.': 'Dos búsquedas y los canales de Discord de pago.',
 'Choose Kickstart': 'Elegir Kickstart',
 'For resellers: five searches, price checks and the Market board.': 'Para revendedores: cinco búsquedas, consulta de precios y panel de mercado.',
 'Choose Pro': 'Elegir Pro',
 'Ten searches, with everything in Pro.': 'Diez búsquedas, con todo lo de Pro.',
 'Choose Elite': 'Elegir Elite',
 'FAST50 takes half off the first month of Solo, Kickstart, Pro or Elite until 5 January.': 'FAST50 deja a mitad de precio el primer mes de Solo, Kickstart, Pro o '
                                                                                            'Elite, hasta el 5 de enero.',
 'Compare all plans': 'Comparar todos los planes',
 'Know your top price before you buy': 'Conoce tu precio máximo antes de comprar',
 'For resellers, built by a sneaker reseller in Belgium. Pick an item and a margin, and see the most you should pay.': 'Para revendedores, creado por un revendedor de '
                                                                                                                       'zapatillas en Bélgica. Elige un artículo y un '
                                                                                                                       'margen, y mira cuánto pagar como máximo.',
 'Pay at most': 'Paga como máximo',
 'Margin you want': 'Margen que quieres',
 'Alert me under &euro;21': 'Avísame por menos de 21&nbsp;&euro;',
 'From 2,528 asking prices on vinted.be, 23 Nov to 7 Dec 2026. Fees not included.': 'Según 2.528 precios pedidos en vinted.be, 23 nov - 7 dic 2026. Comisiones no '
                                                                                    'incluidas.',
 'Market board': 'Panel de mercado',
 'About 200 popular items, followed every day.': 'Unos 200 artículos populares, seguidos cada día.',
 'What you bought, sold and made, from the costs you enter.': 'Lo que compraste, vendiste y ganaste, según los costes que anotas.',
 'Price checks come with Pro and Elite, plus 10 in the free trial.': 'La consulta de precios viene con Pro y Elite, más 10 en la prueba gratis.',
 'listings matched to users&rsquo; searches': 'anuncios que encajaron con búsquedas de usuarios',
 'accounts': 'cuentas',
 '25 December 2026': '25 de diciembre de 2026',
 'Vinted sites': 'sitios de Vinted',
 'across Europe and the US': 'en Europa y EE. UU.',
 'See real finds in our Discord': 'Mira hallazgos reales en nuestro Discord',
 'The best find every hour. Once a day everyone votes: worth it, or too much?': 'El mejor hallazgo cada hora. Una vez al día votan todos: ¿merece la pena o es '
                                                                                'demasiado?',
 'Join the Discord': 'Únete al Discord',
 'Free, no SNYPD account needed. Finds go up about 30 minutes after our users get them.': 'Gratis, sin cuenta de SNYPD, en inglés. Los hallazgos salen unos 30 minutos '
                                                                                          'después que a nuestros usuarios.',
 'Example find': 'Ejemplo',
 'Munich polo shirt, very good': 'Polo Munich, muy bueno',
 'Worth it': 'Merece la pena',
 'Too much': 'Demasiado',
 'Your call. The usual asking price shows after you vote.': 'Tú decides. El precio habitual aparece después de votar.',
 'Before you start': 'Antes de empezar',
 'How fast is it?': '¿Qué tan rápido es?',
 'Each search is checked about every 30 seconds to a minute. When something new matches, the alert goes out within seconds. Of 23,695 phone and computer alerts between 19 and 26 December 2026, 98% left within 5 seconds of the find. Vinted itself can take a few minutes to show a new listing in its search.': 'Cada '
                                                                                                                                                                                                                                                                                                                    'búsqueda '
                                                                                                                                                                                                                                                                                                                    'se '
                                                                                                                                                                                                                                                                                                                    'revisa '
                                                                                                                                                                                                                                                                                                                    'aproximadamente '
                                                                                                                                                                                                                                                                                                                    'cada '
                                                                                                                                                                                                                                                                                                                    '30 '
                                                                                                                                                                                                                                                                                                                    'segundos '
                                                                                                                                                                                                                                                                                                                    'a '
                                                                                                                                                                                                                                                                                                                    'un '
                                                                                                                                                                                                                                                                                                                    'minuto. '
                                                                                                                                                                                                                                                                                                                    'Cuando '
                                                                                                                                                                                                                                                                                                                    'algo '
                                                                                                                                                                                                                                                                                                                    'nuevo '
                                                                                                                                                                                                                                                                                                                    'encaja, '
                                                                                                                                                                                                                                                                                                                    'la '
                                                                                                                                                                                                                                                                                                                    'alerta '
                                                                                                                                                                                                                                                                                                                    'sale '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'segundos. '
                                                                                                                                                                                                                                                                                                                    'De '
                                                                                                                                                                                                                                                                                                                    '23.695 '
                                                                                                                                                                                                                                                                                                                    'alertas '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'móvil '
                                                                                                                                                                                                                                                                                                                    'y '
                                                                                                                                                                                                                                                                                                                    'ordenador '
                                                                                                                                                                                                                                                                                                                    'entre '
                                                                                                                                                                                                                                                                                                                    'el '
                                                                                                                                                                                                                                                                                                                    '19 '
                                                                                                                                                                                                                                                                                                                    'y '
                                                                                                                                                                                                                                                                                                                    'el '
                                                                                                                                                                                                                                                                                                                    '26 '
                                                                                                                                                                                                                                                                                                                    'de '
                                                                                                                                                                                                                                                                                                                    'diciembre '
                                                                                                                                                                                                                                                                                                                    'de '
                                                                                                                                                                                                                                                                                                                    '2026, '
                                                                                                                                                                                                                                                                                                                    'el '
                                                                                                                                                                                                                                                                                                                    '98 '
                                                                                                                                                                                                                                                                                                                    '% '
                                                                                                                                                                                                                                                                                                                    'salió '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'los '
                                                                                                                                                                                                                                                                                                                    '5 '
                                                                                                                                                                                                                                                                                                                    'segundos '
                                                                                                                                                                                                                                                                                                                    'tras '
                                                                                                                                                                                                                                                                                                                    'el '
                                                                                                                                                                                                                                                                                                                    'hallazgo. '
                                                                                                                                                                                                                                                                                                                    'El '
                                                                                                                                                                                                                                                                                                                    'propio '
                                                                                                                                                                                                                                                                                                                    'Vinted '
                                                                                                                                                                                                                                                                                                                    'puede '
                                                                                                                                                                                                                                                                                                                    'tardar '
                                                                                                                                                                                                                                                                                                                    'unos '
                                                                                                                                                                                                                                                                                                                    'minutos '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'mostrar '
                                                                                                                                                                                                                                                                                                                    'un '
                                                                                                                                                                                                                                                                                                                    'anuncio '
                                                                                                                                                                                                                                                                                                                    'nuevo '
                                                                                                                                                                                                                                                                                                                    'en '
                                                                                                                                                                                                                                                                                                                    'su '
                                                                                                                                                                                                                                                                                                                    'búsqueda.',
 'Does SNYPD touch my Vinted account?': '¿SNYPD toca mi cuenta de Vinted?',
 'No. It reads public listings only and never asks for your Vinted password. It never logs in, buys or sends messages.': 'No. Solo lee anuncios públicos y nunca te pide '
                                                                                                                         'tu contraseña de Vinted. Nunca inicia sesión, '
                                                                                                                         'compra ni envía mensajes.',
 'What happens after the 3 free days?': '¿Qué pasa después de los 3 días gratis?',
 'Nothing is charged, because SNYPD has no card of yours. Your search then runs only while your dashboard is open, until you pick a plan.': 'No se cobra nada, porque '
                                                                                                                                            'SNYPD no tiene ninguna '
                                                                                                                                            'tarjeta tuya. Tu búsqueda '
                                                                                                                                            'funciona entonces solo '
                                                                                                                                            'mientras tu panel esté '
                                                                                                                                            'abierto, hasta que elijas '
                                                                                                                                            'un plan.',
 'How do alerts work on iPhone?': '¿Cómo funcionan las alertas en iPhone?',
 'Add SNYPD to your Home Screen from Safari first. Apple requires that for web alerts. Discord alerts work without it.': 'Añade primero SNYPD a tu pantalla de inicio '
                                                                                                                         'desde Safari. Apple lo exige para las alertas '
                                                                                                                         'web. Las alertas de Discord funcionan sin eso.',
 'Can I get my alerts in Discord?': '¿Puedo recibir mis alertas en Discord?',
 'Yes, with every paid plan, the Hunt Pass and during your free days. They land in a private thread of your own in our server. Busy searches are sent in batches there, so phone alerts are quicker. Kickstart, Pro and Elite also open the paid channels.': 'Sí, '
                                                                                                                                                                                                                                                             'con '
                                                                                                                                                                                                                                                             'cada '
                                                                                                                                                                                                                                                             'plan '
                                                                                                                                                                                                                                                             'de '
                                                                                                                                                                                                                                                             'pago, '
                                                                                                                                                                                                                                                             'el '
                                                                                                                                                                                                                                                             'Hunt '
                                                                                                                                                                                                                                                             'Pass '
                                                                                                                                                                                                                                                             'y '
                                                                                                                                                                                                                                                             'durante '
                                                                                                                                                                                                                                                             'tus '
                                                                                                                                                                                                                                                             'días '
                                                                                                                                                                                                                                                             'gratis. '
                                                                                                                                                                                                                                                             'Llegan '
                                                                                                                                                                                                                                                             'a '
                                                                                                                                                                                                                                                             'un '
                                                                                                                                                                                                                                                             'hilo '
                                                                                                                                                                                                                                                             'privado '
                                                                                                                                                                                                                                                             'solo '
                                                                                                                                                                                                                                                             'tuyo '
                                                                                                                                                                                                                                                             'en '
                                                                                                                                                                                                                                                             'nuestro '
                                                                                                                                                                                                                                                             'servidor. '
                                                                                                                                                                                                                                                             'Las '
                                                                                                                                                                                                                                                             'búsquedas '
                                                                                                                                                                                                                                                             'con '
                                                                                                                                                                                                                                                             'mucho '
                                                                                                                                                                                                                                                             'movimiento '
                                                                                                                                                                                                                                                             'se '
                                                                                                                                                                                                                                                             'envían '
                                                                                                                                                                                                                                                             'ahí '
                                                                                                                                                                                                                                                             'en '
                                                                                                                                                                                                                                                             'grupos, '
                                                                                                                                                                                                                                                             'así '
                                                                                                                                                                                                                                                             'que '
                                                                                                                                                                                                                                                             'en '
                                                                                                                                                                                                                                                             'el '
                                                                                                                                                                                                                                                             'móvil '
                                                                                                                                                                                                                                                             'llegan '
                                                                                                                                                                                                                                                             'antes. '
                                                                                                                                                                                                                                                             'Kickstart, '
                                                                                                                                                                                                                                                             'Pro '
                                                                                                                                                                                                                                                             'y '
                                                                                                                                                                                                                                                             'Elite '
                                                                                                                                                                                                                                                             'abren '
                                                                                                                                                                                                                                                             'también '
                                                                                                                                                                                                                                                             'los '
                                                                                                                                                                                                                                                             'canales '
                                                                                                                                                                                                                                                             'de '
                                                                                                                                                                                                                                                             'pago.',
 'Can I filter by size or brand?': '¿Puedo filtrar por talla o marca?',
 'Yes. Search on Vinted with your filters, copy the link and paste it in the box on this page. SNYPD keeps the size, brand, condition and price.': 'Sí. Busca en Vinted '
                                                                                                                                                   'con tus filtros, '
                                                                                                                                                   'copia el enlace y '
                                                                                                                                                   'pégalo en la casilla '
                                                                                                                                                   'de esta página. '
                                                                                                                                                   'SNYPD conserva la '
                                                                                                                                                   'talla, la marca, el '
                                                                                                                                                   'estado y el precio.',
 'Are these the prices items sold for?': '¿Son los precios a los que se vendieron los artículos?',
 'No. They are the asking prices of listings SNYPD saw. Vinted does not publish what items sell for.': 'No. Son los precios pedidos en los anuncios que SNYPD vio. '
                                                                                                       'Vinted no publica por cuánto se venden los artículos.',
 'Can I get my money back?': '¿Puedo recuperar mi dinero?',
 'Yes. A full refund on the first payment of a plan, within 14 days.': 'Sí. Reembolso completo del primer pago de un plan, en un plazo de 14 días.',
 'How do I get extra free days?': '¿Cómo consigo más días gratis?',
 'Invite a friend with the link on your Account page. Once their first search finds a listing, within 7 days of signing up, you get 3 extra days and they get 2.': 'Invita '
                                                                                                                                                                   'a un '
                                                                                                                                                                   'amigo '
                                                                                                                                                                   'con '
                                                                                                                                                                   'el '
                                                                                                                                                                   'enlace '
                                                                                                                                                                   'de '
                                                                                                                                                                   'tu '
                                                                                                                                                                   'página '
                                                                                                                                                                   'de '
                                                                                                                                                                   'cuenta. '
                                                                                                                                                                   'Cuando '
                                                                                                                                                                   'su '
                                                                                                                                                                   'primera '
                                                                                                                                                                   'búsqueda '
                                                                                                                                                                   'encuentre '
                                                                                                                                                                   'un '
                                                                                                                                                                   'anuncio, '
                                                                                                                                                                   'en '
                                                                                                                                                                   'los '
                                                                                                                                                                   '7 '
                                                                                                                                                                   'días '
                                                                                                                                                                   'tras '
                                                                                                                                                                   'registrarse, '
                                                                                                                                                                   'tú '
                                                                                                                                                                   'recibes '
                                                                                                                                                                   '3 '
                                                                                                                                                                   'días '
                                                                                                                                                                   'más '
                                                                                                                                                                   'y '
                                                                                                                                                                   'esa '
                                                                                                                                                                   'persona '
                                                                                                                                                                   '2.',
 'How do I cancel?': '¿Cómo cancelo?',
 'Any time, through Whop, which handles the payments. You keep access until the end of the paid month. The Hunt Pass ends by itself.': 'Cuando quieras, a través de '
                                                                                                                                       'Whop, que gestiona los pagos. '
                                                                                                                                       'Mantienes el acceso hasta el '
                                                                                                                                       'final del mes pagado. El Hunt '
                                                                                                                                       'Pass termina solo.',
 'Your first search is free for 3 days. No card.': 'Tu primera búsqueda es gratis durante 3 días. Sin tarjeta.',
 'Not ready yet?': '¿Aún no?',
 'SNYPD, a Vinted alert bot made in Belgium. Not affiliated with Vinted.': 'SNYPD, un bot de alertas de Vinted hecho en Bélgica. No afiliado a Vinted.',
 'Compare': 'Comparativa',
 'Cookie settings': 'Ajustes de cookies',
 'More about Vinted alerts and prices': 'Más sobre alertas y precios de Vinted',
 'Vinted bot': 'Bot de Vinted',
 'Vinted bot UK': 'Vinted bot UK (EN)',
 'Vinted bot USA': 'Vinted bot USA (EN)',
 'Vinted Discord alerts': 'Vinted Discord alerts (EN)',
 'Vinted monitor': 'Vinted monitor (EN)',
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
 'Support': 'Ayuda',
 'Privacy': 'Privacidad (EN)',
 'Terms': 'T&eacute;rminos (EN)',
 'Contact': 'Contacto'}

