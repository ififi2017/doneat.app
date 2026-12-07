import site from "../../site.json";
import copy from "./v4-copy.json";
import plusNote from "./v4-plus-note.json";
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

const CJK = /^(zh|ja|ko)/;

/**
 * Splits a CJK headline after its punctuation so a line never breaks inside
 * a phrase ("一天，就是一格" → ["一天，", "就是一格"]). Other scripts get the
 * text back whole.
 */
export function phrases(locale: HallLocale, text: string): string[] {
  if (!CJK.test(locale)) return [text];
  return text.split(/(?<=[，、。！？：；,!?:;])\s*/u).filter(Boolean);
}

/** Store paragraphs split into sentences. Thai has no full stop, so it splits on spaces before a new clause. */
function sentences(locale: HallLocale, text: string): string[] {
  const parts =
    locale === "th"
      ? text.split(/\s+(?=iPhone แนวนอน|แชร์|รองรับ)/u)
      : text.split(/(?<=[.!?؟](?=\s)|[。！？।]|۔)\s*/u);
  return parts.map((part) => part.trim()).filter(Boolean);
}

/**
 * The devices section's captions, cut from the store's "no need to open the
 * app" paragraph: its first sentence is about widgets and Live Activities, its
 * second about the iPhone landscape, iPad and Duo layouts.
 */
export function glanceParts(locale: HallLocale): { widgets: string; layouts: string } {
  const [widgets, layouts] = sentences(locale, v4Copy(locale).glance.body);
  if (!widgets || !layouts || !/iPad/u.test(layouts)) throw new Error(`${locale}: glance paragraph did not split`);
  return { widgets, layouts };
}

/**
 * The free plan as a list: seven fragments of the store's "free to use"
 * paragraph, verbatim (each must be a substring of it).
 */
const FREE: Record<HallLocale, string[]> = {
  en: ["The shift countdown", "the Apple Watch app", "recording with Shortcuts", "your last 7 days of records", "exporting or deleting your data", "your total overtime hours", "3 time-off plan searches"],
  "zh-CN": ["下班倒计时", "Apple Watch 版", "用快捷指令记录上下班", "最近 7 天的记录", "导出和删除数据", "加班总时长", "3 次休假方案查询"],
  "zh-TW": ["下班倒數", "Apple Watch 版", "用捷徑記錄上下班", "最近 7 天的紀錄", "匯出和刪除資料", "加班總時數", "3 次休假方案查詢"],
  "zh-HK": ["下班倒數", "Apple Watch 版", "用捷徑記錄上下班", "最近 7 天的紀錄", "匯出和刪除資料", "加班總時數", "3 次休假方案查詢"],
  ja: ["退勤カウントダウン", "Apple Watch版", "ショートカットでの記録", "直近7日間の記録", "データの書き出しと削除", "残業の合計時間", "休暇プランの検索3回"],
  ko: ["퇴근 카운트다운", "Apple Watch 버전", "단축어로 기록하기", "최근 7일 기록", "데이터 내보내기와 삭제", "초과 근무 합계", "휴가 계획 검색 3회"],
  fr: ["Le compte à rebours", "l’app Apple Watch", "l’enregistrement par Raccourcis", "les relevés des 7 derniers jours", "l’export ou la suppression de vos données", "le total des heures sup", "3 recherches de plans de congés"],
  de: ["Feierabend-Countdown", "Apple Watch-App", "Erfassen per Kurzbefehl", "Einträge der letzten 7 Tage", "Export und Löschen deiner Daten", "deine gesamten Überstunden", "3 Plansuchen für Urlaub"],
  es: ["La cuenta atrás", "la app para Apple Watch", "registrar con Atajos", "los registros de los últimos 7 días", "exportar o borrar tus datos", "el total de horas extra", "3 búsquedas de planes de vacaciones"],
  it: ["Il conto alla rovescia", "l’app per Apple Watch", "la registrazione con Comandi Rapidi", "le registrazioni degli ultimi 7 giorni", "esportare o eliminare i dati", "il totale degli straordinari", "3 ricerche di piani ferie"],
  pt: ["A contagem regressiva", "o app para Apple Watch", "registrar com o Atalhos", "os registros dos últimos 7 dias", "exportar ou apagar seus dados", "o total de horas extras", "3 buscas de planos de férias"],
  ru: ["Отсчёт до конца смены", "приложение для Apple Watch", "запись через «Команды»", "записи за последние 7 дней", "экспорт и удаление данных", "общее время переработки", "3 поиска планов отпуска"],
  "hi-IN": ["शिफ़्ट काउंटडाउन", "Apple Watch ऐप", "शॉर्टकट से रिकॉर्ड करना", "पिछले 7 दिनों के रिकॉर्ड", "डेटा एक्सपोर्ट या डिलीट करना", "कुल ओवरटाइम", "छुट्टी प्लान की 3 खोजें"],
  "mr-IN": ["शिफ्ट काउंटडाउन", "Apple Watch ॲप", "शॉर्टकटने नोंद करणे", "मागील 7 दिवसांच्या नोंदी", "डेटा एक्सपोर्ट किंवा डिलीट करणे", "एकूण ओव्हरटाइम", "सुट्टीच्या प्लॅनचे 3 शोध"],
  tr: ["Mesai geri sayımı", "Apple Watch uygulaması", "Kestirmeler ile kayıt", "Son 7 günün kayıtları", "verilerini dışa aktarma ya da silme", "toplam fazla mesai", "3 izin planı araması"],
  ar: ["العد التنازلي لنهاية الدوام", "تطبيق Apple Watch", "التسجيل عبر «الاختصارات»", "سجلات آخر 7 أيام", "تصدير بياناتك أو حذفها", "إجمالي ساعات العمل الإضافي", "3 عمليات بحث عن خطط الإجازة"],
  th: ["การนับถอยหลังเลิกงาน", "แอป Apple Watch", "การบันทึกด้วยคำสั่งลัด", "บันทึก 7 วันล่าสุด", "การส่งออกหรือลบข้อมูล", "ยอดรวมโอที", "การค้นหาแผนวันลา 3 ครั้ง"],
  id: ["Hitung mundur", "aplikasi Apple Watch", "pencatatan lewat Pintasan", "catatan 7 hari terakhir", "ekspor atau hapus data", "total jam lembur", "3 kali pencarian rencana cuti"],
  vi: ["Đếm ngược tan ca", "ứng dụng Apple Watch", "ghi giờ bằng Phím tắt", "Bản ghi 7 ngày gần nhất", "xuất hoặc xóa dữ liệu", "tổng giờ tăng ca", "3 lần tìm kế hoạch nghỉ phép"],
};

