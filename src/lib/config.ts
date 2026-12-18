import chrome from "../../locales/chrome.json";
import hall from "../../locales/hall.json";
import site from "../../site.json";
import { PUBLISHED_BY_PAGE } from "./published-content";

import { defaultLocale, isChina, siteOrigin } from "./deployment";
export { defaultLocale, isChina, icpFilingNumber, psbFilingNumber, psbFilingUrl } from "./deployment";

export const siteConfig = isChina
  ? { ...site, officialSiteUrl: siteOrigin, socials: site.socials.filter((item) => item.id !== "x") }
  : site;

export type HallLocale = keyof typeof hall.functionalSubtitle;
export const HALL_LOCALES: HallLocale[] = isChina ? ["zh-CN"] : hall.locales as HallLocale[];

export type ContentLocale = HallLocale;

export const CONTENT_PAGES = [
  "download",
  "privacy",
  "about",
  "faq",
  "how-it-works",
  ...(!isChina ? ["terms"] as const : []),
] as const;
export type ContentPage = (typeof CONTENT_PAGES)[number];

export const CHINESE_HALL_LOCALES = ["zh-CN", "zh-TW", "zh-HK"] as const;

export const localeNames: Record<HallLocale, string> = chrome.localeNames;
/** Shorter names for the language button on phones (the menu keeps the full names). */
export const localeShortNames: Record<HallLocale, string> = chrome.localeShortNames;

const chromeUi = chrome.ui as Record<HallLocale, typeof chrome.ui.en>;

export function isHallLocale(value: string | undefined): value is HallLocale {
  return !!value && HALL_LOCALES.includes(value as HallLocale);
}

export function isContentLocale(value: string | undefined): value is ContentLocale {
  return isHallLocale(value);
}

/** True when `src/content/pages/{locale}/{page}.md` is listed in `published-content.ts`. */
/**
 * The footer link to the other regional site, on the matching page where it
 * exists there. The mainland site only carries Simplified Chinese, so its
 * label stays Chinese on every international locale. The international site
 * links there only once `chinaSiteLive` is set (it needs HTTPS and a filing).
 */
export function otherSiteLink(pathname: string): { href: string; label: string } | null {
  if (isChina) return { href: `${site.officialSiteUrl}${pathname}`, label: "国际站" };
  if (!site.chinaSiteLive) return null;
  const [, , page = ""] = pathname.split("/");
  const target = page !== "terms" && isContentPage(page) && hasPublishedContent("zh-CN", page) ? `/zh-CN/${page}` : "/zh-CN";
  return { href: `${site.chinaSiteUrl}${target}`, label: "中国大陆站" };
}

export function hasPublishedContent(locale: string, page: ContentPage): boolean {
  return (PUBLISHED_BY_PAGE[page] as readonly string[]).includes(locale);
}

/** Hall locales that actually have this content page. Hreflang and the sitemap use this list. */
export function publishedLocalesFor(page: ContentPage): HallLocale[] {
  return HALL_LOCALES.filter((locale) => hasPublishedContent(locale, page));
}

export function isContentPage(value: string | undefined): value is ContentPage {
  return !!value && (CONTENT_PAGES as readonly string[]).includes(value);
}

export function isRtl(locale: HallLocale): boolean {
  return locale === "ar";
}

export function isChineseHall(locale: HallLocale): boolean {
  return (CHINESE_HALL_LOCALES as readonly string[]).includes(locale);
}

/**
 * Locale of the content page a hall should link to.
 * Missing translations stay on the English page. Callers put that locale in
 * the href, so there is no 302 from `/{locale}/{page}` onto another language.
 */
export function contentLocaleFor(locale: HallLocale, page: ContentPage): ContentLocale {
  return hasPublishedContent(locale, page) ? locale : defaultLocale;
}

export function functionalSubtitle(locale: HallLocale): string {
  return hall.functionalSubtitle[locale];
}

export function brandSentence(locale: HallLocale): string | null {
  const value = hall.brandSentence[locale];
  return value.length > 0 ? value : null;
}

export function appleBadgeLocale(locale: HallLocale): string {
  return hall.appleBadgeLocale[locale];
}

export function appleStorefront(locale: HallLocale): string {
  return hall.appleStorefront[locale];
}

export function microsoftBadgeLocale(locale: HallLocale): string {
  return hall.microsoftBadgeLocale[locale];
}

export function googlePlayBadgeLocale(locale: HallLocale): string {
  return hall.googlePlayBadgeLocale[locale];
}

