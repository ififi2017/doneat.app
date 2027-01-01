---
title: "Politique de confidentialité — DoneAt"
description: "Comment DoneAt stocke les données localement par défaut, propose une synchronisation iCloud privée optionnelle sur iPhone, iPad et Mac (y compris les humeurs choisies dans DoneAt), et gère les analyses et services tiers. À partir de la version 4.0, il conserve sur l’iPhone les lieux de l’Automatisation du lieu de travail et lit le sommeil depuis Apple Santé."
heading: "Politique de confidentialité"
intro: "Cette page explique comment DoneAt stocke et traite les informations : le site officiel, le minuteur web, et les apps sur iPhone, iPad, Android, Mac et Windows."
updatedLabel: "Dernière mise à jour"
updated: "31 décembre 2026"
---

## Données stockées par DoneAt

Les informations que vous entrez sont stockées localement par défaut : dans le stockage local du navigateur pour le minuteur web, et dans le dossier de données de l'application sur iPhone, iPad, Android, Mac et Windows. DoneAt ne fournit pas de comptes produit et n'envoie pas ces informations aux serveurs DoneAt.

Sur iPhone, iPad et Mac (à partir de la version 4.1), vous pouvez choisir d’activer la synchronisation iCloud. Vos horaires, relevés, salaire, profil de vie, données de concentration, les humeurs de fin de journée choisies dans DoneAt et tous vos réglages, y compris les rappels, les Activités en direct, la carte de fin de journée et les réglages d’automatisation, sont alors stockés dans votre base de données iCloud privée, liée à votre compte Apple. Restent toujours sur chaque appareil : les lieux de travail (noms, coordonnées et rayons), le sommeil et les humeurs lus dans Apple Santé, l’état de la connexion à Apple Santé, les autorisations système et la protection biométrique. Android, le minuteur web et Windows ne participent pas à cette synchronisation iCloud.

Le compte à rebours, la progression et l'estimation des gains sont calculés sur votre appareil à partir de ces informations.

Cela inclut généralement :

- Heures de début et de fin, jours ouvrés, paramètres de pause ou d'heures supplémentaires
- Montant du salaire, période de paie et historique salarial de carrière
- Relevés de travail et corrections, étapes de carrière, jalons ou dates de vie que vous choisissez d'entrer
- Titres de tâches de concentration, plans, sessions et paramètres de repos
- Préférences de notifications et de rappels
- Langue et apparence
- Automatisation du lieu de travail (iPhone, à partir de la version 4.0, facultatif) : lieux de travail enregistrés, événements d’arrivée et de départ, et détails de provenance des horaires de travail que vous adoptez — voir ci-dessous
- Humeur de fin de journée (iPhone, iPad et Mac, à partir de la version 4.1, facultatif) : l’emoji que vous touchez à la fin de votre journée, conservé sur l’appareil et, si la synchronisation iCloud est activée, synchronisé avec vos autres appareils — voir ci-dessous
- Apple Santé (iPhone et iPad, facultatif) : le sommeil est lu pour l’afficher dans l’app (à partir de la version 4.0) ; les humeurs liées au travail ne sont écrites et lues que si vous les connectez (à partir de la version 4.1) — voir ci-dessous

## Synchronisation iCloud optionnelle

La synchronisation est désactivée par défaut. Lorsque vous l'activez sur iPhone, iPad ou Mac, le service CloudKit d'Apple stocke les données décrites ci-dessus dans la base de données privée associée à votre compte Apple. DoneAt ne reçoit pas de copie sur ses propres serveurs. Les appareils utilisant le même compte Apple peuvent récupérer et synchroniser ces données ; cela nécessite un compte iCloud disponible et une connexion réseau.

Activer la synchronisation nécessite DoneAt Plus. La synchronisation déjà activée continue après l'expiration de l'abonnement. Désactiver la synchronisation arrête la synchronisation sur cet appareil et conserve à la fois sa copie locale actuelle et la copie iCloud existante. La désactiver ne supprime aucune des deux copies.

