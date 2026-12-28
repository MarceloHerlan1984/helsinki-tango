import { createSign } from "node:crypto";
import { CALENDARS } from "../calendar.js";
import { googleAccount, siteUrl } from "./config.js";

/**
 * Writes confirmed rentals to the public "Sala Tango Club - ocupada"
 * calendar. That calendar can be read by anyone, so an entry never holds the
 * customer's name or contact details, only the booking code.
 */
const API = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDARS.studio.id)}/events`;

/** Our own entries are skipped when the calendar is read: the database knows. */
export const GOOGLE_ID_PREFIX = "tchstudio";
const eventId = (slotId: string) =>
  GOOGLE_ID_PREFIX + slotId.replace(/-/g, "");

const base64 = (value: unknown) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");

let cached: { token: string; expires: number } | null = null;

const accessToken = async (account: { email: string; key: string }) => {
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${base64({ alg: "RS256", typ: "JWT" })}.${base64({
    iss: account.email,
    scope: "https://www.googleapis.com/auth/calendar.events",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256")
    .update(unsigned)
    .sign(account.key, "base64url");
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }).toString(),
  });
  if (!response.ok) throw new Error(`Google sign-in ${response.status}`);
  const data = (await response.json()) as { access_token: string };
  cached = { token: data.access_token, expires: (now + 3500) * 1000 };
  return cached.token;
};

export type GoogleSlot = { id: string; startsAt: Date; endsAt: Date };

export const addToGoogle = async (slot: GoogleSlot, code: string) => {
  const account = googleAccount();
  if (!account) return;
  const body = JSON.stringify({
    id: eventId(slot.id),
    status: "confirmed",
    summary: `Booked (${code})`,
    description: `Studio rental ${code}. Details: ${siteUrl()}/panel`,
    start: { dateTime: slot.startsAt.toISOString(), timeZone: "Europe/Helsinki" },
    end: { dateTime: slot.endsAt.toISOString(), timeZone: "Europe/Helsinki" },
  });
  const headers = {
    Authorization: `Bearer ${await accessToken(account)}`,
    "Content-Type": "application/json",
  };
  const response = await fetch(API, { method: "POST", headers, body });
  // 409: an earlier try already created it.
  if (!response.ok && response.status !== 409)
    throw new Error(`Google Calendar insert ${response.status}`);
};

export const removeFromGoogle = async (slotId: string) => {
  const account = googleAccount();
  if (!account) return;
  const response = await fetch(`${API}/${eventId(slotId)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${await accessToken(account)}` },
  });
  if (!response.ok && ![404, 410].includes(response.status))
    throw new Error(`Google Calendar delete ${response.status}`);
};
