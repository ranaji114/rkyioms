import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumb,
  meta,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  breadcrumb: { label: string; href?: string }[];
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-[linear-gradient(118deg,#edfdfb_0%,#f5fbff_48%,#fff7e5_100%)]">
      <span className="color-orb -right-20 -top-24 h-64 w-64 bg-gold/20" aria-hidden />
      <span className="color-orb -bottom-28 left-[42%] h-56 w-56 bg-sky-strong/10" aria-hidden />
      <div className="container-page pb-12 pt-8 sm:pb-16 sm:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-moss">
            {breadcrumb.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                {index > 0 ? <ChevronRight className="h-3 w-3 text-line-dark" aria-hidden /> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition hover:text-forest">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink/70">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 text-[2rem] leading-[1.12] text-ink sm:text-[2.6rem] lg:text-[3rem]">
              {title}
            </h1>
            {intro ? (
              <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-[#44534d] sm:text-base">
                {intro}
              </p>
            ) : null}
          </div>
          {meta ? <div className="lg:text-right">{meta}</div> : null}
        </div>
        {children}
      </div>
    </header>
  );
}
