"use client";

import { useState } from "react";
import { brand, whatsappLink } from "@/lib/brand";

type State = { kind: "idle" } | { kind: "busy" } | { kind: "saved" } | { kind: "handoff" } | { kind: "error"; message: string };

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({ kind: "busy" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setState({ kind: "saved" });
        setEmail("");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 503) {
        setState({ kind: "handoff" });
        return;
      }
      setState({ kind: "error", message: body.error ?? "That did not save. Try again." });
    } catch {
      setState({ kind: "error", message: "No connection. Try again, or message us on WhatsApp." });
    }
  }

  return (
    <form className="mt-8" onSubmit={submit}>
      <label htmlFor="newsletter-email" className="label text-muted">
        New pieces, first
      </label>
      <div className="mt-2 flex items-end gap-3 border-b border-line focus-within:border-ink">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state.kind !== "idle") setState({ kind: "idle" });
          }}
          placeholder="you@email.com"
          className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted/70"
        />
        <button
          type="submit"
          disabled={state.kind === "busy"}
          className="label shrink-0 pb-2 text-ink transition-colors hover:text-clay disabled:opacity-50"
        >
          {state.kind === "busy" ? "Saving…" : "Join"}
        </button>
      </div>
      <p className="mt-2 min-h-5 text-sm text-muted" role="status" aria-live="polite">
        {state.kind === "saved" ? "You are on the list. One message per drop, nothing else." : null}
        {state.kind === "error" ? <span className="text-clay-deep">{state.message}</span> : null}
        {state.kind === "handoff" ? (
          <span className="text-clay-deep">
            We cannot store that automatically here.{" "}
            <a
              href={whatsappLink(`Hello ${brand.name}, please add ${email} to the new pieces list.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              Send it on WhatsApp
            </a>{" "}
            and we will add you.
          </span>
        ) : null}
      </p>
    </form>
  );
}
