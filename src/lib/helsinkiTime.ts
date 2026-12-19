/**
 * Events happen in Helsinki, so their dates and times must read the same for
 * every visitor, whatever time zone their device is set to.
 */
const HELSINKI = "Europe/Helsinki";

const partsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: HELSINKI,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const wallClock = (date: Date) => {
  const p = Object.fromEntries(
    partsFormatter.formatToParts(date).map(({ type, value }) => [type, +value]),
  );
  return [p.year, p.month - 1, p.day, p.hour, p.minute, p.second] as const;
};

/**
 * Date whose local fields match the Helsinki clock. Only for display with
 * date-fns `format`: it is not the real instant.
 */
export function toHelsinki(value: string | Date): Date {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return date;
  return new Date(...wallClock(date));
}

/** Start time as HH:mm, or null when only the day is known (saved as 00:00). */
export function helsinkiTime(value: string | Date): string | null {
  const d = toHelsinki(value);
  if (Number.isNaN(d.getTime())) return null;
  const time = [d.getHours(), d.getMinutes()]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return time === "00:00" ? null : time;
}

/** Real instant of a Helsinki clock time, e.g. ("2027-01-16", 20, 0). */
export function fromHelsinki(day: string, hours: number, minutes = 0): Date {
  const [y, m, d] = day.slice(0, 10).split("-").map(Number);
  const wanted = Date.UTC(y, m - 1, d, hours, minutes);
  const offset = (t: number) => Date.UTC(...wallClock(new Date(t))) - t;
  return new Date(wanted - offset(wanted - offset(wanted)));
}
