// Builds the DoneAt 4.0 homepage media from the 4.0 store captures.
//
//   V4_MEDIA_SOURCE=/path/to/raw4 node scripts/v4-media.mjs
//
// The source is the store-media capture folder (raw4/{iphone,ipad,watch}/
// {store-locale}/*.png): sample data only, no real pay or records. Output
// goes to assets/v4/{device}/{hall-locale}/*.webp. zh-HK reuses zh-Hant.
// Widgets are cut out of the iPhone widget gallery capture with their real
// corner radius, on a transparent ground.
import { mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const SOURCE = process.env.V4_MEDIA_SOURCE;
if (!SOURCE || !existsSync(SOURCE)) {
  console.error("Set V4_MEDIA_SOURCE to the raw4 capture folder.");
  process.exit(1);
}
const OUT = new URL("../assets/v4/", import.meta.url).pathname;

/** Hall locale → store capture locale. */
export const STORE_LOCALE = {
  en: "en-US", "zh-CN": "zh-Hans", "zh-TW": "zh-Hant", "zh-HK": "zh-Hant", ja: "ja", ko: "ko",
  fr: "fr-FR", de: "de-DE", es: "es-ES", it: "it", pt: "pt-BR", ru: "ru", "hi-IN": "hi",
  "mr-IN": "mr-IN", tr: "tr", ar: "ar-SA", th: "th", id: "id", vi: "vi",
};

const IPHONE = ["now", "focus", "days-month", "schedule", "workplace-intro", "leave", "day"];
const WATCH = ["working", "lunch", "overtime", "finished"];
// Widget gallery capture (1206 px wide): medium on top, four smalls below.
const WIDGETS = {
  medium: { left: 57, top: 408, width: 1092, height: 510 },
  small: { left: 57, top: 1002, width: 510, height: 510 },
  circle: { left: 639, top: 1002, width: 510, height: 510 },
  week: { left: 639, top: 1596, width: 510, height: 510 },
};
const WIDGET_RADIUS = 66;

const webp = { quality: 82, effort: 5 };

async function write(input, file, width) {
  mkdirSync(join(file, ".."), { recursive: true });
  let image = sharp(input);
  if (width) image = image.resize({ width, withoutEnlargement: true });
  await image.webp(webp).toFile(file);
}

async function widget(input, box, file) {
  const scale = 0.6;
  const w = Math.round(box.width * scale);
  const h = Math.round(box.height * scale);
  const r = Math.round(WIDGET_RADIUS * scale);
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}"/></svg>`);
  mkdirSync(join(file, ".."), { recursive: true });
  await sharp(input)
    .extract(box)
    .resize({ width: w, height: h })
    .composite([{ input: mask, blend: "dest-in" }])
    .webp({ ...webp, alphaQuality: 90 })
    .toFile(file);
}

for (const [hall, store] of Object.entries(STORE_LOCALE)) {
  for (const shot of IPHONE) {
    await write(join(SOURCE, "iphone", store, `${shot}.png`), join(OUT, "iphone", hall, `${shot}.webp`), 720);
  }
  await write(join(SOURCE, "ipad", store, "now.png"), join(OUT, "ipad", hall, "now.webp"), 1100);
  for (const shot of WATCH) {
    await write(join(SOURCE, "watch", store, `${shot}.png`), join(OUT, "watch", hall, `${shot}.webp`));
  }
  for (const [name, box] of Object.entries(WIDGETS)) {
    await widget(join(SOURCE, "iphone", store, "widgets.png"), box, join(OUT, "widgets", hall, `${name}.webp`));
  }
  console.log(hall, "←", store);
}
