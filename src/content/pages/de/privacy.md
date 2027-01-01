---
title: "Datenschutzrichtlinie — DoneAt"
description: "Wie DoneAt Daten standardmäßig lokal speichert, optionale private iCloud-Synchronisierung auf iPhone, iPad und Mac (einschließlich der in DoneAt gewählten Stimmungen) bietet sowie Analysen und Drittanbieterdienste handhabt. Ab Version 4.0 behält es die Orte der Arbeitsort-Automatik auf dem iPhone und liest Schlafdaten aus Apple Health."
heading: "Datenschutzrichtlinie"
intro: "Diese Seite erklärt, wie DoneAt Informationen speichert und verarbeitet: die offizielle Website, den Web-Timer und die Apps auf iPhone, iPad, Android, Mac und Windows."
updatedLabel: "Letzte Aktualisierung"
updated: "31. Dezember 2026"
---

## Von DoneAt gespeicherte Daten

Eingegebene Informationen werden standardmäßig lokal gespeichert: im Local Storage des Browsers beim Web-Timer und in den App-Daten auf iPhone, iPad, Android, Mac und Windows. DoneAt bietet keine Produktkonten und sendet diese Informationen nicht an DoneAt-Server.

Auf iPhone, iPad und Mac (ab Version 4.1) kannst du die iCloud-Synchronisierung einschalten. Dann werden deine Dienstpläne, Einträge, dein Gehalt, Lebensprofil, Fokusdaten, die in DoneAt gewählten Feierabend-Stimmungen und alle Einstellungen – auch Erinnerungen, Live-Aktivitäten, die Feierabend-Karte und die Automatik-Einstellungen – in deiner privaten iCloud-Datenbank unter deinem Apple Account gespeichert. Nur auf dem jeweiligen Gerät bleiben: Arbeitsorte (Namen, Koordinaten und Bereiche), aus Apple Health gelesener Schlaf und gelesene Stimmungen, ob Apple Health verbunden ist, Systemberechtigungen und der biometrische Schutz. Android, der Web-Timer und Windows nehmen an dieser iCloud-Synchronisierung nicht teil.

Countdown, Fortschritt und Verdienstschätzung werden auf deinem Gerät aus diesen Informationen berechnet.

Typischerweise umfasst das:

- Start- und Endzeiten, Arbeitstage sowie Pausen- oder Überstundeneinstellungen
- Gehaltsbetrag, Zahlungszeitraum und Gehaltshistorie
- Arbeitsaufzeichnungen und Korrekturen, Karrierephasen und Lebensmeilensteine oder Daten, die du eingibst
- Fokus-Aufgabentitel, Pläne, Sitzungen und Pauseneinstellungen
- Benachrichtigungs- und Erinnerungseinstellungen
- Sprache und Darstellung
- Arbeitsort-Automatik (iPhone, ab Version 4.0, optional): gespeicherte Arbeitsorte, Ereignisse zu Ankunft und Verlassen sowie die Herkunftsdetails von Arbeitszeiten, die du übernimmst – siehe unten
- Feierabend-Stimmung (iPhone, iPad und Mac, ab Version 4.1, optional): das Emoji, das du zum Feierabend tippst, auf dem Gerät gespeichert und bei eingeschalteter iCloud-Synchronisierung auch auf deine anderen Geräte synchronisiert – siehe unten
- Apple Health (iPhone und iPad, optional): Ab Version 4.0 wird Schlaf gelesen, um ihn in der App anzuzeigen; ab Version 4.1 werden arbeitsbezogene Stimmungen nur dann geschrieben und gelesen, wenn du sie verbindest – siehe unten

## Optionale iCloud-Synchronisierung

Die Synchronisierung ist standardmäßig aus. Wenn du sie auf iPhone, iPad oder Mac aktivierst, speichert Apples CloudKit-Dienst die oben beschriebenen Daten in der privaten Datenbank deines Apple-Accounts. DoneAt erhält keine Kopie auf eigenen Servern. Geräte mit demselben Apple-Account können diese Daten wiederherstellen und synchronisieren; das erfordert einen verfügbaren iCloud-Account und eine Netzwerkverbindung.

