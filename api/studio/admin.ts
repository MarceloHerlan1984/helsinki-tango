import { z } from "zod";
import {
  CLOSE_HOUR,
  HOLD_HOURS,
  OPEN_HOUR,
  isDay,
  occurrences,
  type Times,
} from "../../src/lib/studioBooking.js";
import {
  addMessage,
  autoText,
  checkGoogle,
  findBooking,
  forMail,
  forPanel,
  lockBooking,
  messagesOf,
  releaseSlots,
  reserveSlots,
  syncGoogle,
  timesOf,
  type Released,
  type Row,
  type Tx,
} from "../_studio/bookings.js";
import { adminEmails, googleAccount, isOnline, isReady, missingSettings } from "../_studio/config.js";
import { db } from "../_studio/db.js";
import { HttpError, handle, json, readBody } from "../_studio/http.js";
import { mailClient, mailLogin, type ClientMail } from "../_studio/mail.js";
import {
  clearCookie,
  newLoginToken,
  requireAdmin,
  sessionCookie,
  sha256,
} from "../_studio/tokens.js";
import { newCode } from "./public.js";

const id = z.string().uuid();
const day = z.string().refine(isDay);
const startHour = z.number().int().min(OPEN_HOUR).max(CLOSE_HOUR - 1);
const hours = z.number().int().min(1).max(CLOSE_HOUR - OPEN_HOUR);
const priceCents = z.number().int().min(0).max(10_000_000);
/** Go ahead although the club's own Google Calendar has something then. */
const force = z.boolean().default(false);

const actionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("login"), email: z.string().trim().toLowerCase().max(200) }),
  z.object({ action: z.literal("enter"), token: z.string().max(200) }),
  z.object({ action: z.literal("logout") }),
  z.object({ action: z.literal("message"), id, body: z.string().trim().min(1).max(2000) }),
  z.object({ action: z.literal("accept"), id, priceCents, force }),
  z.object({ action: z.literal("confirm"), id, priceCents, paid: z.boolean(), force }),
  z.object({ action: z.literal("paid"), id }),
  z.object({ action: z.literal("reject"), id }),
  z.object({ action: z.literal("reopen"), id }),
  z.object({ action: z.literal("propose"), id, day, startHour, hours, force }),
  z.object({ action: z.literal("withdraw"), id }),
  z.object({ action: z.literal("delete"), id }),
  z.object({
    action: z.literal("add"),
    name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
    email: z.union([z.literal(""), z.string().trim().toLowerCase().email().max(200)]),
    phone: z.string().trim().max(40),
    activity: z.string().trim().min(1).max(80),
    people: z.number().int().min(1).max(100).nullable(),
    lang: z.enum(["en", "fi"]),
    day,
    startHour,
    hours,
    repeat: z.enum(["once", "week", "days"]),
    until: day.nullable(),
    priceCents,
    paid: z.boolean(),
    force,
  }),
]);

type Input = z.infer<typeof actionSchema>;
type ById = Extract<Input, { id: string }>;

const checkTimes = (t: Times) => {
  const last = occurrences(t).at(-1);
  if (
    t.startHour + t.hours > CLOSE_HOUR ||
    (t.repeat !== "once" && (!t.until || t.until <= t.day)) ||
    !last ||
    last.end.getTime() <= Date.now()
  )
    throw new HttpError(400, "invalid");
};

const expect = (ok: boolean) => {
  if (!ok) throw new HttpError(409, "changed");
};

/** GET: every booking, newest first, for the panel. */
export const GET = (request: Request) =>
  handle(async () => {
    if (!isReady())
      return json({ error: "offline", missing: missingSettings() }, 503);
    requireAdmin(request);
    const sql = await db();
    const rows = await sql<Row[]>`
      select * from studio_bookings order by created_at desc limit 500`;
    const messages = await messagesOf(rows.map((r) => r.id));
    return json({
      online: isOnline(),
      googleConnected: !!googleAccount(),
      bookings: rows.map((r) => forPanel(r, messages.get(r.id) ?? [])),
    });
  });

const login = async (email: string) => {
  // The answer is the same for any address, so it reveals nothing.
  if (adminEmails().includes(email)) {
    const sql = await db();
    await sql`delete from studio_logins where expires_at < now() - interval '1 day'`;
    const [{ count }] = await sql<{ count: number }[]>`
      select count(*)::int as count from studio_logins
      where created_at > now() - interval '1 hour'`;
    if (count < 10) {
      const token = newLoginToken();
      await sql`
        insert into studio_logins (token_hash, expires_at)
        values (${sha256(`${email}:${token}`)}, now() + interval '15 minutes')`;
      await mailLogin(email, token);
    }
  }
  return json({ ok: true });
};

const enter = async (token: string) => {
  const sql = await db();
  for (const email of adminEmails()) {
    const [used] = await sql`
      delete from studio_logins
      where token_hash = ${sha256(`${email}:${token}`)} and expires_at > now()
      returning token_hash`;
    if (used)
      return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(email) });
  }
  throw new HttpError(401, "link_expired");
};

type Outcome = {
  released?: Released;
  mail?: ClientMail;
  message?: string;
  proposal?: Times;
};

