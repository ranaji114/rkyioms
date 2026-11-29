import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-screen flex-col bg-paper">
      <div className="container-page flex flex-1 flex-col justify-center py-24">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-4 max-w-2xl text-[2.2rem] leading-[1.1] text-ink sm:text-[3rem]">
          This page is not on the campus map.
        </h1>
        <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-moss">
          The page you were looking for may have moved or been removed. Notices, courses and admission
          information are all available from the links below.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:bg-forest-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
          </Link>
          <Link
            href="/notices"
            className="inline-flex items-center border border-forest/20 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:bg-cream"
          >
            Latest notices
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center border border-forest/20 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:bg-cream"
          >
            Contact the office
          </Link>
        </div>
      </div>
    </main>
  );
}
