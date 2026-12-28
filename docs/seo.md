# SEO

Official site: [https://doneat.app](https://doneat.app). This repo is Astro + Vercel. The interactive timer stays on [https://off.rainif.com](https://off.rainif.com) (Next.js, product repo).

Do not invent Search Console numbers, rankings, or traffic. Do not open `Google-Extended` / `GPTBot` / other AI-training crawlers unless product explicitly asks; Cloudflare managed robots currently disallow them. AI search/retrieval crawlers (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot` and similar) are allowed; product confirmed the Cloudflare setting on 2026-09-25.

## Hall title

The hall `<title>` is `homeTitle` in `locales/chrome.json`: brand, the local function words and the platforms (for example "DoneAt: Work Shift Countdown for iPhone, Mac & Windows"). The brand sentence stays in the visible hall. The title targets "app" searches; the timer domain targets "use it in the browser" searches with function-first titles, so the two sites do not compete for the same query.

## Search Console (human)

1. Verify the `doneat.app` property (URL-prefix or Domain).
2. Submit **only** `https://doneat.app/sitemap-index.xml`. Do **not** submit `https://doneat.app/sitemap.xml` (that path 301s to the index so a mistaken submit still works).
3. Decide separately whether to verify `off.rainif.com`. Do not run a Search Console Change of Address from the timer domain to `doneat.app`.
4. Give SEO collaborators a read-only Search Console user.

`robots.txt` in this repo allows `/` and points at the sitemap index. Extra AI-bot rules on production come from Cloudflare, not this file. Leave them unless product chooses otherwise.

## Canonical sitemap URLs

| URL | Expected |
| --- | --- |
| `/robots.txt` | `200`, `Sitemap: https://doneat.app/sitemap-index.xml` |
| `/sitemap-index.xml` | `200`, lists `/sitemap-0.xml` |
| `/sitemap-0.xml` | `200`, hall URLs plus every support URL that has a content file |
| `/sitemap.xml` | `301` → `/sitemap-index.xml` (`vercel.json` + Astro `redirects`) |

`@astrojs/sitemap` emits `sitemap-index.xml` / `sitemap-0.xml`. There is no need for a second index at `/sitemap.xml`.

## IndexNow

After each production deploy, `.github/workflows/indexnow.yml` tells [IndexNow](https://www.indexnow.org/) which pages changed. Bing, Yandex, Naver, Seznam and Yep share these notices; Google does not take part, so Search Console and the sitemap still matter there. A notice asks for a crawl and does not promise indexing.

- **When**: Vercel reports a `Production` deployment as `success` (GitHub's `deployment_status` event). Previews are skipped. The workflow is separate from the deploy, so a failed notice never affects the site. It depends on the `deployment_status` events toggle in the Vercel project's Git settings, which is on by default.
- **What**: `scripts/indexnow.mjs` reads `sitemap-index.xml` and every page in it from a build of the deployed commit, and compares title, metadata, JSON-LD, links, image texts and visible text with the last submission. Rebuilt CSS or JavaScript does not count as a change. Pages that left the sitemap are sent only when the build no longer has them. It does not read the live site, because Cloudflare answers automated visitors there with a challenge (403).
- **State**: the last fingerprints are the workflow artifact `indexnow-state`, kept 90 days. With none (the first run, or 90 days without a deploy) every page is sent once.
- **Key**: `public/61061a74a661578003dd125e519a0d6f.txt`. IndexNow keys are public by design. To replace it, add a file named after the new key with the key as its content, and update the path in the workflow. `public/dc1ac1da834e28a14b81caa1c0543213.txt` is not an IndexNow key.
- **Failures**: a busy or unreachable IndexNow gives a warning, and the next deploy sends the same pages again. A refused key or list, or a sitemap that does not match the build, fails the run.
- **By hand**: Actions → IndexNow → Run workflow. It lists the changed pages and sends nothing unless "dry run" is unticked.

Only `doneat.app` is sent. The China site (`doneat.com.cn`) and `off.rainif.com` are not covered; `web.doneat.app` has its own copy in `doneat-web`.

## Hreflang policy

- **Hall** `/{lang}`: 19 locales, plus `x-default` → `https://doneat.app/` (the root, which middleware 302s to the hall matching `Accept-Language`, with `Vary: Accept-Language`). That is Google's documented x-default use for an auto-redirecting home page. It pointed at `/en` until 2026-09-25; the timer domain showed that setup leaves the root indexed as a separate English page (see the product repo's `plans/Web/001-seo-search-growth.md` §7-2). HTML (`BaseLayout`) and sitemap xhtml links use the same helper (`src/lib/hreflang.ts`).
- **Support pages** (`about`, `download`, `faq`, `how-it-works`, `privacy`): one URL per hall language that has `src/content/pages/{lang}/{page}.md`. As of 2026-10-04 that is all 19 hall languages. Hreflang and the sitemap list only those files, plus `x-default` → the English URL. A missing file is not a route and must not appear as an alternate. `/{lang}/{page}` is not redirected onto another language; short paths such as `/faq` still 302 by `Accept-Language` to a locale that has the page.
- New long-form copy still needs a native-speaker review. Do not add further unreviewed pages just to fill hreflang.

## Structured data

| Page | JSON-LD |
| --- | --- |
| Hall | `@graph`: `WebSite` (site name DoneAt, `alternateName` Off Work Countdown) + `Organization` + `SoftwareApplication` (`inLanguage`, store `installUrl`) + `WebApplication` (browser timer). No ratings or download counts: Google does not allow ratings copied from other sites such as the app stores, so Ahrefs / Rich Results Test still report the missing `aggregateRating`, and that notice is accepted. Native `SoftwareApplication` has `offers` price `0` (free to download; Plus is an in-app purchase and is not listed); its `sameAs` lists the App Store, Google Play (global only) and Microsoft Store listings. The web timer node may say free. |
| Download | `@graph`: `Organization` + `SoftwareApplication` (`inLanguage`, store `installUrl`, `softwareRequirements`, `offers` price `0`, `sameAs`) + `WebPage` + `BreadcrumbList` |
| FAQ | `@graph`: `Organization` + `FAQPage` (questions/answers parsed from the Markdown body so they match visible copy) + `BreadcrumbList` |
| About | `@graph`: `Organization` + `AboutPage` + `BreadcrumbList` |
| How it works / Privacy / Terms | `@graph`: `Organization` + `WebPage` (with ISO `dateModified` when `updated` is present) + `BreadcrumbList` |
| 404 | `noindex,nofollow`. No canonical. No `og:url` (must not point at `/en`). |

`Organization.sameAs` is GitHub + X (`@doneatapp`). Keep those; do not invent extra profiles.
Open Graph emits standard `language_TERRITORY` `og:locale` (plus `og:locale:alternate` for every published alternate), `og:image:type`, and localized `og:image:alt` / `twitter:image:alt` (global build).

`/llms.txt` (`src/pages/llms.txt.ts`) is a Markdown map for AI answer engines: summary, key facts, store links and the English and Chinese support pages. Titles and descriptions come from content frontmatter; the key facts are hand-written, so keep them in step with the FAQ. The China build emits a Chinese version without Google Play or X.

Validate FAQ with [Rich Results Test](https://search.google.com/test/rich-results) on `/en/faq` and `/zh-CN/faq`.

## Dual domain (interim)

Since 2026-12-18 the official site's "open in the browser" links go to DoneAt 4.0 for the web (`web.doneat.app/{locale}/`); the mainland build keeps `off.rainif.com`. Classic stays online and stays in the structured data and `llms.txt`. The links use

`utm_source=doneat.app&utm_medium=referral&utm_campaign=official-site&utm_content={header\|hall\|notfound}`

Visible button copy stays the short Grill lines (e.g. 「在浏览器里试试」 / “Try it in the browser”). Off Work Countdown is the former name; About already says so.

**Preferred (not this round):** move the timer under `doneat.app` or `app.doneat.app`, 301 every `off.rainif.com/{locale}` URL, then update canonicals, sitemaps, in-app links, and store copy. Needs a redirect table and a rollback. Product must authorize it.

## Brand mark alt

Header, 404, and hall mark are decorative next to visible “DoneAt” text: `alt=""` and `aria-hidden="true"` (SVG hall mark is `aria-hidden`). Store badges keep their own labels. Device stills keep descriptive alts. Do not put `alt="DoneAt"` on a mark that already sits beside the word DoneAt.

## Local / preview checks

```bash
npm install
npm run build
node scripts/check-seo.mjs
npx astro preview
```

Then:

```bash
curl -sSIL http://127.0.0.1:4321/robots.txt | head
curl -sS http://127.0.0.1:4321/sitemap-index.xml
curl -sS http://127.0.0.1:4321/sitemap-0.xml | head -c 2000
curl -sSIL http://127.0.0.1:4321/sitemap.xml | head
curl -sSL http://127.0.0.1:4321/en/faq | grep -i FAQPage
curl -sSL http://127.0.0.1:4321/zh-CN/faq | grep -i FAQPage
curl -sSL http://127.0.0.1:4321/en | grep -i 'application/ld+json'
curl -sSL http://127.0.0.1:4321/en | grep -i 'hreflang="x-default"'
```

On Vercel preview or production, use the deployed origin instead of `127.0.0.1:4321`. `astro preview` serves `/sitemap.xml` as a small HTML refresh (200) to `/sitemap-index.xml`. Vercel production uses `vercel.json` for an HTTP 301.

Canonical spot-check: `/en`, `/zh-CN`, `/ja`, `/en/faq`, `/zh-CN/faq` should each have an HTTPS self-referencing canonical.

Intent-page backlog (no marketing URLs this round): [seo-intent-backlog.md](seo-intent-backlog.md).

Cross-domain SEO plan (both `off.rainif.com` and `doneat.app`, based on Search Console and Bing data as of 2026-09-25): [Off-Work-Countdown `plans/Web/001-seo-search-growth.md`](https://github.com/ififi2017/Off-Work-Countdown/blob/main/plans/Web/001-seo-search-growth.md).

## Link audit commands

`npm run seo:check` now also validates the generated link graph: same-origin
anchors and files, canonical alternate targets, reciprocal hreflang, sitemap/HTML
agreement, and literal Cloudflare email exclusion boundaries around public support
mailto links. It runs for both global and `SITE_REGION=cn` builds. External sites
are deliberately outside the offline graph. `npm run links:test` exercises broken
links, fragments, hreflang and edge-email regressions.

For an explicit HTTP check after deployment:

```bash
npm run links:live -- --origin https://doneat.app --report /tmp/doneat-links.json
```

This requires curl and network access. It fetches sitemap pages and unique
same-origin link/hreflang targets with four workers, records source pages for each
failed target, and does not follow redirects. Only the documented hall x-default
root 302 to `/en` (with `Accept-Language: en`) is classified as expected. Other
redirects, fetch failures and non-self canonicals fail the audit. A passing local
build cannot validate Cloudflare transformations; repeat the HTTP audit after a
production release. Do not add an Astro route or redirect for
`/cdn-cgi/l/email-protection`: it belongs to Cloudflare, not the site's router.

Public support email links are inside `<!--email_off-->` boundaries emitted by
BaseLayout. This uses Cloudflare's per-HTML exclusion mechanism, including rendered
Markdown, without changing zone settings. The intended result is an ordinary
`mailto:hello@doneat.app` link even with JavaScript disabled. These already-public
support addresses will be readable to crawlers; this is not a private mailbox
address protection mechanism.