/** One change to a booking, inside a transaction that has locked it. */
const change = async (tx: Tx, r: Row, input: ById): Promise<Outcome> => {
  const closed = ["rejected", "cancelled"].includes(r.status);
  const say = (body: string) => addMessage(tx, r.id, "club", body);

  switch (input.action) {
    case "message":
      await say(input.body);
      if (r.status === "new")
        await tx`update studio_bookings set status = 'talking' where id = ${r.id}`;
      return { mail: "message", message: input.body };

    case "accept": {
      expect(!closed && r.status !== "confirmed" && !r.proposal);
      const released = await reserveSlots(tx, r.id, "booked", timesOf(r));
      const start = occurrences(timesOf(r))[0].start.getTime();
      expect(start > Date.now());
      const hold = new Date(Math.min(Date.now() + HOLD_HOURS * 3_600_000, start));
      const [u] = await tx<Row[]>`
        update studio_bookings set status = 'awaiting_payment', hold_until = ${hold},
          price_cents = ${input.priceCents} where id = ${r.id} returning *`;
      await say(autoText.accepted(u));
      return { released, mail: "accepted" };
    }

    case "confirm": {
      expect(!closed && r.status !== "confirmed" && !r.proposal);
      const released = await reserveSlots(tx, r.id, "booked", timesOf(r));
      const [u] = await tx<Row[]>`
        update studio_bookings set status = 'confirmed', hold_until = null,
          price_cents = ${input.priceCents},
          paid_at = ${input.paid ? new Date() : null}
        where id = ${r.id} returning *`;
      await say(autoText.confirmed(u));
      return { released, mail: "confirmed" };
    }

    case "paid":
      expect(r.status === "confirmed" && !r.paid_at);
      await tx`update studio_bookings set paid_at = now() where id = ${r.id}`;
      await say(autoText.paid(r));
      return { mail: "paid" };

    case "reject": {
      expect(!closed);
      const released = await releaseSlots(tx, r.id);
      const hadTime = ["awaiting_payment", "confirmed"].includes(r.status);
      await tx`
        update studio_bookings set status = ${hadTime ? "cancelled" : "rejected"},
          hold_until = null, proposal = null where id = ${r.id}`;
      return { released, mail: hadTime ? "cancelled" : "rejected" };
    }

    case "reopen":
      expect(closed);
      await tx`update studio_bookings set status = 'talking' where id = ${r.id}`;
      return {};

    case "propose": {
      const to: Times = {
        day: input.day,
        startHour: input.startHour,
        hours: input.hours,
        repeat: "once",
        until: null,
      };
      expect(!closed && !r.proposal && r.repeat === "once");
      const released = await reserveSlots(tx, r.id, "proposed", to);
      await tx`update studio_bookings set proposal = ${tx.json(to)} where id = ${r.id}`;
      const message = autoText.proposal(r, to);
      await say(message);
      return { released, mail: "proposal", proposal: to };
    }

    case "withdraw": {
      expect(!!r.proposal);
      const released = await releaseSlots(tx, r.id, "proposed");
      await tx`update studio_bookings set proposal = null where id = ${r.id}`;
      const message = autoText.withdrawn(r);
      await say(message);
      return { released, mail: "message", message };
    }

    case "delete":
      expect(closed);
      await tx`delete from studio_bookings where id = ${r.id}`;
      return {};
  }
};

const add = async (input: Extract<Input, { action: "add" }>) => {
  const times: Times = {
    day: input.day,
    startHour: input.startHour,
    hours: input.hours,
    repeat: input.repeat,
    until: input.repeat === "once" ? null : input.until,
  };
  checkTimes(times);
  if (!input.force) await checkGoogle(times);
  const sql = await db();
  const row = await sql.begin(async (tx) => {
    const [created] = await tx<Row[]>`
      insert into studio_bookings ${tx({
        code: newCode(),
        lang: input.lang,
        name: input.name,
        email: input.email,
        phone: input.phone,
        people: input.people,
        activity: input.activity,
        kind: "group",
        day: times.day,
        start_hour: times.startHour,
        hours: times.hours,
        repeat: times.repeat,
        until: times.until,
        price_cents: input.priceCents,
        status: "confirmed",
        paid_at: input.paid ? new Date() : null,
        manual: true,
      })} returning *`;
    await reserveSlots(tx, created.id, "booked", times);
    return created;
  });
  const googleOk = await syncGoogle(row.id, []);
  const emailOk = await mailClient("confirmed", forMail(row));
  return json({ ok: true, id: row.id, googleOk, emailOk });
};

export const POST = (request: Request) =>
  handle(async () => {
    if (!isReady()) throw new HttpError(503, "offline");
    const parsed = actionSchema.safeParse(await readBody(request));
    if (!parsed.success) throw new HttpError(400, "invalid");
    const input = parsed.data;
    if (input.action === "login") return login(input.email);
    if (input.action === "enter") return enter(input.token);
    if (input.action === "logout")
      return json({ ok: true }, 200, { "Set-Cookie": clearCookie });

    requireAdmin(request);
    if (input.action === "add") return add(input);

    if (input.action === "propose") {
      const to: Times = { ...input, repeat: "once", until: null };
      checkTimes(to);
      if (!input.force) await checkGoogle(to);
    }
    if ((input.action === "accept" || input.action === "confirm") && !input.force)
      await checkGoogle(timesOf(await findBooking(input.id)));

    const sql = await db();
    const { row, outcome } = await sql.begin(async (tx) => {
      const before = await lockBooking(tx, input.id);
      const outcome = await change(tx, before, input);
      const [after] = await tx<Row[]>`
        update studio_bookings set updated_at = now() where id = ${input.id} returning *`;
      return { row: after ?? before, outcome };
    });
    const googleOk = await syncGoogle(input.id, outcome.released ?? []);
    const emailOk = outcome.mail
      ? await mailClient(outcome.mail, forMail(row), {
          message: outcome.message,
          proposal: outcome.proposal,
        })
      : true;
    return json({ ok: true, googleOk, emailOk });
  });
