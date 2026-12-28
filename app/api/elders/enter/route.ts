import { NextResponse } from "next/server";
import {
  ELDERS_COOKIE,
  eldersConfigured,
  eldersCookieOptions,
  isLockedOut,
  makeEldersToken,
  passwordMatches,
  recordWrongTry,
} from "@/lib/elders/access";
import { readJson } from "@/lib/staff-api";

/** POST { password }: the elders' shared password opens /elders. */
export async function POST(request: Request) {
  if (!eldersConfigured()) {
    return NextResponse.json({ error: "Sign-in is turned off right now. Please let Joe know." }, { status: 503 });
  }
  if (isLockedOut(request)) {
    return NextResponse.json({ error: "Too many tries. Wait ten minutes, then try again." }, { status: 429 });
  }
  const body = await readJson<{ password?: unknown }>(request);
  const password = typeof body?.password === "string" ? body.password.slice(0, 200) : "";
  const token = passwordMatches(password) ? makeEldersToken() : null;
  if (!token) {
    recordWrongTry(request);
    return NextResponse.json({ error: "That password isn’t right. Check it and try again." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ELDERS_COOKIE, token, eldersCookieOptions());
  return res;
}
