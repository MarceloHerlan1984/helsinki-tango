import { generateKeyPairSync } from "node:crypto";
import { createServer, type Server } from "node:net";
import { test, expect } from "@playwright/test";
import { PGlite } from "@electric-sql/pglite";
import { btree_gist } from "@electric-sql/pglite/contrib/btree_gist";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import {
  addDays,
  formatTimes,
  helsinkiToday,
  isWeekend,
  listPriceCents,
  occurrences,
  weekStart,
} from "../src/lib/studioBooking";

/**
 * Runs the real API handlers against an in-memory Postgres, a local mail
 * server and a stand-in for Google. Nothing leaves this computer.
 */
test.describe.configure({ mode: "serial" });

const ADMIN = "owner@example.com";
const DB_PORT = 54329;
const MAIL_PORT = 25259;
const day = addDays(weekStart(helsinkiToday()), 14); // a Monday, 1–2 weeks ahead

let pg: PGlite;
let pgServer: PGLiteSocketServer;
let mailServer: Server;
let api: {
  public: typeof import("../api/studio/public");
  booking: typeof import("../api/studio/booking");
  admin: typeof import("../api/studio/admin");
};
let cookie = "";
const mails: string[] = [];
const google = { inserted: [] as Record<string, unknown>[], deleted: [] as string[] };
let feed = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nEND:VCALENDAR\r\n";
let feedWorks = true;
const realFetch = globalThis.fetch;

/** Undoes quoted-printable, so links in the mails can be read. */
const decode = (raw: string) =>
  Buffer.from(
    raw
      .replace(/=\r\n/g, "")
      .replace(/=([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16))),
    "latin1",
  ).toString("utf8");

test.beforeAll(async () => {
  pg = await PGlite.create({ extensions: { btree_gist } });
  pgServer = new PGLiteSocketServer({ db: pg, port: DB_PORT, host: "127.0.0.1" });
  await pgServer.start();

  mailServer = createServer((socket) => {
    let data: string | null = null;
    socket.write("220 test\r\n");
    socket.on("data", (chunk) => {
      const text = chunk.toString("latin1");
      if (data !== null) {
        data += text;
        if (data.endsWith("\r\n.\r\n")) {
          mails.push(decode(data));
          data = null;
          socket.write("250 ok\r\n");
        }
        return;
      }
      for (const line of text.split("\r\n").filter(Boolean)) {
        if (/^DATA/i.test(line)) {
          data = "";
          socket.write("354 go\r\n");
        } else if (/^QUIT/i.test(line)) socket.end("221 bye\r\n");
        else socket.write("250 ok\r\n");
      }
    });
    socket.on("error", () => {});
  });
  await new Promise<void>((r) => mailServer.listen(MAIL_PORT, "127.0.0.1", r));

  const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  Object.assign(process.env, {
    DATABASE_URL: `postgres://postgres:postgres@127.0.0.1:${DB_PORT}/postgres?sslmode=disable`,
    BOOKING_SECRET: "test-secret-test-secret-test-secret-1234",
    SMTP_URL: `smtp://127.0.0.1:${MAIL_PORT}/?ignoreTLS=true`,
    STUDIO_ADMIN_EMAILS: ADMIN,
    STUDIO_BOOKING_ENABLED: "true",
    PAYMENT_RECIPIENT: "Test Club",
    PAYMENT_IBAN: "FI00 TEST",
    SITE_URL: "http://localhost",
    GOOGLE_SERVICE_ACCOUNT_EMAIL: "robot@example.com",
    GOOGLE_PRIVATE_KEY: privateKey
      .export({ type: "pkcs8", format: "pem" })
      .toString()
      .replace(/\n/g, "\\n"),
  });

  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.includes("/calendar/ical/"))
      return feedWorks ? new Response(feed) : new Response("", { status: 500 });
    if (url.startsWith("https://oauth2.googleapis.com"))
      return Response.json({ access_token: "t" });
    if (url.includes("/calendar/v3/")) {
      if (init?.method === "DELETE") google.deleted.push(url);
      else google.inserted.push(JSON.parse(String(init?.body)));
      return Response.json({});
    }
    throw new Error(`Unexpected request to ${url}`);
  }) as typeof fetch;

  api = {
    public: await import("../api/studio/public"),
    booking: await import("../api/studio/booking"),
    admin: await import("../api/studio/admin"),
  };
});