Die Aktivierung der Synchronisierung erfordert DoneAt Plus. Bereits aktivierte Synchronisierung läuft nach Ablauf eines Abonnements weiter. Das Deaktivieren stoppt die Synchronisierung auf diesem Gerät und behält sowohl die lokale Kopie als auch die iCloud-Kopie. Das Deaktivieren löscht keine der beiden Kopien.

## Arbeitsort-Automatik auf dem iPhone

Ab Version 4.0 kannst du auf dem iPhone die Arbeitsort-Automatik aktivieren. Sie ist optional, standardmäßig aus und Teil von DoneAt Plus. Wenn du sie aktivierst und den Standortzugriff erlaubst, überwacht iOS die Bereiche um bis zu fünf von dir gespeicherte Arbeitsorte und teilt DoneAt mit, wenn du einen davon erreichst oder verlässt, auch wenn DoneAt nicht geöffnet ist. DoneAt zeichnet weder deine Route noch deinen Standort im Zeitverlauf auf; es erhält nur diese Meldungen über Ankunft und Verlassen. Dein Standort wird von Apples Ortungsdiensten nach Apples Richtlinien bestimmt. DoneAt sendet keine Standortinformationen an DoneAt-Server oder an andere Dienste.

Folgendes bleibt nur auf diesem iPhone und ist von der iCloud-Synchronisierung, von Backup-Exporten und von Geräte-Backups ausgeschlossen: Name, Koordinaten und Radius jedes Arbeitsorts; Ereignisse zu Ankunft und Verlassen; ob du dich gerade an einem Arbeitsort befindest; Tage, die du als Arbeit außerhalb des Büros markiert hast; und erkannte Zeiten, die auf deine Prüfung warten. Erkannte Zeiten, die du nicht übernimmst, und die zugrunde liegenden Ereignisse werden nach 90 Tagen gelöscht.

Um zu entscheiden, ob die Arbeitsort-Automatik vorgeschlagen wird, speichert DoneAt außerdem ein kleines Protokoll auf dem Gerät: die Kalendertage innerhalb der 14 Tage bis zu deiner letzten solchen Änderung, an denen du eine Start- oder Endzeit von Hand geändert hast; die Kalendertage, an denen der Vorschlag angezeigt wurde, höchstens fünf; ob du den Vorschlag geöffnet oder geschlossen hast; und ob du die Arbeitsort-Automatik jemals eingerichtet hast. Es enthält nie Uhrzeiten oder einen Standort. Dieses Protokoll bleibt auf dem Gerät: Es wird nicht synchronisiert, nicht in Backup-Exporte aufgenommen und nicht in Geräte-Backups einbezogen. Die Deinstallation von DoneAt entfernt es.

Eine erkannte Zeit ändert deine Arbeitszeiten nur, wenn du sie übernimmst oder das automatische Übernehmen aktivierst. Eine übernommene Zeit wird wie jede andere Bearbeitung Teil deiner Arbeitsaufzeichnungen. DoneAt speichert außerdem eine kurze Zusammenfassung ihrer Herkunft: ob es ein Start oder ein Ende war, ob sie vom Standort, aus einer Kurzbefehle-Automation oder aus deiner eigenen Bestätigung stammt, wann sie beobachtet, empfangen und übernommen wurde, wie sie übernommen wurde sowie die verwendete Regelversion und die Gründe. Diese Zusammenfassung enthält nie Koordinaten, Namen von Arbeitsorten, Adressen oder WLAN-Namen. Sie wird bei aktivierter iCloud-Synchronisierung mit deinen Aufzeichnungen synchronisiert und ist in Backup-Exporten enthalten. Du kannst die Herkunftsdetails eines Tages in „Tage" bei diesem Tag entfernen; die Arbeitszeiten bleiben erhalten.

„Standort bestätigt" bedeutet, dass der Standort deines Geräts die von dir übernommene Start- oder Endzeit stützt. Es ist keine Genehmigung durch einen Arbeitgeber, kein exakter Zeitpunkt des Eintreffens und kein Nachweis, dass du den ganzen Tag gearbeitet hast.

