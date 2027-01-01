---
title: "Privacy Policy — DoneAt"
description: "How DoneAt stores data locally by default, offers optional private iCloud sync on iPhone, iPad and Mac (including moods you pick in DoneAt), keeps Workplace Automation locations on the iPhone, reads sleep from Apple Health, and handles analytics and third-party services."
heading: "Privacy Policy"
intro: "This page explains how DoneAt stores and processes information: the official site, the web timer, and the apps on iPhone, iPad, Android, Mac and Windows."
updatedLabel: "Last updated"
updated: "31 December 2026"
---

## Data stored by DoneAt

Your schedules, salary, records, Focus data and preferences are stored locally by default: in the browser’s local storage on the web timer, and in the application’s data on iPhone, iPad, Android, Mac and Windows. DoneAt does not provide product accounts or send this work information to DoneAt servers. Separate purchase verification and optional review authentication are described below.

On iPhone, iPad and Mac (from version 4.1), you can choose to turn on iCloud sync. It stores your schedules, records, salary, life profile, Focus data, the end-of-day moods you pick in DoneAt and all your settings, including reminders, Live Activities, the clock-off card and automation settings, in your private iCloud database under your Apple Account. A few things always stay on each device: workplaces (their names, coordinates and ranges), sleep and moods read from Apple Health, whether Apple Health is connected, system permissions and biometric protection. Android, the web timer and Windows do not participate in this iCloud sync.

The countdown, progress and earnings estimate are calculated on your device from this information.

This typically includes:

- Start and end times, workdays, and break or overtime settings
- Salary amount, pay period and career salary history
- Work records and corrections, career stages, and life milestones or dates you choose to enter
- Focus task titles, plans, sessions and rest settings
- Notification and reminder preferences
- Language and appearance
- Workplace Automation (iPhone, from version 4.0, optional): saved workplaces, arrival and departure events, and the source details of work times you adopt — see below
- End-of-day mood (iPhone, iPad and Mac, from version 4.1, optional): the emoji you tap when you finish work, stored on the device and, when iCloud sync is on, synced to your other devices — see below
- Apple Health (iPhone and iPad, optional): sleep is read to show it in the app (from version 4.0); work-related moods are written and read only if you connect them (from version 4.1) — see below

## Optional iCloud sync

Sync is off by default. When you enable it on iPhone, iPad or Mac, Apple’s CloudKit service stores the data described above in the private database associated with your Apple Account. DoneAt does not receive a copy on its own servers. Devices using the same Apple Account can recover and sync that data; this requires an available iCloud account and a network connection.

Enabling sync requires DoneAt Plus. Sync that is already enabled continues after a subscription expires. Turning sync off stops synchronization on that device and keeps both its current local copy and the existing iCloud copy. Turning it off does not delete either copy.

## Workplace Automation on iPhone

From version 4.0, on iPhone you can turn on Workplace Automation. It is optional, off by default and part of DoneAt Plus. When you turn it on and allow location access, iOS watches the areas around up to five workplaces you save and tells DoneAt when you arrive at or leave one, including when DoneAt isn’t open. DoneAt does not record your route or your position over time; it receives only these arrivals and departures. Your position is determined by Apple’s Location Services under Apple’s policies. DoneAt does not send location information to DoneAt servers or to any other service.

The following stay only on that iPhone and are excluded from iCloud sync, backup exports and device backups: each workplace’s name, coordinates and range; arrival and departure events; whether you are currently inside a workplace; days you marked as working elsewhere; and detected times waiting for your review. Detected times you don’t adopt, and the events behind them, are deleted after 90 days.

To decide whether to suggest Workplace Automation, DoneAt also keeps a small record on the device: the dates, within the 14 days up to your most recent such change, on which you changed a start or end time by hand; the dates the suggestion was shown, at most five; whether you opened or closed the suggestion; and whether you have ever set up Workplace Automation. It never contains times or any location. This record stays on the device: it is not synced, put in backup exports or included in device backups. Uninstalling DoneAt removes it.

A detected time changes your hours only when you adopt it, or when you turn on automatic apply. An adopted time becomes part of your work records like any other edit. DoneAt also saves a short summary of where it came from: whether it was a start or end, whether it came from location, a Shortcuts automation or your own confirmation, when it was observed, received and adopted, how it was adopted, and the rule version and reasons used. This summary never contains coordinates, workplace names, addresses or Wi-Fi names. It syncs with your records when iCloud sync is on and is included in backup exports. You can remove a day’s source details from that day in Days; the work times stay.

“Location verified” means your device’s location supports the start or end time you adopted. It is not approval by an employer, an exact entry time or proof that you worked the whole day.