test.afterAll(async () => {
  globalThis.fetch = realFetch;
  await (await import("../api/_studio/db")).closeDb();
  await pgServer?.stop();
  mailServer?.close();
});

let visitor = 0;
const post = async (
  target: keyof typeof api,
  body: unknown,
  headers: Record<string, string> = {},
) => {
  const response = await api[target].POST(
    new Request(`http://localhost/api/studio/${target}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": `10.0.0.${++visitor}`,
        cookie,
        ...headers,
      },
      body: JSON.stringify(body),
    }),
  );
  return {
    status: response.status,
    data: await response.json(),
    cookie: response.headers.get("set-cookie"),
  };
};

const request = (over: Record<string, unknown> = {}) => ({
  lang: "en",
  day,
  startHour: 18,
  hours: 2,
  kind: "group",
  name: "Laura",
  email: `laura${++visitor}@example.com`,
  people: 12,
  message: "Contemporary rehearsal",
  ...over,
});

const list = async () => {
  const response = await api.admin.GET(
    new Request("http://localhost/api/studio/admin", { headers: { cookie } }),
  );
  return { status: response.status, data: await response.json() };
};
const find = async (name: string) =>
  (await list()).data.bookings.find((b: { name: string }) => b.name === name);
const busy = async () =>
  (
    await (
      await api.public.GET(
        new Request(
          `http://localhost/api/studio/public?action=busy&from=${day}&to=${addDays(day, 7)}`,
        ),
      )
    ).json()
  ).busy as { start: string; end: string }[];

test("prices follow the published rates; only events are on request", () => {
  expect(isWeekend(day)).toBe(false);
  expect(listPriceCents("group", day, 2)).toBe(5000);
  expect(listPriceCents("individual", day, 3)).toBe(6000);
  expect(listPriceCents("event", day, 2)).toBeNull();
  expect(isWeekend(addDays(day, 5))).toBe(true);
  expect(listPriceCents("group", addDays(day, 5), 2)).toBe(5000);
  expect(listPriceCents("individual", addDays(day, 5), 2)).toBe(5000);
  expect(listPriceCents("event", addDays(day, 5), 2)).toBeNull();
});

test("weekly rentals keep their Helsinki hour when the clocks change", () => {
  const o = occurrences({
    day: "2027-03-23", startHour: 18, hours: 2, repeat: "week", until: "2027-03-30",
  });
  expect(o.map((x) => x.start.toISOString())).toEqual([
    "2027-03-23T16:00:00.000Z",
    "2027-03-30T15:00:00.000Z",
  ]);
});

test("times read naturally in the three languages", () => {
  const t = { day: "2027-01-14", startHour: 22, hours: 2, repeat: "once", until: null } as const;
  expect(formatTimes(t, "en")).toBe("Thursday 14 January, 22:00–00:00");
  expect(formatTimes(t, "fi")).toBe("torstai 14. tammikuuta, klo 22.00–00.00");
  expect(formatTimes(t, "es")).toBe("jueves, 14 de enero, 22:00–00:00");
});

test("the panel is closed without signing in", async () => {
  expect((await list()).status).toBe(401);
  expect((await post("admin", { action: "paid", id: crypto.randomUUID() })).status).toBe(401);
  expect((await post("admin", {}, { origin: "https://evil.example" })).status).toBe(403);
});

