"""French app text: whole English on-screen text -> French. Tu-form, like the French SEO pages.

Keys must be the text exactly as it appears on screen (whitespace collapsed). Find missing ones
with ?i18n_collect=1 (see gen_i18n.py). French typography: no-break space (NB) before
? ! : ; and inside guillemets. Never: "instantane", "temps reel", "le plus rapide", "sur",
"autorise par Vinted" (fact-sheet rules apply here too).
Scope 9 Oct 2026 (phase 1): sign-up/login/reset, cookie banner, dashboard main screen, first-hunt
wizard, hunt sheet + link errors, alerts step, feed basics. Phase 2 (History, Market Insights,
XP/ranks, claim sheets, profile details) is not here yet and stays English.
"""

NB = ' '

FR = {
    # ---------------------------------------------------------------- auth pages (auth.js + template)
    'Sign up free - SNYPD Vinted Monitor': 'Inscription gratuite - SNYPD, monitor Vinted',
    'Log in to SNYPD': 'Connexion à SNYPD',
    'Reset your password - SNYPD': 'Réinitialiser ton mot de passe - SNYPD',
    'Set a new password - SNYPD': 'Nouveau mot de passe - SNYPD',
    'Reset link expired - SNYPD': 'Lien expiré - SNYPD',
    '← BACK TO SITE': '← RETOUR AU SITE',
    'Create your free account': 'Crée ton compte gratuit',
    'Free plan, no card.': 'Plan gratuit, sans carte.',
    'Start watching in a minute': 'Commence ta veille en une minute',
    'Your first search runs 24/7 with alerts for 3 days. No card.': 'Ta première recherche tourne 24h/24 avec alertes pendant 3 jours. Sans carte.',
    'SELECTED OFFER': 'OFFRE CHOISIE',
    '€3.99 once · 30 days · no automatic renewal': '3,99' + NB + '€ en une fois · 30 jours · sans renouvellement automatique',
    '€5.99/month · renews monthly until you cancel': '5,99' + NB + '€/mois · renouvelé chaque mois jusqu’à résiliation',
    '€14.99/month · renews monthly until you cancel': '14,99' + NB + '€/mois · renouvelé chaque mois jusqu’à résiliation',
    '€24.99/month · renews monthly until you cancel': '24,99' + NB + '€/mois · renouvelé chaque mois jusqu’à résiliation',
    '€34.99/month · renews monthly until you cancel': '34,99' + NB + '€/mois · renouvelé chaque mois jusqu’à résiliation',
    'Account first, then your hunt and secure checkout. Creating your account does not take a payment.':
        'D’abord le compte, puis ta recherche et le paiement sécurisé. La création du compte n’entraîne aucun paiement.',
    'Switch to Solo for €5.99/month, or buy another €3.99 Pass after this one expires. Until then, your current Pass keeps running.':
        'Passe à Solo pour 5,99' + NB + '€/mois, ou achète un autre Pass à 3,99' + NB + '€ après son expiration. D’ici là, ton Pass actuel reste actif.',
    'See options': 'Voir les options',
    'Hunt Pass: €3.99 once for 30 days, with no automatic renewal. Paid access starts when your payment is activated.':
        'Pass 30 jours' + NB + ': 3,99' + NB + '€ en une fois pour 30 jours, sans renouvellement automatique. L’accès payant commence à l’activation de ton paiement.',
    'Solo: €5.99/month, renewed monthly until you cancel. Paid access starts when your payment is activated.':
        'Solo' + NB + ': 5,99' + NB + '€/mois, renouvelé chaque mois jusqu’à résiliation. L’accès payant commence à l’activation de ton paiement.',
    'all 100 founding spots claimed': 'les 100 places fondateur sont prises',
    'You picked': 'Tu as choisi',
    '. You start on Free; upgrade in one click from the dashboard.': '. Tu commences en Free' + NB + '; passe au plan payant en un clic depuis le tableau de bord.',
    'Reset your password': 'Réinitialise ton mot de passe',
    "Enter your account email. We'll send a link to set a new password.": 'Saisis l’e-mail de ton compte. On t’envoie un lien pour choisir un nouveau mot de passe.',
    'Check your inbox': 'Regarde ta boîte mail',
    'If an account exists for': 'Si un compte existe pour',
    ", we've sent a password reset link.": ', on vient d’envoyer un lien de réinitialisation.',
    'ACCOUNT CREATED · 1 STEP LEFT': 'COMPTE CRÉÉ · ENCORE 1 ÉTAPE',
    'Check your email': 'Regarde tes e-mails',
    'We sent a confirmation link to': 'On a envoyé un lien de confirmation à',
    '. Open it to finish, then set up your first hunt.': '. Ouvre-le pour terminer, puis crée ta première recherche.',
    '✓ SAVED': '✓ ENREGISTRÉ',
    'Password updated': 'Mot de passe modifié',
    "You're signed in with your new password.": 'Tu es connecté avec ton nouveau mot de passe.',
    'This reset link has expired': 'Ce lien a expiré',
    'Reset links work once and expire after a while. Send yourself a new one.': 'Les liens de réinitialisation ne servent qu’une fois et expirent au bout d’un moment. Envoie-toi un nouveau lien.',
    'SEND A NEW LINK': 'ENVOYER UN NOUVEAU LIEN',
    'You opened this inside Instagram or another app. Google sign-in does not work here, so use your email below. Prefer Google? Tap the':
        'Tu as ouvert cette page dans Instagram ou une autre app. La connexion Google n’y fonctionne pas, utilise donc ton e-mail ci-dessous. Tu préfères Google' + NB + '? Touche le menu',
    'menu at the top and open this page in your browser.': 'en haut et ouvre cette page dans ton navigateur.',
    'CONTINUE WITH GOOGLE': 'CONTINUER AVEC GOOGLE',
    'OR': 'OU',
    'EMAIL': 'E-MAIL',
    'PASSWORD': 'MOT DE PASSE',
    'NEW PASSWORD': 'NOUVEAU MOT DE PASSE',
    'CONFIRM PASSWORD': 'CONFIRME LE MOT DE PASSE',
    'Forgot password?': 'Mot de passe oublié' + NB + '?',
    'At least 6 characters': 'Au moins 6 caractères',
    'Show password': 'Afficher le mot de passe',
    'Hide password': 'Masquer le mot de passe',
    'SHOW': 'AFFICHER',
    'HIDE': 'MASQUER',
    'Checking Vinted': 'V\u00e9rification sur Vinted',
    'First check done': 'Premi\u00e8re v\u00e9rification termin\u00e9e',
    'The first check can take about a minute.': 'La premi\u00e8re v\u00e9rification peut prendre environ une minute.',
    'Your searches now start in seconds': 'Tes recherches d\u00e9marrent maintenant en quelques secondes',
    'Save or change a search and we start checking Vinted for it within seconds. Before, it often took about a minute.': 'Enregistre ou modifie une recherche\u00a0: on commence \u00e0 v\u00e9rifier Vinted en quelques secondes. Avant, il fallait souvent environ une minute.',
    'On paid plans, searches now start in seconds': 'Avec un abonnement payant, les recherches d\u00e9marrent maintenant en quelques secondes',
    'On every paid plan, we start checking Vinted within seconds after you save or change a search. On Free it can take about a minute.': 'Avec chaque abonnement payant, on commence \u00e0 v\u00e9rifier Vinted quelques secondes apr\u00e8s l\u2019enregistrement ou la modification d\u2019une recherche. Avec Free, cela peut prendre environ une minute.',
    'See the plans': 'Voir les abonnements',
    '50% off your first month with FAST50, until 5 January': '-50\u00a0% sur ton premier mois avec FAST50, jusqu\u2019au 5 janvier',
    'Vinted is not letting us check these sites right now. Your searches are saved and we keep trying; they start by themselves:':
        'Vinted ne nous laisse pas vérifier ces sites pour le moment. Tes recherches sont enregistrées et on continue d’essayer' + NB + '; elles démarreront toutes seules' + NB + ':',
    'Email me product updates, Vinted tips and occasional offers.': 'Envoie-moi par e-mail les nouveautés du produit, des astuces Vinted et des offres ponctuelles.',
    # "How did you find SNYPD?" on /signup (27 Oct 2026); brand names (ChatGPT, Claude, TikTok...) stay as they are.
    'HOW DID YOU FIND SNYPD?': 'COMMENT AS-TU CONNU SNYPD' + NB + '?',
    '(optional)': '(facultatif)',
    'Choose one': 'Choisis une réponse',
    'Another AI assistant': 'Un autre assistant IA',
    'Google search': 'Recherche Google',
    'A friend': 'Un ami',
    'Somewhere else': 'Ailleurs',
    'LOG IN': 'SE CONNECTER',
    'LOGGING IN…': 'CONNEXION…',
    'CREATE ACCOUNT': 'CRÉER MON COMPTE',
    'CREATING ACCOUNT…': 'CRÉATION DU COMPTE…',
    'SEND RESET LINK': 'ENVOYER LE LIEN',
    'SENDING…': 'ENVOI…',
    'SAVE PASSWORD': 'ENREGISTRER LE MOT DE PASSE',
    'SAVING…': 'ENREGISTREMENT…',
    'RESEND EMAIL': 'RENVOYER L’E-MAIL',
    'RESEND LINK': 'RENVOYER LE LIEN',
    'Still working. Your connection looks slow; keep this tab open.': 'Toujours en cours. Ta connexion semble lente' + NB + '; garde cet onglet ouvert.',
    'By creating an account you agree to the': 'En créant un compte, tu acceptes les',
    'Terms': 'Conditions',
    'and': 'et la',
    'Privacy Policy': 'Politique de confidentialité',
    'Nothing yet? Check spam or Promotions. It can take a minute.': 'Toujours rien' + NB + '? Regarde dans les spams ou Promotions. Ça peut prendre une minute.',
    'No account?': 'Pas de compte' + NB + '?',
    'Create one free': 'Crées-en un gratuitement',
    'Already have an account?': 'Déjà un compte' + NB + '?',
    'Log in': 'Se connecter',
    '← Back to log in': '← Retour à la connexion',
    'Wrong email?': 'Mauvais e-mail' + NB + '?',
    'Start again': 'Recommencer',
    'Never asks for your Vinted password - never logs into your account - only reads public listings.':
        'Ne demande jamais ton mot de passe Vinted - ne se connecte jamais à ton compte - lit uniquement les annonces publiques.',
    'EXAMPLE MATCHES': 'EXEMPLES D’ANNONCES TROUVÉES',
    'EXAMPLE MATCH': 'EXEMPLE',
    'DASHBOARD LAYOUT · SAMPLE LISTINGS': 'TABLEAU DE BORD · ANNONCES D’EXEMPLE',
    'What a match looks like.': 'À quoi ressemble une annonce trouvée.',
    # validation + banners
    'Enter your email.': 'Saisis ton e-mail.',
    'Enter a full email, like name@example.com.': 'Saisis un e-mail complet, comme nom@exemple.com.',
    'Enter your password.': 'Saisis ton mot de passe.',
    'Choose a password (at least 6 characters).': 'Choisis un mot de passe (au moins 6 caractères).',
    'At least 6 characters.': 'Au moins 6 caractères.',
    "Passwords don't match.": 'Les mots de passe ne correspondent pas.',
    "Couldn't reach SNYPD. Check your connection and try again.": 'Impossible de joindre SNYPD. Vérifie ta connexion et réessaie.',
    'Too many attempts in a short time. Wait a minute, then try again.': 'Trop de tentatives en peu de temps. Attends une minute, puis réessaie.',
    "That email and password don't match. Check both, or reset your password.": 'Cet e-mail et ce mot de passe ne correspondent pas. Vérifie les deux, ou réinitialise ton mot de passe.',
    'Reset password': 'Réinitialiser le mot de passe',
    'Resend confirmation email': 'Renvoyer l’e-mail de confirmation',
    'Your session expired. Log in to get back to your hunts.': 'Ta session a expiré. Connecte-toi pour retrouver tes recherches.',
    'That email link has expired or was already used. Log in below, and if your email still needs confirming we will offer a new link.':
        'Ce lien a expiré ou a déjà servi. Connecte-toi ci-dessous' + NB + '; si ton e-mail doit encore être confirmé, on te proposera un nouveau lien.',
    'Signed in. Opening your dashboard…': 'Connecté. Ouverture de ton tableau de bord…',
    'This email already has an account. Taking you to log in…': 'Cet e-mail a déjà un compte. On t’emmène vers la connexion…',
    'Go now': 'Y aller',
    'Sent again. It can take a minute to arrive.': 'Renvoyé. Il peut mettre une minute à arriver.',
    'Something went wrong. Try again.': 'Un problème est survenu. Réessaie.',

    # ---------------------------------------------------------------- cookie banner (consent.js)
    'Cookies.': 'Cookies.',
    'SNYPD only stores what it needs to keep you signed in. With your OK we also use Google Analytics to see how the site is used, and the Whop pixel and Meta Pixel to measure sign-ups from ads and partner links.':
        'SNYPD n’enregistre que ce qu’il faut pour te garder connecté. Avec ton accord, on utilise aussi Google Analytics pour voir comment le site est utilisé, ainsi que le pixel Whop et le pixel Meta pour mesurer les inscriptions venues des pubs et des liens partenaires.',
    'We only store what keeps you signed in. With your OK we also measure visits and sign-ups (Google, Whop, Meta).':
        'On n’enregistre que ce qu’il faut pour te garder connecté. Avec ton accord, on mesure aussi les visites et les inscriptions (Google, Whop, Meta).',
    'Cookie policy': 'Politique cookies',
    'REJECT ALL': 'TOUT REFUSER',
    'ACCEPT ALL': 'TOUT ACCEPTER',
    'SETTINGS': 'RÉGLAGES',
    'SAVE CHOICES': 'ENREGISTRER MES CHOIX',
    'Cookie choices': 'Choix des cookies',
    'Cookie settings': 'Paramètres des cookies',
    'Full list of cookies': 'Liste complète des cookies',
    'Choose what SNYPD may store on this device. You can change it any time on the cookie policy page or with the "Cookie settings" link in the homepage footer.':
        'Choisis ce que SNYPD peut enregistrer sur cet appareil. Tu peux changer d’avis à tout moment sur la page cookies ou avec le lien «' + NB + 'Paramètres des cookies' + NB + '» en bas de la page d’accueil.',
    'NECESSARY': 'NÉCESSAIRES',
    'ANALYTICS': 'MESURE D’AUDIENCE',
    'MARKETING': 'MARKETING',
    'Keeps you signed in, remembers the plan you picked before checkout and your dashboard settings. The site cannot work without these, so they are always on.':
        'Te gardent connecté, retiennent le plan choisi avant le paiement et les réglages de ton tableau de bord. Le site ne peut pas fonctionner sans eux, ils sont donc toujours actifs.',
    'Google Analytics 4: which pages are visited and how people find SNYPD. Google receives your IP address and browser details.':
        'Google Analytics 4' + NB + ': les pages visitées et la façon dont on trouve SNYPD. Google reçoit ton adresse IP et les infos de ton navigateur.',
    'Whop pixel and Meta Pixel: measure sign-ups that came from ads (including Facebook and Instagram ads) and partner links. Meta receives your IP address, browser details and the SNYPD pages you visit. Also remembers the partner code in a partner link you arrived through.':
        'Pixel Whop et pixel Meta' + NB + ': mesurent les inscriptions venues des pubs (y compris Facebook et Instagram) et des liens partenaires. Meta reçoit ton adresse IP, les infos de ton navigateur et les pages SNYPD que tu visites. Retient aussi le code partenaire du lien par lequel tu es arrivé.',

    # ---------------------------------------------------------------- dashboard: top bar, status, plan
    'SNYPD Dashboard': 'Tableau de bord SNYPD',
    'Feed': 'Flux',
    'History': 'Historique',
    'Market Insights': 'Market Insights',
    'Open profile': 'Ouvrir le profil',
    'Profile': 'Profil',
    'Idle': 'Inactif',
    'Running': 'En cours',
    'Stopped': 'Arrêté',
    'Not watching': 'Hors surveillance',
    'SNYPD offline': 'SNYPD hors ligne',
    'Status: Idle': 'Statut' + NB + ': inactif',
    'Status: idle': 'Statut' + NB + ': inactif',
    'Status: running': 'Statut' + NB + ': en cours',
    'Status: stopped': 'Statut' + NB + ': arrêté',
    'Status: activation needed': 'Statut' + NB + ': activation requise',
    'Last check: —': 'Dernière vérification' + NB + ': —',
    'Plan: —': 'Plan' + NB + ': —',
    'Plan: NOT ACTIVE': 'Plan' + NB + ': NON ACTIF',
    'Founding member': 'Membre fondateur',
    'Language': 'Langue',
    'Email': 'E-mail',
    'Joined': 'Inscription',
    'Plan': 'Plan',
    'Sign out': 'Se déconnecter',
    'Account settings': 'Paramètres du compte',
    'Support': 'Support',
    'Notifications': 'Notifications',
    'Push alerts': 'Alertes push',
    'Sold': 'Vendu',
    'Quiet hours': 'Heures calmes',
    # Discord alerts row in Profile (11 Nov 2026, outreach/47)
    'Discord alerts': 'Alertes Discord',
    'Connect Discord': 'Connecter Discord',
    'On this iPhone': 'Sur cet iPhone',
    'Tell others what you think of SNYPD:': 'Dis aux autres ce que tu penses de SNYPD' + NB + ':',
    'write a review on Trustpilot': 'laisse un avis sur Trustpilot',
    'In Discord': 'Dans Discord',
    'Add SNYPD to your Home Screen, then allow notifications. About a minute, three drawn steps.': 'Ajoute SNYPD à ton écran d’accueil, puis autorise les notifications. Environ une minute, trois étapes illustrées.',
    'A private thread with your finds. No Home Screen step: join the SNYPD Discord, then type a 6-character code.': 'Un fil privé avec tes trouvailles. Sans passer par l’écran d’accueil' + NB + ': rejoins le Discord SNYPD, puis tape un code de 6 caractères.',
    'Get your finds in a private thread in the SNYPD Discord. Works on Android, iPhone and PC.':
        'Reçois tes trouvailles dans un fil privé du Discord SNYPD. Marche sur Android, iPhone et PC.',
    # Discord row in the first-hunt wizard's alerts step (16 Nov 2026)
    'In a private thread in the SNYPD Discord. No Home Screen step on iPhone.':
        'Dans un fil privé du Discord SNYPD. Sans passer par l’écran d’accueil sur iPhone.',
    'Not available on this device': 'Indisponible sur cet appareil',
    'Yes': 'Oui',
    'No': 'Non',
    # activation panel (account without a plan)
    'Unlock Your Arsenal': 'Débloque ton arsenal',
    'Your SNYPD account is ready. Start the free plan to save your first Vinted search.': 'Ton compte SNYPD est prêt. Active le plan gratuit pour enregistrer ta première recherche Vinted.',
    'Activate Free Plan': 'Activer le plan Free',
    'View Plans': 'Voir les plans',
    'View plans': 'Voir les plans',
    'See plans': 'Voir les plans',
    'Use the same email as your SNYPD account.': 'Utilise le même e-mail que ton compte SNYPD.',
    # feed panel
    'Pull to refresh': 'Tire pour actualiser',
    'Refreshing': 'Actualisation',
    'Start Sniping': 'Démarrer',
    'Running…': 'En cours…',
    'Stop': 'Arrêter',
    'Enable alerts': 'Activer les alertes',
    'Saved vs median': 'Économisé vs médiane',
    'Saved vs median: —': 'Économisé vs médiane' + NB + ': —',
    'Realised profit': 'Bénéfice réalisé',
    'Realised profit: —': 'Bénéfice réalisé' + NB + ': —',
    'Hunts running': 'Recherches actives',
    'Holding': 'En stock',
    "Paid plans hunt while you're away": 'Les plans payants cherchent même quand tu n’es pas là',
    'Free only checks while this tab is open. Paid plans keep hunting 24/7, tab closed or not.': 'Free ne vérifie que lorsque cet onglet est ouvert. Les plans payants cherchent 24h/24, onglet ouvert ou fermé.',
    'Your hunt keeps running with this tab closed until then. After that, Free only checks while this tab is open; paid plans keep hunting 24/7.':
        'D’ici là, ta recherche continue même onglet fermé. Ensuite, Free ne vérifie que lorsque cet onglet est ouvert' + NB + '; les plans payants cherchent 24h/24.',
    "⚠ Can't reach Vinted right now": '⚠ Vinted est injoignable pour le moment',
    "Your hunts are still saved. We'll pick up automatically - nothing found in the meantime is lost, it just isn't shown yet.":
        'Tes recherches sont toujours enregistrées. On reprend automatiquement - rien de ce qui est trouvé entre-temps n’est perdu, ce n’est juste pas encore affiché.',
    "✕ SNYPD offline": '✕ SNYPD hors ligne',
    "We can't reach SNYPD's own servers, so nothing is being checked right now. Your hunts and history are safe - this is on our side, not yours.":
        'On n’arrive pas à joindre les serveurs de SNYPD, donc rien n’est vérifié pour le moment. Tes recherches et ton historique sont en sécurité - le problème vient de chez nous, pas de toi.',
    'No successful sync yet this session': 'Aucune synchro réussie pour l’instant',
    'Retry': 'Réessayer',
    'Try again': 'Réessayer',
    'This is taking longer than usual.': 'C’est plus long que d’habitude.',
    '✕ No connection': '✕ Pas de connexion',
    "We can't load your finds right now. Check your connection. We keep trying.": 'Impossible de charger tes trouvailles pour l’instant. Vérifie ta connexion. On continue d’essayer.',
    'Tapping': 'Appuyer sur',
    'Claim': 'J’ai acheté',
    'Stock tab': 'Onglet Stock',
    'Show': 'Afficher',
    'Could not load Stock. Reload the page.': 'Impossible de charger le Stock. Recharge la page.',
    'marks an item as bought and tracks it in your': 'marque un article comme acheté et le suit dans ton onglet',
    'tab, where you can later mark it sold, mark it still listed, or remove it if you claimed it by mistake.':
        '— tu pourras ensuite le marquer vendu, toujours en vente, ou le retirer si tu l’as marqué par erreur.',
    'Got it': 'Compris',
    'No results yet. Press “Start Sniping Now”.': 'Aucun résultat pour l’instant. Appuie sur «' + NB + 'Démarrer' + NB + '».',
    'No results yet. Sniping is running…': 'Aucun résultat pour l’instant. La recherche tourne…',
    'Already on Vinted for your search': 'Déjà sur Vinted pour ta recherche',
    'Older listings, shown so you can see what your search finds. New listings appear here as soon as they are posted. Only new ones send an alert.':
        'Des annonces plus anciennes, pour te montrer ce que trouve ta recherche. Les nouvelles annonces apparaissent ici dès leur mise en ligne. Seules les nouvelles déclenchent une alerte.',
    # overnight list (morning summary tap, 29 Nov 2026)
    'Found during your quiet hours': 'Trouvé pendant tes heures calmes',
    'Hide': 'Masquer',
    'The best finds from last night. Some may already be sold.': 'Les meilleures trouvailles de la nuit. Certaines sont peut-être déjà vendues.',
    "Last night's finds are no longer listed here. New finds appear below as they are posted.":
        'Les trouvailles de la nuit ne sont plus affichées ici. Les nouvelles annonces apparaissent ci-dessous dès leur mise en ligne.',
    # alert list (tap on a push for 2+ finds, 19 Dec 2026)
    'From this alert': 'Dans cette alerte',
    'The finds from the alert you tapped. Some may already be sold.': 'Les trouvailles de l’alerte que tu as touchée. Certaines sont peut-être déjà vendues.',
    'The finds from this alert are no longer listed here. New finds appear below as they are posted.':
        'Les trouvailles de cette alerte ne sont plus affichées ici. Les nouvelles annonces apparaissent ci-dessous dès leur mise en ligne.',
    'A hunt is one saved Vinted search. SNYPD checks it about every 30 seconds to a minute and every new match lands here, newest first.':
        'Une recherche SNYPD, c’est une recherche Vinted enregistrée. SNYPD la vérifie environ toutes les 30 secondes à une minute et chaque nouvelle annonce arrive ici, la plus récente en premier.',
    'Add your first hunt': 'Ajoute ta première recherche',
    'No hunts yet': 'Aucune recherche pour l’instant',
    'No hunts yet. Add one below.': 'Aucune recherche pour l’instant. Ajoutes-en une ci-dessous.',
    '1 new match': '1 nouvelle annonce',
    # feed cards
    'Promoted': 'Sponsorisé',
    'New': 'Nouveau',
    'Drop': 'Baisse',
    'Gone - may have sold': 'Disparu - peut-être vendu',
    'Gone · may have sold': 'Disparu · peut-être vendu',
    'Price unavailable': 'Prix indisponible',
    'View listing': 'Voir l’annonce',
    'Check price': 'Vérifier le prix',
    'Open on Vinted': 'Ouvrir sur Vinted',
    'OPEN ON VINTED': 'OUVRIR SUR VINTED',
    '✓ Claimed': '✓ Acheté',
    'Claimed': 'Acheté',
    'Uploaded on Vinted': 'Publié sur Vinted',
    'First seen by SNYPD': 'Repéré par SNYPD',

    # ---------------------------------------------------------------- hunt sheet (Filters)
    'Filters ·': 'Filtres ·',
    'Your hunts': 'Tes recherches',
    '+ New hunt — brand, size, price cap': '+ Nouvelle recherche — marque, taille, prix max',
    'Set your filters on Vinted in a browser (brand, size, price), copy the address bar and paste it below.':
        'Règle tes filtres sur Vinted dans un navigateur (marque, taille, prix), copie la barre d’adresse et colle-la ci-dessous.',
    'On a phone, the quick search is easiest. To paste a link instead: open Vinted in your browser (not the app), search and set filters, then copy the address bar.':
        'Sur téléphone, la recherche rapide est le plus simple. Pour coller un lien à la place' + NB + ': ouvre Vinted dans ton navigateur (pas l’app), lance ta recherche avec tes filtres, puis copie la barre d’adresse.',
    'Quick search: what are you looking for?': 'Recherche rapide' + NB + ': que cherches-tu' + NB + '?',
    'Which Vinted country': 'Quel pays Vinted',
    'Max price': 'Prix max',
    'Maximum price (optional)': 'Prix maximum (facultatif)',
    'Name — e.g. Ralph Lauren shirts': 'Nom — ex. chemises Ralph Lauren',
    'or paste a Vinted search link': 'ou colle un lien de recherche Vinted',
    'Paste /catalog?... link': 'Colle le lien /catalog?...',
    'Minimum price': 'Prix minimum',
    'Save search': 'Enregistrer la recherche',
    'Done': 'Terminé',
    'PAUSE': 'PAUSE',
    'PAUSED': 'EN PAUSE',
    'LIVE': 'ACTIVE',
    'ACTIVATE': 'ACTIVER',
    'DELETE': 'SUPPRIMER',
    'TITLE MATCH ONLY': 'TITRE UNIQUEMENT',
    'SHOW ALL VINTED RESULTS': 'TOUS LES RÉSULTATS VINTED',
    'Showing everything Vinted returns, including listings that only mention your words in the description.':
        'Affiche tout ce que Vinted renvoie, y compris les annonces qui ne citent tes mots que dans la description.',
    'Showing listings with every word of your search in the title or brand. Vinted also returns listings that only mention it in the description.':
        'Affiche les annonces qui ont tous les mots de ta recherche dans le titre ou la marque. Vinted renvoie aussi des annonces qui ne les citent que dans la description.',
    "You're using all your active searches. Pause one, or upgrade for more.": 'Tu utilises toutes tes recherches actives. Mets-en une en pause, ou passe à un plan supérieur pour en avoir plus.',
    'Delete this hunt?': 'Supprimer cette recherche' + NB + '?',
    'Vinted search': 'Recherche Vinted',
    'This link sets its own minimum price, so yours is kept as-is.': 'Ce lien fixe déjà son propre prix minimum, il est donc gardé tel quel.',
    'No minimum set. Most Vinted items under about EUR30 are fast fashion, not resale stock.': 'Aucun minimum. La plupart des articles Vinted à moins d’environ 30 EUR sont de la fast fashion, pas du stock à revendre.',
    # link errors (what the dashboard says about a pasted link)
    'SNYPD needs a normal https Vinted link. Copy it again from the address bar.': 'SNYPD a besoin d’un lien Vinted https normal. Copie-le à nouveau depuis la barre d’adresse.',
    'This is not a Vinted search link. Run the search on Vinted and copy the address of the results page.': 'Ce n’est pas un lien de recherche Vinted. Lance la recherche sur Vinted et copie l’adresse de la page de résultats.',
    'The price in this link is not a plain number. Set the price again on Vinted and copy the link.': 'Le prix dans ce lien n’est pas un simple nombre. Règle à nouveau le prix sur Vinted et copie le lien.',
    'Type what you are looking for in the quick search above, or paste a Vinted search link.': 'Tape ce que tu cherches dans la recherche rapide au-dessus, ou colle un lien de recherche Vinted.',
    'That is not a complete link. Copy the whole address from Vinted, starting with https://': 'Ce lien n’est pas complet. Copie toute l’adresse depuis Vinted, en commençant par https://',
    'That is not a link. Type your words in the quick search above instead.': 'Ce n’est pas un lien. Tape plutôt tes mots dans la recherche rapide au-dessus.',
    'That is not a Vinted link. Search on Vinted in your browser and copy the address of the results page.': 'Ce n’est pas un lien Vinted. Lance ta recherche sur Vinted dans ton navigateur et copie l’adresse de la page de résultats.',
    'That is one listing, not a search. Search on Vinted, then copy the address of the results page.': 'C’est une annonce, pas une recherche. Lance une recherche sur Vinted, puis copie l’adresse de la page de résultats.',
    'That is not a Vinted search link. Run a search on Vinted and copy the address of the results page (it contains /catalog).': 'Ce n’est pas un lien de recherche Vinted. Lance une recherche sur Vinted et copie l’adresse de la page de résultats (elle contient /catalog).',
    'This search has no words or filters yet. Add at least one on Vinted, then copy the link again.': 'Cette recherche n’a encore ni mots ni filtres. Ajoutes-en au moins un sur Vinted, puis copie à nouveau le lien.',
    # countries (the quick-search country list)
    'Austria': 'Autriche', 'Belgium': 'Belgique', 'Croatia': 'Croatie', 'Czechia': 'Tchéquie', 'Denmark': 'Danemark',
    'Estonia': 'Estonie', 'Finland': 'Finlande', 'Germany': 'Allemagne', 'Greece': 'Grèce', 'Hungary': 'Hongrie',
    'Ireland': 'Irlande', 'Italy': 'Italie', 'Latvia': 'Lettonie', 'Lithuania': 'Lituanie', 'Netherlands': 'Pays-Bas',
    'Poland': 'Pologne', 'Romania': 'Roumanie', 'Slovakia': 'Slovaquie', 'Slovenia': 'Slovénie', 'Spain': 'Espagne',
    'Sweden': 'Suède', 'United Kingdom': 'Royaume-Uni', 'United States': 'États-Unis',

    # ---------------------------------------------------------------- first-hunt wizard
    'Step 1 of 2': 'Étape 1 sur 2',
    'Step 2 / 2': 'Étape 2 / 2',
    'What are you hunting?': 'Que cherches-tu' + NB + '?',
    'Type what you want. SNYPD runs that search on Vinted for you, no link needed. You can add more from Filters anytime.':
        'Tape ce que tu veux. SNYPD lance cette recherche sur Vinted pour toi, sans lien. Tu peux en ajouter d’autres depuis Filtres à tout moment.',
    'e.g. ralph lauren jumper': 'ex. pull ralph lauren',
    'What are you looking for?': 'Que cherches-tu' + NB + '?',
    'Start this hunt': 'Lancer cette recherche',
    'I have a Vinted link': 'J’ai un lien Vinted',
    'Type at least one word, for example a brand.': 'Tape au moins un mot, par exemple une marque.',
    'How should we tell you?': 'Comment te prévenir' + NB + '?',
    'We check your hunt about every 30 seconds to a minute and send a push when a new listing matches.': 'On vérifie ta recherche environ toutes les 30 secondes à une minute et on t’envoie une notification push quand une nouvelle annonce correspond.',
    'Push notification': 'Notification push',
    'on your phone or computer': 'sur ton téléphone ou ton ordinateur',
    'Turn on alerts & start hunting': 'Activer les alertes et démarrer',
    'Set this up later': 'Plus tard',
    'Free plan: SNYPD checks only while it is open on this device. Paid plans run 24/7.': 'Plan Free' + NB + ': SNYPD ne vérifie que lorsqu’il est ouvert sur cet appareil. Les plans payants tournent 24h/24.',
    'Turning alerts on...': 'Activation des alertes...',
    'Continue without alerts': 'Continuer sans alertes',
    'Alerts could not be turned on on this device.': 'Impossible d’activer les alertes sur cet appareil.',
    'I have read that, let me in': 'J’ai lu, je continue',

    # ---------------------------------------------------------------- alerts (push) messages
    'Working...': 'Un instant...',
    'Checking this device...': 'Vérification de cet appareil...',
    'Alerts on - turn off': 'Alertes activées - désactiver',
    'Alerts unavailable': 'Alertes indisponibles',
    'Alerts blocked': 'Alertes bloquées',
    'Open in Safari for alerts': 'Ouvre dans Safari pour les alertes',
    'Add to Home Screen for alerts': 'Ajoute à l’écran d’accueil pour les alertes',
    'Still setting up alerts.': 'Configuration des alertes en cours.',
    'Alerts are not available in this browser.': 'Les alertes ne sont pas disponibles dans ce navigateur.',
    'Notifications are blocked for this site. Turn them back on in your browser settings for snypd.store, then press the button again.':
        'Les notifications sont bloquées pour ce site. Réactive-les dans les réglages de ton navigateur pour snypd.store, puis appuie à nouveau sur le bouton.',
    'Your browser did not allow notifications. Allow them for snypd.store, then press Enable alerts on the dashboard.':
        'Ton navigateur n’a pas autorisé les notifications. Autorise-les pour snypd.store, puis appuie sur Activer les alertes dans le tableau de bord.',
    'This device will be alerted when a listing matches, even with the browser closed.': 'Cet appareil sera prévenu quand une annonce correspond, même navigateur fermé.',
    'Alerts are on for this device.': 'Les alertes sont activées sur cet appareil.',
    'Alerts are off for this device.': 'Les alertes sont désactivées sur cet appareil.',
    'Alerts are already on for this device.': 'Les alertes sont déjà activées sur cet appareil.',
    'Alerts are already off for this device.': 'Les alertes sont déjà désactivées sur cet appareil.',
    'Could not turn alerts off. Try again.': 'Impossible de désactiver les alertes. Réessaie.',
    'You opened SNYPD inside Instagram or Facebook, which cannot add it to your Home Screen. Tap the ... menu at the top, open this page in Safari, then tap Share and "Add to Home Screen".':
        'Tu as ouvert SNYPD dans Instagram ou Facebook, qui ne peuvent pas l’ajouter à ton écran d’accueil. Touche le menu ... en haut, ouvre cette page dans Safari, puis touche Partager et «' + NB + 'Sur l’écran d’accueil' + NB + '».',
    'On iPhone and iPad, alerts only work once SNYPD is on your Home Screen. Tap the Share button, then "Add to Home Screen", and open SNYPD from that icon. Apple does not allow websites to do this step for you.':
        'Sur iPhone et iPad, les alertes ne fonctionnent qu’une fois SNYPD sur ton écran d’accueil. Touche le bouton Partager, puis «' + NB + 'Sur l’écran d’accueil' + NB + '», et ouvre SNYPD depuis cette icône. Apple ne permet pas à un site de faire cette étape à ta place.',
    'Alerts are not available in this app right now. Try removing SNYPD from your Home Screen and adding it again.':
        'Les alertes ne sont pas disponibles dans cette app pour le moment. Retire SNYPD de ton écran d’accueil et ajoute-le à nouveau.',
    'Alerts are not available in this app. Remove SNYPD from your Home Screen and add it again.':
        'Les alertes ne sont pas disponibles dans cette app. Retire SNYPD de ton écran d’accueil et ajoute-le à nouveau.',
    'You opened SNYPD inside Instagram or Facebook, which cannot deliver alerts. Tap the ... menu at the top and open this page in Chrome or your phone browser.':
        'Tu as ouvert SNYPD dans Instagram ou Facebook, qui ne peuvent pas recevoir d’alertes. Touche le menu ... en haut et ouvre cette page dans Chrome ou le navigateur de ton téléphone.',
    'This browser cannot deliver alerts. Chrome or Edge on desktop can, and so can SNYPD installed to a phone home screen.':
        'Ce navigateur ne peut pas recevoir d’alertes. Chrome ou Edge sur ordinateur le peuvent, tout comme SNYPD installé sur l’écran d’accueil d’un téléphone.',
    'You opened SNYPD inside Instagram or Facebook. Tap the ... menu at the top, open this page in Safari, then tap Share and Add to Home Screen.':
        'Tu as ouvert SNYPD dans Instagram ou Facebook. Touche le menu ... en haut, ouvre cette page dans Safari, puis touche Partager et Sur l’écran d’accueil.',
    'On iPhone and iPad, alerts only work once SNYPD is on your Home Screen. Tap Share, then Add to Home Screen, and open SNYPD from that icon. Apple does not let a website do this step for you.':
        'Sur iPhone et iPad, les alertes ne fonctionnent qu’une fois SNYPD sur ton écran d’accueil. Touche Partager, puis Sur l’écran d’accueil, et ouvre SNYPD depuis cette icône. Apple ne permet pas à un site de faire cette étape à ta place.',
    'You opened SNYPD inside Instagram or Facebook. Tap the ... menu at the top, open this page in Safari, then tap Share and Add to Home Screen. Then log in once more inside the new SNYPD icon and tap Enable alerts. Your hunt keeps running in the meantime.':
        'Tu as ouvert SNYPD dans Instagram ou Facebook. Touche le menu ... en haut, ouvre cette page dans Safari, puis touche Partager et Sur l’écran d’accueil. Connecte-toi ensuite une fois de plus depuis la nouvelle icône SNYPD et touche Activer les alertes. Ta recherche continue de tourner en attendant.',
    'On iPhone and iPad, alerts only work once SNYPD is on your Home Screen. Tap Share, then Add to Home Screen, and open SNYPD from that icon. Apple does not let a website do this step for you. Then log in once more inside the new SNYPD icon and tap Enable alerts. Your hunt keeps running in the meantime.':
        'Sur iPhone et iPad, les alertes ne fonctionnent qu’une fois SNYPD sur ton écran d’accueil. Touche Partager, puis Sur l’écran d’accueil, et ouvre SNYPD depuis cette icône. Apple ne permet pas à un site de faire cette étape à ta place. Connecte-toi ensuite une fois de plus depuis la nouvelle icône SNYPD et touche Activer les alertes. Ta recherche continue de tourner en attendant.',
    'Alerts are not ready on this account yet. Try again shortly.': 'Les alertes ne sont pas encore prêtes sur ce compte. Réessaie dans un instant.',
    'Could not reach the alert service. Try again shortly.': 'Impossible de joindre le service d’alertes. Réessaie dans un instant.',
    'Notifications are blocked for snypd.store in this browser. Re-allow them in your browser settings to use alerts.':
        'Les notifications sont bloquées pour snypd.store dans ce navigateur. Réautorise-les dans les réglages de ton navigateur pour utiliser les alertes.',
    'Your browser has blocked notifications for snypd.store. Re-allow them in browser settings, then try again.':
        'Ton navigateur a bloqué les notifications pour snypd.store. Réautorise-les dans ses réglages, puis réessaie.',
    'Tip: add SNYPD to your Home Screen (Share -> Add to Home Screen) so alerts keep arriving when Safari is closed.':
        'Astuce' + NB + ': ajoute SNYPD à ton écran d’accueil (Partager -> Sur l’écran d’accueil) pour que les alertes arrivent même Safari fermé.',
    'Add SNYPD to your Home Screen to get alerts.': 'Ajoute SNYPD à ton écran d’accueil pour recevoir les alertes.',
    'Alerts could not be set up on this device.': 'Impossible de configurer les alertes sur cet appareil.',
    # Referral card on /account (migration 085)
    'Invite friends': 'Invite des amis',
    'Copy link': 'Copier le lien',
    "When a friend's hunt finds its first listing, they get 2 extra days of 24/7 hunting and you get 3. If they subscribe, you get 30% off a renewal. 5 paying friends = 1 free month.":
        "Quand la recherche d'un ami trouve sa première annonce, il reçoit 2 jours de plus de recherche 24h/24 et toi 3. S'il s'abonne, tu as 30" + NB + '% de réduction sur un renouvellement. 5 amis abonnés = 1 mois offert.',
    # Referral placements (dashboard: plan-is-live card, top-bar entry, trial card, weekly report)
    'Your plan is live': 'Ton plan est actif',
    'Every friend who subscribes through your link gets you 30% off a renewal. 5 paying friends = 1 free month.':
        "Chaque ami qui s'abonne avec ton lien te donne 30" + NB + '% de réduction sur un renouvellement. 5 amis abonnés = 1 mois offert.',
    'Share my link': 'Partager mon lien',
    'Get free days': 'Gagne des jours offerts',
    'Free days': 'Jours offerts',
    'Share as image': 'Partager en image',
    'Image saved, text copied': 'Image enregistrée, texte copié',
    'SHARE': 'PARTAGER',
    'COPIED': 'COPIÉ',
    "Your friend's hunt": 'La recherche de ton ami',
    'This search is filled in for you after sign-up.': 'Cette recherche est pré-remplie après ton inscription.',
    'Send on WhatsApp': 'Envoyer sur WhatsApp',
    'Vinted alerts on your phone': 'Les alertes Vinted sur ton téléphone',
    'Start free': 'Commencer gratuitement',
    'Yes. Your first saved search runs 24/7 for 3 days. After that, Free checks while your dashboard is open, or you pick a plan.': 'Oui. Ta première recherche enregistrée tourne 24h/24 pendant 3 jours. Ensuite, Free vérifie tant que ton tableau de bord est ouvert, ou tu choisis un plan.',
    'New: invite friends, get free days': 'Nouveau' + NB + ': invite des amis, gagne des jours offerts',
    "When a friend's first hunt finds a listing, they get 2 extra days of 24/7 alerts and you get 3. If they subscribe, you get 30% off a renewal.": "Quand la première recherche d'un ami trouve une annonce, il reçoit 2 jours d'alertes 24h/24 en plus et toi 3. S'il s'abonne, tu as 30" + NB + '% de réduction sur un renouvellement.',
    # /invite page (referral landing)
    'A friend sent you a gift': 'Un ami t’offre un cadeau',
    '2 extra days of 24/7 Vinted alerts': '2 jours de plus d’alertes Vinted 24h/24',
    'SNYPD watches the Vinted searches you choose, about every 30 seconds to a minute, and alerts your phone when a new matching listing appears.':
        'SNYPD surveille les recherches Vinted que tu choisis, environ toutes les 30 secondes à une minute, et alerte ton téléphone quand une nouvelle annonce correspond.',
    'Claim my 2 bonus days': 'Obtenir mes 2 jours offerts',
    'Free to start. No card needed.': 'Gratuit pour commencer. Sans carte.',
    'How it works': 'Comment ça marche',
    'Create your free account and paste a Vinted search link you already use.':
        'Crée ton compte gratuit et colle un lien de recherche Vinted que tu utilises déjà.',
    'Turn on alerts. Your first search runs 24/7 for 3 days.':
        'Active les alertes. Ta première recherche tourne 24h/24 pendant 3 jours.',
    'When your hunt finds its first listing, your 2 bonus days are added on top.':
        'Quand ta recherche trouve sa première annonce, tes 2 jours offerts s’ajoutent en plus.',
    'Questions': 'Questions',
    'Who invited me?': 'Qui m’a invité' + NB + '?',
    "Someone who uses SNYPD sent you this link. We don't show names, and we don't tell them anything about your account.":
        'Quelqu’un qui utilise SNYPD t’a envoyé ce lien. Nous n’affichons aucun nom et nous ne lui disons rien sur ton compte.',
    'Is it free?': 'C’est gratuit' + NB + '?',
    'Yes. Your first saved search runs 24/7 for 3 days, and the 2 bonus days are added once your hunt finds a listing. After that, Free checks while your dashboard is open, or you pick a plan.':
        'Oui. Ta première recherche enregistrée tourne 24h/24 pendant 3 jours, et les 2 jours offerts s’ajoutent dès que ta recherche trouve une annonce. Ensuite, Free vérifie tant que ton tableau de bord est ouvert, ou tu choisis un plan.',
    'Does my friend get something?': 'Mon ami reçoit-il quelque chose' + NB + '?',
    'Yes, extra days of 24/7 hunting when your hunt finds its first listing, and a discount on their renewal if you subscribe later. You pay nothing extra.':
        'Oui, des jours de recherche 24h/24 en plus quand ta recherche trouve sa première annonce, et une réduction sur son renouvellement si tu t’abonnes plus tard. Tu ne paies rien de plus.',
    'Do I need an app?': 'Faut-il une appli' + NB + '?',
    'No download. On iPhone, add SNYPD to your Home Screen from Safari to get alerts.':
        'Rien à télécharger. Sur iPhone, ajoute SNYPD à ton écran d’accueil depuis Safari pour recevoir les alertes.',
    'Is SNYPD part of Vinted?': 'SNYPD fait-il partie de Vinted' + NB + '?',
    'No. SNYPD is independent. It reads public listings only and never logs in, buys or messages.':
        'Non. SNYPD est indépendant. Il lit seulement les annonces publiques et ne se connecte jamais, n’achète rien et n’envoie aucun message.',
    'Or invite a friend: you get 3 extra days of 24/7 when their hunt finds a listing.':
        'Ou invite un ami' + NB + ': tu reçois 3 jours de plus en 24h/24 quand sa recherche trouve une annonce.',
    'Know someone who hunts on Vinted? Share your link: you get 30% off a renewal when they subscribe.':
        "Tu connais quelqu'un qui chasse sur Vinted" + NB + '? Partage ton lien' + NB + ': tu as 30' + NB + "% de réduction sur un renouvellement quand il s'abonne.",
    # ---------------------------------------------------------------- feedback questions (assets/feedback.js, outreach/47)
    'Quick question': 'Petite question',
    'Send': 'Envoyer',
    'Thank you': 'Merci',
    'Saved': 'Enregistré',
    'Your answer': 'Ta réponse',
    'What do you want SNYPD to do for you?': 'Qu’attends-tu de SNYPD' + NB + '?',
    'Find one specific item': 'Trouver un article précis',
    'Good deals for myself': 'De bonnes affaires pour moi',
    'Reselling': 'La revente',
    'Just looking': 'Je regarde juste',
    "If SNYPD didn't exist, how would you find these items?": 'Si SNYPD n’existait pas, comment trouverais-tu ces articles' + NB + '?',
    'Vinted saved searches': 'Les recherches enregistrées de Vinted',
    'Refresh Vinted myself': 'En actualisant Vinted moi-même',
    'Another app or bot': 'Une autre appli ou un bot',
    "Wouldn't bother": 'Je ne chercherais pas',
    'Which one?': 'Laquelle' + NB + '?',
    "What's the main reason you haven't upgraded?": 'Quelle est la raison principale pour laquelle tu n’es pas passé à un plan payant' + NB + '?',
    'Too expensive': 'Trop cher',
    'Only needed one item': 'Je voulais un seul article',
    "Didn't get alerts": 'Je n’ai pas reçu d’alertes',
    "Didn't find anything": 'Rien trouvé',
    'Already found it': 'Déjà trouvé',
    'Using another app': 'J’utilise une autre appli',
    'Other': 'Autre',
    'What would make it worth paying for? (optional)': 'Qu’est-ce qui le rendrait digne d’être payé' + NB + '? (facultatif)',
    'What would SNYPD be worth to you per month?': 'Combien SNYPD vaudrait-il pour toi par mois' + NB + '?',
    'How would you feel if you could no longer use SNYPD?': 'Que ressentirais-tu si tu ne pouvais plus utiliser SNYPD' + NB + '?',
    'Very disappointed': 'Très déçu',
    'Somewhat disappointed': 'Un peu déçu',
    'Not disappointed': 'Pas déçu',
    "What's the main benefit you get from SNYPD?": 'Quel est le principal avantage que SNYPD t’apporte' + NB + '?',
    'Which matters most to you?': 'Qu’est-ce qui compte le plus pour toi' + NB + '?',
    'Alert speed': 'La vitesse des alertes',
    'Price check on each find': 'Le contrôle du prix sur chaque trouvaille',
    'Market board': 'Le tableau du marché',
    'Weekly hunt report': 'Le rapport hebdomadaire de recherche',
    'Calm or cheap-only alerts': 'Les alertes calmes ou petits prix',
    'What should we build next?': 'Que devrions-nous construire ensuite' + NB + '?',
    'Phone app': 'Une appli mobile',
    'Stock & profit tracker': 'Un suivi du stock et des bénéfices',
    'Telegram alerts': 'Des alertes Telegram',
    'Price-drop alerts': 'Des alertes de baisse de prix',
    'What almost stopped you from buying?': 'Qu’est-ce qui a failli t’empêcher d’acheter' + NB + '?',
    'Price': 'Le prix',
    'Unsure it works': 'Pas sûr que ça marche',
    'Checkout': 'Le paiement',
    'Trial too short': 'Essai trop court',
    'Nothing': 'Rien',
    'What type of people would benefit most from SNYPD?': 'Quel type de personnes profiterait le plus de SNYPD' + NB + '?',
    'Would you pay more for a price check on any Vinted item, without a hunt?': 'Paierais-tu plus pour vérifier le prix de n’importe quel article Vinted, sans recherche' + NB + '?',
    'Maybe': 'Peut-être',
    'How do you track what you buy and sell?': 'Comment suis-tu ce que tu achètes et vends' + NB + '?',
    'Spreadsheet': 'Un tableur',
    'Notes': 'Des notes',
    'An app': 'Une appli',
    'Not at all': 'Pas du tout',
    'Thank you, this helps us a lot.': 'Merci, ça nous aide beaucoup.',
    'Solo keeps one search running 24/7. With code STAY50 your first month is half price.':
        'Solo garde une recherche active 24h/24. Avec le code STAY50, ton premier mois est à moitié prix.',
    'See Solo with STAY50': 'Voir Solo avec STAY50',
    'For one item, a 30-day Hunt Pass is €3.99 once, no subscription.':
        'Pour un seul article, le Pass 30 jours coûte 3,99' + NB + '€ en une fois, sans abonnement.',
    'See the Hunt Pass': 'Voir le Pass 30 jours',
    'Alerts need permission on this device. Turn them on here, it takes a few seconds.':
        'Les alertes ont besoin d’une autorisation sur cet appareil. Active-les ici, ça prend quelques secondes.',
    'Turn on alerts': 'Activer les alertes',
    'Vinted only shows listings that contain every word you typed. A quick check of your hunt words often fixes this.':
        'Vinted n’affiche que les annonces qui contiennent tous les mots tapés. Vérifier les mots de ta recherche règle souvent ça.',
    'Check my hunt words': 'Vérifier mes mots de recherche',
}

_MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
_MONTHS_FR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

# (JS regex on the collapsed text, replacement with $1..). They run in order and each one sees the
# previous result, so later ones can finish what an earlier one left in English.
FR_PATTERNS = [
    # referral card on /account (migration 085)
    (r'^(\d+) joined · (\d+) found a listing · (\d+) subscribed · (\d+) days earned$',
     '$1 inscrit(s) · $2 avec une annonce trouvée · $3 abonné(s) · $4 jours gagnés'),
    (r'^(\d+) joined · (\d+) found a listing · (\d+) subscribed · (\d+) days earned \((\d+) rewards left\)$',
     '$1 inscrit(s) · $2 avec une annonce trouvée · $3 abonné(s) · $4 jours gagnés (encore $5 récompense(s))'),
    (r'^24/7 bonus active until (.+)$', 'Bonus 24h/24 actif jusqu’au $1'),
    (r'^Your discount codes? \(use at checkout\): (.+)$', 'Ton code de réduction (à utiliser au paiement)' + NB + ': $1'),
    (r'^(\d+) discount waiting: it is applied to your next renewal automatically\.$',
     '$1 réduction en attente' + NB + ': elle s’applique automatiquement à ton prochain renouvellement.'),
    # numbers and plans
    (r'^Last check: (.+)$', 'Dernière vérification' + NB + ': $1'),
    (r'^Plan: (FREE|SOLO|KICKSTART|PRO|ELITE)$', 'Plan' + NB + ': $1'),
    (r'^(\d+) OF (\d+) · (FREE|SOLO|KICKSTART|PRO|ELITE)$', '$1 SUR $2 · $3'),
    (r'^Founding #(\d+)$', 'Fondateur #$1'),
    (r'^(\d+) new matches$', '$1 nouvelles annonces'),
    (r'^Saved vs median · 1 claims?$', 'Économisé vs médiane · 1 achat'),
    (r'^Saved vs median · (\d+) claims$', 'Économisé vs médiane · $1 achats'),
    (r'^Realised profit · (\d+) sold$', 'Bénéfice réalisé · $1 vendu(s)'),
    (r'^(\d+) · (\d+) stale$', '$1 · $2 ancien(s)'),
    (r'(^|\s)Day (\d+)( ·)', '$1Jour $2$3'),
    (r'^Day (\d+) of the hunt$', 'Jour $1 de traque'),
    (r'^Yes · #(\d+)$', 'Oui · #$1'),
    (r'^Hold alerts (.+) UTC$', 'Pause des alertes $1 UTC'),
    (r'^(\d[\d,]*) XP to (.+)$', 'encore $1 XP pour $2'),
    # trial
    (r'^Free 24/7 trial: 1 day left$', 'Essai Free 24h/24' + NB + ': encore 1 jour'),
    (r'^Free 24/7 trial: (\d+) days left$', 'Essai Free 24h/24' + NB + ': encore $1 jours'),
    (r'^Free plan: for the next 1 day this hunt runs 24/7, even with SNYPD closed, and alerts reach this device\. After that, Free checks only while SNYPD is open\.$',
     'Plan Free' + NB + ': pendant encore 1 jour, cette recherche tourne 24h/24, même SNYPD fermé, et les alertes arrivent sur cet appareil. Ensuite, Free ne vérifie que lorsque SNYPD est ouvert.'),
    (r'^Free plan: for the next (\d+) days this hunt runs 24/7, even with SNYPD closed, and alerts reach this device\. After that, Free checks only while SNYPD is open\.$',
     'Plan Free' + NB + ': pendant les $1 prochains jours, cette recherche tourne 24h/24, même SNYPD fermé, et les alertes arrivent sur cet appareil. Ensuite, Free ne vérifie que lorsque SNYPD est ouvert.'),
    # price floor notes
    (r"^Like Vinted's own search, this includes listings that mention your words only in the description\. Starts at about (.+?) to skip cheap fast fashion; change it later in Filters\.$",
     'Comme la recherche de Vinted, elle inclut les annonces qui citent tes mots seulement dans la description. Elle démarre à environ $1 pour écarter la fast fashion bon marché' + NB + '; tu peux changer ça plus tard dans Filtres.'),
    (r"^Like Vinted's own search, this includes listings that mention your words only in the description\. Starts at (.+?) to skip cheap fast fashion; change it later in Filters\.$",
     'Comme la recherche de Vinted, elle inclut les annonces qui citent tes mots seulement dans la description. Elle démarre à $1 pour écarter la fast fashion bon marché' + NB + '; tu peux changer ça plus tard dans Filtres.'),
    (r'^Will watch items from (.+) up\. Clear the box to watch everything\.$', 'Surveille les articles à partir de $1. Vide la case pour tout surveiller.'),
    # link errors with a value in them
    (r'^SNYPD cannot read the "(.+)" filter in this link( yet)?, so it would never run\. Remove that filter on Vinted and copy the link again\.$',
     'SNYPD ne sait pas lire le filtre «' + NB + '$1' + NB + '» de ce lien, la recherche ne tournerait donc jamais. Retire ce filtre sur Vinted et copie à nouveau le lien.'),
    (r'^This link sets "(.+)" twice with different values\. Copy it again from Vinted\.$',
     'Ce lien définit «' + NB + '$1' + NB + '» deux fois avec des valeurs différentes. Copie-le à nouveau depuis Vinted.'),
    (r'^This link is set to (\w+), but (\S+) lists prices in (\w+), so SNYPD cannot run it\. Switch the currency to (\w+) on Vinted and copy the link again\.$',
     'Ce lien est en $1, mais $2 affiche les prix en $3, donc SNYPD ne peut pas le lancer. Passe la devise en $4 sur Vinted et copie à nouveau le lien.'),
    (r'^This link asks for items from (.+?) to (.+?), so the lowest price is above the highest and Vinted returns nothing\. Fix the price range on Vinted and copy the link again\.$',
     'Ce lien demande des articles de $1 à $2, donc le prix le plus bas est au-dessus du prix le plus haut et Vinted ne renvoie rien. Corrige la fourchette de prix sur Vinted et copie à nouveau le lien.'),
    (r'^(\S+) is not a Vinted site SNYPD watches\. SNYPD watches every Vinted site in Europe and the US: search on one of those and paste that link\.$',
     '$1 n’est pas un site Vinted surveillé par SNYPD. SNYPD surveille tous les sites Vinted d’Europe et des États-Unis' + NB + ': lance ta recherche sur l’un d’eux et colle ce lien.'),
    (r'^(\S+) is not a Vinted site SNYPD watches, so this hunt cannot find anything\. Recreate it with a link from a Vinted site in Europe or the US\.$',
     '$1 n’est pas un site Vinted surveillé par SNYPD, cette recherche ne peut donc rien trouver. Recrée-la avec un lien d’un site Vinted d’Europe ou des États-Unis.'),
    (r'^This hunt cannot run\. (.+) Then delete this hunt and add the new link\.$', 'Cette recherche ne peut pas tourner. $1 Supprime-la ensuite et ajoute le nouveau lien.'),
    (r'^Could not save this hunt(.*)\. Check your connection and try again\.$', 'Impossible d’enregistrer cette recherche$1. Vérifie ta connexion et réessaie.'),
    # alert errors with a reason in them (the reason itself stays as the browser wrote it)
    (r'^Alerts are not ready on this account yet \(status (\d+)\)\. Try again shortly\.$', 'Les alertes ne sont pas encore prêtes sur ce compte (statut $1). Réessaie dans un instant.'),
    (r'^Could not turn alerts on: (.+)$', 'Impossible d’activer les alertes' + NB + ': $1'),
    (r'^Could not set up alerts on this device: (.+)$', 'Impossible de configurer les alertes sur cet appareil' + NB + ': $1'),
    (r'^Could not set up alerts: (.+)$', 'Impossible de configurer les alertes' + NB + ': $1'),
    (r'^Could not check alert status: (.+)$', 'Impossible de vérifier l’état des alertes' + NB + ': $1'),
    (r'unknown error\.?$', 'erreur inconnue.'),
    # sign-up / login with a value in them
    (r'^FOUNDING · (\d+) of the first 100 spots left$', 'FONDATEUR · encore $1 places sur les 100 premières'),
    (r'^RESEND IN 0:(\d\d)$', 'RENVOYER DANS 0:$1'),
    (r'^Send again in (\d+) s$', 'Renvoyer dans $1 s'),
    (r'^Upgrade to (Solo|Kickstart|Pro|Elite)$', 'Passer à $1'),
    (r'^(Solo|Kickstart|Pro|Elite) · €([\d]+)\.(\d\d) a month, VAT included$', '$1 · $2,$3\u00a0€ par mois, TVA comprise'),
    (r'^Hunt Pass · €([\d]+)\.(\d\d) once, VAT included$', 'Pass 30 jours · $1,$2\u00a0€ une fois, TVA comprise'),
    (r'^1 search$', '1 recherche'),
    (r'^(\d+) searches$', '$1 recherches'),
    (r'^Confirm your email first\. We sent a link to (.+)\.$', 'Confirme d’abord ton e-mail. On a envoyé un lien à $1.'),
    (r'^You already have an account with (.+)\. Log in below\.$', 'Tu as déjà un compte avec $1. Connecte-toi ci-dessous.'),
    (r'^Something went wrong: (.+)\. Try again\.$', 'Un problème est survenu' + NB + ': $1. Réessaie.'),
    # time
    (r'^Quiet right now — last match (.+) ago\.$', 'Calme pour l’instant — dernière annonce il y a $1.'),
    (r'il y a under a minute', 'il y a moins d’une minute'),
    (r'il y a a while', 'il y a un moment'),
    (r'il y a 1 hour\b', 'il y a 1 heure'),
    (r'il y a (\d+) hours\b', 'il y a $1 heures'),
    (r'^Last sync (\S+) · ', 'Dernière synchro $1 · '),
    (r'· just now$', '· à l’instant'),
    (r'· 1 min ago$', '· il y a 1 min'),
    (r'· (\d+) min ago$', '· il y a $1 min'),
    (r'· 1 hour ago$', '· il y a 1 heure'),
    (r'· (\d+) hours ago$', '· il y a $1 heures'),
    # feed card line: "brand • size • condition • Promoted • Seen 5m ago"
    (r'(^|• )Promoted( •|$)', '$1Sponsorisé$2'),
    (r'(^|• )Seen just now$', '$1vu à l’instant'),
    (r'(^|• )Seen (\d+)m ago$', '$1vu il y a $2 min'),
    (r'(^|• )Seen (\d+)h ago$', '$1vu il y a $2 h'),
    (r'(^|• )Seen (\d+)d ago$', '$1vu il y a $2 j'),
    (r'(^|• )just now$', '$1à l’instant'),
    (r'(^|• )(\d+)m ago$', '$1il y a $2 min'),
    (r'(^|• )(\d+)h ago$', '$1il y a $2 h'),
    (r'(^|• )(\d+)d ago$', '$1il y a $2 j'),
    (r'^(.+) incl\. protection$', '$1 protection incluse'),
]

