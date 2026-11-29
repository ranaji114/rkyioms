"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { primaryNav } from "@/lib/nav";
import { cn, formatPhone, telHref } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";
import { Logo } from "./logo";

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href?: string) =>
    href === "/" ? pathname === "/" : Boolean(href && pathname.startsWith(href));

  const admission = settings.admission;

  return (
    <>
      <div className="bg-[linear-gradient(110deg,#0c3d4a_0%,#087d79_58%,#149fba_100%)] text-paper">
        <div className="container-page flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[0.7rem] tracking-wide">
          <p className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-gold-soft opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-soft" />
            </span>
            {admission.enabled ? (
              <span>
                <span className="font-semibold uppercase tracking-[0.14em] text-gold-soft">
                  Admissions {admission.session}
                </span>
                <span className="ml-2 hidden text-paper/75 sm:inline">{admission.headline}</span>
              </span>
            ) : (
              <span className="text-paper/75">
                D.Pharm · Affiliated to BTE Uttar Pradesh · AICTE approved
              </span>
            )}
          </p>
          <div className="flex items-center gap-5 text-paper/75">
            <a
              href={telHref(settings.phones[0] ?? "")}
              className="flex items-center gap-1.5 transition hover:text-paper"
            >
              <Phone className="h-3 w-3" aria-hidden />
              {formatPhone(settings.phones[0] ?? "")}
            </a>
            {admission.enabled ? (
              <Link
                href="/admissions#enquiry"
                className="hidden items-center gap-1 font-semibold uppercase tracking-[0.14em] text-gold-soft transition hover:text-paper sm:flex"
              >
                Apply now <ArrowUpRight className="h-3 w-3" aria-hidden />
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 shadow-[0_10px_25px_-24px_rgba(16,42,67,0.8)] backdrop-blur">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <Logo shortName={settings.shortName} name={settings.name} />

          <div ref={navRef} className="hidden items-center gap-1 lg:flex">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-1">
                {primaryNav.map((item) => {
                  const active = isActive(item.href) || Boolean(item.children?.some((c) => isActive(c.href)));
                  if (!item.children) {
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href ?? "/"}
                          className={cn(
                            "relative block px-3 py-2 text-[0.825rem] font-medium transition-colors",
                            active ? "text-forest" : "text-ink/75 hover:text-forest",
                          )}
                        >
                          {item.label}
                          {active ? (
                            <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gold" />
                          ) : null}
                        </Link>
                      </li>
                    );
                  }
                  const isOpen = openMenu === item.label;
                  return (
                    <li
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenMenu(item.label)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        onClick={() => setOpenMenu(isOpen ? null : item.label)}
                        className={cn(
                          "flex items-center gap-1 px-3 py-2 text-[0.825rem] font-medium transition-colors",
                          active || isOpen ? "text-forest" : "text-ink/75 hover:text-forest",
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn("h-3.5 w-3.5 transition-transform", isOpen ? "rotate-180" : "")}
                          aria-hidden
                        />
                      </button>
                      {isOpen ? (
                        <div className="absolute left-0 top-full w-[21rem] border border-line bg-paper p-2 shadow-lift">
                          <ul>
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className="group block px-3 py-2.5 transition-colors hover:bg-cream"
                                >
                                  <span className="flex items-center justify-between gap-3 text-[0.85rem] font-medium text-ink">
                                    {child.label}
                                    <ArrowUpRight
                                      className="h-3.5 w-3.5 text-line-dark transition group-hover:text-gold"
                                      aria-hidden
                                    />
                                  </span>
                                  {child.description ? (
                                    <span className="mt-0.5 block text-[0.72rem] leading-snug text-moss">
                                      {child.description}
                                    </span>
                                  ) : null}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Link
              href="/admissions#enquiry"
              className="ml-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-paper shadow-[0_10px_20px_-14px_rgba(8,125,121,0.8)] transition-all hover:-translate-y-0.5 hover:bg-forest-deep"
            >
              Admission enquiry
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[linear-gradient(145deg,#fbfdff_0%,#edfdfb_100%)] lg:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
            <Logo shortName={settings.shortName} name={settings.name} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="px-5 pb-10 pt-4">
            <ul className="divide-y divide-line">
              {primaryNav.map((item) => (
                <li key={item.label} className="py-3">
                  {item.children ? (
                    <div>
                      <p className="py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-moss">
                        {item.label}
                      </p>
                      <ul className="mt-1 space-y-1 pl-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block py-2 text-[0.95rem] text-ink transition hover:text-forest"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={item.href ?? "/"}
                      className={cn(
                        "block py-2 text-base font-medium",
                        isActive(item.href) ? "text-forest" : "text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <Link
              href="/admissions#enquiry"
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper shadow-[0_10px_20px_-14px_rgba(8,125,121,0.8)]"
            >
              Admission enquiry <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>

            <div className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-moss">
              <a href={telHref(settings.phones[0] ?? "")} className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" aria-hidden />
                {formatPhone(settings.phones[0] ?? "")}
              </a>
              <p className="text-xs leading-relaxed">
                {settings.address.line1}, {settings.address.line2}, {settings.address.district},{" "}
                {settings.address.state} – {settings.address.pincode}
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
