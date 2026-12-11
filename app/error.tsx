"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="shell flex min-h-screen flex-col justify-center py-20">
      <p className="label text-clay">Something broke</p>
      <h1 className="mt-3 text-display">That did not load.</h1>
      <p className="mt-4 max-w-[40ch] text-muted">
        The page hit an error. Try again — if it keeps happening, message the studio and we will sort
        it out.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={reset} className="btn btn-solid">
          Try again
        </button>
        <Link href="/" className="btn btn-line">
          Back home
        </Link>
      </div>
    </main>
  );
}
