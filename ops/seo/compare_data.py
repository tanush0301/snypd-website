"""Comparison data for the Vinted bot comparison pages and the alert-hub table, in six languages.

Every competitor fact comes from that vendor's OWN website or its own app-store listing, read on
COMPARE_CHECKED (evidence, URLs and quotes: C:/Users/Tanus/website/outreach/research-2026-10-10-competitors.md).
EU comparative-advertising rules (Directive 2006/114/EC; Belgian Code of Economic Law VI.17): each
claim objective, verifiable, not misleading. Write "not stated" (never "no") when a site is silent.
Vendor speed claims are never repeated as facts; the pages attribute them. Re-check monthly.
Cells are HTML. Plan prices for SNYPD are plans.py tokens (filled at write time).
ops/ is in .vercelignore: never deploys.
"""
SITE = 'https://www.snypd.store'
LANGS = ('en', 'fr', 'de', 'nl', 'it', 'es')
COMPARE_CHECKED = {'en': '10 October 2026', 'fr': '10 octobre 2026', 'de': '10. Oktober 2026', 'nl': '10 oktober 2026',
                   'it': '10 ottobre 2026', 'es': '10 de octubre de 2026'}
COMPARE_CHECKED_SHORT = {'en': '10 OCT 2026', 'fr': '10 OCT. 2026', 'de': '10. OKT. 2026', 'nl': '10 OKT. 2026',
                         'it': '10 OTT. 2026', 'es': '10 OCT. 2026'}
YES = '<span class="ct-yes">&#10003;</span> '


def L(en, fr, de, nl, it, es):
    return {'en': en, 'fr': fr, 'de': de, 'nl': nl, 'it': it, 'es': es}


def money_range(lo, hi, cur='eur', note=None):
    """'4.90','14.90' -> per-language range; cur eur or gbp; note = {lang: suffix} or None."""
    sym = {'eur': '&euro;', 'gbp': '&pound;'}[cur]
    out = {}
    for l in LANGS:
        a, b = (lo, hi) if l == 'en' else (lo.replace('.', ','), hi.replace('.', ',') if hi else hi)
        if l == 'en':
            s = sym + a + ('&ndash;' + sym + b if hi else '')
        elif l == 'nl':
            s = sym + '&nbsp;' + a + ('&ndash;' + b if hi else '')
        else:
            s = a + ('&ndash;' + b if hi else '') + '&nbsp;' + sym
        out[l] = s + (note[l] if note else '')
    return out


NS = L('Not stated', 'Non précisé', 'Nicht angegeben', 'Niet vermeld', 'Non indicato', 'No indicado')
NOT_SITE = L('Not on its site', 'Absent de son site', 'Nicht auf der Website', 'Niet op de site', 'Non sul sito', 'No figura en su web')
NOT_HOME = L('Not on its homepage', 'Absent de sa page d’accueil', 'Nicht auf der Startseite', 'Niet op de homepage', 'Non in homepage', 'No figura en su portada')
ALERTS = L('Alerts', 'Alertes', 'Benachrichtigungen', 'Meldingen', 'Notifiche', 'Alertas')
ALERTS_AUTOBUY = L('Alerts + autobuy', 'Alertes + achat automatique', 'Benachrichtigungen + Autobuy', 'Meldingen + autobuy',
                   'Notifiche + acquisto automatico', 'Alertas + compra automática')
DISCORD = L('Discord', 'Discord', 'Discord', 'Discord', 'Discord', 'Discord')
WITHDRAW14 = L('14-day withdrawal, minus what you used', 'Rétractation 14 jours, moins l’usage', '14 Tage Widerruf, abzüglich Nutzung',
               '14 dagen herroeping, min gebruik', 'Recesso 14 giorni, meno l’uso', 'Desistimiento 14 días, menos el uso')
NO = L('No', 'Non', 'Nein', 'Nee', 'No', 'No')
DASH = L('&mdash;', '&mdash;', '&mdash;', '&mdash;', '&mdash;', '&mdash;')
FREE = L('Free', 'Gratuit', 'Kostenlos', 'Gratis', 'Gratis', 'Gratis')
# Rows read later than COMPARE_CHECKED carry their own date next to the tool's name.
CHECKED_NOV = L('read 19 Nov 2026', 'lu le 19 nov. 2026', 'gelesen am 19. Nov. 2026', 'gelezen op 19 nov. 2026', 'letto il 19 nov. 2026', 'leído el 19 nov. 2026')
CHECKED_DEC10 = L('read 10 Dec 2026', 'lu le 10 déc. 2026', 'gelesen am 10. Dez. 2026', 'gelezen op 10 dec. 2026', 'letto il 10 dic. 2026', 'leído el 10 dic. 2026')
CHECKED_DEC10.update({'pl': 'sprawdzono 10 grudnia 2026', 'sv': 'läst 10 dec. 2026'})
CHECKED_DEC = L('read 9 Dec 2026', 'lu le 9 déc. 2026', 'gelesen am 9. Dez. 2026', 'gelezen op 9 dec. 2026', 'letto il 9 dic. 2026', 'leído el 9 dic. 2026')

HEAD = {
    'en': ['TOOL', 'WHAT IT DOES', 'PRICE DATA', 'NEEDS YOUR VINTED ACCOUNT', 'ALERTS ARRIVE', 'REFUND', 'PER MONTH', 'FREE OPTION'],
    'fr': ['OUTIL', 'CE QU’IL FAIT', 'DONNÉES DE PRIX', 'BESOIN DE TON COMPTE VINTED', 'ALERTES VIA', 'REMBOURSEMENT', 'PAR MOIS', 'OPTION GRATUITE'],
    'de': ['TOOL', 'WAS ES MACHT', 'PREISDATEN', 'BRAUCHT DEIN VINTED-KONTO', 'BENACHRICHTIGUNG ÜBER', 'ERSTATTUNG', 'PRO MONAT', 'GRATIS-OPTION'],
    'nl': ['TOOL', 'WAT HET DOET', 'PRIJSDATA', 'HEEFT JE VINTED-ACCOUNT NODIG', 'MELDINGEN VIA', 'TERUGBETALING', 'PER MAAND', 'GRATIS OPTIE'],
    'it': ['STRUMENTO', 'COSA FA', 'DATI SUI PREZZI', 'SERVE IL TUO ACCOUNT VINTED', 'NOTIFICHE VIA', 'RIMBORSO', 'AL MESE', 'OPZIONE GRATUITA'],
    'es': ['HERRAMIENTA', 'QUÉ HACE', 'DATOS DE PRECIOS', 'NECESITA TU CUENTA DE VINTED', 'ALERTAS POR', 'REEMBOLSO', 'AL MES', 'OPCIÓN GRATUITA'],
}
US_BADGE = L('US', 'NOUS', 'WIR', 'WIJ', 'NOI', 'NOSOTROS')

