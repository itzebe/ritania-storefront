"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand } from "@/lib/brand";

export function AdminLogin({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Could not sign in.");
      setBusy(false);
      return;
    }
    window.location.reload();
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-between px-[clamp(1.25rem,6vw,5rem)] py-10">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-[1.75rem] leading-none">{brand.name}</span>
          <span className="label text-[0.5625rem] text-muted">{brand.byline}</span>
        </Link>

        <div className="w-full max-w-sm py-12">
          <p className="label text-muted">Staff only</p>
          <h1 className="mt-3 text-3xl">Product manager</h1>
          <p className="mt-3 text-sm text-muted">
            Add a piece, change a price, mark stock, and read paid orders. Changes publish to the
            live shop within a minute.
          </p>

          {!configured ? (
            <div className="mt-7 border-l-2 border-clay bg-clay/5 px-4 py-3 text-sm text-clay-deep">
              No <code className="font-mono">ADMIN_PASSWORD</code> is set on this deployment. Add it
              in Vercel → Settings → Environment Variables, then redeploy.
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 space-y-4">
              <label className="block">
                <span className="label text-muted">Password</span>
                <input
                  type="password"
                  className="field"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  autoFocus
                  required
                />
              </label>
              <p role="alert" aria-live="polite" className="min-h-5 text-sm text-clay-deep">
                {error}
              </p>
              <button type="submit" disabled={busy} className="btn btn-solid w-full">
                {busy ? "Signing in…" : "Sign in"}
              </button>
            </form>
          )}
        </div>

        <p className="label text-[0.625rem] text-muted">
          {[brand.address.street, brand.address.locality, brand.hours].filter(Boolean).join(" · ") ||
            brand.nameFull}
        </p>
      </div>

      <div className="relative hidden border-l border-line lg:block">
        <Image
          src="/uploads/studio-shop.jpg"
          alt="Finished garments on the rail in the studio"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-10">
          <p className="font-display text-2xl text-paper">The rail, as it stands today.</p>
        </div>
      </div>
    </div>
  );
}