Kurzbefehle-Aktionen für das Ankommen bei der Arbeit und das Verlassen der Arbeit nutzen nicht den Standortzugriff von DoneAt; die Kurzbefehle-Automation, die du einrichtest, entscheidet, wann sie ausgeführt werden. Benachrichtigungen zu Ankunft, Verlassen und Rückfragen enthalten nie den Namen eines Arbeitsorts, eine Adresse oder Gehalt.

## Feierabend-Stimmung

Ab Version 4.1 kannst du zum Feierabend ein Emoji tippen und festhalten, wie der Tag war. Deine Stimmungen werden auf diesem Gerät gespeichert. Ist die iCloud-Synchronisierung eingeschaltet, werden die in DoneAt gewählten Stimmungen auch auf deine anderen Geräte synchronisiert; aus Apple Health zurückgelesene Stimmungen werden nicht hochgeladen. Stimmungen sind nicht in Backup-Exporten enthalten. Unter „Ich › Feierabend-Karte“ kannst du jederzeit alle Stimmungen löschen; bei eingeschalteter Synchronisierung werden sie auch aus iCloud und von deinen anderen Geräten gelöscht.

Wenn du auf deiner ersten Feierabend-Karte Apple Health verbindest, wird die Stimmung jedes Tages auch in Apple Health gespeichert – siehe nächster Abschnitt.

## Apple Health

Auf iPhone und iPad kann DoneAt Apple Health auf zwei Arten nutzen: deinen Schlaf lesen (ab Version 4.0) und arbeitsbezogene Stimmungen erfassen (ab Version 4.1). Beides ist optional und standardmäßig aus; bevor DoneAt irgendeinen Zugriff erhält, bittet dich der Health-Berechtigungsbildschirm des Systems um deine Zustimmung.

### Schlaf

Du kannst Schlaf unter „Lebensprofil › Schlaf pro Nacht“ verbinden.

- Schlaf wird nur gelesen. DoneAt zeigt damit, wie lange du jede Nacht geschlafen hast, berechnet deine wachen Stunden und schätzt, wenn du keine Schlafenszeit eingetragen hast, wie viel vom heutigen Abend noch bleibt.
- Der Schlaf wird auf diesem Gerät nur berechnet, während eine Seite ihn anzeigt, und weder gespeichert noch synchronisiert: Er wird nicht hochgeladen, nicht in deinen Einträgen gespeichert, ist nicht Teil der iCloud-Synchronisierung und erscheint nicht in Backups, exportierten Eintragsdateien, Wochen- oder Monatsberichten, Teilen-Bildern, Widgets oder auf der Apple Watch.
- Nur zwei Dinge werden mit deinen Einstellungen synchronisiert und gesichert: die gewählte Schlafquelle (Apple Health oder dein eigener Wert) und die Stunden pro Nacht, die du selbst eingegeben hast. Wenn du den 30-Nächte-Durchschnitt als eigenen Wert verwendest, wird er auf die halbe Stunde gerundet und wird zu deinem eingegebenen Wert; er wird dann wie jede andere Einstellung behandelt und aktualisiert sich nicht von selbst.
- Jedes Gerät fragt eigenständig nach der Berechtigung und liest eigenständig. Ein Gerät, das keinen Schlaf aus Apple Health lesen kann, verwendet deinen eingegebenen Wert und kennzeichnet ihn als Schätzung. Auf dem Mac liest DoneAt nicht aus Apple Health; angezeigt werden die von dir eingegebenen Stunden, die mit deinen Einstellungen synchronisiert werden. Der Schlaf pro Nacht und der 30-Nächte-Durchschnitt bleiben nur auf dem iPhone oder iPad, das sie gelesen hat.

### Stimmung

- DoneAt fragt nur dann nach Zugriff auf den Gemütszustand, wenn du auf deiner ersten Feierabend-Karte „Verbinden“ wählst. Dann bittet es darum, den Gemütszustand zu lesen und zu schreiben.
- Nach dem Verbinden schreibt DoneAt jeden Tag eine arbeitsbezogene Stimmung in Apple Health und liest nur arbeitsbezogene Einträge zurück, um sie in der App anzuzeigen.
- Wenn du nicht verbindest, bleiben deine Stimmungen in DoneAt (bei eingeschalteter iCloud-Synchronisierung auch auf deinen anderen Geräten) und werden nicht in Apple Health geschrieben.

### Für beides