Shortcuts actions for arriving at and leaving work don’t use DoneAt’s location access; the Shortcuts automation you set up decides when to run them. Notifications about arrivals, departures and questions never include a workplace name, an address or pay.

## End-of-day mood

From version 4.1, when you finish work you can tap an emoji to note how the day felt. Your moods are stored on this device. When iCloud sync is on, moods you pick in DoneAt also sync to your other devices; moods read back from Apple Health are never uploaded. Moods are not included in backup exports. You can clear all of them at any time under Me › Clock-off card; when sync is on, they are also cleared from iCloud and your other devices.

If you connect Apple Health on your first clock-off card, each day’s mood is also saved to Apple Health — see the next section.

## Apple Health

On iPhone and iPad, DoneAt can work with Apple Health in two ways: reading your sleep (from version 4.0) and logging work-related moods (from version 4.1). Both are optional and off by default, and the system’s Health permission screen asks for your consent before DoneAt gets any access.

### Sleep

You can connect sleep under Life profile › Sleep each night.

- Sleep is read only. DoneAt uses it to show how long you slept each night, to work out your waking hours, and, when you haven’t entered a bedtime, to estimate how long you have left tonight.
- Sleep is worked out on that device while a page is showing it, and it is not saved or synced: it is not uploaded, not saved in your records, not part of iCloud sync, and does not appear in backups, exported records files, weekly or monthly reports, share images, widgets or Apple Watch.
- Only two things sync and back up with your settings: the sleep source you chose (Apple Health or your own figure), and the hours per night you entered yourself. If you choose to use the 30-night average as your own figure, it is rounded to the half hour and becomes the figure you entered; it is then handled like any other setting and does not update on its own.
- Each device asks for permission and reads on its own. A device that cannot read sleep from Apple Health uses the figure you entered and labels it as an estimate. On a Mac, DoneAt does not read Apple Health; it shows the hours you entered yourself, synced with your settings. Nightly sleep and the 30-night average stay only on the iPhone or iPad that read them.

### Mood

- DoneAt asks for access to State of Mind only if you choose Connect on your first clock-off card. It then asks to both read and write State of Mind.
- Once connected, DoneAt writes one work-related mood to Apple Health each day, and reads back only work-related entries to show them in the app.
- If you don’t connect, your moods stay in DoneAt (including on your other devices when iCloud sync is on) and are not written to Apple Health.

### Both

- No DoneAt server receives your Health data, and DoneAt does not give it to any third party.
- DoneAt does not use your Health data for advertising and gives no health advice.

You can turn off DoneAt’s access at any time in the Health app or in system settings, or switch the sleep source back to your own figure in DoneAt. Moods already written to Apple Health stay in the Health app, where you can view or delete them.

## Android backups and device transfers