## Automatisation du lieu de travail sur iPhone

À partir de la version 4.0, vous pouvez activer l’Automatisation du lieu de travail sur iPhone. Elle est facultative, désactivée par défaut et fait partie de DoneAt Plus. Lorsque vous l’activez et autorisez l’accès à la position, iOS surveille les zones autour d’au plus cinq lieux de travail que vous enregistrez et indique à DoneAt quand vous arrivez à l’un d’eux ou le quittez, y compris lorsque DoneAt n’est pas ouvert. DoneAt n’enregistre ni votre trajet ni votre position au fil du temps ; il ne reçoit que ces arrivées et ces départs. Votre position est déterminée par le Service de localisation d’Apple, selon les règles d’Apple. DoneAt n’envoie aucune information de localisation aux serveurs DoneAt ni à aucun autre service.

Les éléments suivants restent uniquement sur cet iPhone et sont exclus de la synchronisation iCloud, des exportations de sauvegarde et des sauvegardes de l’appareil : le nom, les coordonnées et le rayon de chaque lieu de travail ; les événements d’arrivée et de départ ; le fait que vous vous trouviez actuellement dans un lieu de travail ; les jours que vous avez marqués comme travaillés hors du bureau ; et les horaires détectés en attente de votre examen. Les horaires détectés que vous n’adoptez pas, ainsi que les événements dont ils proviennent, sont supprimés au bout de 90 jours.

Pour décider s’il doit suggérer l’Automatisation du lieu de travail, DoneAt conserve aussi un petit registre sur l’appareil : les dates, dans les 14 jours allant jusqu’à votre dernière modification de ce type, auxquelles vous avez modifié à la main une heure de début ou de fin ; les dates auxquelles la suggestion a été affichée, cinq au maximum ; si vous avez ouvert ou fermé la suggestion ; et si vous avez déjà configuré l’Automatisation du lieu de travail. Il ne contient jamais d’heures ni aucune position. Ce registre reste sur l’appareil : il n’est pas synchronisé, ni placé dans les exportations de sauvegarde, ni inclus dans les sauvegardes de l’appareil. Désinstaller DoneAt le supprime.

Un horaire détecté ne modifie vos heures que si vous l’adoptez, ou si vous activez l’application automatique. Un horaire adopté fait partie de vos relevés de travail comme toute autre modification. DoneAt enregistre aussi un bref résumé de sa provenance : s’il s’agit d’un début ou d’une fin, s’il provient de la position, d’une automatisation Raccourcis ou de votre propre confirmation, quand il a été observé, reçu et adopté, comment il a été adopté, ainsi que la version de la règle et les motifs utilisés. Ce résumé ne contient jamais de coordonnées, de noms de lieux de travail, d’adresses ni de noms de réseaux Wi-Fi. Il est synchronisé avec vos relevés lorsque la synchronisation iCloud est activée et il est inclus dans les exportations de sauvegarde. Vous pouvez supprimer les détails de provenance d’un jour depuis ce jour dans Jours ; les horaires de travail sont conservés.

« Position vérifiée » signifie que la position de votre appareil corrobore l’heure de début ou de fin que vous avez adoptée. Ce n’est ni une validation par un employeur, ni une heure d’entrée exacte, ni la preuve que vous avez travaillé toute la journée.

Les actions Raccourcis pour l’arrivée au travail et le départ du travail n’utilisent pas l’accès à la position de DoneAt ; c’est l’automatisation Raccourcis que vous configurez qui décide quand les exécuter. Les notifications concernant les arrivées, les départs et les questions n’incluent jamais de nom de lieu de travail, d’adresse ni de rémunération.

## Humeur de fin de journée

