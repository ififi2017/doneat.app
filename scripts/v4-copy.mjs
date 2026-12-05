// Extracts the DoneAt 4.0 homepage copy from the 4.0 App Store metadata, so
// the site says exactly what the store says, in the same 19 languages.
//
//   V4_STORE_JSON=…/app-store-connect/ios/4.0.json \
//   V4_SHOT_COPY=…/app-store-connect/ios/4.0/screenshot-copy.json \
//   V4_MEDIA_COPY=…/app-store-connect/ios/4.0/media-copy.json \
//   V4_XCSTRINGS=…/src-mobile/ios/App/App/Localizable.xcstrings \
//   node scripts/v4-copy.mjs
//
// Writes src/lib/v4-copy.json. Nothing here is invented: every string is a
// store description block, a screenshot caption or an app tab title.
import { readFileSync, writeFileSync } from "node:fs";

const env = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name}`);
  return JSON.parse(readFileSync(value, "utf8"));
};
const store = env("V4_STORE_JSON").localizations;
const shots = env("V4_SHOT_COPY").strings;
const media = env("V4_MEDIA_COPY").strings;
const xc = env("V4_XCSTRINGS").strings;

const STORE_LOCALE = {
  en: "en-US", "zh-CN": "zh-Hans", "zh-TW": "zh-Hant", "zh-HK": "zh-Hant", ja: "ja", ko: "ko",
  fr: "fr-FR", de: "de-DE", es: "es-ES", it: "it", pt: "pt-BR", ru: "ru", "hi-IN": "hi",
  "mr-IN": "mr-IN", tr: "tr", ar: "ar-SA", th: "th", id: "id", vi: "vi",
};

// Screenshot captions: "|" marks a line break on the poster only.
function caption(key, locale) {
  const entry = shots[key] ?? media[key];
  if (!entry) throw new Error(`No caption ${key}`);
  let value = entry[locale];
  if (value === undefined && entry.ref) value = media[entry.ref]?.[locale];
  if (value === undefined) throw new Error(`No ${key} for ${locale}`);
  return value.replaceAll("|", " ").replace(/\s+/g, " ").trim();
}

function tab(key, hall) {
  const value = xc[key]?.localizations?.[hall]?.stringUnit?.value;
  if (!value) throw new Error(`No ${key} for ${hall}`);
  return value;
}

// The last sentence of the 4.0 release notes ("Your shifts, records and
// settings carry over."). Thai separates sentences with a space only.
function lastSentence(line, hall) {
  if (hall === "th") return line.slice(line.lastIndexOf("ของคุณ ") + "ของคุณ ".length);
  const parts = line.split(/(?<=[.。！？!?।])\s*/u).filter(Boolean);
  return parts[parts.length - 1];
}

const bullets = (lines) => lines.map((line) => line.replace(/^[•・]\s*/u, "").trim());

const out = {};
for (const [hall, locale] of Object.entries(STORE_LOCALE)) {
  const s = store[locale];
  const blocks = s.description.split("\n\n").map((block) => block.split("\n"));
  const section = (i) => ({ heading: blocks[i][0], body: blocks[i].slice(1).join(" ") });
  const list = (i) => ({ heading: blocks[i][0], items: bullets(blocks[i].slice(1)) });
  const whatsNew = s.whatsNew.split("\n");
  out[hall] = {
    storeLocale: locale,
    name: s.name,
    subtitle: s.subtitle,
    promo: s.promotionalText,
    question: blocks[0].join(" "),
    heroTitle: caption("hero-now.title", locale),
    heroSub: caption("hero-now.subtitle", locale),
    surfacesTitle: caption("hero-surfaces.title", locale),
    surfacesSub: caption("hero-surfaces.subtitle", locale),
    surfacesSubIpad: caption("hero-surfaces.subtitle.ipad", locale),
    tagline: caption("hero-surfaces.tagline", locale),
    shots: Object.fromEntries(
      ["workplace", "days-month", "schedule", "leave", "focus", "day"].map((key) => [
        key,
        { title: caption(`${key}.title`, locale), sub: caption(`${key}.subtitle`, locale) },
      ]),
    ),
    fill: section(1),
    watch: section(2),
    work: list(3),
    glance: section(4),
    free: section(5),
    plus: list(6),
    billing: blocks[7].join(" "),
    privacy: { heading: blocks[8][0], items: blocks[8].slice(1) },
    carryOver: lastSentence(whatsNew[whatsNew.length - 1], hall),
    tabs: { now: tab("tabNow", hall), focus: tab("focusTitle", hall), days: tab("tabDays", hall), me: tab("tabMe", hall) },
  };
}
writeFileSync(new URL("../src/lib/v4-copy.json", import.meta.url), `${JSON.stringify(out, null, 2)}\n`);
console.log(`v4-copy.json: ${Object.keys(out).length} locales`);
