import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { adminEmails, bookingSecret } from "./config.js";
import { HttpError } from "./http.js";

const sign = (purpose: string, value: string) =>
  createHmac("sha256", bookingSecret())
    .update(`${purpose}:${value}`)
    .digest("base64url");

const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export const sha256 = (value: string) =>
  createHash("sha256").update(value).digest("hex");

export const hashIp = (ip: string) => sign("ip", ip).slice(0, 22);

/** Private link of a customer: works like a key to that one booking. */
export const bookingToken = (id: string) => `${id}.${sign("booking", id)}`;

export const readBookingToken = (token: unknown): string => {
  const [id = "", mac = ""] = typeof token === "string" ? token.split(".") : [];
  if (!/^[0-9a-f-]{36}$/.test(id) || !same(mac, sign("booking", id)))
    throw new HttpError(404, "not_found");
  return id;
};

export const newLoginToken = () => randomBytes(32).toString("base64url");

const COOKIE = "tch_studio";
const SESSION_DAYS = 30;

export const sessionCookie = (email: string) => {
  const value = `${Date.now() + SESSION_DAYS * 86_400_000}.${Buffer.from(email).toString("base64url")}`;
  return `${COOKIE}=${value}.${sign("session", value)}; Path=/api/studio; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_DAYS * 86_400}`;
};

export const clearCookie = `${COOKIE}=; Path=/api/studio; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

/** Throws unless the request comes from a signed-in owner. */
export const requireAdmin = (request: Request) => {
  const cookie = request.headers
    .get("cookie")
    ?.split(/;\s*/)
    .find((c) => c.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  const [expires = "", email = "", mac = ""] = cookie?.split(".") ?? [];
  if (
    !same(mac, sign("session", `${expires}.${email}`)) ||
    !(Number(expires) > Date.now()) ||
    !adminEmails().includes(Buffer.from(email, "base64url").toString())
  )
    throw new HttpError(401, "signed_out");
};
