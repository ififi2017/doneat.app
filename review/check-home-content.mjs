// DoneAt 4.0 homepage: generated-HTML checks for all 19 halls. No browser claim.
// Run after `npm run build`: node review/check-home-content.mjs
// It reads site.json, so run it once per state of `ios4Live` (build in between).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(repo, "dist");
const site = JSON.parse(readFileSync(join(repo, "site.json"), "utf8"));
const hall = JSON.parse(readFileSync(join(repo, "locales/hall.json"), "utf8"));
const chrome = JSON.parse(readFileSync(join(repo, "locales/chrome.json"), "utf8"));
const copy = JSON.parse(readFileSync(join(repo, "src/lib/v4-copy.json"), "utf8"));
const plusNote = JSON.parse(readFileSync(join(repo, "src/lib/v4-plus-note.json"), "utf8"));
const live = site.ios4Live;

const decode = (html) => html.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const visibleText = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");

let checks = 0;
for (const locale of hall.locales) {
  const file = join(dist, locale, "index.html");
  assert(existsSync(file), `${locale}: hall built`);
  const html = readFileSync(file, "utf8");
  const text = visibleText(html);
  // Headlines are split into phrase spans; compare without whitespace too.
  const flat = text.replace(/\s+/g, "");
  const has = (value) => text.includes(value) || flat.includes(value.replace(/\s+/g, ""));
  const c = copy[locale];
  const ui = chrome.ui[locale];
  assert(c, `${locale}: 4.0 copy exists`);

  // One switch: the badge and note follow site.json.
  const badge = live ? ui.v4Live : ui.v4Soon;
  const other = live ? ui.v4Soon : ui.v4Live;
  assert(text.includes(badge), `${locale}: launch badge "${badge}"`);
  assert(!text.includes(other), `${locale}: no badge of the other state`);
  assert(html.includes(`data-launch="${live ? "live" : "soon"}"`), `${locale}: data-launch`);
  if (!live) assert(text.includes(ui.v4SoonNote), `${locale}: coming-soon note`);
  assert(text.includes(c.carryOver), `${locale}: carry-over line`);

  // Store copy, verbatim. The workplace Plus bullet also carries a version
  // qualifier in front; the store sentence itself must still appear whole.
  for (const value of [c.heroTitle, c.heroSub, c.tagline, c.free.heading, c.privacy.heading, c.work.heading, c.surfacesTitle, c.watch.heading, c.glance.heading, c.tabs.now, c.tabs.focus, c.tabs.days, c.tabs.me, c.surfacesSub, ...c.plus.items]) {
    assert(has(value), `${locale}: store copy "${value.slice(0, 40)}"`);
  }
  const note = plusNote[locale];
  assert(note, `${locale}: Plus 4.0 note`);
  const workplace = c.plus.items.find((item) => item.includes(note.mark));
  assert(workplace, `${locale}: workplace Plus bullet`);
  const qualified = `${note.from}${note.sep}${workplace}`;
  assert(qualified.includes(workplace), `${locale}: qualifier keeps the store sentence`);
  assert(text.includes(qualified), `${locale}: workplace bullet says "${note.from}"`);

  // Every "however you work" point is a card that opens with the store's own words.
  for (const item of c.work.items) {
    // Card titles drop a trailing comma or colon, so compare without them.
    const bare = (value) => value.replace(/[\s,，、،:：;；]+/gu, "");
    const opening = bare(item).slice(0, 8);
    assert(bare(text).includes(opening), `${locale}: work card "${opening}"`);
  }
  // Announcement bar at the top of the page, before the header.
  assert(html.indexOf('class="v4-announce"') > -1 && html.indexOf('class="v4-announce"') < html.indexOf("<header"), `${locale}: announcement bar first`);

  // No empty strings, key names or undefined leaking into the page.
  assert(!/\bundefined\b|\bnull\b|\[object Object\]/.test(text), `${locale}: no undefined/null`);
  assert(!/\bv4(Soon|Live|SoonNote)\b/.test(text), `${locale}: no raw keys`);
  assert(!/<h[1-3][^>]*>\s*<\/h[1-3]>/.test(html), `${locale}: no empty headings`);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${locale}: one h1`);

  // Entrances: download page, web timer, App Store listing (current id), privacy page.
  assert(/href="\/[a-zA-Z-]+\/download"/.test(html), `${locale}: download page link`);
  assert(html.includes(`${site.webAppUrl}/`), `${locale}: web timer link`);
  assert(html.includes(`/app/id${site.appStoreId}`), `${locale}: App Store link to the existing listing`);
  assert(/href="\/[a-zA-Z-]+\/privacy"/.test(html), `${locale}: privacy link`);

  // Every 4.0 capture referenced by the page is built.
  for (const [, src] of html.matchAll(/src="(\/_astro\/[^"]+)"/g)) {
    assert(existsSync(join(dist, src)), `${locale}: ${src} exists`);
  }
  checks++;
}

// The download page follows the same switch.
const download = visibleText(readFileSync(join(dist, "en/download/index.html"), "utf8"));
assert(download.includes(live ? chrome.ui.en.v4Live : chrome.ui.en.v4Soon), "download page badge");
assert.equal(download.includes(copy.en.shots.workplace.title), live, "download tour shows 4.0 screens only when live");

console.log(`4.0 homepage checks passed (${live ? "live" : "coming soon"}): ${checks} halls`);
