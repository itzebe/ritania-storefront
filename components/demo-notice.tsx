"use client";

import { useSyncExternalStore } from "react";
import { demoMode } from "@/lib/brand";

const KEY = "asa.demo.dismissed";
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
 * placeholder photography or prices for a real offer.
 */
export function DemoNotice() {
  const hidden = useSyncExternalStore(subscribe, getSnapshot, () => false);
  if (!demoMode || hidden) return null;

  return (
    <div className="border-b border-line bg-paper-3/70">
      <div className="shell flex items-center justify-between gap-3 py-1.5">
        <p className="label truncate text-[0.625rem] text-ink-2">
          <span className="text-clay">Demo</span>
          <span className="sm:hidden"> · sample pieces</span>
          <span className="hidden sm:inline"> · sample pieces &amp; placeholder photography</span>
          <a href="/admin" className="ml-2 hidden underline underline-offset-2 hover:text-clay sm:inline">
            add your own
          </a>
        </p>
        <button
          onClick={dismiss}
          className="label shrink-0 text-[0.625rem] text-muted hover:text-ink"
          aria-label="Dismiss demo notice"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
