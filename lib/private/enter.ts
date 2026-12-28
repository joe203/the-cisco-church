import { NextResponse } from "next/server";
import { readJson } from "@/lib/staff-api";
import {
  cookieName,
  cookieOptions,
  isConfigured,
  isLockedOut,
  makeToken,
  passwordMatches,
  recordWrongTry,
} from "./access";
import type { Area } from "./areas";

/** Handles POST { password } for one area. */
export const enterHandler = (area: Area) => async (request: Request) => {
  if (!isConfigured(area)) {
    return NextResponse.json({ error: "Sign-in is turned off right now. Please let Joe know." }, { status: 503 });
  }
  if (isLockedOut(area, request)) {
    return NextResponse.json({ error: "Too many tries. Wait ten minutes, then try again." }, { status: 429 });
  }
  const body = await readJson<{ password?: unknown }>(request);
  const password = typeof body?.password === "string" ? body.password.slice(0, 200) : "";
  const token = passwordMatches(area, password) ? makeToken(area) : null;
  if (!token) {
    recordWrongTry(area, request);
    return NextResponse.json({ error: "That password isn’t right. Check it and try again." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(cookieName(area), token, cookieOptions());
  return res;
};