# kind: monitor = alerts only; autobuy = also buys; app; script; builtin. 'langs' limits a row to some pages (default: all).
COMPETITORS = [
    {'name': 'SNYPD', 'url': SITE + '/plans', 'us': True, 'cells': [
        L('Alerts + price data', 'Alertes + données de prix', 'Benachrichtigungen + Preisdaten', 'Meldingen + prijsdata', 'Notifiche + dati sui prezzi', 'Alertas + datos de precios'),
        {k: YES + v for k, v in L('Market Report on Pro and Elite', 'Market Report sur Pro et Elite', 'Market Report bei Pro und Elite', 'Market Report bij Pro en Elite',
                                  'Market Report con Pro ed Elite', 'Market Report en Pro y Elite').items()},
        {k: YES + v for k, v in L('Never: email only', 'Jamais : e-mail seulement', 'Nie: nur E-Mail', 'Nooit: alleen e-mail', 'Mai: solo e-mail', 'Nunca: solo e-mail').items()},
        {k: YES + v for k, v in L('Push to phone and computer, and Discord', 'Push sur téléphone et ordinateur, et Discord', 'Push auf Handy und Computer, und Discord', 'Push op telefoon en computer, en Discord',
                                  'Push su telefono e computer, e Discord', 'Push en móvil y ordenador, y Discord').items()},
        {k: YES + v for k, v in L('14 days, full, after use', '14 jours, intégral, même après usage', '14 Tage, voll, auch nach Nutzung', '14 dagen, volledig, ook na gebruik',
                                  '14 giorni, totale, anche dopo l’uso', '14 días, íntegro, aunque lo hayas usado').items()},
        L('@@price:pass@@ once / @@price:solo@@&ndash;@@price:elite@@ a month <small>VAT incl.</small>',
          '@@price:pass@@ en une fois / @@num:solo@@&ndash;@@price:elite@@ par mois <small>TVA incluse</small>',
          '@@price:pass@@ einmalig / @@num:solo@@&ndash;@@price:elite@@ im Monat <small>inkl. MwSt.</small>',
          '@@price:pass@@ eenmalig / @@price:solo@@&ndash;@@num:elite@@ per maand <small>incl. btw</small>',
          '@@price:pass@@ una tantum / @@num:solo@@&ndash;@@price:elite@@ al mese <small>IVA incl.</small>',
          '@@price:pass@@ pago único / @@num:solo@@&ndash;@@price:elite@@ al mes <small>IVA incl.</small>'),
        {k: YES + v for k, v in L('1 search, no time limit, 24/7 for the first @@trial_days@@ days', '1 recherche, sans limite de durée, 24h/24 les @@trial_days@@ premiers jours',
                                  '1 Suche, ohne Zeitlimit, die ersten @@trial_days@@ Tage rund um die Uhr', '1 zoekopdracht, zonder tijdslimiet, de eerste @@trial_days@@ dagen 24/7',
                                  '1 ricerca, senza limiti di tempo, 24 ore su 24 i primi @@trial_days@@ giorni', '1 búsqueda, sin límite de tiempo, 24/7 los primeros @@trial_days@@ días').items()}]},
    # souk.to/en + /en/docs/autobuy ("To use Autobuy, first link your Vinted account from the Souk settings.")
    {'name': 'Souk', 'url': 'https://souk.to/en', 'kind': 'autobuy', 'checked': CHECKED_DEC10, 'cells': [
        ALERTS_AUTOBUY, NOT_SITE,
        L('Yes, to autobuy: you link your Vinted account', 'Oui, pour l’achat auto : tu lies ton compte Vinted', 'Ja, für Autobuy: du verknüpfst dein Vinted-Konto',
          'Ja, voor autobuy: je koppelt je Vinted-account', 'Sì, per l’acquisto automatico: colleghi il tuo account Vinted', 'Sí, para la compra automática: vinculas tu cuenta de Vinted'),
        L('Push', 'Push', 'Push', 'Push', 'Push', 'Push'),
        L('One week', 'Une semaine', 'Eine Woche', 'Eén week', 'Una settimana', 'Una semana'),
        money_range('29', '99'),
        L('&ldquo;Start for free&rdquo;, no details', '« Start for free », sans détail', '&bdquo;Start for free&ldquo;, ohne Details', '&lsquo;Start for free&rsquo;, zonder details',
          '&laquo;Start for free&raquo;, senza dettagli', '&laquo;Start for free&raquo;, sin detalles')]},
    # telvin-bot.com/en/ + /en/vinted-alerts/ + terms (14-day withdrawal lost once the service starts)
    {'name': 'Telvin Bot', 'url': 'https://www.telvin-bot.com/en/', 'kind': 'monitor', 'checked': CHECKED_DEC10, 'cells': [
        L('Alerts; one-click buying on its top plan', 'Alertes ; achat en un clic sur son offre la plus chère', 'Benachrichtigungen; Kauf mit einem Klick im teuersten Tarif',
          'Meldingen; kopen met één klik in het duurste abonnement', 'Notifiche; acquisto con un clic nel piano più caro', 'Alertas; compra con un clic en el plan más caro'),
        NOT_SITE,
        L('No, it says: buying runs on your own computer', 'Non, selon son site : l’achat se fait sur ton ordinateur', 'Nein, laut Website: der Kauf läuft auf deinem Computer',
          'Nee, volgens de site: kopen gebeurt op je eigen computer', 'No, secondo il sito: l’acquisto avviene sul tuo computer', 'No, según su web: la compra se hace en tu ordenador'),
        L('Telegram only', 'Telegram uniquement', 'Nur Telegram', 'Alleen Telegram', 'Solo Telegram', 'Solo Telegram'),
        L('14-day withdrawal, lost once the service starts', 'Rétractation 14 jours, perdue dès le début du service', '14 Tage Widerruf, entfällt ab Nutzungsbeginn',
          '14 dagen herroeping, vervalt zodra de dienst start', 'Recesso 14 giorni, perso all’avvio del servizio', 'Desistimiento 14 días, se pierde al empezar el servicio'),
        money_range('4.90', '24.90'),
        L('1 keyword alert, 100 notifications', '1 alerte mot-clé, 100 notifications', '1 Stichwort-Alarm, 100 Benachrichtigungen', '1 zoekwoordmelding, 100 meldingen',
          '1 avviso per parola chiave, 100 notifiche', '1 alerta por palabra clave, 100 notificaciones')]},
    # v-tools.com (v-tools.eu is an affiliate site, never cite it)
    {'name': 'V-Tools', 'url': 'https://www.v-tools.com/', 'kind': 'autobuy', 'cells': [
        L('Autobuy, multi-account', 'Achat automatique, multi-comptes', 'Autobuy, mehrere Konten', 'Autobuy, meerdere accounts', 'Acquisto automatico, più account', 'Compra automática, varias cuentas'),
        L('Own sales CRM, no market prices listed', 'CRM de ses ventes, pas de prix du marché indiqués', 'Eigenes Verkaufs-CRM, keine Marktpreise angegeben',
          'Eigen verkoop-CRM, geen marktprijzen vermeld', 'CRM delle proprie vendite, nessun prezzo di mercato indicato', 'CRM de ventas propio, sin precios de mercado'),
        L('Yes: you connect your Vinted accounts', 'Oui : tu connectes tes comptes Vinted', 'Ja: du verbindest deine Vinted-Konten', 'Ja: je verbindt je Vinted-accounts',
          'Sì: colleghi i tuoi account Vinted', 'Sí: conectas tus cuentas de Vinted'),
        L('Its own app feed', 'Le flux de son app', 'Feed in der eigenen App', 'Feed in de eigen app', 'Feed nella sua app', 'Feed en su propia app'),
        NOT_HOME, money_range('29.99', '79.99'),
        L('None stated', 'Aucune indiquée', 'Keine angegeben', 'Geen vermeld', 'Nessuna indicata', 'Ninguna indicada')]},
    # crazed.fr: Premium 4,99 and Crazy 9,99 marked "Bientôt disponible"
    {'name': 'Crazed', 'url': 'https://crazed.fr/', 'kind': 'monitor', 'cells': [
        ALERTS, NOT_SITE, NS,
        L('In its platform; push only on a plan marked &ldquo;coming soon&rdquo;', 'Dans sa plateforme ; push seulement sur un plan « bientôt disponible »',
          'Auf der eigenen Plattform; Push nur in einem Tarif &bdquo;demnächst&ldquo;', 'Op het eigen platform; push alleen in een abonnement &lsquo;binnenkort&rsquo;',
          'Sulla sua piattaforma; push solo in un piano &laquo;in arrivo&raquo;', 'En su plataforma; push solo en un plan &laquo;próximamente&raquo;'),
        NOT_HOME,
        L('Free only; paid plans &ldquo;coming soon&rdquo;', 'Gratuit seulement ; plans payants « bientôt disponibles »', 'Nur kostenlos; Bezahltarife &bdquo;demnächst&ldquo;',
          'Alleen gratis; betaalde abonnementen &lsquo;binnenkort&rsquo;', 'Solo gratis; piani a pagamento &laquo;in arrivo&raquo;', 'Solo gratis; planes de pago &laquo;próximamente&raquo;'),
        L('3 alerts, 30 items a day', '3 alertes, 30 articles par jour', '3 Alarme, 30 Artikel pro Tag', '3 meldingen, 30 artikelen per dag', '3 avvisi, 30 articoli al giorno',
          '3 alertas, 30 artículos al día')]},
    # resellreserve.co.uk + /refund-policy + /free-vinted-bot; AutoBuy needs your Vinted token
    {'name': 'Resell Reserve', 'url': 'https://resellreserve.co.uk/', 'kind': 'autobuy', 'checked': CHECKED_DEC10, 'cells': [
        ALERTS_AUTOBUY,
        L('Price guides on Core; AI estimates on the &pound;44.99 plan', 'Guides de prix sur Core ; estimations IA sur le plan à 44,99&nbsp;&pound;', 'Preisguides bei Core; KI-Schätzungen im 44,99-&pound;-Tarif',
          'Prijsgidsen bij Core; AI-schattingen in het abonnement van &pound;&nbsp;44,99', 'Guide ai prezzi con Core; stime IA nel piano da 44,99&nbsp;&pound;', 'Guías de precios en Core; estimaciones con IA en el plan de 44,99&nbsp;&pound;'),
        L('To buy, yes: you connect your Vinted account', 'Pour acheter, oui : tu connectes ton compte Vinted', 'Zum Kaufen ja: du verbindest dein Vinted-Konto',
          'Om te kopen wel: je koppelt je Vinted-account', 'Per acquistare sì: colleghi il tuo account Vinted', 'Para comprar, sí: conectas tu cuenta de Vinted'),
        DISCORD,
        L('Generally non-refundable; Core: conditional first-month guarantee', 'En général non remboursable ; Core : garantie conditionnelle le premier mois',
          'In der Regel keine Erstattung; Core: Garantie im ersten Monat unter Bedingungen', 'In principe geen terugbetaling; Core: voorwaardelijke garantie de eerste maand',
          'In genere non rimborsabile; Core: garanzia condizionata il primo mese', 'Por lo general sin reembolso; Core: garantía condicionada el primer mes'),
        money_range('19.99', '44.99', 'gbp'),
        L('Delayed preview channels in its Discord', 'Salons d’aperçu en différé sur son Discord', 'Verzögerte Vorschau-Kanäle in seinem Discord', 'Vertraagde voorbeeldkanalen in zijn Discord',
          'Canali di anteprima in differita nel suo Discord', 'Canales de vista previa con retraso en su Discord')]},
    # resellersparadise.co.uk/vinted (read 9 Dec 2026): Discord alerts with a buy button; GBP 25 a month, one tier; refund and trial not stated
    {'name': 'Resellers Paradise', 'url': 'https://resellersparadise.co.uk/vinted', 'kind': 'autobuy', 'checked': CHECKED_DEC, 'cells': [
        L('Alerts + one-tap buying', 'Alertes + achat en un geste', 'Benachrichtigungen + Kauf mit einem Tipp', 'Meldingen + kopen met één tik',
          'Notifiche + acquisto con un tocco', 'Alertas + compra con un toque'),
        NS,
        L('To monitor, no, it says; for buying: not stated', 'Pour surveiller, non, selon son site ; pour acheter : non précisé',
          'Zum Überwachen nein, laut Website; zum Kaufen: nicht angegeben', 'Om te volgen niet, volgens de site; om te kopen: niet vermeld',
          'Per monitorare no, secondo il sito; per acquistare: non indicato', 'Para vigilar no, según su web; para comprar: no indicado'),
        DISCORD, NS, money_range('25', None, 'gbp'),
        L('Free live view of part of the UK feed', 'Aperçu gratuit en direct d’une partie du flux britannique', 'Kostenlose Live-Ansicht eines Teils des UK-Feeds',
          'Gratis live weergave van een deel van de Britse feed', 'Vista live gratuita di parte del feed del Regno Unito', 'Vista en directo gratuita de parte del feed del Reino Unido')]},
    # marktalert.nl/pricing (no terms page found)
    {'name': 'MarktAlert', 'url': 'https://marktalert.nl/pricing', 'kind': 'monitor', 'checked': CHECKED_DEC10, 'cells': [
        L('Alerts (also Marktplaats, 2dehands)', 'Alertes (aussi Marktplaats, 2dehands)', 'Benachrichtigungen (auch Marktplaats, 2dehands)', 'Meldingen (ook Marktplaats, 2dehands)',
          'Notifiche (anche Marktplaats, 2dehands)', 'Alertas (también Marktplaats, 2dehands)'),
        NS,
        NS,
        L('Telegram, app push, email, webhooks', 'Telegram, push dans l’app, e-mail, webhooks', 'Telegram, App-Push, E-Mail, Webhooks', 'Telegram, app-push, e-mail, webhooks',
          'Telegram, push nell’app, e-mail, webhook', 'Telegram, push en la app, e-mail, webhooks'),
        NOT_SITE, money_range('3.95', '10.95'),
        L('7-day trial, no card (Starter plan)', 'Essai 7 jours de Starter, sans carte', '7 Tage Test von Starter, ohne Karte', '7 dagen proef van Starter, zonder kaart',
          'Prova di 7 giorni di Starter, senza carta', 'Prueba de 7 días de Starter, sin tarjeta')]},
    # instantalert.me (+ /en/pricing, /en/faq, /en/terms)
    {'name': 'InstantAlert', 'url': 'https://instantalert.me/en/pricing', 'kind': 'app', 'checked': CHECKED_DEC10, 'cells': [
        ALERTS, NS,
        L('No, it says', 'Non, selon son site', 'Nein, laut Website', 'Nee, volgens de site', 'No, secondo il sito', 'No, según su web'),
        L('App push and email', 'Push dans l’app et e-mail', 'App-Push und E-Mail', 'App-push en e-mail', 'Push nell’app ed e-mail', 'Push en la app y e-mail'),
        L('Its pages disagree: 3 days (FAQ), none (terms)', 'Ses pages se contredisent : 3 jours (FAQ), aucun (CGU)', 'Widersprüchlich: 3 Tage (FAQ), keine (AGB)',
          'Tegenstrijdig: 3 dagen (FAQ), geen (voorwaarden)', 'Contraddittorio: 3 giorni (FAQ), nessuno (termini)', 'Contradictorio: 3 días (FAQ), ninguno (términos)'),
        money_range('4.99', '27.99'),
        L('2 alerts, 48 hours each, no card', '2 alertes, 48 heures chacune, sans carte', '2 Alarme, je 48 Stunden, ohne Karte', '2 meldingen, elk 48 uur, zonder kaart',
          '2 avvisi, 48 ore ciascuno, senza carta', '2 alertas, 48 horas cada una, sin tarjeta')]},
    # vinotify.me/pricing/ + /terms/
    {'name': 'Vinotify', 'url': 'https://www.vinotify.me/pricing/', 'kind': 'app', 'checked': CHECKED_DEC10, 'cells': [
        L('Alerts + price-drop alerts', 'Alertes + baisses de prix', 'Benachrichtigungen + Preissenkungen', 'Meldingen + prijsdalingen', 'Notifiche + cali di prezzo', 'Alertas + bajadas de precio'),
        NS, NS,
        L('App and email', 'App et e-mail', 'App und E-Mail', 'App en e-mail', 'App ed e-mail', 'App y e-mail'),
        WITHDRAW14, money_range('3.49', '21.99'),
        L('1 search, expires after 14 days', '1 recherche, expire après 14 jours', '1 Suche, läuft nach 14 Tagen ab',
          '1 zoekopdracht, verloopt na 14 dagen', '1 ricerca, scade dopo 14 giorni', '1 búsqueda, caduca a los 14 días')]},
    # resellvault.co.uk/vintedbotmonitor + /pricing + /faq
    {'name': 'Resell Vault', 'url': 'https://resellvault.co.uk/vintedbotmonitor', 'kind': 'autobuy', 'checked': CHECKED_DEC10, 'cells': [
        ALERTS_AUTOBUY, NS,
        L('To buy, yes: checkout runs on your connected Vinted account', 'Pour acheter, oui : l’achat passe par ton compte Vinted connecté', 'Zum Kaufen ja: der Kauf läuft über dein verbundenes Vinted-Konto',
          'Om te kopen wel: afrekenen loopt via je gekoppelde Vinted-account', 'Per acquistare sì: l’acquisto passa dal tuo account Vinted collegato', 'Para comprar, sí: la compra pasa por tu cuenta de Vinted conectada'),
        DISCORD,
        L('30-day money-back guarantee on Pro, with conditions', 'Garantie 30 jours sur Pro, sous conditions',
          '30-Tage-Geld-zurück-Garantie bei Pro, unter Bedingungen', '30 dagen geld-terug-garantie bij Pro, onder voorwaarden',
          'Garanzia di rimborso 30 giorni su Pro, a condizioni', 'Garantía de devolución de 30 días en Pro, con condiciones'),
        money_range('28', '60', 'gbp', L(' <small>VAT incl.</small>', ' <small>TVA incl.</small>', ' <small>inkl. MwSt.</small>', ' <small>incl. btw</small>', ' <small>IVA incl.</small>', ' <small>IVA incl.</small>')),
        L('Free Discord + delayed UK sample feed', 'Discord gratuit + flux d’exemple UK en différé', 'Kostenloser Discord + verzögerter UK-Beispielfeed',
          'Gratis Discord + vertraagde Britse voorbeeldfeed', 'Discord gratuito + feed di esempio UK in differita', 'Discord gratis + feed de muestra de Reino Unido con retraso')]},
    # vintibot.com (vinti.shop 308s there since Nov 2026; + /policies/refund-policy)
    {'name': 'VINTI', 'url': 'https://vintibot.com', 'kind': 'autobuy', 'checked': CHECKED_DEC10, 'cells': [
        ALERTS_AUTOBUY,
        L('&ldquo;Below market value&rdquo; label, no method stated', 'Étiquette « sous la valeur du marché », sans méthode', 'Label &bdquo;unter Marktwert&ldquo;, Methode nicht angegeben',
          'Label &lsquo;onder marktwaarde&rsquo;, methode niet vermeld', 'Etichetta &laquo;sotto il valore di mercato&raquo;, metodo non indicato', 'Etiqueta &laquo;por debajo del valor de mercado&raquo;, sin método'),
        L('For alerts no, it says; to buy, you link your Vinted account', 'Pour les alertes non, selon son site ; pour acheter, tu lies ton compte Vinted',
          'Für Benachrichtigungen nein, laut Website; zum Kaufen verknüpfst du dein Vinted-Konto', 'Voor meldingen niet, volgens de site; om te kopen koppel je je Vinted-account',
          'Per le notifiche no, secondo il sito; per acquistare colleghi il tuo account Vinted', 'Para las alertas no, según su web; para comprar vinculas tu cuenta de Vinted'),
        L('Its app, push, Discord, Telegram', 'Son app, push, Discord, Telegram', 'Eigene App, Push, Discord, Telegram', 'Eigen app, push, Discord, Telegram',
          'La sua app, push, Discord, Telegram', 'Su app, push, Discord, Telegram'),
        L('No withdrawal refund once activated; 3-month minimum', 'Pas de remboursement après activation ; 3 mois minimum', 'Kein Widerruf nach Aktivierung; mindestens 3 Monate',
          'Geen herroeping na activering; minimaal 3 maanden', 'Nessun recesso dopo l’attivazione; minimo 3 mesi', 'Sin desistimiento tras la activación; mínimo 3 meses'),
        money_range('9.99', '79.99'), NS]},
    # monitorius.fr (+ /tarifs/, /centre-aide/)
    {'name': 'Monitorius', 'url': 'https://monitorius.fr/', 'kind': 'monitor', 'checked': CHECKED_DEC10, 'cells': [
        L('Alerts; purchase help, you confirm', 'Alertes ; aide à l’achat, tu valides', 'Benachrichtigungen; Kaufhilfe, du bestätigst', 'Meldingen; koophulp, jij bevestigt',
          'Notifiche; aiuto all’acquisto, confermi tu', 'Alertas; ayuda para comprar, tú confirmas'),
        NS, NS, DISCORD,
        L('Within 15 days of payment', 'Sous 15 jours après le paiement', 'Innerhalb von 15 Tagen nach Zahlung', 'Binnen 15 dagen na betaling', 'Entro 15 giorni dal pagamento', 'En los 15 días tras el pago'),
        money_range('25', None, note=L(' <small>(&euro;8/week, &euro;180/year)</small>', ' <small>(8&nbsp;&euro;/sem., 180&nbsp;&euro;/an)</small>', ' <small>(8&nbsp;&euro;/Woche, 180&nbsp;&euro;/Jahr)</small>',
                                        ' <small>(&euro;&nbsp;8/week, &euro;&nbsp;180/jaar)</small>', ' <small>(8&nbsp;&euro;/sett., 180&nbsp;&euro;/anno)</small>', ' <small>(8&nbsp;&euro;/sem., 180&nbsp;&euro;/año)</small>')),
        L('7-day trial with a code', 'Essai 7 jours avec un code', '7 Tage Test mit Code', '7 dagen proef met een code', 'Prova di 7 giorni con un codice', 'Prueba de 7 días con un código')]},
    # --- Added 19 Nov 2026: each row read on that day on the vendor's own site ('checked' is shown next to the name,
    # because the page says the other rows were checked on COMPARE_CHECKED). Redrip is a seller tool: not listed.
    # vtdbot.com/uk
    {'name': 'VTD BOT', 'url': 'https://www.vtdbot.com/uk', 'kind': 'monitor', 'checked': CHECKED_NOV, 'cells': [
        L('Alerts + value estimates', 'Alertes + estimations de valeur', 'Benachrichtigungen + Wertschätzungen', 'Meldingen + waardeschattingen',
          'Notifiche + stime di valore', 'Alertas + estimaciones de valor'),
        L('Estimated market value and net margin', 'Valeur de marché estimée et marge nette', 'Geschätzter Marktwert und Nettomarge', 'Geschatte marktwaarde en nettomarge',
          'Valore di mercato stimato e margine netto', 'Valor de mercado estimado y margen neto'),
        L('No: it says it never connects to your Vinted account', 'Non : il indique ne jamais se connecter à ton compte Vinted', 'Nein: laut Anbieter keine Verbindung zu deinem Vinted-Konto',
          'Nee: het zegt nooit met je Vinted-account te verbinden', 'No: dichiara di non collegarsi mai al tuo account Vinted', 'No: indica que nunca se conecta a tu cuenta de Vinted'),
        L('Push, sound or email', 'Push, son ou e-mail', 'Push, Ton oder E-Mail', 'Push, geluid of e-mail', 'Push, suono o e-mail', 'Push, sonido o e-mail'),
        NS, money_range('8', '33', cur='gbp'),
        L('None stated', 'Aucune indiquée', 'Keine angegeben', 'Geen vermeld', 'Nessuna indicata', 'Ninguna indicada')]},
    # pouncio.com
    {'name': 'Pouncio', 'url': 'https://pouncio.com/', 'kind': 'autobuy', 'checked': CHECKED_NOV, 'cells': [
        ALERTS_AUTOBUY,
        L('Says its price index is built from sold listings', 'Indique un indice de prix basé sur des annonces vendues', 'Nennt einen Preisindex aus verkauften Anzeigen',
          'Noemt een prijsindex op basis van verkochte advertenties', 'Dichiara un indice dei prezzi basato su annunci venduti', 'Indica un índice de precios basado en anuncios vendidos'),
        L('Yes: you log in to Vinted and it keeps an encrypted session', 'Oui : tu te connectes à Vinted et il garde une session chiffrée', 'Ja: du meldest dich bei Vinted an, es speichert eine verschlüsselte Sitzung',
          'Ja: je logt in bij Vinted en het bewaart een versleutelde sessie', 'Sì: accedi a Vinted e conserva una sessione cifrata', 'Sí: inicias sesión en Vinted y guarda una sesión cifrada'),
        L('Telegram, Discord, email, app', 'Telegram, Discord, e-mail, app', 'Telegram, Discord, E-Mail, App', 'Telegram, Discord, e-mail, app', 'Telegram, Discord, e-mail, app', 'Telegram, Discord, e-mail, app'),
        L('First month, if no deal with &euro;50+ profit in 30 days', 'Premier mois, si aucune affaire à 50&nbsp;&euro; de marge ou plus en 30 jours', 'Erster Monat, wenn in 30 Tagen kein Deal mit 50&nbsp;&euro;+ Gewinn',
          'Eerste maand, als er in 30 dagen geen deal met &euro;&nbsp;50+ winst is', 'Primo mese, se in 30 giorni nessun affare con 50&nbsp;&euro;+ di margine', 'Primer mes, si en 30 días no hay oferta con 50&nbsp;&euro;+ de beneficio'),
        money_range('49.99', '129.99'),
        L('1 Vinted account, 1 bot, alerts', '1 compte Vinted, 1 bot, alertes', '1 Vinted-Konto, 1 Bot, Benachrichtigungen', '1 Vinted-account, 1 bot, meldingen',
          '1 account Vinted, 1 bot, notifiche', '1 cuenta de Vinted, 1 bot, alertas')]},
    # kops.gg/pricing
    {'name': 'Kops', 'url': 'https://kops.gg/pricing', 'kind': 'autobuy', 'checked': CHECKED_NOV, 'cells': [
        L('Live feed + autobuy', 'Flux en direct + achat automatique', 'Live-Feed + Autobuy', 'Live feed + autobuy', 'Feed in diretta + acquisto automatico', 'Feed en directo + compra automática'),
        L('Resale price estimator', 'Estimateur de prix de revente', 'Schätzer für den Wiederverkaufspreis', 'Schatter voor doorverkoopprijs', 'Stimatore del prezzo di rivendita', 'Estimador de precio de reventa'),
        L('Plans list 0, 10 or 50 Vinted accounts', 'Les offres indiquent 0, 10 ou 50 comptes Vinted', 'Tarife nennen 0, 10 oder 50 Vinted-Konten', 'Abonnementen noemen 0, 10 of 50 Vinted-accounts',
          'I piani indicano 0, 10 o 50 account Vinted', 'Los planes indican 0, 10 o 50 cuentas de Vinted'),
        NS, NS,  # the pricing page covers cancelling, not refunds
        money_range('9.99', '79.99'),
        L('3-day trial on Starter, card required', 'Essai 3 jours sur Starter, carte requise', '3 Tage Test bei Starter, Karte nötig', '3 dagen proef bij Starter, kaart vereist',
          'Prova di 3 giorni con Starter, carta richiesta', 'Prueba de 3 días en Starter, con tarjeta')]},
    # fyndit.app
    {'name': 'Fyndit', 'url': 'https://www.fyndit.app/', 'kind': 'autobuy', 'checked': CHECKED_NOV, 'cells': [
        ALERTS_AUTOBUY,
        L('Average market price and discount per item', 'Prix moyen du marché et remise par article', 'Durchschnittlicher Marktpreis und Rabatt pro Artikel', 'Gemiddelde marktprijs en korting per artikel',
          'Prezzo medio di mercato e sconto per articolo', 'Precio medio de mercado y descuento por artículo'),
        L('Paid plans: 1&ndash;20 connected Vinted accounts', 'Offres payantes : 1 à 20 comptes Vinted connectés', 'Bezahltarife: 1&ndash;20 verbundene Vinted-Konten', 'Betaalde abonnementen: 1&ndash;20 gekoppelde Vinted-accounts',
          'Piani a pagamento: 1&ndash;20 account Vinted collegati', 'Planes de pago: 1&ndash;20 cuentas de Vinted conectadas'),
        DISCORD, NS, money_range('12.90', '79.90'),
        L('1 monitor, Discord alerts, no card', '1 monitor, alertes Discord, sans carte', '1 Monitor, Discord-Alarme, ohne Karte', '1 monitor, Discord-meldingen, zonder kaart',
          '1 monitor, avvisi Discord, senza carta', '1 monitor, alertas en Discord, sin tarjeta')]},
    # bot-vinted.com (tool at app.bot-vinted.com)
    {'name': 'Bot Vinted', 'url': 'https://bot-vinted.com', 'kind': 'monitor', 'checked': CHECKED_DEC10, 'cells': [
        ALERTS, NS, NS,
        L('Push via its home-screen app', 'Push via son app sur l’écran d’accueil', 'Push über die Homescreen-App', 'Push via de app op het beginscherm', 'Push tramite la sua app sulla schermata Home',
          'Push mediante su app en la pantalla de inicio'),
        L('Possible if the service fails, no window stated', 'Possible si le service ne tient pas ses promesses, sans délai indiqué', 'Möglich, wenn der Dienst nicht liefert; keine Frist angegeben',
          'Mogelijk als de dienst tekortschiet; geen termijn vermeld', 'Possibile se il servizio non funziona; nessun termine indicato', 'Posible si el servicio falla; sin plazo indicado'),
        L('Not shown (&ldquo;temporarily unavailable&rdquo;)', 'Non affiché (« momentanément indisponibles »)', 'Nicht angezeigt (&bdquo;vorübergehend nicht verfügbar&ldquo;)',
          'Niet getoond (&lsquo;tijdelijk niet beschikbaar&rsquo;)', 'Non mostrato (&laquo;momentaneamente non disponibili&raquo;)', 'No se muestra (&laquo;temporalmente no disponibles&raquo;)'),
        L('None stated', 'Aucune indiquée', 'Keine angegeben', 'Geen vermeld', 'Nessuna indicata', 'Ninguna indicada')]},
    # copmarket.fr (Belgian operator; luxury radar Japan + Vinted)
    {'name': 'CopMarket', 'url': 'https://copmarket.fr/', 'kind': 'autobuy', 'checked': CHECKED_DEC10, 'cells': [
        L('Luxury radar (Japan + Vinted), autobuy on Pro', 'Radar luxe (Japon + Vinted), achat auto sur Pro', 'Luxus-Radar (Japan + Vinted), Autobuy bei Pro', 'Luxeradar (Japan + Vinted), autobuy bij Pro',
          'Radar del lusso (Giappone + Vinted), acquisto automatico con Pro', 'Radar de lujo (Japón + Vinted), compra automática en Pro'),
        L('Yes: median of recent comparable listings', 'Oui : médiane d’annonces récentes comparables', 'Ja: Median vergleichbarer neuer Anzeigen', 'Ja: mediaan van recente vergelijkbare advertenties',
          'Sì: mediana di annunci recenti simili', 'Sí: mediana de anuncios recientes comparables'),
        L('Radar no; autobuy uses your Vinted session', 'Radar non ; l’achat auto utilise ta session Vinted', 'Radar nein; Autobuy nutzt deine Vinted-Sitzung', 'Radar nee; autobuy gebruikt je Vinted-sessie',
          'Radar no; l’acquisto automatico usa la tua sessione Vinted', 'Radar no; la compra automática usa tu sesión de Vinted'),
        L('Push, Discord, Telegram, email', 'Push, Discord, Telegram, e-mail', 'Push, Discord, Telegram, E-Mail', 'Push, Discord, Telegram, e-mail', 'Push, Discord, Telegram, e-mail', 'Push, Discord, Telegram, e-mail'),
        L('Current period not refunded', 'Période entamée non remboursée', 'Laufender Zeitraum wird nicht erstattet', 'Lopende periode niet terugbetaald', 'Periodo in corso non rimborsato', 'El periodo en curso no se reembolsa'),
        money_range('24.99', '49.99'),
        L('7-day trial, no card', 'Essai 7 jours, sans carte', '7 Tage Test, ohne Karte', '7 dagen proef, zonder kaart', 'Prova di 7 giorni, senza carta', 'Prueba de 7 días, sin tarjeta')]},
    # vintagelab.org/pricing
    {'name': 'VintageLab', 'url': 'https://www.vintagelab.org/pricing', 'kind': 'autobuy', 'checked': CHECKED_DEC10, 'cells': [
        ALERTS_AUTOBUY,
        L('Free price check, method not stated', 'Vérification de prix gratuite, sans méthode', 'Kostenloser Price-Check, Methode nicht angegeben', 'Gratis prijscheck, methode niet vermeld',
          'Controllo prezzi gratuito, metodo non indicato', 'Comprobación de precio gratis, sin método'),
        NS, DISCORD, WITHDRAW14, money_range('19.99', '34.99'),
        L('Preview with 2 brands, community, price check', 'Aperçu avec 2 marques, communauté, vérification de prix', 'Vorschau mit 2 Marken, Community, Price-Check',
          'Voorbeeld met 2 merken, community, prijscheck', 'Anteprima con 2 marchi, community, controllo prezzi', 'Vista previa con 2 marcas, comunidad, comprobación de precio')]},
    # dealfindr.app (+ /prijzen, /functies, /voorwaarden)
    {'name': 'DealFindr', 'url': 'https://dealfindr.app/', 'kind': 'app', 'cells': [
        L('Alerts (Marktplaats + Vinted)', 'Alertes (Marktplaats + Vinted)', 'Benachrichtigungen (Marktplaats + Vinted)', 'Meldingen (Marktplaats + Vinted)', 'Notifiche (Marktplaats + Vinted)', 'Alertas (Marktplaats + Vinted)'),
        L('Market trends and resale estimates', 'Tendances du marché et estimations de revente', 'Markttrends und Wiederverkaufsschätzungen', 'Markttrends en doorverkoopschattingen',
          'Tendenze di mercato e stime di rivendita', 'Tendencias del mercado y estimaciones de reventa'),
        NS,
        L('App push (iOS)', 'Push dans l’app (iOS)', 'App-Push (iOS)', 'App-push (iOS)', 'Push nell’app (iOS)', 'Push en la app (iOS)'),
        L('14-day withdrawal, minus days used', 'Rétractation 14 jours, moins les jours utilisés', '14 Tage Widerruf, abzüglich genutzter Tage', '14 dagen herroeping, min gebruikte dagen',
          'Recesso 14 giorni, meno i giorni usati', 'Desistimiento 14 días, menos los días usados'),
        money_range('4.99', '24.99'),
        L('3 searches, hourly, alerts 30 min late', '3 recherches, toutes les heures, alertes avec 30 min de retard', '3 Suchen, stündlich, Alarme 30 Min. verzögert',
          '3 zoekopdrachten, elk uur, meldingen 30 min later', '3 ricerche, ogni ora, avvisi in ritardo di 30 min', '3 búsquedas, cada hora, alertas con 30 min de retraso')]},
    # github.com/drego85/VintedScanner (GPL-3.0, self-hosted; no hosted product)
    {'name': 'Vinted Scanner', 'url': 'https://github.com/drego85/VintedScanner', 'kind': 'script', 'checked': CHECKED_DEC10, 'cells': [
        L('Open-source script you host yourself', 'Script open source à héberger toi-même', 'Open-Source-Skript zum Selbst-Hosten', 'Opensource-script dat je zelf host',
          'Script open source da ospitare da te', 'Script de código abierto que alojas tú'),
        NS, NO,
        L('Email, Slack, Telegram', 'E-mail, Slack, Telegram', 'E-Mail, Slack, Telegram', 'E-mail, Slack, Telegram', 'E-mail, Slack, Telegram', 'E-mail, Slack, Telegram'),
        DASH, FREE,
        L('Free, you run it', 'Gratuit, tu le fais tourner', 'Kostenlos, du betreibst es', 'Gratis, je draait het zelf', 'Gratis, lo fai girare tu', 'Gratis, lo ejecutas tú')]},
    {'name': L('Vinted saved searches', 'Recherches sauvegardées Vinted', 'Gespeicherte Suchen auf Vinted', 'Opgeslagen zoekopdrachten op Vinted',
               'Ricerche salvate su Vinted', 'Búsquedas guardadas de Vinted'), 'url': None, 'kind': 'builtin', 'cells': [
        L('Built into Vinted', 'Intégré à Vinted', 'In Vinted eingebaut', 'Ingebouwd in Vinted', 'Integrato in Vinted', 'Integrado en Vinted'),
        NO,
        L('Your own account', 'Ton propre compte', 'Dein eigenes Konto', 'Je eigen account', 'Il tuo account', 'Tu propia cuenta'),
        L('&ldquo;+N&rdquo; counter, no alert', 'Compteur « +N », pas d’alerte', 'Zähler &bdquo;+N&ldquo;, kein Alarm', 'Teller &lsquo;+N&rsquo;, geen melding', 'Contatore &laquo;+N&raquo;, nessun avviso',
          'Contador &laquo;+N&raquo;, sin alerta'),
        DASH, FREE,
        L('Yes', 'Oui', 'Ja', 'Ja', 'Sì', 'Sí')]},
]


