import type postgres from "postgres";
import {
  formatEuros,
  formatTimes,
  localHour,
  occurrences,
  type BookingStatus,
  type BusyData,
  type ClientBooking,
  type Lang,
  type Message,
  type PanelBooking,
  type RentalKind,
  type Repeat,
  type Times,
} from "../../src/lib/studioBooking.js";
import { loadCalendar, toHelsinkiLocal } from "../calendar.js";
import { paymentDetails } from "./config.js";
import { db } from "./db.js";
import {
  GOOGLE_ID_PREFIX,
  addToGoogle,
  removeFromGoogle,
} from "./google.js";
import { HttpError } from "./http.js";
import type { MailBooking } from "./mail.js";

export type Tx = postgres.TransactionSql | postgres.Sql;

export type Row = {
  id: string;
  code: string;
  created_at: Date;
  lang: Lang;
  name: string;
  email: string;
  phone: string;
  people: number | null;
  activity: string;
  kind: RentalKind;
  day: string;
  start_hour: number;
  hours: number;
  repeat: Repeat;
  until: string | null;
  price_cents: number | null;
  status: BookingStatus;
  hold_until: Date | null;
  paid_at: Date | null;
  manual: boolean;
  proposal: Times | null;
};

export const timesOf = (r: Row): Times => ({
  day: r.day,
  startHour: r.start_hour,
  hours: r.hours,
  repeat: r.repeat,
  until: r.until,
});

const holdExpired = (r: Row) =>
  r.status === "awaiting_payment" && !!r.hold_until && r.hold_until < new Date();

export const forMail = (r: Row): MailBooking => ({
  id: r.id,
  code: r.code,
  lang: r.lang,
  name: r.name,
  email: r.email,
  phone: r.phone,
  people: r.people,
  activity: r.activity,
  times: timesOf(r),
  priceCents: r.price_cents,
  paid: !!r.paid_at,
});

const common = (r: Row, messages: Message[]) => ({
  code: r.code,
  lang: r.lang,
  name: r.name,
  kind: r.kind,
  people: r.people,
  times: timesOf(r),
  status: r.status,
  priceCents: r.price_cents,
  paid: !!r.paid_at,
  holdUntil: r.hold_until?.toISOString() ?? null,
  holdExpired: holdExpired(r),
  proposal: r.proposal,
  messages,
});

export const forClient = (r: Row, messages: Message[]): ClientBooking => ({
  ...common(r, messages),
  payment:
    !r.paid_at &&
    r.price_cents !== null &&
    !holdExpired(r) &&
    ["awaiting_payment", "confirmed"].includes(r.status)
      ? { ...paymentDetails(), message: `${r.code} ${r.name}` }
      : null,
});

export const forPanel = (r: Row, messages: Message[]): PanelBooking => ({
  ...common(r, messages),
  id: r.id,
  email: r.email,
  phone: r.phone,
  activity: r.activity,
  manual: r.manual,
  createdAt: r.created_at.toISOString(),
});

type MessageRow = {
  booking_id: string;
  author: "client" | "club";
  body: string;
  created_at: Date;
};

export const messagesOf = async (ids: string[]) => {
  const sql = await db();
  const rows = ids.length
    ? await sql<MessageRow[]>`
        select booking_id, author, body, created_at from studio_messages
        where booking_id in ${sql(ids)} order by id`
    : [];
  const map = new Map<string, Message[]>(ids.map((id) => [id, []]));
  for (const m of rows)
    map.get(m.booking_id)?.push({
      author: m.author,
      body: m.body,
      createdAt: m.created_at.toISOString(),
    });
  return map;
};

export const findBooking = async (id: string): Promise<Row> => {
  const sql = await db();
  const [row] = await sql<Row[]>`select * from studio_bookings where id = ${id}`;
  if (!row) throw new HttpError(404, "not_found");
  return row;
};

