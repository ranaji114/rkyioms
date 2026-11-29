import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const { settings } = await getContent();

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <div className="relative hidden overflow-hidden bg-forest lg:block">
        <Image
          src="/images/hero-campus.jpg"
          alt="RKYIOMS campus building"
          fill
          sizes="50vw"
          className="object-cover opacity-35"
          priority
        />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Link href="/" className="flex items-center gap-3 text-paper">
            <span className="relative flex h-10 w-10 items-center justify-center border border-paper/30 font-serif">
              R<span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-gold-soft" />
            </span>
            <span className="text-[0.8rem] font-semibold uppercase tracking-[0.18em]">RKYIOMS</span>
          </Link>
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
              Content management
            </p>
            <h1 className="mt-3 max-w-md font-serif text-[2.2rem] leading-[1.15] text-paper">
              One dashboard for the institute&apos;s published information.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/70">
              Update homepage content, courses, fee details, faculty, notices, gallery images and admission
              enquiries. Changes appear on the public website immediately.
            </p>
            <p className="mt-6 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.12em] text-paper/50">
              <ShieldCheck className="h-4 w-4 text-gold-soft" aria-hidden />
              {settings.name}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center bg-paper px-5 py-12">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-moss transition hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back to website
          </Link>
          <h2 className="mt-6 text-[1.8rem] leading-tight text-ink">Admin sign in</h2>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-moss">
            Authorised institute staff only. Sessions expire after eight hours.
          </p>
          <LoginForm nextPath={next ?? "/admin"} />
          <p className="mt-8 border-t border-line pt-4 text-[0.7rem] leading-relaxed text-moss">
            Forgot the password? The institute&apos;s website administrator can reset the admin password in
            the deployment environment variables.
          </p>
        </div>
      </div>
    </div>
  );
}
