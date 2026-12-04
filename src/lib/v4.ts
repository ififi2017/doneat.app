import site from "../../site.json";
import copy from "./v4-copy.json";
import { t, type HallLocale } from "./config";

/**
 * The one switch for the DoneAt 4.0 launch: `ios4Live` in site.json.
 *
 * false — "4.0 coming soon": the homepage previews 4.0 and every download
 *         button still opens today's store listing (the same app id, so the
 *         current version installs and 4.0 arrives as an update).
 * true  — 4.0 is on the App Store: the badge says so and the download page
 *         shows the 4.0 screens instead of the 3.2 tour and review clip.
 *
 * No date is ever shown.
 */
export const ios4Live: boolean = site.ios4Live;

export type V4Copy = (typeof copy)["en"];

/** 4.0 store copy for a hall locale (scripts/v4-copy.mjs). zh-HK uses zh-Hant. */
export function v4Copy(locale: HallLocale): V4Copy {
  return copy[locale];
}

/** "DoneAt 4.0: One day, filled" → "One day, filled". */
export function stripVersion(heading: string): string {
  return heading.replace(/^DoneAt\s*4\.0\s*[:：]\s*/u, "").trim();
}

/** "DoneAt Plus includes:" → "DoneAt Plus includes". */
export function stripColon(heading: string): string {
  return heading.replace(/\s*[:：]\s*$/u, "");
}

/** The launch badge and, before launch, the line under the download buttons. */
export function launchCopy(locale: HallLocale): { badge: string; note: string } {
  const { carryOver } = v4Copy(locale);
  return ios4Live
    ? { badge: t(locale, "v4Live"), note: carryOver }
    : { badge: t(locale, "v4Soon"), note: `${t(locale, "v4SoonNote")} ${carryOver}` };
}

const images = import.meta.glob<ImageMetadata>("../../assets/v4/**/*.webp", {
  eager: true,
  import: "default",
});

/** A 4.0 capture: device "iphone" | "ipad" | "watch" | "widgets". */
export function v4Image(device: string, locale: HallLocale, name: string): ImageMetadata {
  const image = images[`../../assets/v4/${device}/${locale}/${name}.webp`];
  if (!image) throw new Error(`Missing 4.0 capture ${device}/${locale}/${name}`);
  return image;
}