À partir de la version 4.1, à la fin de votre journée, vous pouvez toucher un emoji pour noter comment elle s’est passée. Vos humeurs sont stockées sur cet appareil. Lorsque la synchronisation iCloud est activée, les humeurs choisies dans DoneAt sont aussi synchronisées avec vos autres appareils ; celles relues depuis Apple Santé ne sont jamais envoyées. Les humeurs ne figurent pas dans les exportations de sauvegarde. Vous pouvez toutes les effacer à tout moment dans Moi › Carte de fin de journée ; si la synchronisation est activée, elles sont aussi effacées d’iCloud et de vos autres appareils.

Si vous connectez Apple Santé sur votre première carte de fin de journée, l’humeur de chaque jour est aussi enregistrée dans Apple Santé — voir la section suivante.

## Apple Santé

Sur iPhone et iPad, DoneAt peut utiliser Apple Santé de deux façons : lire votre sommeil (à partir de la version 4.0) et consigner des humeurs liées au travail (à partir de la version 4.1). Les deux sont facultatifs et désactivés par défaut, et l’écran d’autorisation Santé du système vous demande votre consentement avant que DoneAt n’obtienne le moindre accès.

### Sommeil

Vous pouvez connecter le sommeil dans Profil de vie › Sommeil par nuit.

- Le sommeil est uniquement lu. DoneAt s’en sert pour afficher combien de temps vous avez dormi chaque nuit, calculer vos heures d’éveil et, si vous n’avez pas indiqué d’heure de coucher, estimer le temps qu’il vous reste ce soir.
- Le sommeil est calculé sur cet appareil uniquement pendant qu’une page l’affiche, et il n’est ni enregistré ni synchronisé : il n’est pas envoyé, pas enregistré dans vos relevés, ne fait pas partie de la synchronisation iCloud et n’apparaît pas dans les sauvegardes, les fichiers de relevés exportés, les rapports hebdomadaires ou mensuels, les images de partage, les widgets ou l’Apple Watch.
- Seuls deux éléments sont synchronisés et sauvegardés avec vos paramètres : la source de sommeil que vous avez choisie (Apple Santé ou votre propre valeur) et le nombre d’heures par nuit que vous avez saisi vous-même. Si vous choisissez d’utiliser la moyenne sur 30 nuits comme votre propre valeur, elle est arrondie à la demi-heure et devient la valeur que vous avez saisie ; elle est alors traitée comme tout autre paramètre et ne se met pas à jour d’elle-même.
- Chaque appareil demande l’autorisation et lit les données de son côté. Un appareil qui ne peut pas lire le sommeil depuis Apple Santé utilise la valeur que vous avez saisie et l’indique comme une estimation. Sur Mac, DoneAt ne lit pas Apple Santé ; il affiche la durée que vous avez saisie vous-même, synchronisée avec vos réglages. Le sommeil de chaque nuit et la moyenne sur 30 nuits restent uniquement sur l’iPhone ou l’iPad qui les a lus.

### Humeur

- DoneAt ne demande l’accès à l’État d’esprit que si vous choisissez Connecter sur votre première carte de fin de journée. Il demande alors à la fois la lecture et l’écriture de l’État d’esprit.
- Une fois connecté, DoneAt écrit chaque jour une humeur liée au travail dans Apple Santé et ne relit que les entrées liées au travail, pour les afficher dans l’app.
- Si vous ne connectez pas, vos humeurs restent dans DoneAt (y compris sur vos autres appareils lorsque la synchronisation iCloud est activée) et ne sont pas écrites dans Apple Santé.

### Pour les deux

- Aucun serveur DoneAt ne reçoit vos données de santé, et DoneAt ne les transmet à aucun tiers.
- DoneAt n’utilise pas vos données de santé à des fins publicitaires et ne donne aucun conseil de santé.

Vous pouvez désactiver l’accès de DoneAt à tout moment dans l’app Santé ou dans les réglages du système, ou remettre la source du sommeil sur votre propre valeur dans DoneAt. Les humeurs déjà écrites dans Apple Santé restent dans l’app Santé, où vous pouvez les consulter ou les supprimer.

## Android