/** Reads and locks the booking, so two actions on it cannot interleave. */
export const lockBooking = async (tx: Tx, id: string): Promise<Row> => {
  const [row] =
    await tx<Row[]>`select * from studio_bookings where id = ${id} for update`;
  if (!row) throw new HttpError(404, "not_found");
  return row;
};

export const addMessage = (
  tx: Tx,
  id: string,
  author: "client" | "club",
  body: string,
) =>
  tx`insert into studio_messages (booking_id, author, body) values (${id}, ${author}, ${body})`;

/** Google entries to delete once the transaction has been saved. */
export type Released = string[];

export const releaseSlots = async (
  tx: Tx,
  id: string,
  kind?: "booked" | "proposed",
): Promise<Released> => {
  const rows = await tx<{ id: string; in_google: boolean }[]>`
    delete from studio_slots where booking_id = ${id}
    ${kind ? tx`and kind = ${kind}` : tx``} returning id, in_google`;
  return rows.filter((r) => r.in_google).map((r) => r.id);
};

/** Takes the time. Fails with "taken" when another booking already has it. */
export const reserveSlots = async (
  tx: Tx,
  id: string,
  kind: "booked" | "proposed",
  times: Times,
): Promise<Released> => {
  const released = await releaseSlots(tx, id, kind);
  // A time held for a payment that never came is free again.
  await tx`
    delete from studio_slots s using studio_bookings b
    where s.booking_id = b.id and b.id <> ${id}
      and b.status = 'awaiting_payment' and b.hold_until < now()`;
  const slots = occurrences(times);
  for (const o of slots) {
    const [clash] = await tx<{ name: string }[]>`
      select b.name from studio_slots s join studio_bookings b on b.id = s.booking_id
      where s.booking_id <> ${id}
        and tstzrange(s.starts_at, s.ends_at) && tstzrange(${o.start}, ${o.end})
      limit 1`;
    if (clash)
      throw new HttpError(409, "taken", `${clash.name}, ${formatTimes({ ...times, day: o.day, repeat: "once", until: null }, "es")}`);
  }
  try {
    await tx`insert into studio_slots ${tx(
      slots.map((o) => ({
        booking_id: id,
        kind,
        starts_at: o.start,
        ends_at: o.end,
      })),
    )}`;
  } catch (error) {
    if ((error as { code?: string }).code === "23P01")
      throw new HttpError(409, "taken");
    throw error;
  }
  return released;
};

/**
 * Brings Google Calendar in line after a change was saved. Returns false when
 * Google failed, so the panel can say so; the booking itself is safe.
 */
export const syncGoogle = async (id: string, released: Released) => {
  const sql = await db();
  try {
    for (const slot of released) await removeFromGoogle(slot);
    const missing = await sql<
      { id: string; starts_at: Date; ends_at: Date; code: string }[]
    >`
      select s.id, s.starts_at, s.ends_at, b.code
      from studio_slots s join studio_bookings b on b.id = s.booking_id
      where b.id = ${id} and b.status = 'confirmed'
        and s.kind = 'booked' and not s.in_google`;
    for (const s of missing) {
      await addToGoogle(
        { id: s.id, startsAt: s.starts_at, endsAt: s.ends_at },
        s.code,
      );
      await sql`update studio_slots set in_google = true where id = ${s.id}`;
    }
    return true;
  } catch (error) {
    console.error("studio google sync failed", (error as Error).message);
    return false;
  }
};

const isBanner = (e: { start: string; end: string; allDay: boolean }) =>
  e.allDay ||
  new Date(`${e.end}Z`).getTime() - new Date(`${e.start}Z`).getTime() >=
    20 * 3_600_000;

