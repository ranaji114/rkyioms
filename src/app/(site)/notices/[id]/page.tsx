import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, FileText, Tag } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL, formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const { notices } = await getContent();
  return notices.map((notice) => ({ id: notice.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { notices } = await getContent();
  const notice = notices.find((item) => item.id === id);
  if (!notice) return { title: "Notice not found" };

  return {
    title: notice.title,
    description: notice.body.slice(0, 155),
    alternates: { canonical: `/notices/${notice.id}` },
    openGraph: {
      title: notice.title,
      description: notice.body.slice(0, 155),
      url: `${SITE_URL}/notices/${notice.id}`,
      type: "article",
      publishedTime: notice.date,
    },
  };
}

export default async function NoticeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { notices, settings } = await getContent();
  const notice = notices.find((item) => item.id === id);
  if (!notice) notFound();

  const related = notices
    .filter((item) => item.id !== notice.id)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: notice.title,
    datePublished: notice.date,
    dateModified: notice.date,
    articleSection: notice.category,
    url: `${SITE_URL}/notices/${notice.id}`,
    publisher: { "@type": "CollegeOrUniversity", name: settings.name },
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow={`${notice.category} notice`}
        title={notice.title}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Notices", href: "/notices" },
          { label: "Notice" },
        ]}
        meta={
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.72rem] text-moss">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden />
              {formatDate(notice.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-gold" aria-hidden />
              {notice.category}
            </span>
          </div>
        }
      />

      <section className="container-page py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article>
            <div className="prose-institute max-w-2xl">
              {notice.body.split(/\n{2,}/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {notice.fileUrl ? (
              <a
                href={notice.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 border border-forest/20 bg-cream px-4 py-3 text-[0.8rem] font-medium text-forest transition hover:border-forest/40"
              >
                <FileText className="h-4 w-4" aria-hidden />
                Download attachment (PDF)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            ) : null}

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6">
              <Link
                href="/notices"
                className="inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest hover:text-forest-deep"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All notices
              </Link>
              <ButtonLink href="/admissions#enquiry" variant="outline">
                Admission enquiry
              </ButtonLink>
            </div>
          </article>

          <aside>
            <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Recent notices
            </h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {related.map((item) => (
                <li key={item.id}>
                  <Link href={`/notices/${item.id}`} className="group block py-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.12em] text-moss">
                      {formatDate(item.date, "short")}
                    </p>
                    <p className="mt-1 text-[0.85rem] leading-snug text-ink group-hover:text-forest">
                      {item.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