Les données de travail et les réglages restent par défaut dans le stockage privé de l’app, sans compte DoneAt ni analyse d’utilisation dans l’app.

Les sauvegardes système et transferts d’appareil peuvent inclure relevés, salaire, parcours professionnel, profil de vie, données Focus et réglages d’une configuration inachevée. Cela dépend de l’appareil, du compte et des réglages système. DoneAt n’en reçoit pas de copie serveur. Le minuteur en cours, le registre des rappels et les preuves d’achat sont exclus ; après restauration, les rappels sont recréés et les achats revérifiés. Aucune synchronisation automatique Google Drive ou avec l’iPhone n’est proposée. Les exports manuels sont des fichiers JSON lisibles, pouvant contenir le salaire ; le lieu ou destinataire choisi reçoit une copie distincte.

Google Play traite les achats et les avis facultatifs. DoneAt ne reçoit ni données de carte bancaire ni résultat indiquant si un avis a été envoyé. Les preuves d’achat, dont l’identifiant du produit et le jeton, sont stockées localement hors sauvegarde système. Les achats peuvent être vérifiés au lancement, au retour dans l’app, à la restauration ou lors d’une nouvelle tentative de confirmation. Si la vérification serveur est activée, l’app envoie le jeton, le produit et un identifiant de requête aléatoire par HTTPS à `api.doneat.app`, hébergé sur Cloudflare. Google transmet les changements via Cloud Pub/Sub. Le service vérifie les droits et l’échéance exacte auprès de Google et renvoie une preuve signée, sans recevoir les données de travail ni les sauvegardes.

La base conserve l’empreinte du jeton, le produit, l’état et l’échéance des droits, l’heure de vérification, l’indicateur d’achat test, l’empreinte du jeton de remplacement et la révision, pour vérifier, restaurer et empêcher la réutilisation d’achats remplacés. Les identifiants de notification sont dédupliqués sur 30 jours ; les anciens sont supprimés au traitement de notifications ultérieures. Jetons bruts et réponses Google restent transitoires, sans stockage dans la base ou les journaux applicatifs. La limitation par IP est transitoire ; DoneAt ne stocke ni IP ni leurs empreintes dans sa base. Google et Cloudflare traitent le trafic selon leurs politiques. Les identifiants d’achat ne servent ni à la publicité ni au profilage d’usage.