# "As of 9 Oct 2026" and "... since 17 Sept 2026" on the sign-up/login stats panel.
for _en, _fr in zip(_MONTHS_EN, _MONTHS_FR):
    FR_PATTERNS.append((r'^As of (\d+) ' + _en + r' (\d{4})$', 'Au $1 ' + _fr + ' $2'))
    FR_PATTERNS.append((r"^Vinted listings matched to users' searches since (\d+) " + _en + r' (\d{4})$',
                        'Annonces Vinted correspondant aux recherches des utilisateurs depuis le $1 ' + _fr + ' $2'))

# ====================================================================== phase 2 (9 Oct 2026, Session 51)
# History, claim/review sheets, profile, ranks, Market Insights. Rank names (Bronze Hunter ...) stay English
# on purpose: they are names, like the plan names.
FR.update({
    # History tab
    'All': 'Tout',
    'Claimed item': 'Article acheté',
    'Sold for': 'Vendu à',
    'Mark sold': 'Marquer vendu',
    "Nice find. Share your link: when a friend's hunt finds its first listing, they get 2 extra days of 24/7 hunting and you get 3. If they subscribe, you get 30% off a renewal.": 'Belle trouvaille' + NB + '! Partage ton lien' + NB + ": quand la recherche d'un ami trouve sa première annonce, il reçoit 2 jours de plus de recherche 24h/24 et toi 3. S'il s'abonne, tu as 30" + NB + '% de réduction sur un renouvellement.',
    'Share': 'Partager',
    'Copied': 'Copié',
    'Remove': 'Retirer',
    'still listed': 'toujours en vente',
    'sold elsewhere': 'vendu ailleurs',
    '→ sold': '→ vendu',
    'Claimed by mistake? Remove it.': 'Marqué par erreur' + NB + '? Retire-le.',
    'Quality bonus pending market data': 'Bonus qualité en attente des données du marché',
    'Nothing in Holding yet. Claim a catch from the Feed to start tracking it here.': 'Rien en stock pour l’instant. Marque une trouvaille comme achetée depuis le Flux pour la suivre ici.',
    'Nothing marked sold yet.': 'Rien de marqué vendu pour l’instant.',
    'Could not load your history. Try switching tabs again.': 'Impossible de charger ton historique. Change d’onglet puis reviens.',
    'Remove this from your history? This cannot be undone.': 'Retirer ceci de ton historique' + NB + '? C’est définitif.',
    'Export history as CSV': 'Exporter l’historique en CSV',
    'Could not save - try again': 'Échec de l’enregistrement - réessaie',
    'Saving...': 'Enregistrement...',
    'Profit — not yet': 'Bénéfice — pas encore',
    '1 item held 45 days or more — still yours?': '1 article en stock depuis 45 jours ou plus — tu l’as encore' + NB + '?',
    # review (reconcile) sheet
    'Review': 'Vérifier',
    'Still holding these?': 'Tu as encore ces articles' + NB + '?',
    "These have sat in Holding for 45 days or more. Clearing them keeps your profit number honest - it doesn't affect your saved total or streak.":
        'Ils sont en stock depuis 45 jours ou plus. Les trier garde ton bénéfice exact - ça ne change ni ton total économisé ni ta série.',
    'Still listed': 'Toujours en vente',
    'Sold elsewhere': 'Vendu ailleurs',
    'Add price': 'Ajouter le prix',
    'Sold elsewhere with no price logs the sale and leaves profit blank - you can fill it in later from History.':
        '«' + NB + 'Vendu ailleurs' + NB + '» sans prix enregistre la vente et laisse le bénéfice vide - tu pourras le compléter plus tard depuis l’Historique.',
    "Everything's still listed": 'Tout est encore en vente',
    'Ask me again in 30 days': 'Redemande-moi dans 30 jours',
    # profile
    'On for this device': 'Activées sur cet appareil',
    'Off for this device': 'Désactivées sur cet appareil',
    'Could not change alerts. Try again.': 'Impossible de modifier les alertes. Réessaie.',
    'Could not save quiet hours. Try again.': 'Impossible d’enregistrer les heures calmes. Réessaie.',
    'Top tier reached': 'Rang maximum atteint',
    'Go Elite': 'Passer à Elite',
    'Heartbeat failed': 'Serveur injoignable',
    'Fetch error': 'Erreur de chargement',
    'Show more': 'Voir plus',
    'Recent': 'Récentes',
    'Remove from history': 'Retirer de l’historique',
    # Market Insights
    'Pro & Elite': 'Pro et Elite',
    'Pro & Elite only': 'Pro et Elite uniquement',
    'Median asking price and sample size for any item, computed live across current Vinted listings, broken down by condition.':
        'Prix demandé médian et taille de l’échantillon pour n’importe quel article, calculés en direct sur les annonces Vinted actuelles, détaillés par état.',
    'Search an item, e.g. jordan 1 mid': 'Cherche un article, ex. jordan 1 mid',
    'Market Report is part of Pro and Elite': 'Le Market Report est inclus dans Pro et Elite',
    'See the typical asking price of an item across Vinted right now, broken down by condition, with a warning when the listings are too mixed to trust a single price.':
        'Vois le prix demandé typique d’un article sur Vinted en ce moment, détaillé par état, avec un avertissement quand les annonces sont trop hétérogènes pour donner un seul prix.',
    'Try one of these': 'Essaie l’une de ces recherches',
    'Checking real listings across every condition…': 'Analyse des vraies annonces dans tous les états…',
    'Trusted price': 'Prix fiable',
    'Rough guide only': 'Simple estimation',
    'Not enough data yet': 'Pas encore assez de données',
    'Too mixed to trust': 'Trop hétérogène',
    'Not a real market': 'Pas un vrai marché',
    'See detail': 'Voir le détail',
    'Price by condition': 'Prix par état',
    'Where your price would sit': 'Où se situerait ton prix',
    'Midpoint of what few listings exist': 'Point médian des rares annonces existantes',
    'typical': 'typique',
    'Based on': 'Basé sur',
    'Found': 'On a trouvé',
    'Only': 'Seulement',
    'listings from': 'annonces de',
    'sellers.': 'vendeurs.',
    'sellers, but they run from': 'vendeurs, mais elles vont de',
    'to': 'à',
    'No listings matching': 'Aucune annonce pour',
    'yet. We are not going to invent a price -- if this is a real item, we have started watching it and data should build up.':
        'pour l’instant. On ne va pas inventer un prix -- si c’est un vrai article, on a commencé à le surveiller et les données vont arriver.',
    # Trial price checks + honest zero-result copy + badge (11 Nov 2026)
    'yet. We are not going to invent a price -- we have started watching this search, so data should build up over the next days.':
        'pour l’instant. On ne va pas inventer un prix -- on a commencé à surveiller cette recherche, les données vont arriver dans les prochains jours.',
    'yet. We are not going to invent a price -- try a brand and model, for example "nike p6000". Our prices come from EU listings on vinted.be.':
        'pour l’instant. On ne va pas inventer un prix -- essaie une marque et un modèle, par exemple «' + NB + 'nike p6000' + NB + '». Nos prix viennent des annonces UE de vinted.be.',
    'Trial: 10 price checks': 'Essai' + NB + ': 10 vérifications de prix',
    'Check the warning below': 'Lis l’avertissement ci-dessous',
    'You have used your 10 trial price checks': 'Tu as utilisé tes 10 vérifications de prix d’essai',
    'Pro and Elite check prices for any item, 20 an hour, with the condition ladder, where your price would sit and how often sellers cut their price.':
        'Pro et Elite vérifient le prix de n’importe quel article, 20 par heure, avec le prix par état, la position de ton prix et la fréquence des baisses de prix des vendeurs.',
    'listing to go on, running from': 'annonce pour se faire une idée, de',
    'listings to go on, running from': 'annonces pour se faire une idée, de',
    'listing to go on. Rare items are thin here because they are rare on Vinted, so this is a starting point rather than a settled price.':
        'annonce pour se faire une idée. Les articles rares ont peu d’annonces parce qu’ils sont rares sur Vinted' + NB + ': c’est un point de départ, pas un prix établi.',
    'listings to go on. Rare items are thin here because they are rare on Vinted, so this is a starting point rather than a settled price.':
        'annonces pour se faire une idée. Les articles rares ont peu d’annonces parce qu’ils sont rares sur Vinted' + NB + ': c’est un point de départ, pas un prix établi.',
    '. Rare items are thin here because they are rare on Vinted, so this is a starting point rather than a settled price.':
        '. Les articles rares ont peu d’annonces parce qu’ils sont rares sur Vinted' + NB + ': c’est un point de départ, pas un prix établi.',
    'listing found so far -- too few to call a price honestly.': 'annonce trouvée pour l’instant -- trop peu pour annoncer un prix honnêtement.',
    'listings found so far -- too few to call a price honestly.': 'annonces trouvées pour l’instant -- trop peu pour annoncer un prix honnêtement.',
    '. That spread usually means fakes mixed in with real ones, or several different products sharing the same words. No single price would be honest here.':
        '. Un tel écart signifie en général des contrefaçons mêlées aux vrais articles, ou plusieurs produits différents qui partagent les mêmes mots. Aucun prix unique ne serait honnête ici.',
    'of them belong to one seller. That is one seller setting the price, not a market.': 'appartiennent à un seul vendeur. C’est un vendeur qui fixe le prix, pas un marché.',
    'You have used your searches for now. Try again a bit later.': 'Tu as utilisé tes recherches pour le moment. Réessaie un peu plus tard.',
    'That search is too broad. Add a model name or colourway.': 'Cette recherche est trop large. Ajoute un nom de modèle ou un coloris.',
    'Your session expired. Refresh the page and sign in again.': 'Ta session a expiré. Actualise la page et reconnecte-toi.',
    'Could not complete that search. Nothing changed.': 'Impossible de terminer cette recherche. Rien n’a changé.',
    'Could not reach the server.': 'Impossible de joindre le serveur.',
    # condition labels and price bands sent by the backend
    'New, with tag': 'Neuf avec étiquette',
    'New, no tag': 'Neuf sans étiquette',
    'New with tags': 'Neuf avec étiquette',
    'New without tags': 'Neuf sans étiquette',
    'Very good': 'Très bon état',
    'Good': 'Bon état',
    'Satisfactory': 'Satisfaisant',
    'Cheapest quarter': 'Quart le moins cher',
    'Below median': 'Sous la médiane',
    'Above median': 'Au-dessus de la médiane',
    'Below typical': 'Sous le prix typique',
    'Above typical': 'Au-dessus du prix typique',
    'Most expensive quarter': 'Quart le plus cher',
})