def name(c, lang):
    n = c['name']
    return n[lang] if isinstance(n, dict) else n


def others_count():
    """Competitors on the page, without SNYPD and Vinted's own saved searches."""
    return sum(1 for c in COMPETITORS if not c.get('us') and c.get('kind') != 'builtin')


# Vinted help centre article 435 "save your searches", per site (read 10 Oct 2026)
HELP435 = {'en': 'https://www.vinted.co.uk/help/435-save-your-searches', 'fr': 'https://www.vinted.fr/help/435', 'de': 'https://www.vinted.de/help/435',
           'nl': 'https://www.vinted.nl/help/435', 'it': 'https://www.vinted.it/help/435', 'es': 'https://www.vinted.es/help/435'}
HELP433 = {'en': 'https://www.vinted.co.uk/help/433', 'fr': 'https://www.vinted.fr/help/433', 'de': 'https://www.vinted.de/help/433',
           'nl': 'https://www.vinted.nl/help/433', 'it': 'https://www.vinted.it/help/433', 'es': 'https://www.vinted.es/help/433'}
# The words of each help page, quoted on the alert pages (verbatim, 10 Oct 2026)
HELP435_QUOTE = {
    'de': 'eine Zahl mit einem Pluszeichen angezeigt. Sie gibt an, wie viele neue Artikel nach deiner letzten Suchanfrage hochgeladen wurden',
    'nl': 'zie je een nummer met een +. Dit plusteken laat zien hoeveel nieuwe artikelen er zijn geüpload sinds de laatste keer dat je de zoekopdracht bekeek',
    'it': 'vedrai un numero con il segno più, che indica quanti nuovi articoli sono stati caricati dall’ultima volta che hai controllato quella ricerca',
    'es': 'verás un número con el signo de “+”; esto indica cuántos artículos nuevos se han subido desde la última vez que realizaste esa búsqueda',
}
HELP435_TITLE = {'de': 'Suchanfragen speichern', 'nl': 'Zoekopdrachten opslaan', 'it': 'Salvare le ricerche', 'es': 'Guardar tus búsquedas'}

