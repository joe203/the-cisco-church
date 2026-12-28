import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { Area } from "./areas";

/**
 * Each area has one shared password (server only). Signing in sets a signed
 * cookie whose key is derived from the area and its password, so one area's
 * cookie never opens another, and changing a password signs that area out.
 */
export const cookieName = (area: Area) => `cisco_${area}`;
const MAX_AGE = 60 * 60 * 24 * 90;

/** Phones capitalize and add spaces; neither should keep anyone out. */
const normalize = (input: string) => input.toLowerCase().replace(/\s+/g, "");

const passwordFor = (area: Area) =>
  normalize((area === "elders" ? process.env.ELDERS_PASSWORD : process.env.LEADERSHIP_PASSWORD) ?? "");

function key(area: Area): string | null {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const password = passwordFor(area);
  if (!secret || !password) return null;
  return createHmac("sha256", secret).update(`cisco-${area}-cookie:${password}`).digest("hex");
}

const hmac = (value: string, k: string) => createHmac("sha256", k).update(value).digest();

export const isConfigured = (area: Area) => key(area) !== null;

export function passwordMatches(area: Area, input: string): boolean {
  const k = key(area);
  if (!k) return false;
  // Hashing both sides gives equal lengths for the constant-time comparison.
  return timingSafeEqual(hmac(normalize(input), k), hmac(passwordFor(area), k));
}

export function makeToken(area: Area): string | null {
  const k = key(area);
  if (!k) return null;
  const expires = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return `${expires}.${hmac(expires, k).toString("hex")}`;
}

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE,
  };
}

/** True when this request carries a valid, unexpired cookie for this area. */
export async function isSignedIn(area: Area): Promise<boolean> {
  const k = key(area);
  const token = (await cookies()).get(cookieName(area))?.value;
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

const triesKey = (area: Area, request: Request) =>
  `${area}:${(request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim()}`;

function recentWrong(address: string): number[] {
  const recent = (wrong.get(address) ?? []).filter((t) => Date.now() - t < WINDOW_MS);
  if (recent.length) wrong.set(address, recent);
  else wrong.delete(address);
  return recent;
}

/** Only wrong tries count, so several people on the church wifi can all sign in. */
export const isLockedOut = (area: Area, request: Request) => recentWrong(triesKey(area, request)).length >= MAX_WRONG;

export function recordWrongTry(area: Area, request: Request) {
  const address = triesKey(area, request);
  wrong.set(address, [...recentWrong(address), Date.now()]);
}
