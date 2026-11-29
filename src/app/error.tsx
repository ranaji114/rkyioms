"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] unhandled error:", error.message);
  }, [error]);

  return (
    <main id="main-content" className="flex min-h-[70vh] items-center bg-paper">
      <div className="container-page py-20">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-4 max-w-2xl text-[2rem] leading-tight text-ink sm:text-[2.6rem]">
          We could not load this page.
        </h1>
        <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-moss">
          This is usually temporary. Try again, or contact the institute office if the problem continues.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:bg-forest-deep"
          >
            <RotateCw className="h-4 w-4" aria-hidden /> Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center border border-forest/20 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:bg-cream"
          >
            Back to home
          </Link>
        </div>
        <p className="mt-6 flex items-center gap-2 text-[0.72rem] text-moss">
          <AlertTriangle className="h-3.5 w-3.5 text-gold" aria-hidden />
          If this was an admission enquiry, please call the office on 9451774735.
        </p>
      </div>
    </main>
  );
}
