import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  publicHref,
  publicLabel,
  aside,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  publicHref?: string;
  publicLabel?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 text-[1.6rem] leading-tight text-ink sm:text-[1.9rem]">{title}</h1>
        {description ? (
          <p className="mt-2 text-[0.85rem] leading-relaxed text-moss">{description}</p>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {aside}
        {publicHref ? (
          <Link
            href={publicHref}
            target="_blank"
            className="inline-flex items-center gap-1.5 border border-forest/20 bg-white px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-forest transition hover:bg-cream"
          >
            {publicLabel ?? "View page"} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