/** Google Play is unavailable in mainland China, so the China site leaves it out. */
export const showGooglePlay = !isChina;

export function deviceStem(locale: HallLocale): "zh" | "en" {
  return isChineseHall(locale) ? "zh" : "en";
}

export type ChromeKey = keyof typeof chrome.ui.en;

export function t(locale: HallLocale, key: ChromeKey): string {
  return chromeUi[locale][key];
}

export function htmlLang(locale: HallLocale): string {
  return locale;
}

const OG_LOCALE_MAP: Record<HallLocale, string> = {
  en: "en_US",
  "zh-CN": "zh_CN",
  "zh-TW": "zh_TW",
  "zh-HK": "zh_HK",
  ja: "ja_JP",
  ko: "ko_KR",
  fr: "fr_FR",
  de: "de_DE",
  es: "es_ES",
  it: "it_IT",
  pt: "pt_BR",
  ru: "ru_RU",
  "hi-IN": "hi_IN",
  "mr-IN": "mr_IN",
  tr: "tr_TR",
  ar: "ar_SA",
  th: "th_TH",
  id: "id_ID",
  vi: "vi_VN",
};

/** Open Graph `og:locale` requires `language_TERRITORY` format. */
export function ogLocale(locale: HallLocale): string {
  return OG_LOCALE_MAP[locale];
}

/**
 * Hall `<title>`: brand, local function words and platforms
 * (e.g. "DoneAt: Work Shift Countdown for iPhone, Mac & Windows").
 * The brand sentence stays in the visible hall; the title is for search,
 * where people look for the function and "app", not the tagline.
 */
export function homeTitle(locale: HallLocale): string {
  return t(locale, "homeTitle");
}

export function appleStoreUrl(locale: HallLocale): string {
  const storefront = appleStorefront(locale);
  const url = new URL(
    site.appStoreUrlTemplate.replace("{storefront}", storefront),
  );
  url.searchParams.set("itscg", "30200");
  url.searchParams.set("itsct", "apps_box_badge");
  url.searchParams.set("mttnsubad", site.appStoreId);
  return url.toString();
}

export type WebTimerPlacement = "header" | "hall" | "card" | "notfound";

export const WEB_TIMER_UTM = {
  source: new URL(siteConfig.officialSiteUrl).hostname,
  medium: "referral",
  campaign: "official-site",
} as const;

/**
 * Where "open the web app" goes: DoneAt 4.0 for the web. The mainland site
 * keeps Classic (off.rainif.com), which is what it has linked to so far.
 * Classic stays `siteConfig.webAppUrl` for structured data and llms.txt.
 */
export const webTimerOrigin = isChina ? site.webAppUrl : site.webFourUrl;

/** One locale's page on that origin; 4.0 for the web serves `/{locale}/`. */
export function webTimerPath(locale: string): string {
  return isChina ? `/${locale}` : `/${locale}/`;
}

/** The browser timer, with a stable UTM set so the official site's referrals can be told apart. */
export function webAppUrl(
  locale: HallLocale,
  placement: WebTimerPlacement = "header",
): string {
  const url = new URL(`${webTimerOrigin}${webTimerPath(locale)}`);
  url.searchParams.set("utm_source", WEB_TIMER_UTM.source);
  url.searchParams.set("utm_medium", WEB_TIMER_UTM.medium);
  url.searchParams.set("utm_campaign", WEB_TIMER_UTM.campaign);
  url.searchParams.set("utm_content", placement);
  return url.toString();
}

export function sitePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return "/";
  return normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
}

export function canonicalUrl(path: string): string {
  if (path === "/" || path === "") return siteConfig.officialSiteUrl;
  return `${siteConfig.officialSiteUrl}${sitePath(path)}`;
}

export type SocialLink = (typeof siteConfig.socials)[number];

export function officialSocials(): SocialLink[] {
  return siteConfig.socials;
}

export function sameAsUrls(): string[] {
  return [siteConfig.githubUrl, ...officialSocials().map((item) => item.href)];
}

export function twitterSite(): string | undefined {
  const x = officialSocials().find((item) => item.id === "x");
  if (!x) return;
  if ("handle" in x && typeof x.handle === "string" && x.handle.length > 0) {
    return x.handle.startsWith("@") ? x.handle : `@${x.handle}`;
  }
  try {
    const path = new URL(x.href).pathname.replace(/\/+$/, "").split("/").pop();
    return path ? `@${path}` : undefined;
  } catch {
    return undefined;
  }
}
