import { z } from "zod";
import { FREE_CANCEL_HOURS, occurrences } from "../../src/lib/studioBooking.js";
import {
  addMessage,
  autoText,
  findBooking,
  forClient,
  forMail,
  lockBooking,
  messagesOf,
  releaseSlots,
  reserveSlots,
  syncGoogle,
  timesOf,
  type Released,
  type Row,
} from "../_studio/bookings.js";
import { isReady } from "../_studio/config.js";
import { db } from "../_studio/db.js";
import { HttpError, handle, json, readBody } from "../_studio/http.js";
import { mailClient, mailClub } from "../_studio/mail.js";
import { readBookingToken } from "../_studio/tokens.js";

/** What a customer can see and do with the private link of a booking. */
const actionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("view") }),
  z.object({
    action: z.literal("message"),
    body: z.string().trim().min(1).max(2000),
  }),
  z.object({ action: z.literal("cancel") }),
  z.object({ action: z.literal("accept_proposal") }),
  z.object({ action: z.literal("decline_proposal") }),
]);

const view = async (id: string) =>
  json(forClient(await findBooking(id), (await messagesOf([id])).get(id) ?? []));

const isOpen = (r: Row) => !["rejected", "cancelled"].includes(r.status);

export const POST = (request: Request) =>
  handle(async () => {
    if (!isReady()) throw new HttpError(503, "offline");
    const body = await readBody(request);
    const id = readBookingToken((body as { token?: unknown } | null)?.token);
    const parsed = actionSchema.safeParse(body);
    if (!parsed.success) throw new HttpError(400, "invalid");
    const input = parsed.data;
    if (input.action === "view") return view(id);

    const sql = await db();
    if (input.action === "message") {
      const row = await sql.begin(async (tx) => {
        const r = await lockBooking(tx, id);
        const [{ count }] = await tx<{ count: number }[]>`
          select count(*)::int as count from studio_messages
          where booking_id = ${id} and author = 'client'
            and created_at > now() - interval '1 hour'`;
        if (count >= 20) throw new HttpError(429, "too_many");
        await addMessage(tx, id, "client", input.body);
        return r;
      });
      await mailClub("message", forMail(row), input.body);
      return view(id);
    }

    if (input.action === "cancel") {
      const { row, released, late } = await sql.begin(async (tx) => {
        const r = await lockBooking(tx, id);
        const first = occurrences(timesOf(r))[0].start.getTime();
        // A finished or weekly rental is not something to undo with one tap.
        if (!isOpen(r) || r.repeat !== "once" || first <= Date.now())
          throw new HttpError(409, "changed");
        const released: Released = await releaseSlots(tx, id);
        await tx`
          update studio_bookings set status = 'cancelled', hold_until = null,
            proposal = null, updated_at = now() where id = ${id}`;
        return {
          row: r,
          released,
          late: first - Date.now() < FREE_CANCEL_HOURS * 3_600_000,
        };
      });
      await syncGoogle(id, released);
      const mail = forMail(row);
      const note = [
        late && "Canceló con menos de 24 horas: según tus condiciones se cobra completo.",
        row.paid_at && !late && "Ya había pagado: hay que devolverle el dinero.",
      ]
        .filter(Boolean)
        .join(" ");
      await Promise.all([
        mailClient("cancelled", mail),
        mailClub("cancelled", mail, note || undefined),
      ]);
      return view(id);
    }

    const accept = input.action === "accept_proposal";
    const { row, released } = await sql.begin(async (tx) => {
      const r = await lockBooking(tx, id);
      if (!isOpen(r) || !r.proposal) throw new HttpError(409, "changed");
      const to = r.proposal;
      const released: Released = await releaseSlots(tx, id, "proposed");
      if (accept) {
        const holdsTime = ["awaiting_payment", "confirmed"].includes(r.status);
        if (holdsTime) {
          try {
            released.push(...(await reserveSlots(tx, id, "booked", to)));
          } catch (error) {
            // Who took the time is not for this customer to know.
            if (error instanceof HttpError)
              throw new HttpError(error.status, error.code);
            throw error;
          }
        }
        await tx`
          update studio_bookings set day = ${to.day}, start_hour = ${to.startHour},
            hours = ${to.hours} where id = ${id}`;
      }
      const [updated] = await tx<Row[]>`
        update studio_bookings set proposal = null, updated_at = now(),
          status = case when status = 'new' then 'talking' else status end
        where id = ${id} returning *`;
      await addMessage(
        tx,
        id,
        "client",
        accept ? autoText.proposalAccepted(r) : autoText.proposalDeclined(r),
      );
      return { row: updated, released };
    });
    await syncGoogle(id, released);
    const mail = forMail(row);
    await Promise.all([
      mailClub(accept ? "proposal_accepted" : "proposal_declined", mail),
      ...(accept && row.status === "confirmed" ? [mailClient("moved", mail)] : []),
    ]);
    return view(id);
  });
