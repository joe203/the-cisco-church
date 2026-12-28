"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AREAS, type Area } from "@/lib/private/areas";

/** Sign-in for a private area: one shared password, checked on the server. */
export function AreaGate({ area }: { area: Area }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function enter(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api${AREAS[area].path}/enter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(body?.error ?? "That didn’t work. Please try again.");
    } catch {
      setError("That didn’t work. Check your connection and try again.");
    }
    setBusy(false);
  }

  return (
    <div className="flex flex-1 items-start bg-deepsea sm:items-center">
      <div className="mx-auto w-full max-w-xl px-5 py-12 sm:px-8 lg:py-20">
        <h1 className="font-display text-display font-extrabold tracking-[-0.03em] text-white">{AREAS[area].heading}</h1>
        <p className="mt-4 text-[1.25rem] leading-[1.6] text-white/90">Enter the password Joe gave you.</p>

        <form className="mt-8" onSubmit={enter}>
          <label htmlFor="area-password" className="text-[1.15rem] font-bold text-white">
            Password
          </label>
          <input
            id="area-password"
            name="password"
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "area-error" : undefined}
            className="mt-2 w-full rounded-xl border-2 border-transparent bg-white px-4 py-3.5 text-[1.25rem] text-ink focus-visible:border-marigold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold/40"
          />
          <label className="mt-3 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-[1.1rem] text-white">
            <input
              type="checkbox"
              checked={show}
              onChange={(e) => setShow(e.target.checked)}
              className="size-5 accent-marigold focus-visible:outline-marigold"
            />
            Show password
          </label>
          {error && (
            <p
              id="area-error"
              role="alert"
              className="mt-3 rounded-xl bg-white px-4 py-3 text-[1.1rem] font-semibold text-clay"
            >
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className="btn-coral mt-5 text-[1.15rem] disabled:opacity-60">
            {busy ? "One moment…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
