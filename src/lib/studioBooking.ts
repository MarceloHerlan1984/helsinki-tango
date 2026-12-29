import { rentalHourlyRates } from "../data/rentalRates.js";
import { fromHelsinki } from "./helsinkiTime.js";

/**
 * Rules shared by the rental form, the booking page, the owner's panel and the
 * API. Only relative imports here: the API functions load this file too.
 */
export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 24;
/** Longer, weekly and several-day rentals are agreed by email. */
export const MAX_ONLINE_HOURS = 4;
export const MAX_DAYS_AHEAD = 180;
export const HOLD_HOURS = 48;
export const FREE_CANCEL_HOURS = 24;
export const CLUB_EMAIL = "tangoclubhelsinki@gmail.com";
export const STUDIO_ADDRESS = "Kuortaneenkatu 13B, 2nd floor, 00520 Helsinki";

export type Lang = "en" | "fi";
export type TextLang = Lang | "es";
export type RentalKind = "group" | "individual" | "event";
export type Repeat = "once" | "week" | "days";
export type BookingStatus =
  | "new"
  | "talking"
  | "awaiting_payment"
  | "confirmed"
  | "rejected"
  | "cancelled";

/** A rental time in Helsinki clock time. `until` is only for repeats. */
export type Times = {
  day: string;
  startHour: number;
  hours: number;
  repeat: Repeat;
  until: string | null;
};

export type Message = {
  author: "client" | "club";
  body: string;
  createdAt: string;
};

export type ClientBooking = {
  code: string;
  lang: Lang;
  name: string;
  kind: RentalKind;
  people: number | null;
  times: Times;
  status: BookingStatus;
  priceCents: number | null;
  paid: boolean;
  holdUntil: string | null;
  holdExpired: boolean;
  proposal: Times | null;
  messages: Message[];
  payment: { recipient: string; iban: string; bic: string; message: string } | null;
};

export type PanelBooking = Omit<ClientBooking, "payment"> & {
  id: string;
  email: string;
  phone: string;
  activity: string;
  manual: boolean;
  createdAt: string;
};

export type BusyData = {
  /** Taken times, Helsinki clock time without offset. */
  busy: { start: string; end: string }[];
  /** Festivals and other entries that span days: shown as a note. */
  banners: { start: string; end: string; title: string }[];
  /** Google Calendar could not be read, so the grid may be incomplete. */
  calendarFailed: boolean;
};

const DAY_MS = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");
const utcDay = (day: string) => new Date(`${day}T00:00:00Z`);

export const isDay = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(utcDay(value).getTime()) &&
  utcDay(value).toISOString().slice(0, 10) === value;

export const addDays = (day: string, n: number) =>
  new Date(utcDay(day).getTime() + n * DAY_MS).toISOString().slice(0, 10);

/** Monday of the week that `day` is in. */
export const weekStart = (day: string) =>
  addDays(day, -((utcDay(day).getUTCDay() + 6) % 7));

export const isWeekend = (day: string) =>
  [0, 6].includes(utcDay(day).getUTCDay());

export const helsinkiToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Helsinki" }).format(
    new Date(),
  );

/** "2027-01-14", 24 -> "2027-01-15T00:00:00" */
export const localHour = (day: string, hour: number) =>
  hour >= 24
    ? `${addDays(day, 1)}T${pad(hour - 24)}:00:00`
    : `${day}T${pad(hour)}:00:00`;

/** Every day the rental takes place on. */
export const rentalDays = (t: Times): string[] => {
  if (t.repeat === "once" || !t.until) return [t.day];
  const days: string[] = [];
  const step = t.repeat === "week" ? 7 : 1;
  for (let d = t.day; d <= t.until && days.length < 400; d = addDays(d, step))
    days.push(d);
  return days;
};

export const occurrences = (t: Times) =>
  rentalDays(t).map((day) => ({
    day,
    start: fromHelsinki(day, t.startHour),
    end: fromHelsinki(day, t.startHour + t.hours),
  }));

/** Price per hour in cents, or null when the club sets it (events). */
export const hourlyRateCents = (
  kind: RentalKind,
  day: string,
): number | null =>
  kind === "event"
    ? null
    : (isWeekend(day) ? rentalHourlyRates.weekend : rentalHourlyRates[kind]) *
      100;

/** Price in cents, or null when the club sets it (events). */
export const listPriceCents = (
  kind: RentalKind,
  day: string,
  hours: number,
): number | null => {
  const rate = hourlyRateCents(kind, day);
  return rate === null ? null : rate * hours;
};

export const formatEuros = (cents: number, lang: TextLang = "en") => {
  const amount = cents % 100 ? (cents / 100).toFixed(2) : String(cents / 100);
  return lang === "en" ? `€${amount}` : `${amount.replace(".", ",")} €`;
};

const LOCALE = { en: "en-GB", fi: "fi-FI", es: "es-ES" } as const;

export const formatDay = (day: string, lang: TextLang, weekday = true) => {
  const text = new Intl.DateTimeFormat(LOCALE[lang], {
    timeZone: "UTC",
    ...(weekday ? { weekday: "long" as const } : {}),
    day: "numeric",
    month: "long",
  }).format(utcDay(day));
  return lang === "en" ? text.replace(",", "") : text;
};

export const formatHours = (t: Pick<Times, "startHour" | "hours">, lang: TextLang) => {
  const sep = lang === "fi" ? "." : ":";
  const h = (x: number) => `${pad(x % 24)}${sep}00`;
  return `${h(t.startHour)}–${h(t.startHour + t.hours)}`;
};

export const formatTimes = (t: Times, lang: TextLang) => {
  const hours = formatHours(t, lang);
  const at = lang === "fi" ? "klo " : "";
  if (t.repeat === "once" || !t.until)
    return `${formatDay(t.day, lang)}, ${at}${hours}`;
  const from = formatDay(t.day, lang, t.repeat === "days");
  const to = formatDay(t.until, lang, t.repeat === "days");
  if (t.repeat === "days") return `${from} – ${to}, ${at}${hours}`;
  const weekday = new Intl.DateTimeFormat(LOCALE[lang], {
    timeZone: "UTC",
    weekday: "long",
  }).format(utcDay(t.day));
  const every = { en: "Every", fi: "Joka viikko:", es: "Cada" }[lang];
  return `${every} ${weekday}, ${from} – ${to}, ${at}${hours}`;
};
