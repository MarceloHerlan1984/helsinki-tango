import { fromHelsinki, toHelsinki } from "@/lib/helsinkiTime";

/** Links and files that put an event in the visitor's own calendar. */
export type CalendarEventInput = {
  title: string;
  description?: string | null;
  location?: string | null;
  /** ISO string or Date for the first start. */
  start: string | Date;
  /** ISO string or Date. If omitted, defaultDurationMinutes is used. */
  end?: string | Date | null;
  defaultDurationMinutes?: number;
  /** Public page of the event, added to the description. */
  url?: string;
  /** Repeat every week this many times in total, e.g. 8 for a course. */
  weeklyCount?: number;
};

const toDate = (v: string | Date) => (v instanceof Date ? v : new Date(v));

export function resolveDates(e: CalendarEventInput) {
  const start = toDate(e.start);
  const end = e.end
    ? toDate(e.end)
    : new Date(start.getTime() + (e.defaultDurationMinutes ?? 90) * 60000);
  return { start, end };
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * A course is stored with the start of its first class and the end of its last
 * one. Taken literally that is one entry covering every day in between, so an
 * event lasting a week or more becomes one class repeated weekly. Shorter
 * events (a festival weekend) stay as they are.
 */
export function asWeeklyClasses(e: CalendarEventInput): CalendarEventInput {
  if (!e.end || e.weeklyCount) return e;
  const start = toHelsinki(e.start);
  const end = toHelsinki(e.end);
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const days = Math.round((day(end) - day(start)) / DAY_MS);
  if (!(days >= 7)) return e;

  const pad = (n: number) => String(n).padStart(2, "0");
  const firstDay = `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}`;
  const classEnd = fromHelsinki(firstDay, end.getHours(), end.getMinutes());
  return {
    ...e,
    // An end time before the start time says nothing about the class length.
    end: classEnd > toDate(e.start) ? classEnd : undefined,
    weeklyCount: Math.floor(days / 7) + 1,
  };
}

const toIcsUtc = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");

/** Helsinki clock time, so a weekly class keeps its hour when DST changes. */
const toIcsHelsinki = (d: Date) => {
  const l = toHelsinki(d);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${l.getFullYear()}${pad(l.getMonth() + 1)}${pad(l.getDate())}T${pad(l.getHours())}${pad(l.getMinutes())}${pad(l.getSeconds())}`;
};

const HELSINKI_VTIMEZONE = [
  "BEGIN:VTIMEZONE",
  "TZID:Europe/Helsinki",
  "BEGIN:DAYLIGHT",
  "TZOFFSETFROM:+0200",
  "TZOFFSETTO:+0300",
  "TZNAME:EEST",
  "DTSTART:19700329T030000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "TZOFFSETFROM:+0300",
  "TZOFFSETTO:+0200",
  "TZNAME:EET",
  "DTSTART:19701025T040000",
  "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
  "END:STANDARD",
  "END:VTIMEZONE",
];

const rrule = (e: CalendarEventInput) =>
  e.weeklyCount && e.weeklyCount > 1
    ? `RRULE:FREQ=WEEKLY;COUNT=${e.weeklyCount}`
    : null;

const details = (e: CalendarEventInput) =>
  [e.description, e.url].filter(Boolean).join("\n\n");

export function googleCalendarUrl(e: CalendarEventInput) {
  const { start, end } = resolveDates(e);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${toIcsUtc(start)}/${toIcsUtc(end)}`,
    details: details(e),
    location: e.location ?? "",
    ctz: "Europe/Helsinki",
  });
  const repeat = rrule(e);
  if (repeat) params.set("recur", repeat);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Outlook's web link cannot repeat an event, so a course uses the .ics file. */
export function outlookCalendarUrl(e: CalendarEventInput) {
  if (rrule(e)) return null;
  const { start, end } = resolveDates(e);
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: e.title,
    body: details(e),
    location: e.location ?? "",
    startdt: start.toISOString(),
    enddt: end.toISOString(),
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

export function buildIcs(e: CalendarEventInput): string {
  const { start, end } = resolveDates(e);
  const uid = `${start.getTime()}-${e.title.replace(/\W+/g, "-").toLowerCase()}@tangoclubhelsinki.com`;
  const esc = (s: string) =>
    s
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  const desc = details(e);
  const repeat = rrule(e);
  const when = (name: string, d: Date) =>
    repeat
      ? `${name};TZID=Europe/Helsinki:${toIcsHelsinki(d)}`
      : `${name}:${toIcsUtc(d)}`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tango Club Helsinki//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...(repeat ? HELSINKI_VTIMEZONE : []),
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    when("DTSTART", start),
    when("DTEND", end),
    repeat ?? "",
    `SUMMARY:${esc(e.title)}`,
    desc ? `DESCRIPTION:${esc(desc)}` : "",
    e.location ? `LOCATION:${esc(e.location)}` : "",
    e.url ? `URL:${e.url}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");
}

export function downloadIcs(e: CalendarEventInput) {
  const blob = new Blob([buildIcs(e)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safe = e.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  a.href = url;
  a.download = `${safe || "event"}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

/** Absolute address of a page on the site, for sharing and calendar notes. */
export const siteUrl = (path: string) =>
  `https://www.tangoclubhelsinki.com${path.startsWith("/") ? path : `/${path}`}`;