# ====================================================================== phase 3: /plans (9 Oct 2026)
# Facts must stay identical to the English page (prices, limits, refund, trial). Plan names stay English.
FR.update({
    'SNYPD Pricing - Vinted Bot Plans from Free to €34.99/month': 'Tarifs SNYPD - plans du bot Vinted, de Free à 34,99' + NB + '€/mois',
    'PLANS & PRICING': 'PLANS ET TARIFS',
    'PRICING': 'TARIFS',
    'Plans': 'Plans',
    'Pick how much SNYPD watches.': 'Choisis combien SNYPD surveille.',
    'Same alert speed on every plan. Paid plans add searches and keep hunting with your dashboard closed. Prices per month, VAT included.':
        'Même vitesse d’alerte sur tous les plans. Les plans payants ajoutent des recherches et continuent de chercher tableau de bord fermé. Prix par mois, TVA incluse.',
    'FIRST 100 ACCOUNTS KEEP PRO PRICING FOR LIFE': 'LES 100 PREMIERS COMPTES GARDENT LE PRIX PRO À VIE',
    'Vinted listings matched for SNYPD hunters so far.': 'annonces Vinted trouvées pour les utilisateurs de SNYPD jusqu’ici.',
    'Jump to a plan': 'Aller à un plan',
    'Show plan': 'Voir le plan',
    'FREE': 'FREE', 'SOLO': 'SOLO', 'KICKSTART': 'KICKSTART', 'PRO': 'PRO', 'ELITE': 'ELITE',
    'For the one or two items you always hunt.': 'Pour les un ou deux articles que tu cherches toujours.',
    'For hunting many brands, sizes or markets at once.': 'Pour chercher plusieurs marques, tailles ou pays à la fois.',
    'For resellers sourcing every day.': 'Pour les revendeurs qui sourcent tous les jours.',
    'Start on one search.': 'Commence avec une recherche.',
    'No card. No time limit.': 'Sans carte. Sans limite de durée.',
    'Everything in Free, plus:': 'Tout Free, plus' + NB + ':',
    'Everything in Kickstart, plus:': 'Tout Kickstart, plus' + NB + ':',
    'Everything in Pro, plus:': 'Tout Pro, plus' + NB + ':',
    '1 active Vinted search': '1 recherche Vinted active',
    '2 active Vinted searches, not 1': '2 recherches Vinted actives, au lieu d’1',
    '5 active Vinted searches, not 2': '5 recherches Vinted actives, au lieu de 2',
    '10 active Vinted searches, not 5': '10 recherches Vinted actives, au lieu de 5',
    '5 active searches': '5 recherches actives',
    '€3.50 per search a month, the lowest of any plan': '3,50' + NB + '€ par recherche et par mois, le plus bas de tous les plans',
    '24/7 for the first 3 days, then while your dashboard is open': '24h/24 les 3 premiers jours, puis tant que ton tableau de bord est ouvert',
    'Keep hunting with the tab closed': 'Continue de chercher onglet fermé',
    'Keeps hunting with the tab closed': 'Continue de chercher onglet fermé',
    'Push alerts around the clock': 'Alertes push 24h/24',
    'Market Report: typical price by condition, before you buy': 'Market Report' + NB + ': prix typique par état, avant d’acheter',
    'Check typical prices before buying': 'Vérifie les prix typiques avant d’acheter',
    'Up to 100 price checks a day': 'Jusqu’à 100 vérifications de prix par jour',
    'Paid Discord channels': 'Salons Discord payants',
    'Free Discord community': 'Communauté Discord gratuite',
    # Discord alerts + "worth it" lines (14 Nov 2026)
    'Discord alerts': 'Alertes Discord',
    'Discord alerts in your own private thread': 'Alertes Discord dans ton propre fil privé',
    'Discord alerts during the 3-day trial': 'Alertes Discord pendant l’essai de 3 jours',
    'A private alert thread in the SNYPD Discord, connected in Dashboard > Profile. Up to 5 listings per message, at most one message a minute (every 5 min on busy searches), 200 messages a day. Same filters as push.':
        'Un fil d’alertes privé dans le Discord SNYPD, à connecter dans Tableau de bord > Profil. Jusqu’à 5 annonces par message, au plus un message par minute (toutes les 5' + NB + 'min sur les recherches chargées), 200 messages par jour. Mêmes filtres que les push.',
    'Worth it to test SNYPD on a real search before paying. After the trial it only checks while your dashboard is open.':
        'Utile pour tester SNYPD sur une vraie recherche avant de payer. Après l’essai, il ne vérifie que lorsque ton tableau de bord est ouvert.',
    'Worth it when you keep watching the same search for more than a month. Just one item to find? The Hunt Pass is cheaper.':
        'Rentable si tu surveilles la même recherche plus d’un mois. Un seul article à trouver' + NB + '? Le Hunt Pass revient moins cher.',
    'Worth it when you want one specific item, like a console or a jacket in your size, and want to stop once you have it.':
        'Rentable si tu cherches un article précis, comme une console ou une veste à ta taille, et veux t’arrêter une fois trouvé.',
    'Worth it when you hunt two things at once, like two sizes or two brands, or one item on two Vinted sites.':
        'Rentable si tu cherches deux choses à la fois, comme deux tailles ou deux marques, ou un article sur deux sites Vinted.',
    'Worth it when you resell: several searches running, and a quick price check before you buy so you know there is margin.':
        'Rentable si tu revends' + NB + ': plusieurs recherches actives, et une vérification de prix rapide avant d’acheter pour savoir s’il y a de la marge.',
    'Worth it when 5 searches are not enough: many brands, sizes or Vinted sites at once, at the lowest price per search.':
        'Rentable quand 5 recherches ne suffisent pas' + NB + ': beaucoup de marques, tailles ou sites Vinted à la fois, au prix par recherche le plus bas.',
    'START FREE': 'COMMENCER GRATUITEMENT',
    'START KICKSTART': 'CHOISIR KICKSTART',
    'START PRO': 'CHOISIR PRO',
    'START ELITE': 'CHOISIR ELITE',
    'Open dashboard →': 'Ouvrir le tableau de bord →',
    'Code applied at checkout for Kickstart and Pro:': 'Code appliqué au paiement pour Kickstart et Pro' + NB + ':',
    'Manage subscription →': 'Gérer l’abonnement →',
    'Your plan:': 'Ton plan' + NB + ':',
    'Free stops when you close the tab.': 'Free s’arrête quand tu fermes l’onglet.',
    'Free has no time limit. Upgrade here when it pays for itself.': 'Free n’a pas de limite de durée. Passe à un plan payant ici quand il est rentable.',
    'Nothing to cancel': 'Rien à résilier',
    'Monthly': 'Mensuel',
    '/ mo': '/ mois',
    'Renews': 'Renouvellement',
    'Until you cancel.': 'Jusqu’à ta résiliation.',
    'Card needed': 'Carte nécessaire',
    # fit quiz
    'YOUR FIT': 'TON PLAN',
    'Not sure? Start with your goal.': 'Tu hésites' + NB + '? Commence par ton objectif.',
    "We'll point at the smallest plan that fits.": 'On t’indique le plus petit plan qui convient.',
    'HOW MANY SEARCHES?': 'COMBIEN DE RECHERCHES' + NB + '?',
    'Try SNYPD on one real search.': 'Essaie SNYPD sur une vraie recherche.',
    'Pause one any time to free the slot.': 'Mets-en une en pause à tout moment pour libérer la place.',
    # comparison table
    'Every detail, side by side.': 'Chaque détail, côte à côte.',
    'SNYPD plans compared. Prices per month, VAT included.': 'Les plans SNYPD comparés. Prix par mois, TVA incluse.',
    'FEATURE': 'FONCTION',
    'Price per month': 'Prix par mois',
    'VAT included.': 'TVA incluse.',
    'Active Vinted searches': 'Recherches Vinted actives',
    'Runs 24/7, dashboard closed': 'Tourne 24h/24, tableau de bord fermé',
    'Runs with your dashboard closed': 'Tourne tableau de bord fermé',
    'Tab open only': 'Onglet ouvert seulement',
    'First 3 days only': '3 premiers jours seulement',
    '10 in the first 3 days': '10 pendant les 3 premiers jours',
    '10 in total': '10 au total',
    '24/7 for 3 days, then dashboard open': '24h/24 pendant 3 jours, puis tableau de bord ouvert',
    'Free: 24/7 for the first 3 days after you save your first search, then only while your dashboard is open.':
        'Free' + NB + ': 24h/24 pendant les 3 premiers jours après ta première recherche enregistrée, puis seulement tant que ton tableau de bord est ouvert.',
    'Check speed': 'Vitesse de vérification',
    'About every 30 seconds to a minute. Same on every plan.':
        'Environ toutes les 30 secondes à une minute. Pareil sur tous les plans.',
    'Same': 'Pareil',
    'Push notifications': 'Notifications push',
    'Phone and desktop. On iPhone, add SNYPD to your Home Screen first.': 'Téléphone et ordinateur. Sur iPhone, ajoute d’abord SNYPD à ton écran d’accueil.',
    'Matches in your dashboard': 'Annonces dans ton tableau de bord',
    'Kept about 30 minutes while the listing is up.': 'Gardées environ 30 minutes tant que l’annonce est en ligne.',
    'One alert per listing': 'Une alerte par annonce',
    'The same listing never alerts you twice.': 'La même annonce ne te prévient jamais deux fois.',
    'Every Vinted site in Europe and the US': 'Tous les sites Vinted d’Europe et des États-Unis',
    '26 sites. Prices in that site’s currency.': '26 sites. Prix dans la devise du site.',
    'Market Report price checks': 'Vérifications de prix Market Report',
    'Typical asking price and range, split by condition. Shows no price when the data is too thin.':
        'Prix demandé typique et fourchette, par état. N’affiche aucun prix quand les données sont trop maigres.',
    'Price checks per day': 'Vérifications de prix par jour',
    'Up to 20 an hour.': 'Jusqu’à 20 par heure.',
    'No pushes overnight, if you want.': 'Pas de notifications la nuit, si tu veux.',
    'Founding member': 'Membre fondateur',
    'First 100 accounts, free included. Keep Pro at €24.99 a month for life.': 'Les 100 premiers comptes, gratuits compris. Gardent Pro à 24,99' + NB + '€ par mois à vie.',
    'Included': 'Inclus',
    'Not included': 'Non inclus',
    'YES': 'OUI',
    'Cancel any time': 'Résiliable à tout moment',
    'VAT incl. · monthly · cancel any time': 'TVA incl. · mensuel · résiliable à tout moment',
    # how billing works
    'How billing works.': 'Comment marche la facturation.',
    'BILLING': 'FACTURATION',
    'VAT INCLUDED': 'TVA INCLUSE',
    'The price you see is the price you pay each month. Checkout runs through Whop, which handles the payment and the VAT.':
        'Le prix affiché est celui que tu paies chaque mois. Le paiement passe par Whop, qui gère le paiement et la TVA.',
    'MONTHLY, UNTIL YOU CANCEL': 'MENSUEL, JUSQU’À TA RÉSILIATION',
    'Paid plans renew every month. No annual lock-in, no set-up fee.': 'Les plans payants se renouvellent chaque mois. Pas d’engagement annuel, pas de frais d’installation.',
    '14-DAY REFUND': 'REMBOURSEMENT SOUS 14 JOURS',
    '14-day refund': 'Remboursement sous 14 jours',
    'Not happy? Email': 'Pas satisfait' + NB + '? Écris à',
    'within 14 days of your first payment for a plan and we refund it in full.': 'dans les 14 jours suivant ton premier paiement pour un plan et on te rembourse intégralement.',
    'CANCEL ANY TIME': 'RÉSILIABLE À TOUT MOMENT',
    'In your': 'Dans ton',
    'Whop account': 'compte Whop',
    ', or Account → Manage subscription in SNYPD. Your plan runs to the end of the month you paid for.':
        ', ou Compte → Gérer l’abonnement dans SNYPD. Ton plan continue jusqu’à la fin du mois payé.',
    'Access runs to the end of the paid month.': 'L’accès continue jusqu’à la fin du mois payé.',
    'On your first payment for a plan.': 'Sur ton premier paiement pour un plan.',
    'USE YOUR SNYPD EMAIL': 'UTILISE TON E-MAIL SNYPD',
    'Checkout is filled in with your account email. Keep it, so your plan links to your account straight away.':
        'Le paiement est prérempli avec l’e-mail de ton compte. Garde-le, pour que ton plan soit lié à ton compte tout de suite.',
    'Close checkout': 'Fermer le paiement',
    'KICKSTART checkout': 'Paiement KICKSTART',
    'PRO checkout': 'Paiement PRO',
    'ELITE checkout': 'Paiement ELITE',
    # other tiles / sections
    'HOW IT WORKS': 'COMMENT ÇA MARCHE',
    'MONITORING': 'SURVEILLANCE',
    'ALERTS': 'ALERTES',
    'PRICE DATA': 'DONNÉES DE PRIX',
    'COMMUNITY': 'COMMUNAUTÉ',
    'YOUR VINTED ACCOUNT': 'TON COMPTE VINTED',
    'BUILT FOR DAILY SOURCING': 'CONÇU POUR SOURCER CHAQUE JOUR',
    'Never needed. SNYPD reads public listings only. You buy on Vinted yourself.': 'Jamais nécessaire. SNYPD lit uniquement les annonces publiques. Tu achètes toi-même sur Vinted.',
    'JOIN THE DISCORD': 'REJOINDRE LE DISCORD',
    'DISCORD': 'DISCORD',
    # FAQ
    'FAQ': 'FAQ',
    'Plan questions.': 'Questions sur les plans.',
    'Is Free actually free?': 'Free est vraiment gratuit' + NB + '?',
    'Yes. No card and no time limit. One search: for the first 3 days after you save it, it runs 24/7 with alerts like a paid plan; after that it is checked while your dashboard is open.':
        'Oui. Sans carte et sans limite de durée. Une recherche' + NB + ': pendant les 3 premiers jours après l’avoir enregistrée, elle tourne 24h/24 avec les alertes comme un plan payant' + NB + '; ensuite elle est vérifiée tant que ton tableau de bord est ouvert.',
    'Is there a free trial?': 'Y a-t-il un essai gratuit' + NB + '?',
    'Yes. Free runs your first search 24/7 with alerts for 3 days (72 h), counted from when you save it, with no card. If it finds nothing in that time, we add 2 more days once. After that, Free keeps that one search for as long as you like, checked while your dashboard is open.':
        'Oui. Free fait tourner ta première recherche 24h/24 avec les alertes pendant 3 jours (72' + NB + 'h), à compter de son enregistrement, sans carte. Si elle ne trouve rien pendant ce temps, on ajoute 2 jours de plus, une seule fois. Ensuite, Free garde cette recherche aussi longtemps que tu veux, vérifiée tant que ton tableau de bord est ouvert.',
    'Do paid plans find listings faster?': 'Les plans payants trouvent-ils les annonces plus vite' + NB + '?',
    'No. Every plan checks about every 30 seconds to a minute. Paid plans add searches and keep checking with your dashboard closed.':
        'Non. Tous les plans vérifient environ toutes les 30 secondes à une minute. Les plans payants ajoutent des recherches et continuent de vérifier tableau de bord fermé.',
    'Do you need my Vinted login?': 'Vous avez besoin de mes identifiants Vinted' + NB + '?',
    'Never. SNYPD reads public listings only. It never logs in, buys or messages anyone.': 'Jamais. SNYPD lit uniquement les annonces publiques. Il ne se connecte jamais, n’achète rien et n’écrit à personne.',
    'How do I pay?': 'Comment je paie' + NB + '?',
    'By card, PayPal, or Apple Pay or Google Pay on devices that support them, through Whop’s secure checkout on this page. The Hunt Pass also takes Bancontact, Satispay, bank transfer and crypto; with bank transfer or crypto your access starts once the payment has cleared, which can take a while. SNYPD never sees your card or PayPal details.':
        'Par carte, PayPal, ou avec Apple Pay ou Google Pay sur les appareils compatibles, via le paiement sécurisé de Whop sur cette page. Le Hunt Pass accepte aussi Bancontact, Satispay, le virement bancaire et la crypto' + NB + '; avec un virement ou de la crypto, ton accès démarre une fois le paiement reçu, ce qui peut prendre un moment. SNYPD ne voit jamais les données de ta carte ou de ton compte PayPal.',
    'What are Discord alerts?': 'Que sont les alertes Discord' + NB + '?',
    'Your matches, also sent to a private thread in the SNYPD Discord that only you can see. Connect it in Dashboard > Profile > Notifications. Each message shows up to 5 listings with photo, price, size and condition, and an Open in Vinted button; at most one message a minute, or one every 5 minutes when your searches are busy, and 200 a day, with the same filters as your push alerts. Every paid plan and the Hunt Pass include it, and so does the 3-day free trial. After the trial the thread stays but goes quiet until you pick a plan. You can use push, Discord or both.':
        'Tes annonces trouvées, envoyées aussi dans un fil privé du Discord SNYPD que toi seul vois. Connecte-le dans Tableau de bord > Profil > Notifications. Chaque message montre jusqu’à 5 annonces avec photo, prix, taille et état, et un bouton Ouvrir dans Vinted' + NB + '; au plus un message par minute, ou un toutes les 5 minutes quand tes recherches sont chargées, et 200 par jour, avec les mêmes filtres que tes alertes push. Tous les plans payants et le Hunt Pass l’incluent, tout comme l’essai gratuit de 3 jours. Après l’essai, le fil reste mais se met en pause jusqu’à ce que tu choisisses un plan. Tu peux utiliser les push, Discord ou les deux.',
    'Which plan is worth it for me?': 'Quel plan est rentable pour moi' + NB + '?',
    'Count the searches you want running 24/7. One item you want to find once: the Hunt Pass (€3.99, 30 days, nothing to cancel). One search you keep: Solo (€5.99 a month). Two searches: Kickstart (€14.99). Reselling with several searches and checking prices before you buy: Pro (€24.99, 5 searches and the Market Report, €5.00 per search). Ten searches: Elite (€34.99, €3.50 per search, the lowest). Not sure? Start Free: the trial runs your first search 24/7 for 3 days, and you can upgrade when it has found you something.':
        'Compte les recherches que tu veux faire tourner 24h/24. Un seul article à trouver une fois' + NB + ': le Hunt Pass (3,99' + NB + '€, 30 jours, rien à résilier). Une recherche que tu gardes' + NB + ': Solo (5,99' + NB + '€ par mois). Deux recherches' + NB + ': Kickstart (14,99' + NB + '€). Tu revends avec plusieurs recherches et vérifies les prix avant d’acheter' + NB + ': Pro (24,99' + NB + '€, 5 recherches et le Market Report, 5,00' + NB + '€ par recherche). Dix recherches' + NB + ': Elite (34,99' + NB + '€, 3,50' + NB + '€ par recherche, le plus bas). Tu hésites' + NB + '? Commence avec Free' + NB + ': l’essai fait tourner ta première recherche 24h/24 pendant 3 jours, et tu peux passer à un plan payant quand elle t’a trouvé quelque chose.',
    'Does the price include VAT?': 'Le prix inclut-il la TVA' + NB + '?',
    'Yes. €5.99, €14.99, €24.99 and €34.99 a month are the full prices, VAT included. Buying for a company? Tick "buying on behalf of a company" at checkout.':
        'Oui. 5,99' + NB + '€, 14,99' + NB + '€, 24,99' + NB + '€ et 34,99' + NB + '€ par mois sont les prix complets, TVA incluse. Tu achètes pour une entreprise' + NB + '? Coche «' + NB + 'buying on behalf of a company' + NB + '» au moment du paiement.',
    'Does my plan renew automatically?': 'Mon plan se renouvelle-t-il automatiquement' + NB + '?',
    'Yes, every month, until you cancel. Cancel any time in your Whop account.': 'Oui, chaque mois, jusqu’à ta résiliation. Résilie à tout moment dans ton compte Whop.',
    'What happens when I cancel?': 'Que se passe-t-il quand je résilie' + NB + '?',
    'Your plan keeps running to the end of the month you paid for, then your account goes back to Free.': 'Ton plan continue jusqu’à la fin du mois payé, puis ton compte repasse en Free.',
    'Can I get a refund?': 'Puis-je être remboursé' + NB + '?',
    'Yes. Email': 'Oui. Écris à',
    'within 14 days of your first payment for a plan and we refund that payment in full.': 'dans les 14 jours suivant ton premier paiement pour un plan et on rembourse ce paiement intégralement.',
    'Can I change plan later?': 'Puis-je changer de plan plus tard' + NB + '?',
    'Upgrade here any time. To move between paid plans, manage your subscription in Whop, or email': 'Passe à un plan supérieur ici à tout moment. Pour changer entre plans payants, gère ton abonnement dans Whop, ou écris à',
    'and we will help you switch.': 'et on t’aidera à changer.',
    'What is a founding member?': 'C’est quoi un membre fondateur' + NB + '?',
    'The first 100 SNYPD accounts, free accounts included. All of those places are taken. If the Pro price ever goes up, founding members can keep Pro at €24.99 a month for as long as their account exists.':
        'Les 100 premiers comptes SNYPD, comptes gratuits compris. Toutes ces places sont prises. Si le prix de Pro augmente un jour, les membres fondateurs peuvent garder Pro à 24,99' + NB + '€ par mois aussi longtemps que leur compte existe.',
    'Paid plans renew every month until you cancel. Cancel any time. Full refund within 14 days of your first payment.':
        'Les plans payants se renouvellent chaque mois jusqu’à ta résiliation. Résiliable à tout moment. Remboursement intégral dans les 14 jours suivant ton premier paiement.',
    'Renews every month until you cancel. Cancel any time in your Whop account. Full refund within 14 days of your first payment: email heysnypd@gmail.com.':
        'Se renouvelle chaque mois jusqu’à ta résiliation. Résilie à tout moment dans ton compte Whop. Remboursement intégral dans les 14 jours suivant ton premier paiement' + NB + ': écris à heysnypd@gmail.com.',
    'Loading secure checkout...': 'Chargement du paiement sécurisé…',
    'Payment not completed. You were not charged. You can try again below.':
        'Paiement non abouti. Tu n’as pas été débité. Tu peux réessayer ci-dessous.',
    'Something else?': 'Autre chose' + NB + '?',
    ', the': ', le',
    'or the': 'ou la',
    'full FAQ': 'FAQ complète',
    # nav / footer
    'MENU': 'MENU', 'Menu': 'Menu', 'Main': 'Principal', 'Footer': 'Pied de page',
    'SNYPD · NOT AFFILIATED WITH VINTED': 'SNYPD · NON AFFILIÉ À VINTED',
    'Reads public listings only.': 'Lit uniquement les annonces publiques.',
    'Discord': 'Discord',
    'Privacy': 'Confidentialité',
    'Contact': 'Contact',
    'Cookies': 'Cookies',
})

