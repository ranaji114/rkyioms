"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Building2,
  ClipboardList,
  FileText,
  GraduationCap,
  Home,
  Images,
  Inbox,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Phone,
  Quote,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const groups = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Website content",
    items: [
      { href: "/admin/homepage", label: "Homepage", icon: Home },
      { href: "/admin/institute", label: "Institute details", icon: Building2 },
      { href: "/admin/contact", label: "Contact information", icon: Phone },
      { href: "/admin/admissions", label: "Admissions page", icon: ClipboardList },
      { href: "/admin/management", label: "Management", icon: Users },
    ],
  },
  {
    label: "Academics",
    items: [
      { href: "/admin/courses", label: "Courses", icon: BookOpen },
      { href: "/admin/faculty", label: "Faculty", icon: GraduationCap },
      { href: "/admin/fees", label: "Fee structure", icon: IndianRupee },
      { href: "/admin/documents", label: "Documents & PDFs", icon: FileText },
      { href: "/admin/notices", label: "Notices", icon: Megaphone },
      { href: "/admin/gallery", label: "Photo gallery", icon: Images },
      { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
    ],
  },
  {
    label: "Admissions desk",
    items: [{ href: "/admin/enquiries", label: "Enquiries", icon: Inbox }],
  },
];

export function AdminNav({ email, newEnquiries }: { email: string; newEnquiries: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  async function signOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      window.location.href = "/admin/login";
    } catch {
      setSigningOut(false);
    }
  }

  const nav = (
    <div className="flex h-full flex-col">
      <div className="border-b border-paper/10 px-5 py-5">
        <Link href="/admin" className="flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center border border-paper/25 font-serif text-paper">
            R
            <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-gold" />
          </span>
          <span>
            <span className="block text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-paper">
              RKYIOMS
            </span>
            <span className="mt-0.5 block text-[0.58rem] uppercase tracking-[0.14em] text-paper/50">
              Admin dashboard
            </span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Admin sections">
        {groups.map((group) => (
          <div key={group.label} className="mb-5">
            <p className="px-2 pb-2 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-paper/40">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 px-2.5 py-2 text-[0.8rem] transition-colors",
                        active
                          ? "bg-paper/10 text-paper"
                          : "text-paper/65 hover:bg-paper/5 hover:text-paper",
                      )}
                    >
                      <item.icon
                        className={cn("h-4 w-4 shrink-0", active ? "text-gold-soft" : "text-paper/40")}
                        aria-hidden
                      />
                      <span className="flex-1">{item.label}</span>
                      {item.href === "/admin/enquiries" && newEnquiries > 0 ? (
                        <span className="rounded-full bg-gold px-1.5 py-0.5 text-[0.6rem] font-semibold text-forest-deep">
                          {newEnquiries}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-paper/10 p-4">
        <p className="truncate text-[0.7rem] text-paper/50">{email}</p>
        <div className="mt-3 flex flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-gold-soft hover:text-paper"
          >
            View website ↗
          </Link>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-paper/60 transition hover:text-paper disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden /> {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-forest-deep lg:block">{nav}</aside>

      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper px-5 py-3 lg:hidden">
        <Link href="/admin" className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink">
          RKYIOMS Admin
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-9 w-9 items-center justify-center border border-line text-ink"
          aria-label="Open admin menu"
          aria-expanded={open}
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <div className="absolute inset-0 bg-forest-deep">{nav}</div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-paper/25 text-paper"
            aria-label="Close admin menu"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
      ) : null}
    </>
  );
}
