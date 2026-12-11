"use client";

import { useSyncExternalStore } from "react";
import { demoMode } from "@/lib/brand";

const KEY = "ritania.demo.dismissed";
let dismissed = false;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    dismissed = sessionStorage.getItem(KEY) === "1";
  } catch {
    dismissed = false;
  }
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  load();
  return dismissed;
}

function dismiss() {
  dismissed = true;
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* private mode: the notice simply returns next visit */
  }
  for (const listener of listeners) listener();
}

/**
 * Shown while the catalogue still holds sample pieces, so nobody mistakes
 * placeholder prices for a real offer.
 */
export function DemoNotice() {
  const hidden = useSyncExternalStore(subscribe, getSnapshot, () => false);
  if (!demoMode || hidden) return null;

  return (
    <div className="border-b border-line bg-paper-2">
      <div className="shell flex items-center justify-between gap-4 py-1.5">
        <p className="truncate text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
          Sample catalogue — pieces and prices are placeholders
          <a href="/admin" className="ml-2 text-ink underline underline-offset-2 hover:text-clay">
            add your own
          </a>
        </p>
        <button
          onClick={dismiss}
          className="shrink-0 text-[0.5625rem] uppercase tracking-[0.18em] text-muted hover:text-ink"
          aria-label="Dismiss notice"
        >
          Close
        </button>
      </div>
    </div>
  );
}