export function freeItems(locale: HallLocale): string[] {
  const body = v4Copy(locale).free.body;
  const items = FREE[locale];
  for (const item of items) if (!body.includes(item)) throw new Error(`${locale}: "${item}" is not in the free paragraph`);
  return items;
}

type PlusNote = { from: string; sep: string; mark: string };
const PLUS_NOTE = plusNote as Record<string, PlusNote>;

/**
 * Plus bullets from the 4.0 store listing. Workplace Automation starts in 4.0,
 * so that bullet keeps the store sentence and gains the privacy policy's
 * version qualifier in front ("From version 4.0" / "从 4.0 版开始"). The store
 * sentence stays a substring, which is what the homepage check requires.
 * The qualifier stays after launch too: it says when the feature starts.
 */
export function plusItems(locale: HallLocale): string[] {
  const note = PLUS_NOTE[locale];
  const items = v4Copy(locale).plus.items;
  if (!note?.from || !note.sep || !note.mark) throw new Error(`${locale}: missing Plus 4.0 note`);
  const matches = items.filter((item) => item.includes(note.mark));
  if (matches.length !== 1) throw new Error(`${locale}: expected one Plus bullet containing "${note.mark}"`);
  return items.map((item) => (item.includes(note.mark) ? `${note.from}${note.sep}${item}` : item));
}

for (const locale of Object.keys(copy) as HallLocale[]) plusItems(locale);

/**
 * One "however you work" point as a card: the lead clause of its first
 * sentence (up to a colon, else the first comma) in bold, then the rest of
 * that sentence. When the first sentence has no clause break, it becomes the
 * lead and the second sentence follows. All text is the store's, in order.
 */
export function workCard(locale: HallLocale, item: string): { lead: string; rest: string } {
  const { lead, rest } = splitWorkCard(locale, item);
  // A card title ends without its comma, enumeration comma or colon
  // (half-width, full-width and Arabic); full stops and question marks stay.
  return { lead: lead.replace(/[\s,，、،:：;；]+$/u, ""), rest };
}

function splitWorkCard(locale: HallLocale, item: string): { lead: string; rest: string } {
  if (locale === "th") {
    const lead = item.split(" ")[0];
    return { lead, rest: item.slice(lead.length) };
  }
  const [first = item, second] = sentences(locale, item);
  const comma = /^(zh|ja)/.test(locale) ? /^.+?[，,;；]/su : /^.+?[,，、،;；]/su;
  const split = first.match(/^.+?[:：]/su) ?? first.match(comma);
  if (split && split[0].length < first.length) return { lead: split[0], rest: item.slice(split[0].length, first.length) };
  const end = second ? item.indexOf(second, first.length) + second.length : first.length;
  return { lead: first, rest: item.slice(first.length, end) };
}

/**
 * Where the hero phone's live layer sits on each "now" capture (720 × 1565
 * pixels, measured from assets/v4/iphone/{locale}/now.webp). The water line
 * is the same in every capture; the countdown and the level marker sit a
 * few pixels apart from one language to the next, and Arabic mirrors the
 * marker to the left.
 */
export interface LiveNow {
  /** Countdown ink box: start x, top y, end x, bottom y. */
  digits: [number, number, number, number];
  /** Level marker centre. */
  mark: [number, number];
}

export const LIVE_NOW_SIZE = [720, 1565] as const;
/** Mean of the water line in every capture. */
export const LIVE_NOW_WATER = 450;

const LIVE_MARK_Y: Record<HallLocale, number> = {
  ar: 450, de: 451.5, en: 452.5, es: 452, fr: 452.5, "hi-IN": 447.5, id: 452.5, it: 450, ja: 449, ko: 452.5,
  "mr-IN": 448, pt: 450.5, ru: 451.5, th: 452.5, tr: 447.5, vi: 448.5, "zh-CN": 450.5, "zh-HK": 447.5, "zh-TW": 447.5,
};
const LIVE_DIGIT_TOP: Partial<Record<HallLocale, number>> = { vi: 302, "hi-IN": 304, "mr-IN": 304, th: 304, ar: 303 };

export function liveNow(locale: HallLocale): LiveNow {
  const top = LIVE_DIGIT_TOP[locale] ?? 298;
  const markY = LIVE_MARK_Y[locale];
  if (locale === "ar") return { digits: [46.5, top, 680.5, top + 106], mark: [55.5, markY] };
  return { digits: [46.5, top, 681.5, top + 104], mark: [664.5, markY] };
}