Android stores your records and settings in the app’s private storage. The system backup and device-transfer services may copy these records and settings, including salary, career history, life profile and Focus data. Unfinished setup settings may also contain salary. Whether a backup is made, where it is stored and how it is restored depend on your device, account and system settings. DoneAt does not receive a server copy. You can manage system backups in your device’s backup settings. [Android’s backup documentation](https://developer.android.com/identity/data/autobackup) explains the system service.

The running timer, scheduled-reminder registry and saved purchase verification data are excluded from these backups. DoneAt rebuilds reminders and checks purchases with Google Play after restoration. Restoring a records backup does not by itself grant Plus access.

DoneAt does not offer automatic Google Drive sync or automatic sync between Android and iPhone. You can transfer records yourself using a backup export.

## Backup exports

On iPhone, iPad and Android, a backup export is created only when you choose Export. A full backup includes your records, synced settings, salary and career salary history, life profile, and Focus tasks and sessions. You can also export without the life profile; that option still includes salary and career history. The system file picker or share sheet lets you choose where to save, open or share the file. Importing a backup reads the file you select into DoneAt’s local records.

The export is a readable JSON file, not a password-protected archive. Choose a storage location and recipients appropriate for the information it contains. Files you save or share are separate copies; deleting data in DoneAt does not delete those files.

## Plus purchases

On iPhone and iPad, Apple handles Plus subscriptions and lifetime purchases through the App Store. DoneAt uses StoreKit to verify purchase status and restore access, and keeps a local record of the verified entitlement and any expiry date. DoneAt does not receive your payment card details or send your purchase status to a DoneAt account server. Apple processes purchase information under its own policies.

On Android, Google Play handles Plus subscriptions and lifetime purchases. DoneAt queries Google Play to verify and restore access, checks purchase signatures, and keeps purchase verification data in private app storage. This includes product identifiers and purchase tokens used to confirm purchases and retry unfinished confirmations. It excludes salary and work records and is not included in system backups. DoneAt may contact Google Play when the app opens or resumes, when you restore purchases, and when a confirmation needs to be retried. DoneAt does not receive your payment card details. Google processes purchases under its own policies.

For Android purchase verification, DoneAt operates `api.doneat.app` on Cloudflare. A version with server verification enabled sends the Play purchase token, product identifier and a random request nonce over HTTPS. Google Play can also send purchase-state changes through Cloud Pub/Sub. The service queries Google for the current entitlement and exact expiry, then returns a digitally signed receipt. It does not receive salary, schedules, work records, Focus plans or backups.

The database stores a hash of the purchase token, the product, entitlement status and expiry, verification time, test-purchase flag, replacement-token hash and revision. These purchase records support verification, restoration and prevention of reuse after a purchase is replaced. Notification message IDs use a 30-day deduplication window; older entries are removed when later notifications are processed. Raw purchase tokens and Google responses are processed transiently and are not stored in the database or application logs. IP-based rate limiting is transient; DoneAt does not save IP addresses or those IP hashes in the database. Cloudflare and Google process network traffic under their own policies. Purchase identifiers are not used for advertising or usage profiling. Signed receipts on the phone are excluded from system backup.

A subscription expiring does not delete your existing records. Export and deletion remain available without an active subscription.

<!-- Review-access draft: publish only after implementation, retention/exit verification and matching Play Data safety review. -->

## Optional Android review access

In Android versions with review access enabled, an authorized reviewer can choose to enter a reusable review code to temporarily access Plus features. Activation and renewal use HTTPS to the existing `api.doneat.app` service on Cloudflare. This is separate from Google Play purchases: it requires no DoneAt account, Google sign-in, purchase or trial, and does not create or change an order or subscription. Ordinary use does not require review access.

For this optional authentication and abuse prevention, the service processes the review code, a random installation public key and its hash, proof of possession, a renewal secret and short-lived challenges. Its database stores the credential hash and status, installation public key and hash, renewal-secret hash, authorization revision, last issue/renewal time and revocation status (expiry follows the 24-hour lease), and challenge hashes and expiry times. A random or hashed identifier is still information collected by this service. These identifiers are not used for analytics or advertising and are not linked to Play orders. Review access does not collect Gmail, hardware identifiers, salary, schedules, work records, Focus content or backups. Raw codes, installation private keys, renewal secrets and signed authorization bodies are not stored in the service database or application logs. The private key stays in Android Keystore; local authorization material is excluded from backups and device transfer.

Each verified authorization lasts at most 24 hours. Activation and automatic renewal require a network connection. Revocation is applied when the app next checks online; a disconnected installation may retain the remaining authorized time, up to 24 hours. Expired challenges are rejected immediately, and a daily cleanup removes them and installation sessions whose last renewal was at least seven days ago. Reusable credential hashes remain until the owner rotates or revokes the credential; the seven-day installation cleanup does not itself invalidate the reusable code.

Choosing Exit review access clears local authorization immediately and attempts to delete that installation’s server session. If offline, the server session remains until cleanup. Reinstalling or returning after session cleanup requires activation again with a valid code. Exiting, expiry or revocation does not delete your local records or cancel a real Play purchase. For questions or server-record deletion requests, contact [hello@doneat.app](mailto:hello@doneat.app). Cloudflare processes network traffic under its own policies.

## Official site

[doneat.app](https://doneat.app) is a static website. It does not collect your shift or salary. Opening the site root, or a short path such as `/privacy` or `/download`, follows your browser language and sends you to that hall or to the English or Simplified Chinese support page. Language stays in the page URL; this site does not set a language cookie.

To host the pages, Vercel may process ordinary connection information such as an IP address and browser identifier under its own privacy policy. This project does not store that information or use it to create a profile of you.

The official site uses Vercel’s cookieless analytics to measure page views and loading performance, and a small set of aggregate counters to see which entries people use. Events come from a fixed, public list — for example `hall_view`, `download_view`, `download_from_web`, `web_timer_open`, or `app_store_open` — and are incremented by day. The request carries only the event name. It does not include a user identifier, session, language, schedule, or salary, and cannot be used to identify or track a person.

The complete event list is in this repository at [`src/lib/analytics-events.ts`](https://github.com/ififi2017/doneat.app/blob/main/src/lib/analytics-events.ts).

## Web timer analytics

The web timer at [off.rainif.com](https://off.rainif.com) also uses Vercel’s cookieless analytics to measure page views and loading performance. It uses a separate, limited set of aggregate counters to understand overall feature usage.

Product events come from another fixed, public list, such as `share_open` or `countdown_start`, and are aggregated by day. They do not contain user identifiers, session information, schedules or salary data and cannot be used to identify or track an individual.

The complete product event list is available in the product’s open-source repository. Hosting and analytics providers may process standard connection information under their respective privacy policies. This project does not separately store that information or use it to create user profiles.

## DoneAt on the web (web.doneat.app)

[web.doneat.app](https://web.doneat.app) is DoneAt 4.0 in the browser. Your hours, overtime, salary and preferences are kept in that browser’s local storage and are not sent to a server. There are no accounts, and nothing syncs with the apps.

It sets no cookies and shows no ads. To see which features people use, it keeps a small set of aggregate counters, like the official site. Events come from a fixed, public list — for example `now_open`, `setup_start`, `share_open` or `share_land` — and are added up by day. The request carries only the event name. It does not include a user identifier, session, language, hours or salary, and cannot be used to identify or track a person. If your browser sends Global Privacy Control or Do Not Track, nothing is counted. The complete list is in [`src/lib/analytics-events.ts`](https://github.com/ififi2017/doneat-web/blob/main/src/lib/analytics-events.ts).

The pages are static files hosted on Cloudflare. A small piece of server code sends you to the page in your language, prepares the link preview for a share link, answers Apple’s check that lets the iPhone app open share links, and adds one to those daily counts in a Cloudflare D1 database. Apart from the counts it stores nothing, and its logging is turned off. Cloudflare may process ordinary connection information such as an IP address under its own privacy policy.

To delete your data, clear this site’s data in your browser.

## Cookies

The web timer uses a cookie named `i18nextLng` to store a language code so that later visits can open in the language you chose. It is set on the first visit from the language currently displayed, updates when you change languages, expires after one year, and can be removed in your browser.

Neither the official site nor the apps use advertising or cross-site tracking cookies. The one exception is the web timer at off.rainif.com, which shows Google AdSense ads when it is open in a browser tab. The installed web app, the desktop and mobile apps and the official site show none. Google and its partners may use cookies or similar identifiers to serve and measure those ads. In the European Economic Area, the United Kingdom and Switzerland, Google asks for your choice in a consent message first, and you can change it afterwards. DoneAt does not send your hours or salary to Google. The analytics described above do not rely on cookies.

## Sharing a countdown

The URL of a share link contains only the start and end times. It does not contain salary information. A person who opens the link can view only the shift times. Countdown share images also omit salary. A backup export is different: it can contain salary and the other personal data listed above.

Share links open on web.doneat.app. The preview image shown for a link is drawn from the start and end times in the link and nothing else. Share links made earlier on off.rainif.com are sent on to the same page.

When a friend opens your share link on an iPhone, it may open in DoneAt’s App Clip. The App Clip shows the countdown and lets them compare finishing times with you. It makes no network requests and has no analytics.

In Messages, the DoneAt iMessage app sends countdown bubbles and stickers. It reads only today’s shift and does not read your conversations.

If you choose to share through a third-party social service, that service’s privacy policy applies.

## Apps on your phone and computer

The iPhone, iPad, Android, Mac and Windows apps do not collect usage analytics.

On iPhone and iPad, crash and performance summaries stay on the device for up to 30 days and are not sent anywhere. Reporting a problem from the app only opens a draft email; nothing is sent unless you send it yourself.

A desktop build installed from GitHub checks for a newer release when it starts. The request contains no account, salary or usage data, and an installer is downloaded only after you confirm an update. If GitHub cannot be reached directly, you may choose to retry through a third-party mirror. Updates downloaded through either channel are signature-checked before installation.

A build installed from the Microsoft Store does not initiate update checks. Updates are provided by the Microsoft Store.

Reminders are scheduled and displayed locally by the operating system. The apps also access the network when you open an external link or choose to share through a third-party service.

On Android, DoneAt may ask Google Play to show a review prompt after a completed shift and a later app launch. Participation is optional. Google Play handles the rating and review you submit; public reviews appear on the Play Store, while closed-test feedback is shared privately with the developer. The app does not receive a result indicating whether you submitted a review. See [Google’s in-app review information](https://developer.android.com/guide/playcore/in-app-review).

## Widgets, Live Activities and device protection

Widgets and Live Activities use the information needed to show your timer and progress, including Focus information where applicable. Only two widgets can show pay, Earned Today and Earned This Period, and only after you tap the eye. Other widgets and Live Activities do not include salary. Local notifications also omit salary, and Workplace Automation notifications also omit workplace names and addresses. Sleep from Apple Health never appears in widgets, Live Activities or on Apple Watch. These surfaces may be visible on your Home Screen or Lock Screen; you can manage their visibility and notification permissions in the app and system settings.

When DoneAt asks you to authenticate to protect earnings or records, authentication is handled by the device through supported biometrics (such as Face ID, Touch ID or Android fingerprint or face authentication) or a device PIN, pattern or password. DoneAt receives the authentication result, not your biometric data or passcode. This protection is configured separately on each device.

## Android visual effects

The Android app uses the open-source Backdrop (AndroidLiquidGlass) and Shapes libraries for glass and shape rendering. These effects are drawn locally and do not send app content or device identifiers to the projects’ authors. Project links and Apache-2.0 licences are listed in [About](/en/about#android-liquid-glass) and included in the app’s Acknowledgements.

## Third-party services

DoneAt uses the following services to host pages, measure the official site and the web timer, distribute apps, verify purchases and open links you choose:

- Vercel — hosting of the official site and the web timer; page-view and performance measurement on both
- Upstash — storage of daily aggregate event counts for the official site and the web timer
- GitHub — source code, release information, and update checks for GitHub-distributed desktop builds
- Apple — app distribution, Plus payments and purchase verification through the App Store and StoreKit, private iCloud sync when you choose to enable it on iPhone, iPad or Mac, Location Services for Workplace Automation when you turn it on, and Apple Health when you allow DoneAt to read your sleep, or to read and write work-related moods
- Google — Android distribution and updates, Plus purchases and purchase verification through Google Play, purchase-state notifications through Cloud Pub/Sub, optional ratings and reviews, system backups where provided by Google, and ads on the web timer in a browser tab through Google AdSense
- Cloudflare — hosting Android purchase verification, optional review-access authentication and their databases
- Cloudflare — hosting of DoneAt on the web (web.doneat.app) and storage of its daily aggregate event counts
- Microsoft — distribution and updates for the Microsoft Store listing you open
- A third-party download mirror, used only when you choose it from a GitHub-distributed desktop build
- The third-party social service you choose when sharing a countdown

## Deleting your data

On the web timer, clear this site’s data in your browser, including local storage and the language cookie. On Mac or Windows, uninstall the app and delete its data.

On iPhone and iPad, uninstalling removes the data stored on that device. If you enabled iCloud sync on iPhone, iPad or Mac, the private iCloud copy remains available to your other devices. Delete from iCloud in DoneAt’s Records & Data settings deletes the iCloud copy and clears the associated synced records on devices signed in to that Apple Account when they next sync. Removing records only from this device leaves the iCloud copy available to restore. Backup files you previously exported must be deleted separately from the places where you saved or shared them.

On iPhone, deleting a workplace removes its location from DoneAt. Delete Automation Data, at the bottom of the Workplace Automation page, removes saved workplaces, events, pending times and days marked as working elsewhere from the device, and turns automation off. Turning off Location Detection stops monitoring. Adopted work times and their source details stay in your records until you change or delete them. Uninstalling removes everything stored on the device.

DoneAt keeps no sleep read from Apple Health, so there is no sleep data in DoneAt to delete. You can clear all your end-of-day moods under Me › Clock-off card. When iCloud sync is on, this also clears them from iCloud and your other devices. Moods DoneAt has written to Apple Health stay in the Health app, where you manage them.

On Android, you can remove records in Records & Data. Clearing app storage or uninstalling removes its local app data. Exported files must be deleted separately. System backup copies may remain under your device or account’s backup settings and may restore data when you reinstall or move to another device; manage those copies through the system backup provider. DoneAt cannot delete them for you. Deleting app data or uninstalling does not cancel a subscription; manage subscriptions in the store where you purchased them.

For questions about or requests to delete a server purchase record, contact [hello@doneat.app](mailto:hello@doneat.app). Removing local records or uninstalling does not automatically delete the server purchase record or cancel a subscription.

DoneAt cannot access your Apple Account or delete its private iCloud data on your behalf. DoneAt also cannot access or delete your local data from a server.

## Changes to this policy

When this policy is updated, the last-updated date at the top of the page will also be revised. Material changes will be listed in the release notes, and previous versions are available in the open-source repository’s commit history.

## Contact us

Questions about this policy, or about how information is handled, go to [hello@doneat.app](mailto:hello@doneat.app). Product issues and suggestions may also be submitted through [GitHub Issues](https://github.com/ififi2017/Off-Work-Countdown/issues).

If you identify a difference between this policy and the product’s actual behavior, write to that address or open an issue.
