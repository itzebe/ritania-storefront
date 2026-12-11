import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-screen flex-col justify-center py-20">
      <p className="label text-clay">404</p>
      <h1 className="mt-3 text-display">This page has sold out.</h1>
      <p className="mt-4 max-w-[40ch] text-muted">
        The link may be old, or the piece may have been removed. The collection is the best place to
        start again.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-solid">
          Shop the collection
        </Link>
        <Link href="/" className="btn btn-line">
          Back home
        </Link>
      </div>
    </main>
  );
}
