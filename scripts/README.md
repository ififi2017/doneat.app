# Maintainer scripts

Run from the repo root. `prepare-images.mjs` currently imports `sharp` from the sibling product checkout `../Off-Work-Countdown/node_modules/sharp`.

| Script | What |
| --- | --- |
| `fetch-badges.mjs` | Re-download Apple and Microsoft official badge SVGs. |
| `prepare-images.mjs` | Favicon PNG / ICO, apple-touch, and OG still from the brand SVGs. Search engines need `/favicon.ico` and a PNG ≥48px; they ignore SVG. |
| `check-seo.mjs` | After `npm run build`, checks `dist/` for sitemap x-default, FAQPage JSON-LD, 404 `noindex` without `og:url`, and self-canonicals. |
| `indexnow.mjs` | Run by `.github/workflows/indexnow.yml` after a production deploy: sends the pages that changed to IndexNow. See `docs/seo.md`, "IndexNow". The same file lives in `doneat-web`; change both. |