- Kein DoneAt-Server erhält deine Gesundheitsdaten, und DoneAt gibt sie an keine Dritten weiter.
- DoneAt nutzt deine Gesundheitsdaten nicht für Werbung und gibt keine Gesundheitsratschläge.

Du kannst den Zugriff von DoneAt jederzeit in der Health-App oder in den Systemeinstellungen ausschalten oder in DoneAt die Schlafquelle wieder auf deinen eigenen Wert stellen. Stimmungen, die bereits in Apple Health geschrieben wurden, bleiben in der Health-App, wo du sie ansehen oder löschen kannst.

## Android

Arbeitsdaten und Einstellungen bleiben standardmäßig im privaten App-Speicher; es gibt kein DoneAt-Konto und keine Nutzungsanalyse in der App.

System-Backups und Geräteübertragungen können Aufzeichnungen, Gehalt, beruflichen Verlauf, Lebensprofil, Focus-Daten und noch nicht abgeschlossene Einrichtungseinstellungen enthalten. Dies hängt von Gerät, Konto und Systemeinstellungen ab. DoneAt erhält keine Serverkopie. Laufender Timer, Erinnerungsregister und Kaufnachweise sind ausgeschlossen; nach einer Wiederherstellung werden Erinnerungen neu geplant und Käufe geprüft. Es gibt keine automatische Google-Drive- oder iPhone-Synchronisierung. Manuell exportierte Backups sind lesbare JSON-Dateien und können Gehalt enthalten; der gewählte Speicherort oder Empfänger erhält eine separate Kopie.

Google Play verarbeitet Käufe und optionale Bewertungen; DoneAt erhält keine Kartendaten und erfährt nicht, ob eine Bewertung abgegeben wurde. Kaufnachweise mit Produkt-ID und Token werden lokal außerhalb des System-Backups gespeichert. Die App prüft Käufe beim Start, bei Rückkehr in den Vordergrund, beim Wiederherstellen oder bei einem erneuten Bestätigungsversuch. Bei aktivierter Serverprüfung sendet sie Token, Produkt-ID und eine zufällige Anfragekennung per HTTPS an `api.doneat.app` auf Cloudflare. Google meldet Änderungen über Cloud Pub/Sub. Der Dienst prüft Status und exakten Ablauf bei Google und liefert einen signierten Nachweis; Arbeitsdaten und Backups werden nicht hochgeladen.

Die Datenbank speichert Token-Hash, Produkt, Berechtigungsstatus und Ablauf, Prüfzeit, Testkauf-Markierung, Ersatz-Token-Hash und Revision für Prüfung, Wiederherstellung und Schutz vor erneuter Nutzung ersetzter Käufe. Nachrichten-IDs werden in einem 30-Tage-Fenster dedupliziert; ältere Einträge werden bei späteren Nachrichten entfernt. Rohe Tokens und Google-Antworten werden nur vorübergehend verarbeitet, nicht in Datenbank oder Anwendungslogs gespeichert. IP-basierte Begrenzung ist vorübergehend; IP-Adressen und ihre Hashes werden nicht in der DoneAt-Datenbank gespeichert. Google und Cloudflare verarbeiten Netzwerkverkehr nach ihren eigenen Richtlinien. Kaufkennungen dienen weder Werbung noch Nutzungsprofilen.