# ====================================================================== account page (/account)
FR.update({
    'account': 'compte',
    'Account': 'Compte',
    'Back to Dashboard': 'Retour au tableau de bord',
    'Dashboard': 'Tableau de bord',
    'Filters': 'Filtres',
    'filters': 'filtres',
    'Overview': 'Aperçu',
    'Billing': 'Facturation',
    'Billing status': 'Statut de facturation',
    'Active': 'Actif',
    'active': 'actif',
    'Help': 'Aide',
    'How it works': 'Comment ça marche',
    'Pricing': 'Tarifs',
    'Sync': 'Synchroniser',
    'Manage': 'Gérer',
    'Manage billing': 'Gérer la facturation',
    'Manage subscription': 'Gérer l’abonnement',
    'Start now': 'Commencer',
    'Loading…': 'Chargement…',
    'Last updated —': 'Dernière mise à jour —',
    'Membership managed by Whop.': 'Abonnement géré par Whop.',
    'Need to change your plan or payment method?': 'Besoin de changer de plan ou de moyen de paiement' + NB + '?',
    'Plan limit': 'Limite du plan',
    'Pro pricing locked for life': 'Prix Pro garanti à vie',
    'Questions? Email': 'Des questions' + NB + '? Écris à',
    'Prefer chat?': 'Tu préfères le chat' + NB + '?',
    'Join the SNYPD Discord': 'Rejoins le Discord SNYPD',
    'New dashboard': 'Nouveau tableau de bord',
    'There is a new dashboard.': 'Il y a un nouveau tableau de bord.',
    'You can always go back.': 'Tu peux toujours revenir.',
    'Try it': 'Essayer',
    'While you wait:': 'En attendant' + NB + ':',
    'Questions first?': 'Une question d’abord' + NB + '?',
    'Ask in the SNYPD Discord': 'Pose-la sur le Discord SNYPD',
    'join the SNYPD Discord': 'rejoins le Discord SNYPD',
    'Renews on': 'Renouvellement le',
    'Your current plan supports up to:': 'Ton plan actuel permet jusqu’à' + NB + ':',
    'Be first. Stay ahead.': 'Sois le premier. Garde une longueur d’avance.',
    'PLAN': 'PLAN',
    'Couldn’t load account.': 'Impossible de charger le compte.',
    'Couldn’t load': 'Impossible de charger',
    'Couldn’t load billing information.': 'Impossible de charger les informations de facturation.',
    'No active membership. Upgrade to unlock SNYPD tracking.': 'Aucun abonnement actif. Passe à un plan payant pour débloquer la surveillance SNYPD.',
    '© 2026 SNYPD. Not affiliated with Vinted.': '© 2026 SNYPD. Non affilié à Vinted.',
})

FR_PATTERNS += [
    (r'^PLAN [-—] (FREE|SOLO|KICKSTART|PRO|ELITE)$', 'PLAN — $1'),
    (r'^(€[\d.]+) / mo$', '$1 / mois'),
    (r'^(.+) · (€[\d.]+) / MO INCL\. VAT$', '$1 · $2 / MOIS TTC'),
    (r'^· (€[\d.]+) / mo incl\. VAT$', '· $1 / mois TTC'),
    (r'^· €0, no card$', '· 0' + NB + '€, sans carte'),
]

FR_PATTERNS += [
    # history / profile / ranks
    (r'^(\d+) items held 45 days or more — still yours\?$', '$1 articles en stock depuis 45 jours ou plus — tu les as encore' + NB + '?'),
    (r'^⚠ Held (\d+)d — still yours\?$', '⚠ En stock depuis $1 j — tu l’as encore' + NB + '?'),
    (r'^Held (\d+)d$', 'En stock depuis $1 j'),
    (r'· bought (.+) → sold (.+)$', '· acheté $1 → vendu $2'),
    (r'· HELD (\d+)D$', '· EN STOCK $1 J'),
    (r'^\+(\d+) XP quality bonus$', '+$1 XP bonus qualité'),
    (r'^DAY (\d+)$', 'JOUR $1'),
    (r'^For the (\d+) selected$', 'Pour les $1 sélectionnés'),
    (r'^Founding member #(\d+)$', 'Membre fondateur #$1'),
    (r'^Realised profit: (.+)$', 'Bénéfice réalisé' + NB + ': $1'),
    (r'^Rank up — (.+)$', 'Nouveau rang — $1'),
    (r'^Show more \((\d+) older\)$', 'Voir plus ($1 plus anciennes)'),
    (r'^(\d+) new$', '$1 nouvelles'),
    # Market Insights
    (r'^(\d+) of (\d+) price checks left this hour$', 'encore $1 vérifications de prix sur $2 cette heure-ci'),
    (r'^(\d+) of (\d+) price check left this hour$', 'encore $1 vérification de prix sur $2 cette heure-ci'),
    (r'^(\d+) price checks left this hour$', 'encore $1 vérifications de prix cette heure-ci'),
    (r'^(\d+) price check left this hour$', 'encore $1 vérification de prix cette heure-ci'),
    # Trial price checks + non-EU note (11 Nov 2026)
    (r'^(\d+) of (\d+) trial price checks left$', 'encore $1 vérifications de prix d’essai sur $2'),
    (r'^(\d+) of (\d+) trial price check left$', 'encore $1 vérification de prix d’essai sur $2'),
    (r'^This listing is priced in ([A-Z]{3}), on a Vinted site outside the EU euro market\. These prices come from the EU site and may differ\.$',
     'Cette annonce est en $1, sur un site Vinted hors de la zone euro UE. Ces prix viennent du site UE et peuvent différer.'),
    (r'^Found (\d[\d,]*) listings, but$', 'On a trouvé $1 annonces, mais'),
    (r'^Most sit between (.+) and (.+)$', 'La plupart entre $1 et $2'),
    (r'^· (\d[\d,]*) listings$', '· $1 annonces'),
    (r'· only (\d[\d,]*) listings(\)?)$', '· seulement $1 annonces$2'),
    (r'^1 listing, not enough on its own$', '1 annonce, pas assez à elle seule'),
    (r'^(\d[\d,]*) listings, not enough on its own$', '$1 annonces, pas assez à elles seules'),
    (r'^under (.+) · ([Pp])riced to move fast$', 'moins de $1 · se vend vite'),
    (r'^to (.+) · [Cc]ompetitive$', 'jusqu’à $1 · compétitif'),
    (r'^to (.+) · Expect to wait$', 'jusqu’à $1 · attends-toi à patienter'),
    (r'^to (.+) · patient sellers$', 'jusqu’à $1 · vendeurs patients'),
    (r'^over (.+) · [Ll]ikely to sit unsold$', 'plus de $1 · risque de rester invendu'),
    (r'^(\d+)% of listings have already dropped their price since we started watching\.$',
     '$1' + NB + '% des annonces ont déjà baissé leur prix depuis qu’on les surveille.'),
    (r'^(\d+)% of these sellers have already cut their price since we started watching, by a median of (\d+)%\. Expect to negotiate, and price with that room built in\.$',
     '$1' + NB + '% de ces vendeurs ont déjà baissé leur prix depuis qu’on les surveille, de $2' + NB + '% en médiane. Attends-toi à négocier et prévois cette marge dans ton prix.'),
    (r'^(\d+)% have cut their price since we started watching, by a median of (\d+)%\.$',
     '$1' + NB + '% ont baissé leur prix depuis qu’on les surveille, de $2' + NB + '% en médiane.'),
    (r'^(\d+)% have cut their price since we started watching\.$', '$1' + NB + '% ont baissé leur prix depuis qu’on les surveille.'),
]

# Recoverable first-hunt and device-alert setup (October 2026).
FR.update({'Finish setting up alerts on this device': 'Termine la configuration des alertes sur cet appareil', 'Your hunt is saved. Set up notifications so you can hear about matching listings without watching the feed.': 'Ta recherche est enregistrée. Configure les notifications pour être prévenu des annonces correspondantes sans surveiller le flux.', 'Set up alerts': 'Configurer les alertes', 'Alerts are set up on this device. Background monitoring depends on your plan or trial.': 'Les alertes sont configurées sur cet appareil. La surveillance en arrière-plan dépend de ton plan ou de ton essai.', 'Your alert registration could not be confirmed. Try again.': 'La configuration de tes alertes n’a pas pu être confirmée. Réessaie.', 'Still setting up alerts. Wait a moment, then try again.': 'Configuration des alertes en cours. Patiente un instant, puis réessaie.', 'Alerts are ready to set up. Tap Try again to allow notifications.': 'Les alertes sont prêtes à être configurées. Appuie sur Réessayer pour autoriser les notifications.', 'Could not save this hunt. Check your connection and try again.': 'Impossible d’enregistrer cette recherche. Vérifie ta connexion et réessaie.', 'Try again': 'Réessayer'})

FR.update({'Your Free trial runs 24/7. Enable alerts on this device to receive matching listings. After the trial, Free checks while your dashboard is open.': 'Ton essai Free fonctionne 24h/24. Active les alertes sur cet appareil pour recevoir les annonces correspondantes. Après l’essai, Free vérifie les annonces tant que ton tableau de bord est ouvert.', 'Your seven-day background-monitoring trial starts when you save your first hunt. Alerts must be enabled on this device.': 'Ton essai de sept jours de surveillance en arrière-plan commence quand tu enregistres ta première recherche. Les alertes doivent être activées sur cet appareil.', 'Your 3-day background-monitoring trial starts when you save your first hunt. Alerts must be enabled on this device.': 'Ton essai de 3 jours de surveillance en arrière-plan commence quand tu enregistres ta première recherche. Les alertes doivent être activées sur cet appareil.', 'Could not check your trial status. Your hunt is saved; try again shortly.': 'Impossible de vérifier le statut de ton essai. Ta recherche est enregistrée ; réessaie dans un instant.'})
# Recoverable signup confirmation (15 October 2026).
FR.update({
    'Confirm your email': 'Confirme ton e-mail',
    'Enter your account email and the code from your latest SNYPD confirmation email. If an older email only has a link, request a new email below.': 'Saisis l’e-mail de ton compte et le code du dernier e-mail de confirmation SNYPD. Si un ancien e-mail contient seulement un lien, demande un nouvel e-mail ci-dessous.',
    'CONFIRMATION CODE': 'CODE DE CONFIRMATION',
    'CONFIRM EMAIL': 'CONFIRMER MON E-MAIL',
    'CONFIRMING…': 'CONFIRMATION…',
    'Enter the code from your latest confirmation email.': 'Saisis le code de ton dernier e-mail de confirmation.',
    'That confirmation could not be completed. Use the code from your latest email, or request a new email below. Already confirmed? Go back to log in.': 'La confirmation n’a pas abouti. Utilise le code du dernier e-mail ou demande un nouvel e-mail ci-dessous. Déjà confirmé ? Retourne à la connexion.',
    'Confirm your email to finish signing up. Enter your latest code below, or request a new email.': 'Confirme ton e-mail pour terminer ton inscription. Saisis ton dernier code ci-dessous ou demande un nouvel e-mail.',
    'Confirmation email requested. Use only the latest email; earlier codes may no longer work.': 'E-mail de confirmation demandé. Utilise uniquement le dernier e-mail ; les anciens codes peuvent ne plus fonctionner.',
})

# Solo plan + trial-ended offer (18 Oct 2026). Offer text approved by Tanush 17 Oct
# (outreach/21-conversion-plan.md); amounts checked in Whop's checkout 18 Oct.
FR.update({
    'Your one search, watched around the clock.': 'Ta recherche, surveillée 24h/24.',
    'Everything in Solo, plus:': 'Tout Solo, plus' + NB + ':',
    'START SOLO': 'CHOISIR SOLO',
    'SOLO checkout': 'Paiement SOLO',
    'MANAGE SUBSCRIPTION': 'GÉRER L’ABONNEMENT',
    'CHANGE PLAN IN WHOP': 'CHANGER DE PLAN DANS WHOP',
    'CANCEL IN WHOP': 'RÉSILIER DANS WHOP',
    'Your trial ended: 50% off your first month': 'Ton essai est terminé' + NB + ': -50' + NB + '% sur ton premier mois',
})
FR_PATTERNS += [
    (r'^UPGRADE TO (SOLO|KICKSTART|PRO|ELITE)$', 'PASSER À $1'),
    (r'^Until (.+): Kickstart €7\.49 or Pro €12\.49 for the first month, code SNYPD50 already applied\. Or Solo, €5\.99/month for 1 search 24/7\.$',
     'Jusqu’au $1' + NB + ': Kickstart 7,49' + NB + '€ ou Pro 12,49' + NB + '€ le premier mois, code SNYPD50 déjà appliqué. Ou Solo, 5,99' + NB + '€/mois pour 1 recherche 24h/24.'),
]

# ====================================================================== marketing-email consent (19 Oct 2026)
FR.update({
    'Get SNYPD news by email?': 'Recevoir les nouvelles de SNYPD par e-mail' + NB + '?',
    'Product updates, Vinted tips and occasional offers. Unsubscribe in one click, or change it any time on your Account page.':
        'Nouveautés du produit, astuces Vinted et offres ponctuelles. Désabonne-toi en un clic, ou change d’avis quand tu veux sur ta page Compte.',
    'Yes, email me': 'Oui, écris-moi',
    'No thanks': 'Non merci',
    "Couldn't save your choice. Try again.": 'Impossible d’enregistrer ton choix. Réessaie.',
    'Email updates': 'Nouvelles par e-mail',
    'Product updates, Vinted tips and occasional offers': 'Nouveautés du produit, astuces Vinted et offres ponctuelles',
    "Couldn't save your email preference. Try again.": 'Impossible d’enregistrer ta préférence e-mail. Réessaie.',
    'Email updates on.': 'Nouvelles par e-mail activées.',
    'Email updates off. It can take up to an hour to apply.': 'Nouvelles par e-mail désactivées. La prise en compte peut prendre jusqu’à une heure.',
})

# ====================================================================== conversion Phase 0 (19 Oct 2026, migration 061)
# Dashboard: trial in hours under 2 days, what the hunt caught (my_trial_stats), paused state, plan after the first
# hunt, activation after checkout, "LIVE WHILE OPEN" for a Free hunt after the trial.
FR.update({
    'Your hunt is paused in the background': 'Ta recherche est en pause en arrière-plan',
    'Free only checks while this tab is open. Solo keeps one search running 24/7 for €5.99/month.':
        'Free ne vérifie que lorsque cet onglet est ouvert. Solo garde une recherche active 24h/24 pour 5,99' + NB + '€/mois.',
    'We added 2 days because your hunt found nothing in 3 days. Widen it: fewer filters or a higher max price.':
        'Nous avons ajouté 2 jours, car ta recherche n’a rien trouvé en 3 jours. Élargis-la' + NB + ': moins de filtres ou un prix max plus haut.',
    'Your hunt has not matched a new listing yet. A wider search (fewer filters, a higher max price) finds more.':
        'Ta recherche n’a encore trouvé aucune nouvelle annonce. Une recherche plus large (moins de filtres, un prix max plus haut) en trouve plus.',
    'Your hunt has not matched a new listing yet. If it finds nothing in 3 days, we add 2 more days, once.':
        'Ta recherche n’a encore trouvé aucune nouvelle annonce. Si elle ne trouve rien en 3 jours, nous ajoutons 2 jours, une fois.',
    'Your hunt is live. Keep it running after the trial': 'Ta recherche est lancée. Garde-la active après l’essai',
    'Activating your plan...': 'Activation de ton plan…',
    'Payment received. Your plan usually switches on within a minute; this page checks every 5 seconds.':
        'Paiement reçu. Ton plan s’active en général en moins d’une minute' + NB + '; cette page vérifie toutes les 5 secondes.',
    'Still waiting for Whop. Check that you paid with your SNYPD account email. If your plan is not on within 15 minutes, use the Support page and we will link it by hand.':
        'Toujours en attente de Whop. Vérifie que tu as payé avec l’e-mail de ton compte SNYPD. Si ton plan n’est pas actif dans 15 minutes, passe par la page Support et nous le relierons à la main.',
    'LIVE WHILE OPEN': 'ACTIVE ONGLET OUVERT',
    '24/7 for 3 days, then while your dashboard is open': '24h/24 pendant 3 jours, puis tant que ton tableau de bord est ouvert',
})
FR_PATTERNS += [
    (r'^Free 24/7 trial: (\d+) h left$', 'Essai Free 24h/24' + NB + ': encore $1' + NB + 'h'),
    (r'^Your hunt has matched 1 new listing since (.+)\.$', 'Ta recherche a trouvé 1 nouvelle annonce depuis le $1.'),
    (r'^Your hunt has matched (.+) new listings since (.+)\.$', 'Ta recherche a trouvé $1 nouvelles annonces depuis le $2.'),
    (r'^(.+) new listings matched your hunt since your trial ended, while it was paused\. Cheapest: (.+)\.$',
     '$1 nouvelles annonces correspondaient à ta recherche depuis la fin de l’essai, pendant sa pause. La moins chère' + NB + ': $2.'),
    (r'^(.+) new listings matched your hunt since your trial ended, while it was paused\.$',
     '$1 nouvelles annonces correspondaient à ta recherche depuis la fin de l’essai, pendant sa pause.'),
    (r'^During your trial, your hunt matched (.+) new listings\.$', 'Pendant ton essai, ta recherche a trouvé $1 nouvelles annonces.'),
    (r'^You picked (Solo|Kickstart|Pro|Elite) at sign-up\. Start it now and your hunt keeps running 24/7 when the trial ends\.$',
     'Tu as choisi $1 à l’inscription. Démarre-le maintenant et ta recherche reste active 24h/24 à la fin de l’essai.'),
    (r'^Start (Solo|Kickstart|Pro|Elite)$', 'Démarrer $1'),
]

