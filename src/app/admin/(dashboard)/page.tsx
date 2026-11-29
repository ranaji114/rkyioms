import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Database,
  Image as ImageIcon,
  Inbox,
  Megaphone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { getContent, listEnquiries } from "@/lib/content-store";
import { isSupabaseConfigured } from "@/lib/supabase";
import { formatDate } from "@/lib/utils";

const quickLinks = [
  { href: "/admin/homepage", label: "Edit homepage", body: "Hero, about, highlights and CTA" },
  { href: "/admin/notices", label: "Publish a notice", body: "Admission and academic circulars" },
  { href: "/admin/gallery", label: "Update gallery", body: "Upload campus photographs" },
  { href: "/admin/fees", label: "Change fees", body: "Published fee schedule" },
];

export default async function AdminDashboardPage() {
  const [session, content, enquiries] = await Promise.all([
    getAdminSession(),
    getContent(),
    listEnquiries(),
  ]);

  const newEnquiries = enquiries.filter((enquiry) => enquiry.status === "new");
  const recent = enquiries.slice(0, 5);

  const stats = [
    { label: "New enquiries", value: newEnquiries.length, href: "/admin/enquiries", icon: Inbox },
    { label: "Published notices", value: content.notices.length, href: "/admin/notices", icon: Megaphone },
    { label: "Gallery images", value: content.gallery.length, href: "/admin/gallery", icon: ImageIcon },
    { label: "Courses", value: content.courses.length, href: "/admin/courses", icon: BookOpen },
    { label: "Faculty profiles", value: content.faculty.length, href: "/admin/faculty", icon: Users },
  ];

  return (
    <div>
      <div className="flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold">Overview</p>
          <h1 className="mt-2 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">Dashboard</h1>
          <p className="mt-1.5 text-[0.85rem] text-moss">
            Signed in as <span className="text-ink">{session?.sub}</span>
          </p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="inline-flex w-fit items-center gap-1.5 border border-forest/20 bg-white px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-forest transition hover:bg-cream"
        >
          View website <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group border border-line bg-white p-4 transition hover:border-forest/30"
          >
            <stat.icon className="h-4 w-4 text-gold" aria-hidden />
            <p className="mt-3 font-serif text-2xl text-ink">{stat.value}</p>
            <p className="mt-0.5 text-[0.65rem] uppercase tracking-[0.1em] text-moss">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="text-[0.95rem] font-medium text-ink">Recent admission enquiries</h2>
            <Link
              href="/admin/enquiries"
              className="text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-deep"
            >
              Manage
            </Link>
          </div>
          {recent.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <Inbox className="mx-auto h-6 w-6 text-line-dark" aria-hidden />
              <p className="mt-2 text-[0.82rem] text-moss">
                No enquiries yet. Submissions from the public admission form appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {recent.map((enquiry) => (
                <li key={enquiry.id} className="flex items-start justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[0.85rem] font-medium text-ink">{enquiry.name}</p>
                    <p className="mt-0.5 truncate text-[0.72rem] text-moss">
                      {enquiry.course} · {enquiry.mobile}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span
                      className={`inline-block px-1.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.08em] ${
                        enquiry.status === "new"
                          ? "bg-gold-pale text-[#7a5c1d]"
                          : enquiry.status === "contacted"
                            ? "bg-cream text-forest"
                            : "bg-line/60 text-moss"
                      }`}
                    >
                      {enquiry.status}
                    </span>
                    <p className="mt-1 text-[0.65rem] text-moss">{formatDate(enquiry.createdAt, "short")}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="space-y-6">
          <section className="border border-line bg-white p-5">
            <h2 className="flex items-center gap-2 text-[0.95rem] font-medium text-ink">
              <Database className="h-4 w-4 text-gold" aria-hidden /> Storage
            </h2>
            {isSupabaseConfigured() ? (
              <p className="mt-2 flex items-start gap-2 text-[0.8rem] leading-relaxed text-moss">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-soft" aria-hidden />
                Connected to Supabase for content, enquiries and media storage.
              </p>
            ) : (
              <p className="mt-2 text-[0.8rem] leading-relaxed text-moss">
                Running on local file storage (<code className="text-ink">data/content.json</code> and{" "}
                <code className="text-ink">public/uploads</code>). Add Supabase environment variables to use
                the hosted database and storage.
              </p>
            )}
            <p className="mt-3 flex items-start gap-2 border-t border-line pt-3 text-[0.75rem] leading-relaxed text-moss">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-soft" aria-hidden />
              Admin pages and mutations are verified server-side on every request.
            </p>
          </section>

          <section className="border border-line bg-white p-5">
            <h2 className="text-[0.95rem] font-medium text-ink">Quick actions</h2>
            <ul className="mt-3 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-3 border-t border-line pt-2"
                  >
                    <span>
                      <span className="block text-[0.8rem] text-ink group-hover:text-forest">{link.label}</span>
                      <span className="block text-[0.68rem] text-moss">{link.body}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-line-dark group-hover:text-gold" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
