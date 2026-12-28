import { siteUrl } from "./config.js";

export class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
    public detail?: string,
  ) {
    super(code);
  }
}

export const json = (
  body: unknown,
  status = 200,
  headers: Record<string, string> = {},
) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });

/** Runs a handler and turns errors into JSON without leaking details. */
export const handle = async (run: () => Promise<Response>) => {
  try {
    return await run();
  } catch (error) {
    if (error instanceof HttpError)
      return json({ error: error.code, detail: error.detail }, error.status);
    console.error("studio booking failed", error);
    return json({ error: "server" }, 500);
  }
};

/** Body of a same-site JSON POST. Other sites cannot send this content type. */
export const readBody = async (request: Request): Promise<unknown> => {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    throw new HttpError(415, "invalid");
  const origin = request.headers.get("origin");
  if (
    origin &&
    origin !== new URL(request.url).origin &&
    origin !== new URL(siteUrl()).origin
  )
    throw new HttpError(403, "invalid");
  const text = await request.text();
  if (text.length > 20_000) throw new HttpError(413, "invalid");
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, "invalid");
  }
};