# ===== Phase 1 site (Hunt Pass, Solo offer)
# /plans (20 Oct 2026): the Hunt Pass (FR name "Pass 30 jours", owner-approved), EUR 3.99 once, 1 search 24/7 for
# 30 days, no renewal; the trial-ended code now also covers Solo. Texts with a price are PATTERNS (the price comes
# from plans.json and money() turns "€3.99" into "3,99 €"); texts with 30 / 14 days are exact keys (re-check after a
# change to plans.json passes[].days or refund.days).
FR.update({
    'Code applied at checkout for Solo, Kickstart and Pro:': 'Code appliqué au paiement pour Solo, Kickstart et Pro' + NB + ':',
    'HUNT PASS': 'PASS 30 JOURS',
    'PASS': 'PASS',
    'NO SUBSCRIPTION': 'SANS ABONNEMENT',
    'once': 'en une fois',
    'VAT incl. · one-time payment · nothing to cancel': 'TVA incl. · paiement unique · rien à résilier',
    'One item to find? Pay once and hunt it for 30 days.': 'Un seul article à trouver' + NB + '? Paie une fois et cherche-le pendant 30 jours.',
    'Same as Solo, for 30 days:': 'Comme Solo, pendant 30 jours' + NB + ':',
    'Ends after 30 days: no renewal, nothing to cancel': 'S’arrête après 30 jours' + NB + ': pas de renouvellement, rien à résilier',
    'GET HUNT PASS': 'PRENDRE LE PASS 30 JOURS',
    'INCLUDED IN YOUR PLAN': 'INCLUS DANS TON PLAN',
    'HUNT PASS checkout': 'Paiement PASS 30 JOURS',
    'Paid plans renew every month until you cancel. Cancel any time. Full refund within 14 days of your first payment. The Hunt Pass is paid once and does not renew.':
        'Les plans payants se renouvellent chaque mois jusqu’à ta résiliation. Résiliable à tout moment. Remboursement intégral dans les 14 jours suivant ton premier paiement. Le Pass 30 jours se paie une seule fois et ne se renouvelle pas.',
    'Everything in the Solo column for 30 days, paid once, VAT included. No renewal, nothing to cancel. Full refund within 14 days of the payment.':
        'Tout ce que contient la colonne Solo, pendant 30 jours, payé une seule fois, TVA incluse. Pas de renouvellement, rien à résilier. Remboursement intégral dans les 14 jours suivant le paiement.',
    'Yes, every month, until you cancel. Cancel any time in your Whop account. The Hunt Pass is the exception: it is paid once and ends after 30 days.':
        'Oui, chaque mois, jusqu’à ta résiliation. Résilie à tout moment dans ton compte Whop. Seule exception' + NB + ': le Pass 30 jours se paie une seule fois et s’arrête après 30 jours.',
    'Can I pay once, without a subscription?': 'Puis-je payer une seule fois, sans abonnement' + NB + '?',
    'One payment. 1 search watched 24/7 for 30 days, then it ends: no renewal, nothing to cancel. Full refund within 14 days of the payment: email heysnypd@gmail.com.':
        'Un seul paiement. 1 recherche surveillée 24h/24 pendant 30 jours, puis elle s’arrête' + NB + ': pas de renouvellement, rien à résilier. Remboursement intégral dans les 14 jours suivant le paiement' + NB + ': écris à heysnypd@gmail.com.',
})
FR_PATTERNS += [
    (r'^One item, no subscription\? Hunt Pass: (€[\d.]+) once, (\d+) days →$',
     'Un seul article, sans abonnement' + NB + '? Pass 30 jours' + NB + ': $1 en une fois, $2 jours →'),
    (r'^HUNT PASS · (€[\d.]+) ONCE$', 'PASS 30 JOURS · $1 EN UNE FOIS'),
    (r'^HUNT PASS · (€[\d.]+) ONCE INCL\. VAT$', 'PASS 30 JOURS · $1 EN UNE FOIS TTC'),
    (r'^Yes: the Hunt Pass\. One payment of (€[\d.]+), VAT included, and 1 Vinted search is watched 24/7 with push alerts for (\d+) days, like Solo\. Then it simply ends: no renewal, no subscription, nothing to cancel\. It suits hunting one specific item, like a console or a jacket in your size\. Full refund within (\d+) days of the payment\. For ongoing hunting, Solo is (€[\d.]+) a month\.$',
     'Oui' + NB + ': le Pass 30 jours. Un seul paiement de $1, TVA incluse, et 1 recherche Vinted est surveillée 24h/24 avec alertes push pendant $2 jours, comme avec Solo. '
     'Ensuite, il s’arrête tout simplement' + NB + ': pas de renouvellement, pas d’abonnement, rien à résilier. Idéal pour chercher un article précis, comme une console ou une veste à ta taille. '
     'Remboursement intégral dans les $3 jours suivant le paiement. Pour chercher en continu, Solo coûte $4 par mois.'),
]

# ===== Phase 1 dashboard (Hunt Pass holder, STAY50 offer incl. Solo, broad-hunt notice), 20 Oct 2026
FR.update({
    'Free only checks while this tab is open. Solo keeps one search running 24/7 for €5.99/month, or €3.99 once for a 30-day Hunt Pass.':
        'Free ne vérifie que lorsque cet onglet est ouvert. Solo garde une recherche active 24h/24 pour 5,99' + NB + '€/mois, ou le Pass 30 jours pour 3,99' + NB + '€ en une fois.',
    'After that your hunt only runs while this tab is open. Keep it 24/7: another 30-day pass for €3.99, or Solo at €5.99/month.':
        'Ensuite, ta recherche ne tourne que lorsque cet onglet est ouvert. Garde-la 24h/24' + NB + ': un nouveau Pass 30 jours pour 3,99' + NB + '€, ou Solo à 5,99' + NB + '€/mois.',
    'Renew': 'Renouveler',
    'This hunt is very broad': 'Cette recherche est très large',
    'Edit hunt': 'Modifier la recherche',
    'Keep it': 'La garder',
    'Plan: HUNT PASS': 'Plan' + NB + ': PASS 30 JOURS',
    'Start Hunt Pass': 'Prendre le Pass 30 jours',
})
FR_PATTERNS += [
    (r'^Until (.+): Solo €2\.99, Kickstart €7\.49 or Pro €12\.49 for the first month, code ([A-Z0-9]+) already applied\. Or a 30-day Hunt Pass, €3\.99 once\.$',
     'Jusqu’au $1' + NB + ': Solo 2,99' + NB + '€, Kickstart 7,49' + NB + '€ ou Pro 12,49' + NB + '€ le premier mois, code $2 déjà appliqué. Ou le Pass 30 jours, 3,99' + NB + '€ en une fois.'),
    (r'^Your Hunt Pass ends on (.+)$', 'Ton Pass 30 jours se termine le $1'),
    (r'^About (\d+) new listings an hour match "(.+)": more than anyone can open, so alerts become noise\. On Vinted, add a size or a max price, copy the link and paste it into this hunt\.$',
     'Environ $1 nouvelles annonces par heure correspondent à «' + NB + '$2' + NB + '»' + NB + ': plus que personne ne peut en ouvrir, et les alertes deviennent du bruit. Sur Vinted, ajoute une taille ou un prix max, copie le lien et colle-le dans cette recherche.'),
    (r'^You picked Hunt Pass at sign-up\. Start it now and your hunt keeps running 24/7 when the trial ends\.$',
     'Tu as choisi le Pass 30 jours à l’inscription. Prends-le maintenant et ta recherche reste active 24h/24 à la fin de l’essai.'),
]

# ===== Calm mode (migration 064, 23 Oct 2026): per-hunt alert style in the first-hunt wizard (new step 2 of 3)
# and in the Filters sheet. "Every match" = today's behaviour; "Calm" = first find at once, then at most one
# summary per 15 or 30 min (backend push.py; the push text itself is translated in sw.js).
FR.update({
    'Step 1 of 3': 'Étape 1 sur 3',
    'Step 2 / 3': 'Étape 2 / 3',
    'Step 3 / 3': 'Étape 3 / 3',
    'How should we alert you?': 'Comment veux-tu être prévenu' + NB + '?',
    'We still check this hunt about every 30 seconds to a minute. This only sets how often your phone buzzes. Change it anytime in Filters.':
        'On vérifie toujours ta recherche environ toutes les 30 secondes à une minute. Ce choix règle seulement la fréquence des notifications. Tu peux le changer à tout moment dans Filtres.',
    'Alert style': 'Type d’alerte',
    'Every match': 'Chaque annonce',
    'Be first on every new listing. Best for resellers.': 'Sois le premier sur chaque nouvelle annonce. Idéal pour les revendeurs.',
    'Calm': 'Calme',
    'The first find right away, then at most one summary every 15 or 30 min.':
        'La première trouvaille tout de suite, puis au plus un résumé toutes les 15 ou 30 min.',
    'Summary every': 'Résumé toutes les',
    'Continue': 'Continuer',
    'Could not save this choice. Try again; your hunt is already running.':
        'Impossible d’enregistrer ce choix. Réessaie' + NB + '; ta recherche tourne déjà.',
    'ALERTS': 'ALERTES',
    'Alerts for this hunt': 'Alertes pour cette recherche',
})
FR_PATTERNS += [
    (r'^Calm - (\d+) min$', 'Calme - $1 min'),
    (r'^Calm: the first find right away, then at most one summary every (\d+) min\.$',
     'Calme' + NB + ': la première trouvaille tout de suite, puis au plus un résumé toutes les $1 min.'),
]

# ===== Broad-hunt notice: Switch to Calm (23 Oct 2026). Sets that hunt to Calm / 15 min (migration 064).
FR.update({
    'Switch to Calm': 'Passer en Calme',
    'Could not switch this hunt. Try again, or change it in Filters.':
        'Impossible de changer cette recherche. Réessaie, ou change-la dans Filtres.',
})
FR_PATTERNS += [
    (r'^Done: "(.+)" now sends at most one summary every 15 min\. Change it anytime in Filters\.$',
     'C’est fait' + NB + ': «' + NB + '$1' + NB + '» envoie désormais au plus un résumé toutes les 15 min. Tu peux le changer à tout moment dans Filtres.'),
    # Flood card "Only the cheap ones" (16 Nov 2026): sets that hunt to push_mode cheap.
    (r'^Done: "(.+)" now sends a push only for the cheap finds\. The Feed still shows everything\. Change it anytime in Filters\.$',
     'C’est fait' + NB + ': «' + NB + '$1' + NB + '» envoie désormais une notification seulement pour les trouvailles les moins chères. Le Feed montre toujours tout. Tu peux le changer à tout moment dans Filtres.'),
]

# ===== /plans chooser by goal (23 Oct 2026): nothing preselected; one item -> Hunt Pass, one search ongoing -> Solo,
# reselling -> Kickstart and up (count of searches + optional price checks).
FR.update({
    'WHAT ARE YOU HUNTING FOR?': 'QUE CHERCHES-TU' + NB + '?',
    'ONE ITEM, THEN DONE': 'UN ARTICLE, PUIS C’EST FINI',
    'A console, a jacket in your size: find it and stop.': 'Une console, une veste à ta taille' + NB + ': tu la trouves, tu arrêtes.',
    'ONE SEARCH, ONGOING': 'UNE RECHERCHE, EN CONTINU',
    'Keep watching the same search, month after month.': 'Surveiller la même recherche, mois après mois.',
    'STOCK TO RESELL': 'DU STOCK À REVENDRE',
    'Several searches to source items you sell on.': 'Plusieurs recherches pour trouver des articles à revendre.',
    "Pick what you're hunting for and we'll show the plan that fits.": 'Choisis ce que tu cherches et on t’indique le plan qui convient.',
    '1 active search': '1 recherche active',
    'Renews monthly, cancel any time': 'Renouvelé chaque mois, résiliable à tout moment',
    'NO': 'NON',
})
FR_PATTERNS += [
    (r'^(\d+) active searches$', '$1 recherches actives'),
    (r'^(€[\d.]+) once$', '$1 en une fois'),
    (r'^· (€[\d.]+) once incl\. VAT$', '· $1 en une fois TTC'),
    (r'^Still hunting after (\d+) days\? Solo: (€[\d.]+) / mo →$', 'Encore en chasse après $1 jours' + NB + '? Solo' + NB + ': $2 / mois →'),
]


# First-hunt price controls, 23 October 2026.
FR.update({
    'Minimum price (optional)': 'Prix minimum (facultatif)',
    "Lower or clear the minimum to include cheaper items. Like Vinted's search, matches can include words in the description.": 'Baisse ou efface le minimum pour inclure les articles moins chers. Comme sur Vinted, les résultats peuvent contenir les mots dans la description.',
    "Like Vinted's search, matches can include words in the description.": 'Comme sur Vinted, les résultats peuvent contenir les mots dans la description.',
    'Use a minimum of zero or more and a maximum above zero, or leave them blank.': 'Indique un minimum de zéro ou plus et un maximum supérieur à zéro, ou laisse les champs vides.',
    'Minimum price must be below maximum price. Lower or clear the minimum.': 'Le prix minimum doit être inférieur au maximum. Baisse ou efface le minimum.',
})
FR_PATTERNS += [(r'^Min ([A-Z]{3})$', 'Min $1')]

# Checkout recovery: keep these keys aligned with plans.html.
FR.update({
    "RELOAD TO CHECK PLAN": "RECHARGER POUR VÉRIFIER LE PLAN",
    "CHECKING YOUR PLAN": "VÉRIFICATION DE TON PLAN",
    "PLAN UNAVAILABLE": "PLAN INDISPONIBLE",
    "Checkout could not load here. Continue on Whop using your SNYPD account email:": "Le paiement n’a pas pu charger ici. Continue sur Whop avec l’e-mail de ton compte SNYPD :",
    "Enter promo code": "Saisis le code promo",
    "and check the total before paying.": "et vérifie le total avant de payer.",
    "CONTINUE TO WHOP": "CONTINUER SUR WHOP"
})

# Plan kept after a closed checkout (12 Dec 2026): keep these keys aligned with plans.html keepPlan().
FR.update({
    "You picked": "Tu as choisi",
    "once, no subscription.": "une fois, sans abonnement.",
    "a month, cancel any time.": "par mois, résiliable à tout moment.",
    "Nothing was charged.": "Rien n’a été débité.",
    "Continue to payment": "Continuer vers le paiement",
})

# ---------------------------------------------------------------- price check on Feed cards (Session 66, 4 Nov 2026)
FR.update({
    'Sort': 'Trier',
    'Newest': 'Plus récentes',
    'Best price first': 'Meilleur prix d’abord',
    'Cheapest 25% only': 'Les 25' + NB + '% les moins chères',
    'Price checks on every find: Solo and up': 'Le prix comparé sur chaque trouvaille' + NB + ': dès Solo',
    'No find in the cheapest 25% right now.': 'Aucune trouvaille dans les 25' + NB + '% les moins chères pour l’instant.',
    'Price check · Solo and up': 'Prix comparé · dès Solo',
})
FR_PATTERNS += [
    (r"^(.+) under this hunt's usual price$", '$1 sous le prix habituel de cette recherche'),
    (r"^Cheaper than (\d+)% of this hunt's finds this week$", 'Moins cher que $1' + NB + '% des trouvailles de cette recherche cette semaine'),
    (r"^Pricier than (\d+)% of this hunt's finds this week$", 'Plus cher que $1' + NB + '% des trouvailles de cette recherche cette semaine'),
    (r"^(\d+) new listings$", '$1 nouvelles annonces'),
    (r"^(\d+) listings$", '$1 annonces'),
    (r"^(\d+) listings in 14 days$", '$1 annonces en 14 jours'),
    (r"^(\d+) listings in 7 days$", '$1 annonces en 7 jours'),
    (r"^Under €(\d+)$", 'Moins de $1' + NB + '€'),
    (r"^max €(\d+)$", 'max $1' + NB + '€'),
    (r"^(\d+) new listings found by your hunts\.$", '$1 nouvelles annonces trouvées par tes recherches.'),
    (r"^([+-]?\d+)%$", '$1' + NB + '%'),
    (r"^Only (\d+)% of this hunt's finds this week cost more$", 'Seulement $1' + NB + '% des trouvailles de cette recherche cette semaine coûtent plus cher'),
    (r"^Not found in any listing of the last 14 days, so left out of this price: (.+)$",
     'Absent de toutes les annonces des 14 derniers jours, donc pas pris en compte dans ce prix' + NB + ': $1'),
    (r'^same condition · (\d+) finds compared$', 'même état · $1 annonces comparées'),
]

# ---------------------------------------------------------------- Market price fix (Session 66, 4 Nov 2026)
FR.update({
    'Compared on:': 'Comparé sur' + NB + ':',
    'Ignored (tap to add back):': 'Ignoré (touche pour remettre)' + NB + ':',
    'Too few listings with every word. Try without:': 'Trop peu d’annonces avec tous ces mots. Essaie sans' + NB + ':',
    'Looks like:': 'On dirait' + NB + ':',
    'Not sure what to type? Describe what you want in your own words.': 'Tu ne sais pas quoi taper' + NB + '? Décris ce que tu veux avec tes propres mots.',
    'Suggest a search': 'Proposer une recherche',
    'Pick one. It fills in the search for you.': 'Choisis-en une. Elle remplit la recherche pour toi.',
    'very busy search': 'recherche très chargée',
    'Suggested by AI, checked against our Vinted listings. It can be wrong.': 'Proposé par une IA, vérifié avec nos annonces Vinted. Elle peut se tromper.',
    'Describe something else': 'Décrire autre chose',
    'Show me ideas': 'Montre-moi des idées',
    'Ideas from Vinted right now. Pick one, it fills in the search.': 'Des idées sur Vinted en ce moment. Choisis-en une, elle remplit la recherche.',
    'No idea fits that. Try another type or a higher budget.': 'Aucune idée ne correspond. Essaie un autre type ou un budget plus élevé.',
    'Narrow it down:': 'Précise' + NB + ':',
    'From our own Vinted listings, not an AI guess. Asking prices, not sold prices.': 'D’après nos propres annonces Vinted, pas une supposition d’IA. Prix demandés, pas les prix réellement payés.',
    'price rising': 'prix en hausse',
    'Ask about an item: what it costs, whether its price is rising, or what to hunt.': 'Pose une question sur un article' + NB + ': son prix, si son prix monte, ou quoi chercher.',
    'e.g. is the carhartt jacket rising?': 'ex. la veste carhartt est-elle en hausse' + NB + '?',
    'Ask': 'Demander',
    'Answers come from our own Vinted listings. Asking prices, not sold prices.': 'Les réponses viennent de nos propres annonces Vinted. Prix demandés, pas les prix réellement payés.',
    'Full price check': 'Vérification de prix complète',
    'We do not track a trend for this item yet.': 'Nous ne suivons pas encore la tendance de cet article.',
    'Typical asking price:': 'Prix demandé typique' + NB + ':',
    'Range:': 'Fourchette' + NB + ':',
    'Rough guide, few listings.': 'Indication approximative, peu d’annonces.',
    'These words match too many different things for one price. Add a model name.': 'Ces mots correspondent à trop de choses différentes pour un seul prix. Ajoute un nom de modèle.',
    'Their prices are too far apart for one typical price. Open the full price check to see the range.': 'Leurs prix sont trop éloignés pour un seul prix typique. Ouvre la vérification de prix complète pour voir la fourchette.',
    'Not enough listings to give a price.': 'Pas assez d’annonces pour donner un prix.',
    'The listings changed too much to call a trend.': 'Les annonces ont trop changé pour parler de tendance.',
    'Price rising': 'Prix en hausse',
    'Price falling': 'Prix en baisse',
    'No clear move.': 'Pas de mouvement net.',
    'against the weeks before': 'par rapport aux semaines précédentes',
    'Sellers are cutting prices.': 'Les vendeurs baissent leurs prix.',
    'Ideas from Vinted right now. Tap one for its price.': 'Des idées sur Vinted en ce moment. Touche-en une pour voir son prix.',
    'Too many messages just now. Try again later.': 'Trop de messages à l’instant. Réessaie plus tard.',
    'SNYPD AI cannot answer right now. Use the price check above.': 'La SNYPD AI ne peut pas répondre pour le moment. Utilise la vérification de prix au-dessus.',
    'You have used your price checks for now. Try again later.': 'Tu as utilisé tes vérifications de prix pour l’instant. Réessaie plus tard.',
    'You have used your trial price checks. Price checks are part of Pro and Elite.': 'Tu as utilisé tes vérifications de prix d’essai. Elles font partie de Pro et Elite.',
    'I could not tell which item you mean. Name the brand and the model.': 'Je n’ai pas compris de quel article tu parles. Nomme la marque et le modèle.',
    'I can only answer about Vinted prices: what an item costs, whether it is rising, or what to hunt.': 'Je ne réponds que sur les prix Vinted' + NB + ': ce que coûte un article, s’il monte, ou quoi chercher.',
    'Checking our listings…': 'Je regarde nos annonces…',
    'You have used the SNYPD AI a lot just now. Type your search in the box above instead.': 'Tu as beaucoup utilisé la SNYPD AI à l’instant. Tape plutôt ta recherche dans le champ au-dessus.',
    'The SNYPD AI is not available right now. Type your search in the box above.': 'La SNYPD AI n’est pas disponible pour le moment. Tape ta recherche dans le champ au-dessus.',
    'No clear match in our listings. Try naming the brand and the item, for example "ralph lauren jumper".': 'Pas de correspondance claire dans nos annonces. Essaie de nommer la marque et l’article, par exemple «' + NB + 'ralph lauren jumper' + NB + '».',
    'Did this price check help?': 'Cette vérification de prix t’a aidé' + NB + '?',
    'Partly': 'En partie',
    'How should it work? (optional)': 'Comment ça devrait marcher' + NB + '? (facultatif)',
    'Could not save. Try again.': 'Impossible d’enregistrer. Réessaie.',
    'Several products match these words. Pick one for a sharper price:': 'Plusieurs produits correspondent à ces mots. Choisis-en un pour un prix plus précis' + NB + ':',
    'Product name suggested by AI, checked against our Vinted listings. It can be wrong.': 'Nom du produit proposé par une IA, vérifié avec nos annonces Vinted. Il peut être faux.',
    'size': 'taille', 'colour': 'couleur', 'year': 'année', 'condition': 'état', 'filler': 'mot vide',
    'not in our listings': 'absent de nos annonces', 'left out to find more': 'retiré pour trouver plus',
    # Weekly hunt report (Session 66 P6)
    'Your hunts this week': 'Tes recherches cette semaine',
    'vs last week': 'vs semaine dernière',
    'Cheapest find': 'Trouvaille la moins chère',
    'Open on Vinted': 'Ouvrir sur Vinted',
    'typical': 'typique',
    'Too mixed for one price': 'Trop mélangé pour un seul prix',
    'Too few to price yet': 'Encore trop peu pour un prix',
    # Hunt words check (Session 70, outreach/43)
    'This search needs every word in one listing': 'Il faut tous les mots dans une seule annonce',
    'Vinted only shows listings that contain all of:': 'Vinted ne montre que les annonces qui contiennent tous ces mots' + NB + ':',
    'That finds almost nothing.': 'Cela ne trouve presque rien.',
    'Watch one of them:': 'Surveille-en un seul' + NB + ':',
    'Check the spelling': 'Vérifie l’orthographe',
    'Did you mean:': 'Tu voulais dire' + NB + ':',
    'Long searches find little': 'Une longue recherche trouve peu',
    'Vinted only shows listings that contain every word. Try 2 or 3 words, for example a brand and an item.':
        'Vinted ne montre que les annonces qui contiennent tous les mots. Essaie 2 ou 3 mots, par exemple une marque et un article.',
    'Want several? Kickstart watches 2 searches, Pro 5.': 'Tu en veux plusieurs' + NB + '? Kickstart surveille 2 recherches, Pro 5.',
    'Keep as typed': 'Garder tel quel',
    'Done: this hunt now watches': 'C’est fait' + NB + ': cette recherche surveille maintenant',
    'Undone: the hunt is back as it was.': 'Annulé' + NB + ': la recherche est revenue comme avant.',
    'Could not undo. Change the hunt in Filters.': 'Impossible d’annuler. Modifie la recherche dans Filtres.',
    # Trial-end summary (Session 70, outreach/42)
    'Your trial in numbers': 'Ton essai en chiffres',
    'Your hunt': 'Ta recherche',
    'Typical asking price': 'Prix demandé typique',
    'the cheapest quarter': 'le quart le moins cher',
    'or less': 'ou moins',
    'about': 'environ',
    'under typical': 'de moins que le prix typique',
    'With this many finds, Solo can alert you only for the cheapest quarter (Only the cheap ones).':
        'Avec autant d’annonces, Solo peut t’alerter seulement pour le quart le moins cher (Seulement les moins chères).',
    'SNYPD rated each find against these prices. Solo or a Hunt Pass keeps that price check on every find and in your alerts; Pro adds the weekly hunt report and the Market board.':
        'SNYPD a comparé chaque annonce à ces prix. Solo ou un Pass 30 jours garde ce contrôle de prix sur chaque annonce et dans tes alertes' + NB + '; Pro ajoute le rapport hebdo de tes recherches et le tableau du marché.',
    'Keep it: Solo €5.99/month': 'Le garder' + NB + ': Solo 5,99' + NB + '€/mois',
    'Hunt Pass €3.99 once': 'Pass 30 jours 3,99' + NB + '€ une fois',
    'Other condition': 'Autre état',
    'No new listings this week yet.': 'Pas encore de nouvelle annonce cette semaine.',
    'No active hunts. Start a hunt to get this report.': 'Aucune recherche active. Lance une recherche pour avoir ce rapport.',
    'Could not load your weekly report right now.': 'Impossible de charger ton rapport de la semaine pour le moment.',
    '1 new listing': '1 nouvelle annonce',
    '1 listing': '1 annonce',
    '1 new listing found by your hunts.': '1 nouvelle annonce trouvée par tes recherches.',
    'The full report (typical price per condition, the cheapest find with its link, change vs last week) is part of Pro and Elite.':
        'Le rapport complet (prix typique par état, la trouvaille la moins chère avec son lien, évolution vs semaine dernière) fait partie de Pro et Elite.',
    'Asking prices of the new listings your hunts found in the last 7 days (UTC days), not sold prices. The cheapest find comes from the prices we keep: up to 400 a day per condition.':
        'Prix demandés des nouvelles annonces trouvées par tes recherches ces 7 derniers jours (jours UTC), pas les prix réellement payés. La trouvaille la moins chère vient des prix que nous gardons' + NB + ': jusqu’à 400 par jour et par état.',
    'On the Free plan every match comes through.': 'Avec le plan Free, toutes les annonces arrivent.',
    'Only the cheap ones': 'Seulement les moins chères',
    'Only the cheap ones (paid plans)': 'Seulement les moins chères (plans payants)',
    "Only the cheap ones: a push only for a find cheaper than 75% of this hunt's finds this week. Finds without a price check yet still come through. The Feed shows everything.":
        'Seulement les moins chères' + NB + ': une notification seulement pour une trouvaille moins chère que 75' + NB + '% des trouvailles de cette recherche cette semaine. Les trouvailles sans vérification de prix arrivent quand même. Le Feed montre tout.',
    "The priciest of this hunt's finds this week": 'La plus chère des trouvailles de cette recherche cette semaine',
    'Few listings: a rough guide.': 'Peu d’annonces' + NB + ': une estimation approximative.',
    'Quick sale': 'Vente rapide', 'Typical': 'Typique', 'Patient': 'Patient',
    'Asking prices, not sold prices.': 'Prix demandés, pas les prix réellement payés.',
    'Pay at most': 'Paie au maximum', 'Margin': 'Marge',
    '% at the typical asking price': NB + '% sur le prix demandé typique',
    '(this item)': '(cet article)',
    'Price check': 'Vérifier le prix',
    'Price checks are part of Pro and Elite.': 'La vérification des prix fait partie de Pro et Elite.',
})
FR_PATTERNS += [
    (r'^For this condition \((.+)\)\. Asking prices, not sold prices\.$', 'Pour cet état ($1). Prix demandés, pas les prix réellement payés.'),
    (r'^Asking prices on (\S+) \(EU listings\), in ([A-Z]{3}), last (\d+) days\.$',
     'Prix demandés sur $1 (annonces UE), en $2, $3 derniers jours.'),
    (r'^Asking prices on (\S+) \(EU listings\), in ([A-Z]{3}), last (\d+) days\. Your feed has listings from (.+): these prices are not from there\.$',
     'Prix demandés sur $1 (annonces UE), en $2, $3 derniers jours. Ton flux contient des annonces de $4' + NB + ': ces prix n’en viennent pas.'),
]
FR.update({
    "Typical asking prices from listings SNYPD saw on Vinted's EU site in the last 14 days, by condition. Type a brand and model; sizes and colours are ignored.":
        'Prix demandés typiques des annonces que SNYPD a vues sur le site UE de Vinted ces 14 derniers jours, par état. Tape une marque et un modèle' + NB + '; tailles et couleurs sont ignorées.',
})
FR_PATTERNS += [
    (r'^Typical asking price for (.+) \(all conditions: (.+)\)$', 'Prix demandé typique pour $1 (tous états' + NB + ': $2)'),
]

