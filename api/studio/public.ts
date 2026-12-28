import { randomInt } from "node:crypto";
import { z } from "zod";
import {
  CLOSE_HOUR,
  MAX_DAYS_AHEAD,
  MAX_ONLINE_HOURS,
  OPEN_HOUR,
  addDays,
  helsinkiToday,
  isDay,
  listPriceCents,
  localHour,
} from "../../src/lib/studioBooking.js";
import { fromHelsinki } from "../../src/lib/helsinkiTime.js";
import { addMessage, busyBetween, forMail, type Row } from "../_studio/bookings.js";
import { isOnline } from "../_studio/config.js";
import { db } from "../_studio/db.js";
import { HttpError, handle, json, readBody } from "../_studio/http.js";
import { bookingUrl, mailClient, mailClub } from "../_studio/mail.js";
import { bookingToken, hashIp } from "../_studio/tokens.js";

/** Without letters and digits that are easy to mix up on the phone. */
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const newCode = () =>
  "S" + Array.from({ length: 5 }, () => CODE_CHARS[randomInt(CODE_CHARS.length)]).join("");

const MAX_PER_HOUR = 5;

const requestSchema = z.object({
  lang: z.enum(["en", "fi"]),
  day: z.string().refine(isDay),
  startHour: z.number().int().min(OPEN_HOUR).max(CLOSE_HOUR - 1),
  hours: z.number().int().min(1).max(MAX_ONLINE_HOURS),
  kind: z.enum(["group", "individual", "event"]),
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.string().trim().toLowerCase().email().max(200),
  phone: z.string().trim().max(40).default(""),
  people: z.number().int().min(1).max(100),
  message: z.string().trim().min(1).max(2000),
  /** Hidden field that only bots fill in. */
  website: z.string().max(500).default(""),
});

/**
 * GET ?action=status              is the new form switched on?
 * GET ?action=busy&from=&to=      taken hours, never who took them
 */
export const GET = (request: Request) =>
  handle(async () => {
    const params = new URL(request.url).searchParams;
    if (params.get("action") !== "busy")
      return json({ online: isOnline() }, 200, {
        "Cache-Control": "public, max-age=60",
      });
    if (!isOnline()) throw new HttpError(503, "offline");
    const from = params.get("from") ?? "";
    const to = params.get("to") ?? "";
    if (!isDay(from) || !isDay(to) || to <= from || to > addDays(from, 14))
      throw new HttpError(400, "invalid");
    return json(await busyBetween(fromHelsinki(from, 0), fromHelsinki(to, 0)));
  });

/** POST: a new rental request. Nothing is reserved until the owner accepts. */
export const POST = (request: Request) =>
  handle(async () => {
    if (!isOnline()) throw new HttpError(503, "offline");
    const parsed = requestSchema.safeParse(await readBody(request));
    if (!parsed.success) throw new HttpError(400, "invalid");
    const r = parsed.data;
    if (r.website) return json({ ok: true, url: "" });

    const today = helsinkiToday();
    const start = fromHelsinki(r.day, r.startHour);
    const end = fromHelsinki(r.day, r.startHour + r.hours);
    if (
      r.startHour + r.hours > CLOSE_HOUR ||
      start.getTime() <= Date.now() ||
      r.day > addDays(today, MAX_DAYS_AHEAD)
    )
      throw new HttpError(400, "invalid");

    const sql = await db();
    const ip = hashIp(
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "",
    );
    const [{ count }] = await sql<{ count: number }[]>`
      select count(*)::int as count from studio_bookings
      where created_at > now() - interval '1 hour'
        and (ip_hash = ${ip} or email = ${r.email})`;
    if (count >= MAX_PER_HOUR) throw new HttpError(429, "too_many");

    const { busy } = await busyBetween(start, end);
    const from = localHour(r.day, r.startHour);
    const to = localHour(r.day, r.startHour + r.hours);
    if (busy.some((b) => b.start < to && b.end > from))
      throw new HttpError(409, "taken");

    const row = await sql.begin(async (tx) => {
      const [created] = await tx<Row[]>`
        insert into studio_bookings ${tx({
          code: newCode(),
          lang: r.lang,
          name: r.name,
          email: r.email,
          phone: r.phone,
          people: r.people,
          activity: r.message.split("\n")[0].slice(0, 80).replace(/[.\s]+$/, ""),
          kind: r.kind,
          day: r.day,
          start_hour: r.startHour,
          hours: r.hours,
          price_cents: listPriceCents(r.kind, r.day, r.hours),
          status: "new",
          ip_hash: ip,
        })} returning *`;
      await addMessage(tx, created.id, "client", r.message);
      return created;
    });

    const mail = forMail(row);
    const [toClient] = await Promise.all([
      mailClient("received", mail),
      mailClub("request", mail, r.message),
    ]);
    return json({
      ok: true,
      url: new URL(bookingUrl(row.id)).pathname,
      token: bookingToken(row.id),
      emailSent: toClient,
    });
  });