test("only the owner gets a sign-in link, and it works once", async () => {
  await post("admin", { action: "login", email: "stranger@example.com" });
  expect(mails).toHaveLength(0);
  await post("admin", { action: "login", email: ADMIN });
  expect(mails).toHaveLength(1);
  const token = mails[0].match(/#entrar=([\w-]+)/)![1];
  const first = await post("admin", { action: "enter", token });
  expect(first.status).toBe(200);
  expect(first.cookie).toContain("HttpOnly");
  expect((await post("admin", { action: "enter", token })).status).toBe(401);
  cookie = first.cookie!.split(";")[0];
  expect((await list()).status).toBe(200);
});

test("bad requests are refused", async () => {
  for (const over of [
    { hours: 5 },
    { startHour: 9 },
    { startHour: 23, hours: 2 },
    { day: "2020-01-01" },
    { day: addDays(day, 400) },
    { email: "nope" },
    { name: "a\r\nBcc: x@example.com" },
  ])
    expect((await post("public", request(over))).status).toBe(400);
  // A bot that fills the hidden field is told everything went well.
  expect((await post("public", request({ website: "x" }))).data.url).toBe("");
  expect((await list()).data.bookings).toHaveLength(0);
});

let laura: { token: string };
let lauraId: string;

test("a request emails both sides and reserves nothing yet", async () => {
  mails.length = 0;
  const { status, data } = await post("public", request());
  expect(status).toBe(200);
  laura = data;
  expect(mails).toHaveLength(2);
  expect(mails.some((m) => m.includes(`To: ${ADMIN}`))).toBe(true);
  expect(mails.some((m) => m.includes(data.url))).toBe(true);
  expect(await busy()).toEqual([]);
  const b = await find("Laura");
  lauraId = b.id;
  expect(b).toMatchObject({ status: "new", priceCents: 5000 });
});

test("the private link needs its signature and shows no internal data", async () => {
  expect((await post("booking", { action: "view", token: `${lauraId}.x` })).status).toBe(404);
  const { data } = await post("booking", { action: "view", token: laura.token });
  expect(data.payment).toBeNull();
  expect(data).not.toHaveProperty("id");
  expect(data).not.toHaveProperty("email");
});

test("accepting holds the time and a second booking cannot take it", async () => {
  await post("public", request({ name: "Mikko", startHour: 19 }));
  const accepted = await post("admin", { action: "accept", id: lauraId, priceCents: 6000 });
  expect(accepted.data).toMatchObject({ ok: true, emailOk: true });
  expect(await busy()).toEqual([{ start: `${day}T18:00:00`, end: `${day}T20:00:00` }]);
  const clash = await post("admin", {
    action: "accept", id: (await find("Mikko")).id, priceCents: 6000, force: true,
  });
  expect(clash.status).toBe(409);
  expect(clash.data.detail).toContain("Laura");
  expect((await post("public", request({ startHour: 17 }))).status).toBe(409);
  const { data } = await post("booking", { action: "view", token: laura.token });
  expect(data.payment.iban).toBe("FI00 TEST");
  expect(google.inserted).toHaveLength(0);
});

test("the database itself refuses an overlap", async () => {
  const mikko = await find("Mikko");
  await expect(
    pg.query(
      `insert into studio_slots (booking_id, kind, starts_at, ends_at)
       select $1, 'booked', starts_at, ends_at from studio_slots limit 1`,
      [mikko.id],
    ),
  ).rejects.toThrow(/studio_slots_no_overlap/);
});

test("confirming writes to Google without personal data", async () => {
  mails.length = 0;
  const { data } = await post("admin", {
    action: "confirm", id: lauraId, priceCents: 6000, paid: true,
  });
  expect(data).toMatchObject({ googleOk: true, emailOk: true });
  expect(google.inserted).toHaveLength(1);
  expect(JSON.stringify(google.inserted)).not.toMatch(/laura/i);
  expect(mails[0]).toContain("studio-booking.ics");
  expect(await find("Laura")).toMatchObject({ status: "confirmed", paid: true });
});

test("a proposed time changes nothing until the customer accepts", async () => {
  const to = addDays(day, 1);
  const { data } = await post("admin", {
    action: "propose", id: lauraId, day: to, startHour: 12, hours: 2,
  });
  expect(data.ok).toBe(true);
  expect(await busy()).toHaveLength(2);
  expect((await find("Laura")).times.day).toBe(day);

  const accepted = await post("booking", { action: "accept_proposal", token: laura.token });
  expect(accepted.data).toMatchObject({ proposal: null, times: { day: to, startHour: 12 } });
  expect(await busy()).toEqual([{ start: `${to}T12:00:00`, end: `${to}T14:00:00` }]);
  expect(google.inserted).toHaveLength(2);
  expect(google.deleted).toHaveLength(1);
});

test("declining a proposal keeps the original time", async () => {
  const before = await busy();
  await post("admin", { action: "propose", id: lauraId, day, startHour: 10, hours: 2 });
  const { data } = await post("booking", { action: "decline_proposal", token: laura.token });
  expect(data.proposal).toBeNull();
  expect(await busy()).toEqual(before);
});

test("the club's own calendar warns, and the owner may go ahead", async () => {
  const wednesday = addDays(day, 2);
  const stamp = wednesday.replace(/-/g, "");
  feed = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:a\r\nDTSTART:${stamp}T080000Z\r\nDTEND:${stamp}T160000Z\r\nSUMMARY:Class\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
  const move = { action: "propose", id: lauraId, day: wednesday, startHour: 12, hours: 2 };
  expect((await post("admin", move)).data.error).toBe("calendar_clash");
  expect((await post("admin", { ...move, force: true })).status).toBe(200);
  await post("admin", { action: "withdraw", id: lauraId });
  feedWorks = false;
  expect((await post("admin", move)).data.error).toBe("calendar_unreadable");
  feedWorks = true;
});

test("a weekly booking agreed by email takes every week", async () => {
  const friday = addDays(day, 4);
  const add = {
    action: "add", name: "Anna", email: "", phone: "", activity: "Weekly class",
    people: 8, lang: "fi", day: friday, startHour: 14, hours: 2, repeat: "week",
    until: addDays(friday, 21), priceCents: 24000, paid: false,
  };
  expect((await post("admin", { ...add, until: friday })).status).toBe(400);
  expect((await post("admin", add)).data.ok).toBe(true);
  expect((await busy()).some((b) => b.start === `${friday}T14:00:00`)).toBe(true);
  expect(google.inserted).toHaveLength(6);
  const overlap = await post("admin", { ...add, name: "Other", repeat: "once", until: null, day: addDays(friday, 14) });
  expect(overlap.status).toBe(409);
  // The failed booking must not stay behind.
  expect(await find("Other")).toBeUndefined();
});

test("an expired hold frees the time for someone else", async () => {
  const mikko = await find("Mikko");
  await post("admin", { action: "accept", id: mikko.id, priceCents: 6000 });
  await pg.query(`update studio_bookings set hold_until = now() - interval '1 minute' where id = $1`, [mikko.id]);
  expect((await find("Mikko")).holdExpired).toBe(true);
  expect((await busy()).some((b) => b.start === `${day}T19:00:00`)).toBe(false);
  await post("public", request({ name: "Emma", startHour: 19 }));
  expect((await post("admin", { action: "accept", id: (await find("Emma")).id, priceCents: 6000 })).status).toBe(200);
  // Mikko's late payment cannot push Emma out.
  expect((await post("admin", { action: "confirm", id: mikko.id, priceCents: 6000, paid: true })).status).toBe(409);
});

test("cancelling frees the time and removes it from Google", async () => {
  const deleted = google.deleted.length;
  const { data } = await post("booking", { action: "cancel", token: laura.token });
  expect(data.status).toBe("cancelled");
  expect(google.deleted.length).toBe(deleted + 1);
  expect((await post("booking", { action: "cancel", token: laura.token })).status).toBe(409);
});

test("one visitor cannot flood the form", async () => {
  const from = { "x-forwarded-for": "10.9.9.9" };
  const statuses: number[] = [];
  for (let i = 0; i < 6; i++)
    statuses.push((await post("public", request({ startHour: 10 }), from)).status);
  expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
});

test("the site keeps the old form while the system is switched off", async () => {
  process.env.STUDIO_BOOKING_ENABLED = "";
  const status = await api.public.GET(new Request("http://localhost/api/studio/public?action=status"));
  expect(await status.json()).toEqual({ online: false });
  expect((await post("public", request())).status).toBe(503);
  expect((await list()).status).toBe(200);
  process.env.STUDIO_BOOKING_ENABLED = "true";
});