# ---------------------------------------------------------------- Market board (Session 67, 5 Nov 2026)
FR.update({
    "What's moving": 'Ce qui bouge',
    'EU asking prices (EUR)': 'Prix demandés UE (EUR)',
    'Asking prices rising': 'Prix demandés en hausse',
    'Asking prices falling': 'Prix demandés en baisse',
    'Nothing rising by 10% or more right now.': 'Rien en hausse de 10' + NB + '% ou plus en ce moment.',
    'Nothing falling by 10% or more right now.': 'Rien en baisse de 10' + NB + '% ou plus en ce moment.',
    'Price cuts': 'Baisses de prix',
    'Sneakers': 'Baskets', 'Jackets & coats': 'Vestes et manteaux', 'Tops & knitwear': 'Hauts et pulls',
    'Trousers': 'Pantalons', 'Bags': 'Sacs', 'Accessories': 'Accessoires',
    'See every tracked item with its 5-week trend, price cuts and what hunters watch: part of Pro and Elite.':
        'Chaque article suivi avec sa tendance sur 5 semaines, les baisses de prix et ce que surveillent les utilisateurs' + NB + ': inclus dans Pro et Elite.',
    '1 item hidden: the mix of listings changed too much to call a direction.':
        '1 article masqué' + NB + ': le mélange des annonces a trop changé pour dire dans quel sens va le prix.',
    'Hide the list': 'Masquer la liste',
    'What hunters watch': 'Ce que surveillent les utilisateurs',
    'Brands that 5 or more SNYPD users hunt right now, counted once per user.':
        'Marques que 5 utilisateurs de SNYPD ou plus recherchent en ce moment, chaque utilisateur compté une fois.',
    'Typical asking price over the last 7 days of listings on vinted.be (EU site, EUR), for the items SNYPD tracks. Rising or falling = the last 3 days against 8 to 21 days ago, by 10% or more and by at least 5% on each of the last 3 days. Asking prices, not sold prices: a description, not a forecast.':
        'Prix demandé typique sur les 7 derniers jours d’annonces de vinted.be (site UE, EUR), pour les articles que SNYPD suit. En hausse ou en baisse = les 3 derniers jours comparés à il y a 8 à 21 jours, d’au moins 10' + NB + '% et d’au moins 5' + NB + '% chacun des 3 derniers jours. Prix demandés, pas les prix réellement payés' + NB + ': une description, pas une prévision.',
    'Search words:': 'Mots de recherche' + NB + ':',
    'Line: typical asking price. Band: normal range (the middle half of asking prices). Bars: listings seen. Gaps: days too mixed to price.':
        'Ligne' + NB + ': prix demandé typique. Bande' + NB + ': fourchette normale (la moitié centrale des prix demandés). Barres' + NB + ': annonces vues. Trous' + NB + ': jours trop mélangés pour un prix.',
    'Typical now': 'Typique maintenant', 'Normal range': 'Fourchette normale', 'Listings (7 days)': 'Annonces (7 jours)',
    'Sellers': 'Vendeurs', 'Price cuts this week': 'Baisses de prix cette semaine',
    'Good time to list if you hold some. Sourcing costs more than it did.':
        'Bon moment pour mettre en vente si tu en as. Trouver du stock coûte plus cher qu’avant.',
    "Cheaper to source now, but check it's not fading: look at the listings count and the price cuts.":
        'Moins cher à trouver maintenant, mais vérifie que l’intérêt ne retombe pas' + NB + ': regarde le nombre d’annonces et les baisses de prix.',
    "The mix of listings changed a lot, so we don't call a direction.":
        'Le mélange des annonces a beaucoup changé, alors on ne donne pas de sens.',
    'Asking prices held steady: within 10% of 8 to 21 days ago.':
        'Prix demandés stables' + NB + ': à 10' + NB + '% près d’il y a 8 à 21 jours.',
    'Hunt this below': 'Chercher en dessous de',
    'Hunt this item': 'Lancer une recherche',
    'That is the quick-sale price: only a quarter of listings ask less. You check the hunt before it is saved.':
        'C’est le bas de la fourchette' + NB + ': seulement un quart des annonces demandent moins. Tu vérifies la recherche avant qu’elle soit enregistrée.',
    'Your hunts are on a non-euro Vinted site, so no maximum price is filled in: set your own.':
        'Tes recherches sont sur un site Vinted hors euro, donc aucun prix maximum n’est rempli' + NB + ': fixe le tien.',
    'Could not load what is moving right now.': 'Impossible de charger ce qui bouge pour le moment.',
    '5-week trend': 'Tendance sur 5 semaines', 'Margin in percent': 'Marge en pourcentage', 'Close': 'Fermer',
})
FR_PATTERNS += [
    (r'^(\d+) items on the board today\.$', '$1 articles sur le tableau aujourd’hui.'),
    (r'^(\d+) items hidden: the mix of listings changed too much to call a direction\.$',
     '$1 articles masqués' + NB + ': le mélange des annonces a trop changé pour dire dans quel sens va le prix.'),
    (r'^See all (\d+) items$', 'Voir les $1 articles'),
    (r'^(\d+) hunters$', '$1 utilisateurs'),
    (r'^Sellers now ask (\d+)% more than 8 to 21 days ago \((.+) to (.+)\)\.$',
     'Les vendeurs demandent maintenant $1' + NB + '% de plus qu’il y a 8 à 21 jours ($2 puis $3).'),
    (r'^Sellers now ask (\d+)% less than 8 to 21 days ago \((.+) to (.+)\)\.$',
     'Les vendeurs demandent maintenant $1' + NB + '% de moins qu’il y a 8 à 21 jours ($2 puis $3).'),
    (r'^(\d+)% of listings had a price cut this week: buyers are taking their time\.$',
     '$1' + NB + '% des annonces ont baissé leur prix cette semaine' + NB + ': les acheteurs prennent leur temps.'),
]

# ---------------------------------------------------------------- Live review fixes (Session 67, 5 Nov 2026)
FR.update({
    'Alerts on': 'Alertes activées',
    'Alerts blocked: how to fix': 'Alertes bloquées' + NB + ': comment corriger',
    'Details': 'Détails', 'Hide details': 'Masquer les détails',
    'Get a push when your hunts find something, without keeping SNYPD open.':
        'Reçois une notification quand tes recherches trouvent quelque chose, sans garder SNYPD ouvert.',
    'Not now': 'Pas maintenant',
    'Send a test notification': 'Envoyer une notification de test',
    'Alert setup guide': 'Guide de configuration des alertes',
    'No alerts 23:00 - 08:00 your time, then one summary.': 'Aucune alerte de 23:00 à 08:00 (ton heure), puis un résumé.',
    'Test sent. Check this device’s notifications.': 'Test envoyé. Vérifie les notifications de cet appareil.',
    'The test could not be shown. Check this device’s notification settings.':
        'Le test n’a pas pu s’afficher. Vérifie les réglages de notification de cet appareil.',
    '1 more listing in other conditions: too few to price yet.': '1 autre annonce dans d’autres états' + NB + ': encore trop peu pour un prix.',
    'Too few listings yet to price by condition.': 'Encore trop peu d’annonces pour un prix par état.',
    'Show fewer': 'Voir moins',
})
FR_PATTERNS += [
    (r'^No alerts 23:00 - 08:00 \((.+)\), then one summary\.$', 'Aucune alerte de 23:00 à 08:00 ($1), puis un résumé.'),
    (r'^(\d+) more listings in other conditions: too few to price yet\.$', '$1 autres annonces dans d’autres états' + NB + ': encore trop peu pour un prix.'),
    (r'^Show all (\d+) brands$', 'Voir les $1 marques'),
]

# ---------------------------------------------------------------- Hunt coach + hunter statistics (7 Nov 2026, outreach/41)
FR.update({
    'Hunter statistics': 'Statistiques des chasseurs',
    "SNYPD now shows anonymous totals, such as how many users hunt a brand and the max price they usually set. A total appears only when 5 or more users hunt it, never anyone's search words. You can leave these statistics in Profile.":
        'SNYPD affiche maintenant des totaux anonymes, comme le nombre d’utilisateurs qui cherchent une marque et le prix max qu’ils fixent en général. Un total n’apparaît que si au moins 5 utilisateurs la cherchent, jamais les mots de recherche de quelqu’un. Tu peux sortir de ces statistiques dans ton profil.',
    'OK': 'OK',
    'Open Profile': 'Ouvrir le profil',
    'Privacy policy': 'Politique de confidentialité',
    'Count my hunts in hunter statistics': 'Compter mes recherches dans les statistiques des chasseurs',
    'Anonymous totals, shown only when 5 or more users hunt the same kind of item. Never your search words.':
        'Des totaux anonymes, affichés seulement quand au moins 5 utilisateurs cherchent le même type d’article. Jamais tes mots de recherche.',
    'Could not load this setting. Try again later.': 'Impossible de charger ce réglage. Réessaie plus tard.',
    'Your hunts count again in hunter statistics.': 'Tes recherches comptent de nouveau dans les statistiques des chasseurs.',
    'Done: your hunts are left out of hunter statistics from the next update (within an hour).':
        'C’est fait' + NB + ': tes recherches sortent des statistiques des chasseurs à la prochaine mise à jour (dans l’heure).',
    'Could not save this setting. Try again.': 'Impossible d’enregistrer ce réglage. Réessaie.',
    'This hunt finds too much': 'Cette recherche trouve trop',
    'This hunt finds almost nothing': 'Cette recherche ne trouve presque rien',
    'Undo': 'Annuler',
    'Widen it: fewer words, fewer sizes or a higher max price.':
        'Élargis-la' + NB + ': moins de mots, moins de tailles ou un prix max plus haut.',
    'New matches can take a few minutes to show.': 'Les nouvelles annonces peuvent mettre quelques minutes à apparaître.',
    'Could not change this hunt. Try again, or change it in Filters.':
        'Impossible de modifier cette recherche. Réessaie, ou change-la dans Filtres.',
    'Could not undo. Change the max price in Filters.': 'Impossible d’annuler. Change le prix max dans Filtres.',
})
FR_PATTERNS += [
    (r'^About (\d+) new listings a day match "(.+)": too many to open\.$',
     'Environ $1 nouvelles annonces par jour correspondent à «' + NB + '$2' + NB + '»' + NB + ': trop pour tout ouvrir.'),
    (r'^At least (\d+) new listings a day matched "(.+)" while it was paused: too many to open\.$',
     'Au moins $1 nouvelles annonces par jour ont correspondu à «' + NB + '$2' + NB + '» pendant la pause' + NB + ': trop pour tout ouvrir.'),
    (r'^A max price of (.+) keeps its cheapest (\d+)%, about (\d+) a day\.$',
     'Un prix max de $1 garde ses $2' + NB + '% les moins chers, environ $3 par jour.'),
    (r'^(\d+) other hunters of (.+) set a max price of about (.+); yours is (.+)\.$',
     '$1 autres chasseurs de $2 fixent un prix max d’environ $3' + NB + '; le tien est de $4.'),
    (r'^(\d+) other hunters of (.+) set a max price of about (.+)\.$',
     '$1 autres chasseurs de $2 fixent un prix max d’environ $3.'),
    (r'^"(.+)" found nothing new in (\d+) days\.$', '«' + NB + '$1' + NB + '» n’a rien trouvé de nouveau en $2 jours.'),
    (r'^"(.+)" found 1 new listing in (\d+) days\.$', '«' + NB + '$1' + NB + '» a trouvé 1 nouvelle annonce en $2 jours.'),
    (r'^"(.+)" found (\d+) new listings in (\d+) days\.$', '«' + NB + '$1' + NB + '» a trouvé $2 nouvelles annonces en $3 jours.'),
    (r'^"(.+)" found nothing new in (\d+) hours\.$', '«' + NB + '$1' + NB + '» n’a rien trouvé de nouveau en $2 heures.'),
    (r'^"(.+)" found 1 new listing in (\d+) hours\.$', '«' + NB + '$1' + NB + '» a trouvé 1 nouvelle annonce en $2 heures.'),
    (r'^"(.+)" found (\d+) new listings in (\d+) hours\.$', '«' + NB + '$1' + NB + '» a trouvé $2 nouvelles annonces en $3 heures.'),
    (r'^Set max (.+)$', 'Prix max $1'),
    (r'^Raise max to (.+)$', 'Monter le max à $1'),
    (r'^Done: "(.+)" now has a max price of (.+)\.$', 'C’est fait' + NB + ':' + NB + '«' + NB + '$1' + NB + '» a maintenant un prix max de $2.'),
    (r'^Undone: "(.+)" is back as it was\.$', 'Annulé' + NB + ':' + NB + '«' + NB + '$1' + NB + '» est revenue comme avant.'),
]

# ===== Max-price nudge + busy-hunt card (14 Nov 2026, website outreach/62 move 3): before a search without a max price
# is saved (wizard + Filters), and on the busy-hunt card: a max price from the hunt's own matches, and Calm all.
FR.update({
    'Add a max price?': 'Ajouter un prix max' + NB + '?',
    'About half of the searches saved without one bring more than 1,000 matches a day: more alerts than anyone can open.':
        'Environ la moitié des recherches enregistrées sans prix max trouvent plus de 1' + NB + '000 annonces par jour' + NB + ': plus d’alertes que personne ne peut en ouvrir.',
    'Use this max': 'Utiliser ce max',
    'Start without a max': 'Lancer sans prix max',
    'Maximum price': 'Prix maximum',
    'Or switch to Calm: at most one summary every 15 min.': 'Ou passe en Calme' + NB + ': au plus un résumé toutes les 15 min.',
    'On Vinted, add a size or a max price, copy the link and paste it into this hunt.':
        'Sur Vinted, ajoute une taille ou un prix max, copie le lien et colle-le dans cette recherche.',
})
FR_PATTERNS += [
    (r'^About (\d+) new listings an hour match "(.+)": more than anyone can open\.$',
     'Environ $1 nouvelles annonces par heure correspondent à «' + NB + '$2' + NB + '»' + NB + ': plus que personne ne peut en ouvrir.'),
    (r'^A max price of (.+) keeps the cheapest quarter of them\.$', 'Un prix max de $1 garde le quart le moins cher.'),
    (r'^(\d+) of your hunts are this busy\.$', '$1 de tes recherches sont aussi chargées.'),
    (r'^Calm all (\d+)$', 'Tout en Calme ($1)'),
    (r'^Done: (\d+) hunts now send at most one summary every 15 min\. Change it anytime in Filters\.$',
     'C’est fait' + NB + ': $1 recherches envoient désormais au plus un résumé toutes les 15 min. Tu peux le changer à tout moment dans Filtres.'),
    (r'^Switched (\d+) of (\d+) hunts to Calm\. Try again for the rest, or change them in Filters\.$',
     '$1 recherches sur $2 sont passées en Calme. Réessaie pour les autres, ou change-les dans Filtres.'),
]

# ===== Paying customer's first days (14 Nov 2026, website outreach/62 move 2): for 72 h after a plan goes live on a
# device, three checks (searches running, alerts on the phone, alert volume) with one action each.
FR.update({
    'Your plan is live: three quick checks': 'Ton plan est actif' + NB + ': trois vérifications rapides',
    'All set: your plan is working': 'Tout est prêt' + NB + ': ton plan fonctionne',
    'No search is running yet.': 'Aucune recherche ne tourne encore.',
    '1 search is running 24/7.': '1 recherche tourne 24h/24.',
    'Add a search': 'Ajouter une recherche',
    'Alerts are on for this phone.': 'Les alertes sont activées sur ce téléphone.',
    'Send a test': 'Envoyer un test',
    'Alerts reach this computer only while the browser runs. On your phone, open snypd.store/dashboard, sign in and turn alerts on.':
        'Les alertes n’arrivent sur cet ordinateur que si le navigateur est ouvert. Sur ton téléphone, ouvre snypd.store/dashboard, connecte-toi et active les alertes.',
    'On iPhone, alerts need SNYPD on the Home Screen first.': 'Sur iPhone, les alertes demandent d’abord d’ajouter SNYPD à l’écran d’accueil.',
    'Show me how': 'Me montrer comment',
    'Notifications are blocked in this browser. Allow them in the browser settings for this site.':
        'Les notifications sont bloquées dans ce navigateur. Autorise-les dans les réglages du navigateur pour ce site.',
    'This browser cannot show alerts. Use Chrome or Safari on your phone.':
        'Ce navigateur ne peut pas afficher d’alertes. Utilise Chrome ou Safari sur ton téléphone.',
    'Alerts are off on this device.': 'Les alertes sont désactivées sur cet appareil.',
    '1 of your searches has no max price and alerts on every match: it can bring more alerts than anyone can open.':
        '1 de tes recherches n’a pas de prix max et alerte à chaque annonce' + NB + ': elle peut envoyer plus d’alertes que personne ne peut en ouvrir.',
    'Review them': 'Les vérifier',
    'Every search has a max price or Calm alerts.': 'Chaque recherche a un prix max ou des alertes Calme.',
    'Close': 'Fermer',
})
FR_PATTERNS += [
    (r'^(\d+) searches are running 24/7\.$', '$1 recherches tournent 24h/24.'),
    (r'^Your plan allows (\d+)\.$', 'Ton plan en permet $1.'),
    (r'^(\d+) of your searches have no max price and alert on every match: they can bring more alerts than anyone can open\.$',
     '$1 de tes recherches n’ont pas de prix max et alertent à chaque annonce' + NB + ': elles peuvent envoyer plus d’alertes que personne ne peut en ouvrir.'),
]