# "Every way to get a Vinted alert": (name, what you get, how it reaches you, cost, source url). Facts as in COMPETITORS.
ALERT_WAYS = [
    {'name': L('Vinted saved searches', 'Recherches sauvegardées Vinted', 'Gespeicherte Suchen auf Vinted', 'Opgeslagen zoekopdrachten op Vinted', 'Ricerche salvate su Vinted', 'Búsquedas guardadas de Vinted'),
     'src': HELP435,
     'get': L('A &ldquo;+N&rdquo; count of new items the next time you open the search bar', 'Un compteur « +N » de nouveaux articles à ta prochaine ouverture de la barre de recherche',
              'Ein Zähler &bdquo;+N&ldquo; mit neuen Artikeln, wenn du das Suchfeld wieder öffnest', 'Een teller &lsquo;+N&rsquo; met nieuwe artikelen als je de zoekbalk weer opent',
              'Un contatore &laquo;+N&raquo; dei nuovi articoli quando riapri la barra di ricerca', 'Un contador &laquo;+N&raquo; de artículos nuevos cuando vuelves a abrir la barra de búsqueda'),
     'how': L('Inside the app, no push', 'Dans l’app, sans push', 'In der App, kein Push', 'In de app, geen push', 'Nell’app, nessun push', 'Dentro de la app, sin push'),
     'cost': FREE},
    {'name': L('Following a seller on Vinted', 'Suivre un vendeur sur Vinted', 'Einem Mitglied auf Vinted folgen', 'Een lid volgen op Vinted', 'Seguire un membro su Vinted', 'Seguir a un miembro en Vinted'),
     'src': HELP433,
     'get': L('A notification when that member lists a new item', 'Une notification quand ce membre met un article en ligne', 'Eine Benachrichtigung, wenn dieses Mitglied einen neuen Artikel hochlädt',
              'Een notificatie als dat lid een nieuw artikel plaatst', 'Una notifica quando quel membro carica un nuovo articolo', 'Una notificación cuando ese miembro sube un artículo nuevo'),
     'how': L('Vinted notifications', 'Notifications Vinted', 'Vinted-Benachrichtigungen', 'Vinted-notificaties', 'Notifiche Vinted', 'Notificaciones de Vinted'),
     'cost': FREE},
    {'name': 'InstantAlert', 'checked': CHECKED_DEC10, 'src': 'https://instantalert.me/en/pricing',
     'get': L('New listings for your alerts', 'Les nouvelles annonces de tes alertes', 'Neue Anzeigen für deine Alarme', 'Nieuwe advertenties voor je meldingen', 'Nuovi annunci per i tuoi avvisi', 'Anuncios nuevos para tus alertas'),
     'how': L('Its app (iOS, Android) and email', 'Son app (iOS, Android) et e-mail', 'Eigene App (iOS, Android) und E-Mail', 'Eigen app (iOS, Android) en e-mail', 'La sua app (iOS, Android) ed e-mail', 'Su app (iOS, Android) y e-mail'),
     'cost': money_range('4.99', '27.99', note=L(' / month; 2 alerts free for 48 hours each', ' / mois ; 2 alertes gratuites 48 heures chacune', ' / Monat; 2 Alarme je 48 Stunden gratis', ' / maand; 2 meldingen elk 48 uur gratis',
                                                 ' / mese; 2 avvisi gratis per 48 ore ciascuno', ' / mes; 2 alertas gratis durante 48 horas cada una'))},
    {'name': 'Vinotify', 'checked': CHECKED_DEC10, 'src': 'https://www.vinotify.me/pricing/',
     'get': L('New listings and price drops', 'Nouvelles annonces et baisses de prix', 'Neue Anzeigen und Preissenkungen', 'Nieuwe advertenties en prijsdalingen', 'Nuovi annunci e cali di prezzo', 'Anuncios nuevos y bajadas de precio'),
     'how': L('Its app (iOS, Android) and email', 'Son app (iOS, Android) et e-mail', 'Eigene App (iOS, Android) und E-Mail', 'Eigen app (iOS, Android) en e-mail', 'La sua app (iOS, Android) ed e-mail', 'Su app (iOS, Android) y e-mail'),
     'cost': money_range('3.49', '21.99', note=L(' / month; free: 1 search, expires after 14 days', ' / mois ; gratuit : 1 recherche, expire après 14 jours', ' / Monat; gratis: 1 Suche, läuft nach 14 Tagen ab',
                                                 ' / maand; gratis: 1 zoekopdracht, verloopt na 14 dagen', ' / mese; gratis: 1 ricerca, scade dopo 14 giorni', ' / mes; gratis: 1 búsqueda, caduca a los 14 días'))},
    {'name': 'Clothing Alerts', 'src': 'https://clothing-alerts.com/',
     'get': L('New listings for saved searches', 'Nouvelles annonces de recherches sauvegardées', 'Neue Anzeigen für gespeicherte Suchen', 'Nieuwe advertenties voor opgeslagen zoekopdrachten',
              'Nuovi annunci per le ricerche salvate', 'Anuncios nuevos de búsquedas guardadas'),
     'how': L('Its app (iOS, Android)', 'Son app (iOS, Android)', 'Eigene App (iOS, Android)', 'Eigen app (iOS, Android)', 'La sua app (iOS, Android)', 'Su app (iOS, Android)'),
     'cost': L('Free with ads; paid options, prices not stated', 'Gratuit avec pub ; options payantes, prix non indiqués', 'Gratis mit Werbung; Bezahloptionen ohne Preisangabe',
               'Gratis met advertenties; betaalde opties, prijzen niet vermeld', 'Gratis con pubblicità; opzioni a pagamento, prezzi non indicati', 'Gratis con anuncios; opciones de pago sin precios')},
    {'name': 'Telvin Bot', 'checked': CHECKED_DEC10, 'src': 'https://www.telvin-bot.com/en/',
     'get': L('New listings for keyword alerts', 'Nouvelles annonces pour des alertes mots-clés', 'Neue Anzeigen für Stichwort-Alarme', 'Nieuwe advertenties voor zoekwoordmeldingen',
              'Nuovi annunci per avvisi a parola chiave', 'Anuncios nuevos para alertas por palabra clave'),
     'how': L('Telegram', 'Telegram', 'Telegram', 'Telegram', 'Telegram', 'Telegram'),
     'cost': money_range('4.90', '24.90', note=L(' / month; free: 1 alert, 100 notifications', ' / mois ; gratuit : 1 alerte, 100 notifications', ' / Monat; gratis: 1 Alarm, 100 Benachrichtigungen',
                                                 ' / maand; gratis: 1 melding, 100 notificaties', ' / mese; gratis: 1 avviso, 100 notifiche', ' / mes; gratis: 1 alerta, 100 notificaciones'))},
    {'name': 'Resell Reserve', 'checked': CHECKED_DEC10, 'src': 'https://resellreserve.co.uk/',
     'get': L('Listings in its item channels, plus autobuy', 'Annonces dans ses salons par type d’article, plus achat auto', 'Anzeigen in Kanälen nach Artikeltyp, plus Autobuy',
              'Advertenties in kanalen per artikeltype, plus autobuy', 'Annunci nei canali per tipo di articolo, più acquisto automatico', 'Anuncios en canales por tipo de artículo, más compra automática'),
     'how': DISCORD,
     'cost': money_range('19.99', '44.99', 'gbp', note=L(' / month', ' / mois', ' / Monat', ' / maand', ' / mese', ' / mes'))},
    {'name': 'SNYPD', 'src': SITE + '/plans', 'us': True,
     'get': L('Every new listing for the Vinted search link you paste, all filters kept', 'Chaque nouvelle annonce du lien de recherche Vinted que tu colles, tous filtres gardés',
              'Jede neue Anzeige zu dem Vinted-Suchlink, den du einfügst, mit allen Filtern', 'Elke nieuwe advertentie voor de Vinted-zoeklink die je plakt, met alle filters',
              'Ogni nuovo annuncio del link di ricerca Vinted che incolli, con tutti i filtri', 'Cada anuncio nuevo del enlace de búsqueda de Vinted que pegues, con todos los filtros'),
     'how': L('Push to phone and computer, no app store, and a private Discord thread (paid plans, Hunt Pass, trial)', 'Push sur téléphone et ordinateur, sans store, et un fil Discord privé (abonnement, Pass ou essai en cours)', 'Push auf Handy und Computer, ohne App-Store, und ein privater Discord-Thread (bezahlter Tarif, Hunt Pass, Testphase)', 'Push op telefoon en computer, zonder app store, en een privé Discord-thread (betaald abonnement, Hunt Pass, proefperiode)',
              'Push su telefono e computer, senza app store, e un thread Discord privato (piano a pagamento, pass di 30 giorni, prova)', 'Push en móvil y ordenador, sin tienda de apps, y un hilo privado de Discord (plan de pago, Hunt Pass, prueba)'),
     'cost': L('Free: 1 search, 24/7 for @@trial_days@@ days; paid from @@price:solo@@ / month, or @@price:pass@@ once for @@pass_days@@ days',
               'Gratuit : 1 recherche, 24h/24 pendant @@trial_days@@ jours ; payant dès @@price:solo@@ / mois, ou @@price:pass@@ en une fois pour @@pass_days@@ jours',
               'Gratis: 1 Suche, @@trial_days@@ Tage rund um die Uhr; bezahlt ab @@price:solo@@ / Monat oder @@price:pass@@ einmalig für @@pass_days@@ Tage',
               'Gratis: 1 zoekopdracht, @@trial_days@@ dagen 24/7; betaald vanaf @@price:solo@@ / maand of @@price:pass@@ eenmalig voor @@pass_days@@ dagen',
               'Gratis: 1 ricerca, 24 ore su 24 per @@trial_days@@ giorni; a pagamento da @@price:solo@@ / mese o @@price:pass@@ una tantum per @@pass_days@@ giorni',
               'Gratis: 1 búsqueda, 24/7 durante @@trial_days@@ días; de pago desde @@price:solo@@ / mes o @@price:pass@@ en un único pago por @@pass_days@@ días')},
]
ALERT_WAYS_HEAD = {
    'en': ['WAY', 'WHAT YOU GET', 'HOW IT REACHES YOU', 'COST', 'SOURCE'],
    'fr': ['MOYEN', 'CE QUE TU REÇOIS', 'COMMENT ÇA T’ARRIVE', 'PRIX', 'SOURCE'],
    'de': ['WEG', 'WAS DU BEKOMMST', 'WIE ES DICH ERREICHT', 'KOSTEN', 'QUELLE'],
    'nl': ['MANIER', 'WAT JE KRIJGT', 'HOE HET JE BEREIKT', 'KOSTEN', 'BRON'],
    'it': ['MODO', 'COSA RICEVI', 'COME TI ARRIVA', 'COSTO', 'FONTE'],
    'es': ['FORMA', 'QUÉ RECIBES', 'CÓMO TE LLEGA', 'COSTE', 'FUENTE'],
}
SOURCE_WORD = L('own site', 'son site', 'eigene Website', 'eigen site', 'sito ufficiale', 'web oficial')
VINTED_HELP_WORD = L('Vinted help', 'aide Vinted', 'Vinted-Hilfe', 'Vinted-hulp', 'aiuto Vinted', 'ayuda de Vinted')