Les rappels sont locaux. L’authentification par l’appareil ne fournit qu’un résultat, sans biométrie ni code PIN. Backdrop (AndroidLiquidGlass) et Shapes dessinent les effets localement, sans envoyer de contenu ou d’identifiant aux auteurs ; sources et licences figurent dans [À propos](/fr/about#android).

Supprimez les données locales dans l’app, en effaçant son stockage ou en la désinstallant. Supprimez séparément les exports et sauvegardes système auprès de leur fournisseur. Pour supprimer un enregistrement d’achat serveur, contactez [hello@doneat.app](mailto:hello@doneat.app). Effacer les données locales ne supprime pas automatiquement cet enregistrement et ne résilie pas l’abonnement, à gérer dans Google Play. Export et suppression restent accessibles sans Plus actif.


## Exportations de sauvegarde

Sur iPhone et iPad, une exportation de sauvegarde n'est créée que lorsque vous choisissez Exporter. Une sauvegarde complète inclut vos relevés, paramètres synchronisés, salaire et historique salarial de carrière, profil de vie, et tâches et sessions de concentration. Vous pouvez aussi exporter sans le profil de vie ; cette option inclut toujours le salaire et l'historique de carrière.

L'exportation est un fichier JSON lisible, pas une archive protégée par mot de passe. Choisissez un emplacement de stockage et des destinataires appropriés pour les informations qu'il contient. Les fichiers que vous enregistrez ou partagez sont des copies séparées ; supprimer des données dans DoneAt ne supprime pas ces fichiers.

## Achats Plus

Sur iPhone et iPad, Apple gère les abonnements Plus et les achats à vie via l'App Store. DoneAt utilise StoreKit pour vérifier l'état d'achat et restaurer l'accès. DoneAt ne reçoit pas les détails de votre carte de paiement et n'envoie pas votre statut d'achat à un serveur de compte DoneAt.

L'expiration d'un abonnement ne supprime pas vos relevés existants. L'exportation et la suppression restent disponibles sans abonnement actif.

## Site officiel

[doneat.app](https://doneat.app) est un site web statique. Il ne collecte pas vos horaires ou votre salaire. Ouvrir la racine du site ou un chemin court comme `/privacy` suit la langue de votre navigateur et vous dirige vers le hall approprié ou la page de support en anglais ou chinois simplifié. La langue reste dans l'URL de la page ; ce site ne définit pas de cookie de langue.

Le site officiel utilise l'analyse sans cookie de Vercel pour mesurer les vues de pages et les performances de chargement, ainsi que quelques compteurs agrégés. Les événements proviennent d'une liste fixe et publique — par exemple `hall_view`, `download_view`, `download_from_web`. La requête ne contient que le nom de l'événement. Elle n'inclut pas d'identifiant utilisateur, de session, de langue, d'horaires ou de salaire.

## Analyse du minuteur web

Le minuteur web sur [off.rainif.com](https://off.rainif.com) utilise également l'analyse sans cookie de Vercel pour mesurer les vues de pages et les performances de chargement. Il utilise un ensemble séparé et limité de compteurs agrégés.

Les événements produit proviennent d'une autre liste fixe et publique, comme `share_open` ou `countdown_start`. Ils ne contiennent pas d'identifiants utilisateur, d'informations de session, d'horaires ou de données salariales.

## DoneAt sur le web (web.doneat.app)

[web.doneat.app](https://web.doneat.app) est DoneAt 4.0 dans le navigateur. Vos horaires, vos heures supplémentaires, votre salaire et vos préférences sont conservés dans le stockage local de ce navigateur et ne sont pas envoyés à un serveur. Il n'y a pas de comptes, et rien n'est synchronisé avec les apps.

Il ne définit aucun cookie et n'affiche aucune publicité. Pour savoir quelles fonctions les gens utilisent, il tient quelques compteurs agrégés, comme le site officiel. Les événements proviennent d'une liste fixe et publique — par exemple `now_open`, `setup_start`, `share_open` ou `share_land` — et sont additionnés par jour. La requête ne contient que le nom de l'événement. Elle n'inclut pas d'identifiant utilisateur, de session, de langue, d'horaires ni de salaire, et ne peut pas servir à identifier ou suivre une personne. Si votre navigateur envoie Global Privacy Control (GPC) ou « Ne pas me suivre » (DNT), rien n'est compté. La liste complète se trouve dans [`src/lib/analytics-events.ts`](https://github.com/ififi2017/doneat-web/blob/main/src/lib/analytics-events.ts).

Les pages sont des fichiers statiques hébergés sur Cloudflare. Un petit morceau de code serveur vous dirige vers la page dans votre langue, prépare l'aperçu d'un lien de partage, répond à la vérification d'Apple qui permet à l'app iPhone d'ouvrir les liens de partage et ajoute un à ces compteurs quotidiens dans une base Cloudflare D1. En dehors de ces compteurs, il ne stocke rien, et sa journalisation est désactivée. Cloudflare peut traiter des informations de connexion ordinaires, comme une adresse IP, selon sa propre politique de confidentialité.

Pour supprimer vos données, effacez les données de ce site dans votre navigateur.

## Cookies

Le minuteur web utilise un cookie nommé `i18nextLng` pour stocker un code de langue afin que les visites ultérieures s'ouvrent dans la langue que vous avez choisie. Il est défini lors de la première visite, mis à jour lorsque vous changez de langue, expire après un an et peut être supprimé dans votre navigateur.

Ni le site officiel ni les applications n'utilisent de cookies publicitaires ou de suivi inter-sites. La seule exception est le minuteur web sur off.rainif.com, qui affiche des publicités Google AdSense lorsqu'il est ouvert dans un onglet du navigateur. L'application web installée, les applications de bureau et mobiles et le site officiel n'en affichent aucune. Google et ses partenaires peuvent utiliser des cookies ou des identifiants similaires pour diffuser et mesurer ces publicités. Dans l'Espace économique européen, au Royaume-Uni et en Suisse, Google demande d'abord votre choix dans un message de consentement, que vous pouvez modifier ensuite. DoneAt n'envoie pas vos horaires ni votre salaire à Google. L'analyse décrite ci-dessus ne repose pas sur des cookies.

## Partage d'un compte à rebours

L'URL d'un lien de partage ne contient que les heures de début et de fin. Elle ne contient pas d'informations salariales. Les images de partage de compte à rebours omettent également le salaire. Une exportation de sauvegarde est différente : elle peut contenir le salaire et les autres données personnelles listées ci-dessus.

Les liens de partage s'ouvrent sur web.doneat.app. L'image d'aperçu affichée pour un lien est dessinée à partir des heures de début et de fin contenues dans le lien, et de rien d'autre. Les liens de partage créés auparavant sur off.rainif.com sont redirigés vers la même page.

Lorsqu’un ami ouvre votre lien de partage sur un iPhone, il peut s’ouvrir dans l’App Clip de DoneAt. L’App Clip affiche le compte à rebours et permet de comparer vos heures de fin de journée. Il n’effectue aucune requête réseau et n’intègre aucune analyse.

Dans Messages, l’app iMessage de DoneAt envoie des bulles de compte à rebours et des autocollants. Elle ne lit que votre service du jour et ne lit pas vos conversations.

Si vous choisissez de partager via un service social tiers, la politique de confidentialité de ce service s'applique.

## Apps sur votre téléphone et ordinateur

Les apps iPhone, iPad, Mac et Windows ne collectent pas d'analyses d'utilisation.

Sur iPhone et iPad, les résumés de plantage et de performances restent sur l’appareil jusqu’à 30 jours et ne sont envoyés nulle part. Signaler un problème depuis l’app ouvre seulement un brouillon d’e-mail ; rien n’est envoyé tant que vous ne l’envoyez pas vous-même.

Une version de bureau installée depuis GitHub vérifie s'il existe une nouvelle version au démarrage. La requête ne contient ni compte, ni salaire, ni données d'utilisation. Si vous ne pouvez pas vous connecter directement à GitHub, vous pouvez réessayer via un miroir tiers.

Une version installée depuis le Microsoft Store n'initie pas de vérifications de mise à jour. Les mises à jour sont fournies par le Microsoft Store.

Les rappels sont planifiés et affichés localement par le système d'exploitation.

## Widgets, Activités en direct et protection de l'appareil

Les widgets et Activités en direct utilisent les informations nécessaires pour afficher votre minuteur et votre progression. Seuls deux widgets peuvent afficher la paie, « Gagné aujourd’hui » et « Gagné sur la période », et seulement après avoir touché l’œil. Les autres widgets et les Activités en direct n’incluent pas le salaire. Les notifications locales omettent également le salaire, et celles de l'Automatisation du lieu de travail omettent aussi les noms et adresses des lieux de travail. Le sommeil issu d'Apple Santé n'apparaît jamais dans les widgets, les Activités en direct ni sur l'Apple Watch.

Lorsque DoneAt vous demande de vous authentifier pour protéger les gains ou les relevés, l'authentification est gérée par l'appareil via Face ID, Touch ID ou son code d'accès. DoneAt reçoit le résultat de l'authentification, pas vos données biométriques ou votre code.

## Services tiers

DoneAt utilise les services suivants pour héberger les pages, mesurer le site officiel et le minuteur web, distribuer les apps et ouvrir les liens que vous choisissez :

- Vercel — hébergement du site officiel et du minuteur web ; mesure des vues de pages et des performances sur les deux
- Upstash — stockage des compteurs d'événements agrégés quotidiens
- GitHub — code source, informations de version, vérifications de mise à jour pour les versions de bureau distribuées par GitHub
- Apple — distribution d'apps, paiements Plus et vérification d'achat via l'App Store et StoreKit, synchronisation iCloud privée lorsque vous choisissez de l’activer sur iPhone, iPad ou Mac, Service de localisation pour l'Automatisation du lieu de travail lorsque vous l'activez, et Apple Santé lorsque vous autorisez DoneAt à lire votre sommeil, ou à lire et écrire des humeurs liées au travail
- Cloudflare — hébergement de DoneAt sur le web (web.doneat.app) et stockage de ses compteurs quotidiens agrégés d'événements
- Microsoft — distribution et mises à jour pour la liste Microsoft Store que vous ouvrez
- Un miroir de téléchargement tiers, utilisé uniquement lorsque vous le choisissez
- Le service social tiers que vous choisissez lors du partage d'un compte à rebours

## Suppression de vos données

Sur le minuteur web, effacez les données de ce site dans votre navigateur, y compris le stockage local et le cookie de langue. Sur Mac ou Windows, désinstallez l'app et supprimez ses données.

Sur iPhone et iPad, la désinstallation supprime les données stockées sur cet appareil. Si vous avez activé la synchronisation iCloud sur iPhone, iPad ou Mac, la copie iCloud privée reste disponible pour vos autres appareils. « Supprimer d'iCloud » dans les paramètres « Relevés et données » de DoneAt supprime la copie iCloud et efface les relevés synchronisés associés sur les appareils connectés à ce compte Apple lors de la prochaine synchronisation.

Sur iPhone, supprimer un lieu de travail retire sa position de DoneAt. « Supprimer les données d’automatisation », en bas de la page « Automatisation du lieu de travail », supprime de l’appareil les lieux de travail enregistrés, les événements, les horaires en attente et les jours marqués comme travaillés hors du bureau, et désactive l’automatisation. Désactiver « Détection du lieu » arrête la surveillance. Les horaires de travail adoptés et leurs détails de provenance restent dans vos relevés jusqu’à ce que vous les modifiiez ou les supprimiez. La désinstallation supprime tout ce qui est stocké sur l’appareil.

DoneAt ne conserve aucune donnée de sommeil lue dans Apple Santé : il n’y a donc pas de sommeil à supprimer dans DoneAt. Vous pouvez effacer toutes vos humeurs de fin de journée dans Moi › Carte de fin de journée. Si la synchronisation est activée, elles sont aussi effacées d’iCloud et de vos autres appareils. Les humeurs que DoneAt a écrites dans Apple Santé restent dans l’app Santé, où vous les gérez.

DoneAt ne peut pas accéder à votre compte Apple ni supprimer ses données iCloud privées en votre nom. DoneAt ne peut pas non plus accéder à vos données locales ou les supprimer depuis un serveur.

## Modifications de cette politique

Lorsque cette politique est mise à jour, la date de dernière mise à jour en haut de la page sera également révisée. Les modifications importantes seront listées dans les notes de version, et les versions précédentes sont disponibles dans l'historique des commits du dépôt open source.

## Nous contacter

Pour les questions sur cette politique ou sur la façon dont les informations sont gérées, contactez-nous à [hello@doneat.app](mailto:hello@doneat.app). Les problèmes et suggestions concernant le produit peuvent également être soumis via [GitHub Issues](https://github.com/ififi2017/Off-Work-Countdown/issues).

<!-- Review-access draft: publish only with the verified English/Simplified Chinese supplement. -->

## Accès de validation Android facultatif

Les versions proposant cet accès collectent un identifiant aléatoire d’installation et des données d’authentification si vous choisissez de l’utiliser. Consultez le [complément en anglais](/en/privacy#optional-android-review-access) pour les finalités, la conservation, la révocation et la suppression.
