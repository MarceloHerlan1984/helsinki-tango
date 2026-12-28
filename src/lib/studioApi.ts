import { useEffect, useState } from "react";

export class ApiError extends Error {
  constructor(
    public code: string,
    public detail?: string,
  ) {
    super(code);
  }
}

const parse = async <T,>(response: Response): Promise<T> => {
  let data: T & { error?: string; detail?: string };
  try {
    data = await response.json();
  } catch {
    throw new ApiError("server");
  }
  if (!response.ok) throw new ApiError(data?.error ?? "server", data?.detail);
  return data;
};

export const studioGet = async <T,>(path: string) =>
  parse<T>(await fetch(`/api/studio/${path}`));

export const studioPost = async <T,>(path: string, body: unknown) =>
  parse<T>(
    await fetch(`/api/studio/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

let status: Promise<boolean> | null = null;

/**
 * Is online booking switched on? False until the server says yes, so the
 * rental pages (and their prerendered HTML) keep the Tally form otherwise.
 */
export const useStudioOnline = () => {
  const [online, setOnline] = useState(false);
  useEffect(() => {
    let active = true;
    status ??= studioGet<{ online: boolean }>("public?action=status").then(
      (s) => s.online === true,
      () => false,
    );
    status.then((value) => active && setOnline(value));
    return () => {
      active = false;
    };
  }, []);
  return online;
};
