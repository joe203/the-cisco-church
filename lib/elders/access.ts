import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * The elders share one password (ELDERS_PASSWORD, server only). Signing in sets
 * a signed cookie whose key is derived from the password, so changing the
 * password signs everyone out.
 */
export const ELDERS_COOKIE = "cisco_elders";
const MAX_AGE = 60 * 60 * 24 * 90;

/** Phones capitalize and add spaces; neither should keep an elder out. */
const normalize = (input: string) => input.toLowerCase().replace(/\s+/g, "");

function key(): string | null {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const password = normalize(process.env.ELDERS_PASSWORD ?? "");
  if (!secret || !password) return null;
  return createHmac("sha256", secret).update(`cisco-elders-cookie:${password}`).digest("hex");
}

const hmac = (value: string, k: string) => createHmac("sha256", k).update(value).digest();

export const eldersConfigured = () => key() !== null;

export function passwordMatches(input: string): boolean {
  const k = key();
  if (!k) return false;
  // Hashing both sides gives equal lengths for the constant-time comparison.
  return timingSafeEqual(hmac(normalize(input), k), hmac(normalize(process.env.ELDERS_PASSWORD ?? ""), k));
}

export function makeEldersToken(): string | null {
  const k = key();
  if (!k) return null;
  const expires = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return `${expires}.${hmac(expires, k).toString("hex")}`;
}

export function eldersCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE,
  };
}

/** True when this request carries a valid, unexpired elders cookie. */
export async function isElder(): Promise<boolean> {
  const k = key();
  const token = (await cookies()).get(ELDERS_COOKIE)?.value;
  if (!k || !token) return false;
  const [expires, signature, ...rest] = token.split(".");
  if (!expires || !signature || rest.length) return false;
  const given = Buffer.from(signature, "hex");
  const expected = hmac(expires, k);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false;
  return Number(expires) > Date.now() / 1000;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_WRONG = 10;
const wrong = new Map<string, number[]>();

const addressOf = (request: Request) =>
  (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();

function recentWrong(address: string): number[] {
  const recent = (wrong.get(address) ?? []).filter((t) => Date.now() - t < WINDOW_MS);
  if (recent.length) wrong.set(address, recent);
  else wrong.delete(address);
  return recent;
}

/** Only wrong tries count, so several elders on the church wifi can all sign in. */
export const isLockedOut = (request: Request) => recentWrong(addressOf(request)).length >= MAX_WRONG;

export function recordWrongTry(request: Request) {
  const address = addressOf(request);
  wrong.set(address, [...recentWrong(address), Date.now()]);
}
