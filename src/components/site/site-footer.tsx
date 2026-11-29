import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks } from "@/lib/nav";
import { formatPhone, fullAddress, telHref } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";
import { Logo } from "./logo";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(122deg,#0c3d4a_0%,#075d67_58%,#0c7882_100%)] text-paper">
      <span className="color-orb -left-24 -top-32 h-72 w-72 bg-sky-strong/20" aria-hidden />
      <span className="color-orb -bottom-40 right-0 h-80 w-80 bg-gold/15" aria-hidden />
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(3,minmax(0,0.75fr))]">
          <div>
            <Logo
              shortName={settings.shortName}
              name={settings.name}
              tone="light"
              withSubtitle={false}
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
              {settings.name}, established {settings.established}, offers the two-year Diploma in
              Pharmacy at Khairaha, Motigarpur, Jaisinghpur, Sultanpur.
            </p>

            <div className="mt-6 space-y-3 text-sm text-paper/75">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden />
                <span>{fullAddress(settings.address)}</span>
              </p>
              <p className="flex flex-wrap gap-x-4 gap-y-1">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden />
                {settings.phones.map((phone) => (
                  <a key={phone} href={telHref(phone)} className="transition hover:text-paper">
                    {formatPhone(phone)}
                  </a>
                ))}
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden />
                <a href={`mailto:${settings.email}`} className="break-all transition hover:text-paper">
                  {settings.email}
                </a>
              </p>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.875rem] text-paper/75 transition hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/15 pt-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {settings.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>PCI code {settings.pciCode}</span>
            <span>BTE code {settings.bteCode}</span>
            <Link href="/privacy" className="transition hover:text-paper">
              Privacy policy
            </Link>
            <Link href="/admin" className="inline-flex items-center gap-1 transition hover:text-paper">
              Admin <ArrowUpRight className="h-3 w-3" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