/** The club's own Google calendars, without the entries this system wrote. */
const googleBusy = async (from: Date, to: Date): Promise<BusyData> => {
  const results = await Promise.allSettled([
    loadCalendar("studio", from, to),
    loadCalendar("events", from, to),
  ]);
  for (const r of results)
    if (r.status === "rejected")
      console.error("studio calendar read failed", r.reason);
  const events = results
    .flatMap((r) => (r.status === "fulfilled" ? r.value : []))
    .filter((e) => !e.id.startsWith(GOOGLE_ID_PREFIX));
  return {
    busy: events
      .filter((e) => !isBanner(e))
      .map(({ start, end }) => ({ start, end })),
    banners: events
      .filter(isBanner)
      .map(({ start, end, title }) => ({ start, end, title })),
    calendarFailed: results.some((r) => r.status === "rejected"),
  };
};

export const busyBetween = async (from: Date, to: Date): Promise<BusyData> => {
  const sql = await db();
  const [google, slots] = await Promise.all([
    googleBusy(from, to),
    sql<{ starts_at: Date; ends_at: Date }[]>`
      select s.starts_at, s.ends_at
      from studio_slots s join studio_bookings b on b.id = s.booking_id
      where s.starts_at < ${to} and s.ends_at > ${from}
        and not (b.status = 'awaiting_payment' and b.hold_until < now())`,
  ]);
  return {
    ...google,
    busy: [
      ...google.busy,
      ...slots.map((s) => ({
        start: toHelsinkiLocal(s.starts_at),
        end: toHelsinkiLocal(s.ends_at),
      })),
    ],
  };
};

/**
 * Stops when the time clashes with the club's own calendar. The owner may go
 * ahead anyway ("force"): it can be an event that is about to be moved.
 */
export const checkGoogle = async (times: Times) => {
  const all = occurrences(times);
  const google = await googleBusy(all[0].start, all[all.length - 1].end);
  if (google.calendarFailed) throw new HttpError(409, "calendar_unreadable");
  for (const { day } of all) {
    const start = localHour(day, times.startHour);
    const end = localHour(day, times.startHour + times.hours);
    if (google.busy.some((b) => b.start < end && b.end > start))
      throw new HttpError(
        409,
        "calendar_clash",
        formatTimes({ ...times, day, repeat: "once", until: null }, "es"),
      );
  }
};

const first = (r: Row) => r.name.split(" ")[0];

/** Texts the panel posts in the conversation for each step. */
export const autoText = {
  accepted: (r: Row) =>
    r.lang === "fi"
      ? `Hei ${first(r)}! Pyyntösi on hyväksytty: ${formatTimes(timesOf(r), "fi")}. Hinta on ${formatEuros(r.price_cents ?? 0, "fi")}. Maksutiedot löydät tältä sivulta.`
      : `Hi ${first(r)}! Your request is accepted: ${formatTimes(timesOf(r), "en")}. The total is ${formatEuros(r.price_cents ?? 0)}. You will find the payment details on this page.`,
  confirmed: (r: Row) =>
    r.lang === "fi"
      ? `Varauksesi on vahvistettu: ${formatTimes(timesOf(r), "fi")}. Nähdään studiolla!`
      : `Your booking is confirmed: ${formatTimes(timesOf(r), "en")}. See you at the studio!`,
  paid: (r: Row) =>
    r.lang === "fi" ? "Maksusi on saapunut, kiitos!" : "We received your payment, thank you!",
  proposal: (r: Row, to: Times) =>
    r.lang === "fi"
      ? `Hei ${first(r)}! Voisimmeko siirtää varauksesi uuteen aikaan: ${formatTimes(to, "fi")}? Mikään ei muutu ennen vastaustasi.`
      : `Hi ${first(r)}! Could we move your booking to ${formatTimes(to, "en")}? Nothing changes until you answer.`,
  withdrawn: (r: Row) =>
    r.lang === "fi"
      ? "Peruimme ehdotuksemme uudesta ajasta. Alkuperäinen aikasi on edelleen voimassa."
      : "We have withdrawn the suggested time. Your original time stays the same.",
  proposalAccepted: (r: Row) =>
    r.lang === "fi" ? "Uusi aika sopii minulle." : "The new time works for me.",
  proposalDeclined: (r: Row) =>
    r.lang === "fi" ? "Uusi aika ei sovi minulle." : "The new time does not work for me.",
};