# ===== Keep my plan (14 Nov 2026, website outreach/62 move 6): dashboard card for a member whose recurring plan is set
# to end, and the "before Whop" step on /account. No pause, no discount.
FR.update({
    'If the alerts came too fast: Calm sends one summary every 15 minutes, and a max price cuts most matches.':
        'Si les alertes arrivaient trop vite' + NB + ': le mode Calme envoie un résumé toutes les 15 minutes, et un prix max retire la plupart des annonces.',
    'Calm all my searches': 'Tout passer en Calme',
    'Something did not work? Write to help@snypd.store and we will look at it.':
        'Quelque chose ne marchait pas' + NB + '? Écris à help@snypd.store et on regarde.',
    'Need fewer searches? Solo is €5.99 a month for 1 search, Kickstart €14.99 for 2. Start one after this plan ends so you never pay twice.':
        'Besoin de moins de recherches' + NB + '? Solo coûte 5,99' + NB + '€ par mois pour 1 recherche, Kickstart 14,99' + NB + '€ pour 2. Prends-le après la fin de ce plan pour ne jamais payer deux fois.',
    'Compare plans': 'Comparer les plans',
    'After that the Free plan applies: 1 search, checked only while this page is open.':
        'Ensuite, le plan Free s’applique' + NB + ': 1 recherche, vérifiée seulement quand cette page est ouverte.',
    'Keep your plan and nothing else changes.': 'Garde ton plan et rien d’autre ne change.',
    'Your plan is no longer set to end.': 'Ton plan n’est plus programmé pour s’arrêter.',
    'We could not change it from here. Write to help@snypd.store and we will do it for you.':
        'Impossible de le changer d’ici. Écris à help@snypd.store et on le fait pour toi.',
    'That did not work. Try again in a minute.': 'Ça n’a pas marché. Réessaie dans une minute.',
    'Done: 1 search now sends one summary every 15 minutes.': 'C’est fait' + NB + ': 1 recherche envoie maintenant un résumé toutes les 15 minutes.',
    'Could not change your searches. Try again.': 'Impossible de modifier tes recherches. Réessaie.',
    'Not now': 'Pas maintenant',
    'Close': 'Fermer',
    'Ends on': 'Se termine le',
    'Keep my plan': 'Garder mon plan',
    'Change or cancel your plan': 'Changer ou résilier ton plan',
    'Continue to Whop to change your payment method or cancel.': 'Continue vers Whop pour changer de moyen de paiement ou résilier.',
    'Before you do:': 'Avant ça' + NB + ':',
    'Too many alerts? Calm sends one summary every 15 minutes, and a max price cuts most matches.':
        'Trop d’alertes' + NB + '? Le mode Calme envoie un résumé toutes les 15 minutes, et un prix max retire la plupart des annonces.',
    'Open my searches': 'Ouvrir mes recherches',
    'Need fewer searches? Solo is €5.99 a month for 1 search, Kickstart €14.99 for 2. Start the new plan after this one ends so you never pay twice.':
        'Besoin de moins de recherches' + NB + '? Solo coûte 5,99' + NB + '€ par mois pour 1 recherche, Kickstart 14,99' + NB + '€ pour 2. Prends le nouveau plan après la fin de celui-ci pour ne jamais payer deux fois.',
    'Something not working? Write to help@snypd.store and we will look at it.':
        'Quelque chose ne marche pas' + NB + '? Écris à help@snypd.store et on regarde.',
    'Continue to Whop': 'Continuer vers Whop',
    'Back': 'Retour',
})
FR_PATTERNS += [
    (r'^Your (Solo|Kickstart|Pro|Elite) ends on (.+)$', 'Ton $1 se termine le $2'),
    (r'^Keep my (Solo|Kickstart|Pro|Elite)$', 'Garder mon $1'),
    (r'^Your (Solo|Kickstart|Pro|Elite) stays on$', 'Ton $1 continue'),
    (r'^It renews on (.+), as before\. Nothing else changed\.$', 'Il se renouvelle le $1, comme avant. Rien d’autre n’a changé.'),
    (r'^Done: (\d+) searches now send one summary every 15 minutes\.$', 'C’est fait' + NB + ': $1 recherches envoient maintenant un résumé toutes les 15 minutes.'),
    (r'^Your membership is set to cancel at period end\. Access ends on (.+)\.$',
     'Ton abonnement s’arrête à la fin de la période. L’accès se termine le $1.'),
    (r'^Your plan stays on\. It renews on (.+), as before\.$', 'Ton plan continue. Il se renouvelle le $1, comme avant.'),
]

# ===== iPhone Home Screen guide (17 Nov 2026): one sheet with drawn steps instead of a paragraph.
FR.update({
    'Get alerts on this iPhone': 'Reçois les alertes sur cet iPhone',
    'About 1 minute': 'Environ 1 minute',
    'Apple only allows alerts from SNYPD on your Home Screen. Your hunt keeps running in the meantime.':
        'Apple n’autorise les alertes que depuis SNYPD sur ton écran d’accueil. Ta recherche continue de tourner en attendant.',
    'First open this page in Safari.': 'Ouvre d’abord cette page dans Safari.',
    "You are inside another app's browser, which cannot add SNYPD to your Home Screen. Tap the menu (… or the compass) at the top or bottom and choose Open in Safari or Open in browser.":
        'Tu es dans le navigateur d’une autre app, qui ne peut pas ajouter SNYPD à ton écran d’accueil. Touche le menu (… ou la boussole) en haut ou en bas et choisis Ouvrir dans Safari ou Ouvrir dans le navigateur.',
    '1. Tap Share.': '1. Touche Partager.',
    "The square with an arrow, in Safari's bar.": 'Le carré avec une flèche, dans la barre de Safari.',
    'The button below opens it for you.': 'Le bouton ci-dessous l’ouvre pour toi.',
    '2. Scroll down and tap Add to Home Screen,': '2. Descends et touche Sur l’écran d’accueil,',
    'then Add. If you see Open as Web App, leave it on.': 'puis Ajouter. Si tu vois Ouvrir comme app web, laisse-le activé.',
    '3. Open SNYPD from the new icon': '3. Ouvre SNYPD depuis la nouvelle icône',
    'and tap Enable alerts. It may ask you to sign in once more: use the same email.':
        'et touche Activer les alertes. Elle peut te demander de te reconnecter' + NB + ': utilise le même e‑mail.',
    'Later': 'Plus tard',
    'Open the Share menu': 'Ouvrir le menu Partager',
    'On iPhone, alerts need SNYPD on your Home Screen. Your hunt keeps running in the meantime.':
        'Sur iPhone, les alertes demandent SNYPD sur ton écran d’accueil. Ta recherche continue de tourner en attendant.',
    'Show the steps again': 'Revoir les étapes',
})

# ===== New-listing signals on an open dashboard (20 Nov 2026): notice, tab title count, sound switch.
FR.update({
    'Sound for new listings': 'Son pour les nouvelles annonces',
    'A short sound when a new listing appears while this page is open.':
        'Un son bref quand une nouvelle annonce apparaît pendant que cette page est ouverte.',
    '1 new listing': '1 nouvelle annonce',
})
FR_PATTERNS += [
    (r'^(\d+) new listings$', '$1 nouvelles annonces'),
]

# ===== Flood offer card (20 Nov 2026): opened by the push link ?flood=<saved search id>.
FR.update({
    'This search is very busy': 'Cette recherche est très active',
    'Calm sends at most one summary every 15 min.': 'Calme envoie au plus un résumé toutes les 15 min.',
    'Or get an alert only for the cheap finds.': 'Ou reçois une alerte seulement pour les trouvailles pas chères.',
})
FR_PATTERNS += [
    (r'^"(.+)" sent you a lot of alerts in the last hour\.$', '"$1" t\'a envoyé beaucoup d\'alertes en une heure.'),
]
# ===== Plan card at the first real find (17 Nov 2026): one recommended plan while the trial runs.
for _k, _v in {
    'Keep this hunt running after the trial': 'Garde cette recherche active après l’essai',
    'Solo keeps one search running 24/7 with alerts, month by month. Or pay once: a Hunt Pass runs it for 30 days and then simply ends.':
        'Solo garde une recherche active 24h/24 avec les alertes, mois après mois. Ou paie une seule fois' + NB + ': le Pass 30 jours la fait tourner 30 jours, puis s’arrête simplement.',
    'A Hunt Pass runs one search 24/7 with alerts for 30 days and then simply ends: paid once, no subscription. Solo is the monthly plan.':
        'Le Pass 30 jours fait tourner une recherche 24h/24 avec les alertes pendant 30 jours, puis s’arrête simplement' + NB + ': un seul paiement, sans abonnement. Solo est le plan mensuel.',
    'Solo €5.99/month': 'Solo 5,99' + NB + '€/mois',
    'Hunt Pass €3.99 once': 'Pass 30 jours 3,99' + NB + '€ en une fois',
    'Not now': 'Pas maintenant',
}.items():
    FR.setdefault(_k, _v)
# ===== No alert channel on the whole account (21 Nov 2026): searches run 24/7 but nothing can be sent.
for _k, _v in {
    'Your finds are not reaching you': 'Tes trouvailles ne t’arrivent pas',
    'Your searches run 24/7, but no phone or computer on this account has alerts on, and Discord is not connected. Nothing is sent to you until one of them is set up.':
        'Tes recherches tournent 24h/24, mais aucun téléphone ni ordinateur de ce compte n’a les alertes activées, et Discord n’est pas connecté. Rien ne t’est envoyé tant que l’un des deux n’est pas configuré.',
    'Turn on alerts': 'Activer les alertes',
    'Use Discord': 'Utiliser Discord',
    'Hide for today': 'Masquer pour aujourd’hui',
}.items():
    FR.setdefault(_k, _v)
for _k, _v in {
    'Your other Vinted filters (brand, size, condition) are kept for this search.':
        'Tes autres filtres Vinted (marque, taille, état) sont conservés pour cette recherche.',
}.items():
    FR.setdefault(_k, _v)
FR.setdefault('YOUR SEARCH', 'TA RECHERCHE')
FR.setdefault('Free for 3 days. No card.', 'Gratuit 3 jours. Sans carte.')

# /plans offer HUNTERS50 (29 Nov 2026, founder-approved): 50% off the first 3 payments of Kickstart, Pro and Elite,
# code expires 9 Dec 2026 23:59 Brussels. Exact keys (the price is part of the text). Remove after the offer ends.
FR.update({
    'Code applied at checkout for Solo, Kickstart, Pro and Elite, until 5 January:': 'Code appliqu\u00e9 au paiement pour Solo, Kickstart, Pro et Elite, jusqu\u2019au 5 janvier' + NB + ':',
    '50% off your first month with FAST50, then \u20ac5.99 / mo. Offer ends 5 January.': '-50' + NB + '% sur ton premier mois avec FAST50, puis 5,99' + NB + '\u20ac / mois. L\u2019offre se termine le 5 janvier.',
    '50% off your first month with FAST50, then \u20ac14.99 / mo. Offer ends 5 January.': '-50' + NB + '% sur ton premier mois avec FAST50, puis 14,99' + NB + '\u20ac / mois. L\u2019offre se termine le 5 janvier.',
    '50% off your first month with FAST50, then \u20ac24.99 / mo. Offer ends 5 January.': '-50' + NB + '% sur ton premier mois avec FAST50, puis 24,99' + NB + '\u20ac / mois. L\u2019offre se termine le 5 janvier.',
    '50% off your first month with FAST50, then \u20ac34.99 / mo. Offer ends 5 January.': '-50' + NB + '% sur ton premier mois avec FAST50, puis 34,99' + NB + '\u20ac / mois. L\u2019offre se termine le 5 janvier.',
    'Code applied at checkout for Kickstart, Pro and Elite, until 9 December:': 'Code appliqu\u00e9 au paiement pour Kickstart, Pro et Elite, jusqu\u2019au 9 d\u00e9cembre' + NB + ':',
    '50% off your first 3 months with HUNTERS50, then \u20ac14.99 / mo. Offer ends 9 December.': '-50' + NB + '% sur tes 3 premiers mois avec HUNTERS50, puis 14,99' + NB + '\u20ac / mois. L\u2019offre se termine le 9 d\u00e9cembre.',
    '50% off your first 3 months with HUNTERS50, then \u20ac24.99 / mo. Offer ends 9 December.': '-50' + NB + '% sur tes 3 premiers mois avec HUNTERS50, puis 24,99' + NB + '\u20ac / mois. L\u2019offre se termine le 9 d\u00e9cembre.',
    '50% off your first 3 months with HUNTERS50, then \u20ac34.99 / mo. Offer ends 9 December.': '-50' + NB + '% sur tes 3 premiers mois avec HUNTERS50, puis 34,99' + NB + '\u20ac / mois. L\u2019offre se termine le 9 d\u00e9cembre.',
})

# ===== Hidden sellers (5 Dec 2026): "Hide this seller" on a feed card, list in Profile.
for _k, _v in {
    'Hide this seller': 'Masquer ce vendeur',
    'Hiding...': 'Masquage...',
    'Could not hide. Try again': 'Impossible de masquer. Réessaie',
    'Could not change. Try again': 'Impossible de modifier. Réessaie',
    'Seller hidden from your feed and alerts.': 'Vendeur masqué de ton fil et de tes alertes.',
    'Undo': 'Annuler',
    'Hidden sellers': 'Vendeurs masqués',
    'Listings from these sellers are left out of your feed and alerts.':
        'Les annonces de ces vendeurs n’apparaissent plus dans ton fil ni dans tes alertes.',
    'No hidden sellers. Use "Hide this seller" on a listing to leave a seller out of your feed and alerts.':
        'Aucun vendeur masqué. Utilise «' + NB + 'Masquer ce vendeur' + NB + '» sur une annonce pour retirer un vendeur de ton fil et de tes alertes.',
    'Show again': 'Afficher à nouveau',
    'Seller': 'Vendeur',
    'Get 1 week of Elite free for your feedback': '1 semaine d’Elite offerte contre ton avis',
    "Join our Discord and open a ticket: tell us what you like, what annoys you and what is missing. Can't open a ticket? Send us a DM there.":
        'Rejoins notre Discord et ouvre un ticket' + NB + ': dis-nous ce que tu aimes, ce qui t’énerve et ce qui manque. Tu n’arrives pas à ouvrir un ticket' + NB + '? Envoie-nous un message privé là-bas.',
    'Join Discord': 'Rejoindre Discord',
}.items():
    FR.setdefault(_k, _v)
# ===== Pay ask on the claim receipt (7 Dec 2026): Free accounts, same plans as the first-find card.
for _k, _v in {
    'You found this one with SNYPD. Keep the next one coming.':
        'Tu as trouvé celle-ci avec SNYPD. Reçois aussi la prochaine.',
}.items():
    FR.setdefault(_k, _v)

# ===== First-minute fixes (16 Dec 2026): wait text of an empty feed, Free banner after the trial.
for _k, _v in {
    'Checking Vinted now. The first check can take about a minute; new listings show here as they are posted.':
        'V\u00e9rification de Vinted en cours. La premi\u00e8re v\u00e9rification peut prendre environ une minute' + NB + '; les nouvelles annonces s\u2019affichent ici d\u00e8s leur mise en ligne.',
    'Checking Vinted now. The first check takes a few seconds; new listings show here as they are posted.':
        'Vérification de Vinted en cours. La première vérification prend quelques secondes' + NB + '; les nouvelles annonces s’affichent ici dès leur mise en ligne.',
    'Free checks only while this page is open':
        'Free ne vérifie que lorsque cette page est ouverte',
    'Keep this tab open to get new listings. Solo keeps one search running 24/7 for €5.99/month, or €3.99 once for a 30-day Hunt Pass.':
        'Garde cet onglet ouvert pour recevoir les nouvelles annonces. Solo garde une recherche active 24h/24 pour 5,99' + NB + '€/mois, ou le Pass 30 jours pour 3,99' + NB + '€ en une fois.',
}.items():
    FR.setdefault(_k, _v)

# Sign-up in the Comet style (27 Dec 2026): normal letters instead of capitals. By Claude, not read by a native speaker.
FR.setdefault('Back to site', 'Retour au site')
FR.setdefault('Continue with Google', 'Continuer avec Google')
FR.setdefault('Continue with email', 'Continuer avec mon e-mail')
FR.setdefault('or with email', 'ou avec ton e-mail')
FR.setdefault('Email', 'E-mail')
FR.setdefault('Password', 'Mot de passe')
FR.setdefault('New password', 'Nouveau mot de passe')
FR.setdefault('Once more', 'Encore une fois')
FR.setdefault('Code', 'Code')
FR.setdefault('Show', 'Afficher')
FR.setdefault('Hide', 'Masquer')
FR.setdefault('Create account', 'Créer mon compte')
FR.setdefault('Creating account…', 'Création du compte…')
FR.setdefault('Log in', 'Se connecter')
FR.setdefault('Logging in…', 'Connexion…')
FR.setdefault('Confirm', 'Confirmer')
FR.setdefault('Checking…', 'Vérification…')
FR.setdefault('Send the link', 'Envoyer le lien')
FR.setdefault('Sending…', 'Envoi…')
FR.setdefault('Save password', 'Enregistrer')
FR.setdefault('Saving…', 'Enregistrement…')
FR.setdefault('Enter the code from your email', 'Saisis le code reçu par e-mail')
FR.setdefault('We sent it to', 'On l’a envoyé à')
FR.setdefault('It can take a minute, and sometimes it lands in spam.', 'Ça peut prendre une minute, et il arrive parfois dans les spams.')
FR.setdefault('Open Gmail', 'Ouvrir Gmail')
FR.setdefault('Send it again', 'Renvoyer')
FR.setdefault('Use another email', 'Utiliser un autre e-mail')
FR.setdefault('Back to log in', 'Retour à la connexion')
FR.setdefault('Choose a new password', 'Choisis un nouveau mot de passe')
FR.setdefault('Password saved', 'Mot de passe enregistré')
FR.setdefault('Open my dashboard', 'Ouvrir mon tableau de bord')
FR.setdefault('This link no longer works', 'Ce lien ne fonctionne plus')
FR.setdefault('Send a new link', 'Envoyer un nouveau lien')
FR.setdefault('You opened this inside another app, where Google sign-in does not work. Use your email here, or open this page in your browser.', 'Tu as ouvert cette page dans une autre appli, où la connexion Google ne marche pas. Utilise ton e-mail ici, ou ouvre cette page dans ton navigateur.')
FR.setdefault('SNYPD never asks for your Vinted password.', 'SNYPD ne demande jamais ton mot de passe Vinted.')
FR.setdefault('Account', 'Compte')
FR.setdefault('Watching', 'Veille active')
FR.setdefault('Not running yet', 'Pas encore lancée')
FR.setdefault('One step left', 'Encore une étape')
FR.setdefault('Your first search', 'Ta première recherche')

# Plans page in the Comet style (27 Dec 2026). By Claude, not read by a native speaker.
FR.setdefault('Skip to the plans', 'Aller aux plans')
FR.setdefault('How it works', 'Comment ça marche')
FR.setdefault('Pricing', 'Tarifs')
FR.setdefault('For resellers', 'Pour revendeurs')
FR.setdefault('Price guide', 'Guide des prix')
FR.setdefault('Questions', 'Questions')
FR.setdefault('Start free', 'Commencer gratuitement')
FR.setdefault('Pick how many searches you want', 'Choisis ton nombre de recherches')
FR.setdefault('Each line of light is one search. All plans check about every 30 seconds to a minute.', 'Chaque ligne de lumière est une recherche. Tous les plans vérifient environ toutes les 30 secondes à une minute.')
FR.setdefault('Free', 'Gratuit')
FR.setdefault('no card', 'sans carte')
FR.setdefault('a month', 'par mois')
FR.setdefault('once', 'une fois')
FR.setdefault('Your plan', 'Ton plan')
FR.setdefault('Hunt Pass', 'Pass 30 jours')
FR.setdefault('Day and night for 3 days, with alerts', 'Jour et nuit pendant 3 jours, avec alertes')
FR.setdefault('Then only while your dashboard is open', 'Ensuite seulement quand ton tableau de bord est ouvert')
FR.setdefault('No card, no time limit', 'Sans carte, sans limite de temps')
FR.setdefault('Watched day and night, dashboard closed', 'Surveillée jour et nuit, tableau de bord fermé')
FR.setdefault('Alerts on your phone, computer and Discord', 'Alertes sur ton téléphone, ton ordinateur et Discord')
FR.setdefault('Cancel any time', 'Résiliable à tout moment')
FR.setdefault('Everything in Solo, for two searches', 'Tout Solo, pour deux recherches')
FR.setdefault('The paid Discord channels', 'Les salons Discord payants')
FR.setdefault('Good for two sizes, brands or Vinted sites', 'Pratique pour deux tailles, marques ou sites Vinted')
FR.setdefault('Everything in Kickstart, for five searches', 'Tout Kickstart, pour cinq recherches')
FR.setdefault('The Market board', 'Le tableau du marché')
FR.setdefault('Market board', 'Tableau du marché')
FR.setdefault('Everything in Pro, for ten searches', 'Tout Pro, pour dix recherches')
FR.setdefault('Many brands, sizes or Vinted sites at once', 'Plusieurs marques, tailles ou sites Vinted à la fois')
FR.setdefault('Only want one item?', 'Tu ne cherches qu’un seul article\xa0?')
FR.setdefault('VAT included.', 'TVA comprise.')
FR.setdefault('What comes with what', 'Ce que comprend chaque plan')
FR.setdefault('Every plan', 'Tous les plans')
FR.setdefault('All 26 Vinted sites', 'Les 26 sites Vinted')
FR.setdefault('Finds in your dashboard', 'Tes trouvailles dans ton tableau de bord')
FR.setdefault('Free Discord community', 'Communauté Discord gratuite')
FR.setdefault('Solo and up, and the Hunt Pass', 'Dès Solo, et avec le Pass 30 jours')
FR.setdefault('Runs with your dashboard closed', 'Tourne même tableau de bord fermé')
FR.setdefault('Phone and computer alerts, day and night', 'Alertes sur téléphone et ordinateur, jour et nuit')
FR.setdefault('Alerts in your own Discord thread', 'Alertes dans ton propre fil Discord')
FR.setdefault('Kickstart and up', 'Dès Kickstart')
FR.setdefault('Paid Discord channels', 'Salons Discord payants')
FR.setdefault('Pro and Elite', 'Pro et Elite')
FR.setdefault('Every detail, side by side', 'Tous les détails, côte à côte')
FR.setdefault('Before you pick', 'Avant de choisir')
FR.setdefault('Show all questions', 'Afficher toutes les questions')
FR.setdefault('How billing works', 'Comment marche le paiement')
FR.setdefault('VAT included', 'TVA comprise')
FR.setdefault('Monthly, until you cancel', 'Au mois, jusqu’à résiliation')
FR.setdefault('Your money back', 'Remboursement')
FR.setdefault('Use your SNYPD email', 'Utilise ton e-mail SNYPD')
FR.setdefault('Your Vinted account', 'Ton compte Vinted')
FR.setdefault('Try it with one search', 'Essaie avec une recherche')
FR.setdefault('3 free days, day and night. No card.', '3 jours gratuits, jour et nuit. Sans carte.')
FR.setdefault('Join the Discord', 'Rejoindre le Discord')
FR.setdefault('Not affiliated with Vinted. SNYPD reads public listings only.', 'Non affilié à Vinted. SNYPD ne lit que les annonces publiques.')
FR.setdefault('Start Solo', 'Choisir Solo')
FR.setdefault('Start Kickstart', 'Choisir Kickstart')
FR.setdefault('Start Pro', 'Choisir Pro')
FR.setdefault('Start Elite', 'Choisir Elite')
FR.setdefault('Get the Hunt Pass', 'Prendre le Pass 30 jours')
FR.setdefault('Reload to check your plan', 'Recharger pour vérifier ton plan')
FR.setdefault('Checking your plan', 'Vérification de ton plan')
FR.setdefault('Open dashboard', 'Ouvrir le tableau de bord')
FR.setdefault('Dashboard', 'Tableau de bord')
FR.setdefault('Manage subscription', 'Gérer l’abonnement')
FR.setdefault('Cancel in Whop', 'Résilier dans Whop')
FR.setdefault('Included in your plan', 'Inclus dans ton plan')
FR.setdefault('Checkout back soon', 'Paiement bientôt de retour')
FR.setdefault('Change plan in Whop', 'Changer de plan dans Whop')
FR.setdefault('Continue to Whop', 'Continuer sur Whop')
FR.setdefault('not available right now', 'indisponible pour le moment')
FR.setdefault('one moment', 'un instant')
FR.setdefault('Continue to payment', 'Continuer vers le paiement')
FR.setdefault('Feature', 'Fonction')
FR.setdefault('Main', 'Principal')