Erinnerungen werden lokal geplant. Geräteauthentifizierung liefert nur ein Ergebnis, keine biometrischen Daten oder PIN. Backdrop (AndroidLiquidGlass) und Shapes zeichnen Effekte lokal und senden keine App-Inhalte oder Gerätekennungen an ihre Autoren; Quellen und Lizenzen stehen unter [Über](/de/about#android).

Lokale Daten lassen sich in der App oder durch Löschen des App-Speichers bzw. Deinstallation entfernen. Exportdateien und System-Backups müssen separat beim jeweiligen Speicheranbieter gelöscht werden. Für die Löschung eines serverseitigen Kaufdatensatzes schreibe an [hello@doneat.app](mailto:hello@doneat.app). Lokales Löschen entfernt diesen Datensatz nicht automatisch und kündigt kein Abonnement; Abonnements werden bei Google Play verwaltet. Export und Löschung bleiben ohne aktives Plus möglich.


## Backup-Exporte

Auf iPhone und iPad wird ein Backup-Export nur erstellt, wenn du „Exportieren" wählst. Ein vollständiges Backup enthält deine Aufzeichnungen, synchronisierte Einstellungen, Gehalt und Gehaltshistorie, Lebensprofil sowie Fokus-Aufgaben und -Sitzungen. Du kannst auch ohne Lebensprofil exportieren; diese Option enthält dennoch Gehalt und Gehaltshistorie. Das System-Sharesheet lässt dich dann wählen, wo du die Datei speicherst oder teilst.

Der Export ist eine lesbare JSON-Datei, kein passwortgeschütztes Archiv. Wähle einen Speicherort und Empfänger, die zu den enthaltenen Informationen passen. Gespeicherte oder geteilte Dateien sind separate Kopien; das Löschen von Daten in DoneAt löscht diese Dateien nicht.

## Plus-Käufe

Auf iPhone und iPad wickelt Apple Plus-Abonnements und Einmalkäufe über den App Store ab. DoneAt nutzt StoreKit, um den Kaufstatus zu verifizieren und den Zugang wiederherzustellen, und speichert lokal einen Nachweis des verifizierten Anspruchs und ein eventuelles Ablaufdatum. DoneAt erhält keine Kartendaten und sendet den Kaufstatus nicht an einen DoneAt-Kontoserver. Apple verarbeitet Kaufinformationen nach eigenen Richtlinien.

Ein ablaufendes Abonnement löscht keine vorhandenen Aufzeichnungen. Export und Löschung bleiben ohne aktives Abonnement verfügbar.

## Offizielle Website

[doneat.app](https://doneat.app) ist eine statische Website. Sie erfasst keine Schicht- oder Gehaltsdaten. Das Öffnen des Stammverzeichnisses oder eines kurzen Pfads wie `/privacy` oder `/download` folgt der Browsersprache und leitet zur jeweiligen Sprachhalle oder zur englischen bzw. chinesischen Support-Seite. Die Sprache steht in der URL; diese Website setzt keinen Sprach-Cookie.

Zum Hosten der Seiten kann Vercel gewöhnliche Verbindungsinformationen wie IP-Adresse und Browser-Kennung nach eigener Datenschutzrichtlinie verarbeiten. Dieses Projekt speichert diese Informationen nicht und erstellt daraus kein Profil.

Die offizielle Website nutzt Vercels cookielose Analyse zur Messung von Seitenaufrufen und Ladezeiten sowie wenige aggregierte Zähler, um zu sehen, welche Einträge genutzt werden. Ereignisse stammen aus einer festen, öffentlichen Liste – z. B. `hall_view`, `download_view`, `download_from_web`, `web_timer_open` oder `app_store_open` – und werden tageweise erhöht. Die Anfrage enthält nur den Ereignisnamen. Sie enthält keine Nutzerkennung, Sitzung, Sprache, Zeitplan oder Gehalt und kann nicht zur Identifikation oder Verfolgung einer Person verwendet werden.

Die vollständige Ereignisliste befindet sich in diesem Repository unter [`src/lib/analytics-events.ts`](https://github.com/ififi2017/doneat.app/blob/main/src/lib/analytics-events.ts).

## Web-Timer-Analyse

Der Web-Timer unter [off.rainif.com](https://off.rainif.com) nutzt ebenfalls Vercels cookielose Analyse für Seitenaufrufe und Ladezeiten. Er verwendet ein separates, begrenztes Set aggregierter Zähler, um die allgemeine Funktionsnutzung zu verstehen.

Produkt-Ereignisse stammen aus einer anderen festen, öffentlichen Liste, z. B. `share_open` oder `countdown_start`, und werden tageweise aggregiert. Sie enthalten keine Nutzerkennungen, Sitzungsinformationen, Zeitpläne oder Gehaltsdaten und können nicht zur Identifikation oder Verfolgung einer Person verwendet werden.

Die vollständige Produkt-Ereignisliste ist im Open-Source-Repository des Produkts verfügbar. Hosting- und Analyseanbieter können Standard-Verbindungsinformationen nach eigenen Datenschutzrichtlinien verarbeiten. Dieses Projekt speichert diese Informationen nicht separat und erstellt daraus keine Nutzerprofile.

## DoneAt im Web (web.doneat.app)

[web.doneat.app](https://web.doneat.app) ist DoneAt 4.0 im Browser. Deine Arbeitszeiten, Überstunden, dein Gehalt und deine Einstellungen werden im Local Storage dieses Browsers gespeichert und nicht an einen Server gesendet. Es gibt keine Konten, und nichts wird mit den Apps synchronisiert.

Die Seite setzt keine Cookies und zeigt keine Werbung. Um zu sehen, welche Funktionen genutzt werden, führt sie wenige aggregierte Zähler, wie die offizielle Website. Ereignisse stammen aus einer festen, öffentlichen Liste – z. B. `now_open`, `setup_start`, `share_open` oder `share_land` – und werden tageweise erhöht. Die Anfrage enthält nur den Ereignisnamen. Sie enthält keine Nutzerkennung, Sitzung, Sprache, Arbeitszeiten oder Gehalt und kann nicht zur Identifikation oder Verfolgung einer Person verwendet werden. Sendet dein Browser Global Privacy Control (GPC) oder „Do Not Track“ (DNT), wird nichts gezählt. Die vollständige Liste befindet sich unter [`src/lib/analytics-events.ts`](https://github.com/ififi2017/doneat-web/blob/main/src/lib/analytics-events.ts).

Die Seiten sind statische Dateien, die bei Cloudflare gehostet werden. Ein kleines Stück Servercode leitet dich zur Seite in deiner Sprache, bereitet die Linkvorschau für einen Teilen-Link vor, beantwortet die Prüfung von Apple, durch die die iPhone-App Teilen-Links öffnen kann, und erhöht diese Tageszähler in einer Cloudflare-D1-Datenbank um eins. Abgesehen von den Zählern speichert er nichts, und seine Protokollierung ist ausgeschaltet. Cloudflare kann gewöhnliche Verbindungsinformationen wie eine IP-Adresse nach seiner eigenen Datenschutzrichtlinie verarbeiten.

Um deine Daten zu löschen, lösche die Daten dieser Website in deinem Browser.

## Cookies

Der Web-Timer verwendet ein Cookie namens `i18nextLng`, um einen Sprachcode zu speichern, damit spätere Besuche in der gewählten Sprache öffnen. Es wird beim ersten Besuch mit der angezeigten Sprache gesetzt, aktualisiert sich beim Sprachwechsel, läuft nach einem Jahr ab und kann im Browser gelöscht werden.

Weder die offizielle Website noch die Apps verwenden Werbe- oder Cross-Site-Tracking-Cookies. Die einzige Ausnahme ist der Web-Timer auf off.rainif.com, der Google-AdSense-Werbung zeigt, wenn er in einem Browser-Tab geöffnet ist. Die installierte Web-App, die Desktop- und Mobil-Apps und die offizielle Website zeigen keine Werbung. Google und seine Partner können Cookies oder ähnliche Kennungen verwenden, um diese Werbung auszuliefern und zu messen. Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz fragt Google zuerst in einer Einwilligungsmeldung nach deiner Entscheidung, die du später ändern kannst. DoneAt sendet deine Arbeitszeiten oder dein Gehalt nicht an Google. Die oben beschriebene Analyse beruht nicht auf Cookies.

## Einen Countdown teilen

Die URL eines Teilen-Links enthält nur Start- und Endzeit. Sie enthält keine Gehaltsinformationen. Wer den Link öffnet, sieht nur die Schichtzeiten. Countdown-Teilbilder zeigen ebenfalls kein Gehalt. Ein Backup-Export ist anders: Er kann Gehalt und die anderen oben aufgeführten personenbezogenen Daten enthalten.

Teilen-Links öffnen sich auf web.doneat.app. Das Vorschaubild eines Links wird nur aus der Start- und Endzeit im Link erzeugt, aus nichts anderem. Teilen-Links, die früher auf off.rainif.com erstellt wurden, werden auf dieselbe Seite weitergeleitet.

Wenn eine Freundin oder ein Freund deinen Teilen-Link auf einem iPhone öffnet, kann er sich im App Clip von DoneAt öffnen. Der App Clip zeigt den Countdown und lässt euch eure Feierabendzeiten vergleichen. Er stellt keine Netzwerkanfragen und hat keine Analyse.

In Nachrichten verschickt die iMessage-App von DoneAt Countdown-Blasen und Sticker. Sie liest nur die heutige Schicht und nicht deine Unterhaltungen.

Wenn du dich entscheidest, über einen Drittanbieter-Social-Dienst zu teilen, gilt dessen Datenschutzrichtlinie.

## Apps auf Smartphone und Computer

Die iPhone-, iPad-, Mac- und Windows-Apps erfassen keine Nutzungsanalysen.

Auf iPhone und iPad bleiben Absturz- und Leistungsübersichten bis zu 30 Tage nur auf dem Gerät und werden nirgendwohin gesendet. Wenn du in der App ein Problem meldest, öffnet sich nur ein E-Mail-Entwurf; gesendet wird nichts, solange du ihn nicht selbst abschickst.

Ein von GitHub installierter Desktop-Build prüft beim Start, ob eine neuere Version vorliegt. Die Anfrage enthält kein Konto, Gehalt oder Nutzungsdaten, und ein Installer wird erst nach Bestätigung heruntergeladen. Wenn GitHub nicht direkt erreichbar ist, kannst du einen Drittanbieter-Mirror wählen. Updates von beiden Kanälen werden vor der Installation signaturgeprüft.

Ein aus dem Microsoft Store installierter Build initiiert keine Update-Prüfungen. Updates werden vom Microsoft Store bereitgestellt.

Erinnerungen werden lokal vom Betriebssystem geplant und angezeigt. Die Apps greifen auch auf das Netzwerk zu, wenn du einen externen Link öffnest oder über einen Drittanbieterdienst teilst.

## Widgets, Live-Aktivitäten und Geräteschutz

Widgets und Live-Aktivitäten nutzen die Informationen, die zur Anzeige von Timer und Fortschritt nötig sind, einschließlich Fokus-Informationen, wo zutreffend. Nur zwei Widgets können Verdienst zeigen, „Heute verdient“ und „In diesem Zeitraum verdient“, und auch nur, nachdem du auf das Auge tippst. Andere Widgets und Live-Aktivitäten enthalten kein Gehalt. Lokale Benachrichtigungen zeigen ebenfalls kein Gehalt, und Benachrichtigungen der Arbeitsort-Automatik zeigen zudem keine Namen oder Adressen von Arbeitsorten. Schlaf aus Apple Health erscheint nie in Widgets, Live-Aktivitäten oder auf der Apple Watch. Diese Oberflächen können auf dem Home- oder Sperrbildschirm sichtbar sein; du kannst ihre Sichtbarkeit und Benachrichtigungsberechtigungen in den App- und Systemeinstellungen verwalten.

Wenn DoneAt zur Authentifizierung auffordert, um Verdienst oder Aufzeichnungen zu schützen, erfolgt die Authentifizierung durch das Gerät über Face ID, Touch ID oder den Gerätecode. DoneAt erhält das Authentifizierungsergebnis, nicht deine biometrischen Daten oder den Code. Dieser Schutz wird auf jedem Gerät separat konfiguriert.

## Drittanbieterdienste

DoneAt nutzt folgende Dienste zum Hosten von Seiten, zur Messung der offiziellen Website und des Web-Timers, zur App-Verteilung und zum Öffnen gewählter Links:

- Vercel – Hosting der offiziellen Website und des Web-Timers; Seitenaufruf- und Leistungsmessung auf beiden
- Upstash – Speicherung täglicher aggregierter Ereigniszähler für die offizielle Website und den Web-Timer
- GitHub – Quellcode, Release-Informationen und Update-Prüfungen für GitHub-verteilte Desktop-Builds
- Apple – App-Verteilung, Plus-Zahlungen und Kaufverifizierung über App Store und StoreKit, private iCloud-Synchronisierung, wenn du sie auf iPhone, iPad oder Mac aktivierst, Ortungsdienste für die Arbeitsort-Automatik, wenn du sie aktivierst, sowie Apple Health, wenn du DoneAt erlaubst, deinen Schlaf zu lesen oder arbeitsbezogene Stimmungen zu lesen und zu schreiben
- Cloudflare – Hosting von DoneAt im Web (web.doneat.app) und Speicherung der täglichen aggregierten Ereigniszähler
- Microsoft – Verteilung und Updates für den Microsoft-Store-Eintrag, den du öffnest
- Ein Drittanbieter-Download-Mirror, nur verwendet, wenn du ihn aus einem GitHub-verteilten Desktop-Build wählst
- Der Drittanbieter-Social-Dienst, den du beim Teilen eines Countdowns wählst

## Deine Daten löschen

Lösche im Web-Timer die Daten dieser Website in deinem Browser, einschließlich Local Storage und Sprach-Cookie. Auf Mac oder Windows deinstalliere die App und lösche ihre Daten.

Auf iPhone und iPad entfernt die Deinstallation die auf diesem Gerät gespeicherten Daten. Wenn du die iCloud-Synchronisierung auf iPhone, iPad oder Mac aktiviert hattest, bleibt die private iCloud-Kopie für deine anderen Geräte verfügbar. „Aus iCloud löschen" in den DoneAt-Einstellungen unter „Aufzeichnungen und Daten" löscht die iCloud-Kopie und entfernt die zugehörigen synchronisierten Aufzeichnungen auf Geräten, die mit diesem Apple-Account angemeldet sind, beim nächsten Sync. „Nur von diesem Gerät entfernen" lässt die iCloud-Kopie zur Wiederherstellung verfügbar. Zuvor exportierte Backup-Dateien müssen separat von den Orten gelöscht werden, an denen du sie gespeichert oder geteilt hast.

Auf dem iPhone entfernt das Löschen eines Arbeitsorts dessen Standort aus DoneAt. „Automatik-Daten löschen" unten auf der Seite „Arbeitsort-Automatik" entfernt gespeicherte Arbeitsorte, Ereignisse, ausstehende Zeiten und als Arbeit außerhalb des Büros markierte Tage vom Gerät und schaltet die Automatik aus. Das Ausschalten von „Standorterkennung" beendet die Überwachung. Übernommene Arbeitszeiten und ihre Herkunftsdetails bleiben in deinen Aufzeichnungen, bis du sie änderst oder löschst. Die Deinstallation entfernt alles, was auf dem Gerät gespeichert ist.

DoneAt behält keinen aus Apple Health gelesenen Schlaf, deshalb gibt es in DoneAt keine Schlafdaten zu löschen. Deine Feierabend-Stimmungen kannst du unter „Ich › Feierabend-Karte“ vollständig löschen. Bei eingeschalteter Synchronisierung werden sie auch aus iCloud und von deinen anderen Geräten gelöscht. Stimmungen, die DoneAt in Apple Health geschrieben hat, bleiben in der Health-App, wo du sie verwaltest.

DoneAt kann nicht auf deinen Apple-Account zugreifen oder dessen private iCloud-Daten in deinem Namen löschen. DoneAt kann auch deine lokalen Daten nicht von einem Server aus aufrufen oder löschen.

## Änderungen an dieser Richtlinie

Bei Aktualisierungen dieser Richtlinie wird auch das Datum „Letzte Aktualisierung" oben auf der Seite angepasst. Wesentliche Änderungen werden in den Release Notes aufgeführt, und frühere Versionen sind im Commit-Verlauf des Open-Source-Repositories verfügbar.

## Kontakt

Fragen zu dieser Richtlinie oder zur Datenverarbeitung gehen an [hello@doneat.app](mailto:hello@doneat.app). Produktprobleme und Vorschläge können auch über [GitHub Issues](https://github.com/ififi2017/Off-Work-Countdown/issues) eingereicht werden.

Wenn du einen Unterschied zwischen dieser Richtlinie und dem tatsächlichen Produktverhalten feststellst, schreib an diese Adresse oder eröffne ein Issue.

<!-- Review-access draft: publish only with the verified English/Simplified Chinese supplement. -->

## Optionaler Android-Prüfzugang

Versionen mit Prüfzugang erfassen bei dessen freiwilliger Nutzung eine zufällige Installationskennung und Authentifizierungsdaten. Zwecke, Aufbewahrung, Widerruf und Löschung beschreibt die [englische Ergänzung](/en/privacy#optional-android-review-access).
