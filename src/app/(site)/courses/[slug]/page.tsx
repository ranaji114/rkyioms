import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Clock,
  FileText,
  GraduationCap,
  IndianRupee,
  Users,
} from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL, formatCurrency, formatPhone, telHref } from "@/lib/utils";

function findCourse(
  courses: Awaited<ReturnType<typeof getContent>>["courses"],
  slug: string,
) {
  return courses.find((course) => course.slug === slug && course.published);
}

export async function generateStaticParams() {
  const { courses } = await getContent();
  return courses.filter((course) => course.published).map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { courses } = await getContent();
  const course = findCourse(courses, slug);
  if (!course) return { title: "Course not found" };

  return {
    title: `${course.name} (${course.shortName}) — Course Details`,
    description: `${course.name} at RKYIOMS Sultanpur: ${course.duration}, ${course.seats} sanctioned seats, ${formatCurrency(course.feePerYear)} per year. Eligibility, curriculum, admission process and career options.`,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: `${course.name} at RKYIOMS Sultanpur`,
      description: `${course.duration} · ${course.seats} seats · ${formatCurrency(course.feePerYear)} per year. Affiliated to BTE Uttar Pradesh.`,
      url: `${SITE_URL}/courses/${course.slug}`,
    },
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await getContent();
  const course = findCourse(content.courses, slug);
  if (!course) notFound();

  const { settings, documents, notices } = content;
  const relevantNotices = notices.filter((notice) => notice.category === "Admission").slice(0, 3);

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.overview.join(" "),
    url: `${SITE_URL}/courses/${course.slug}`,
    provider: {
      "@type": "CollegeOrUniversity",
      name: settings.name,
      url: SITE_URL,
    },
    educationalCredentialAwarded: "Diploma in Pharmacy",
    timeRequired: "P2Y",
    numberOfCredits: `${course.seats} sanctioned seats`,
    offers: {
      "@type": "Offer",
      category: "Tuition fee per academic year",
      price: course.feePerYear,
      priceCurrency: "INR",
      url: `${SITE_URL}/fees`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      courseWorkload: "Full time",
      location: {
        "@type": "Place",
        name: settings.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${settings.address.line1}, ${settings.address.line2}`,
          addressLocality: settings.address.district,
          addressRegion: settings.address.state,
          postalCode: settings.address.pincode,
          addressCountry: "IN",
        },
      },
    },
  };

  const quickFacts = [
    { label: "Duration", value: course.duration, icon: Clock },
    { label: "Sanctioned seats", value: String(course.seats), icon: Users },
    { label: "Fee per year", value: formatCurrency(course.feePerYear), icon: IndianRupee },
    { label: "Affiliation", value: "BTE Uttar Pradesh", icon: BadgeCheck },
    { label: "Approval", value: course.approval, icon: FileText },
    { label: "Admission", value: "JEECUP counselling", icon: GraduationCap },
  ];

  return (
    <>
      <JsonLd data={courseSchema} />

      <PageHero
        eyebrow="Course details"
        title={`${course.name} (${course.shortName})`}
        intro={course.overview[0]}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Courses", href: "/courses" },
          { label: course.shortName },
        ]}
        meta={
          <div className="border border-line bg-paper px-5 py-4">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Programme at a glance
            </p>
            <p className="mt-2 text-sm text-ink">
              {course.duration} · {course.seats} seats
            </p>
            <p className="text-sm text-ink">{formatCurrency(course.feePerYear)} per year</p>
          </div>
        }
      />

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="min-w-0">
            <div>
              <p className="eyebrow">Programme overview</p>
              <h2 className="mt-4 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">
                What the diploma covers.
              </h2>
              <div className="prose-institute mt-5">
                {course.overview.slice(1).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-12 border border-line bg-cream p-6 sm:p-7">
              <h2 className="text-[1.15rem] text-ink">Eligibility for admission</h2>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink/80">{course.eligibility}</p>
              <p className="mt-3 text-[0.75rem] leading-relaxed text-moss">
                Eligibility norms are set by the Board of Technical Education and JEECUP for each
                session. Please confirm the current year&apos;s rules on the official JEECUP portal
                before applying.
              </p>
            </div>

            <div className="mt-12">
              <p className="eyebrow">Curriculum</p>
              <h2 className="mt-4 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">
                Two years, four semesters.
              </h2>
              <div className="mt-7 grid gap-8 sm:grid-cols-2">
                {course.curriculum.map((year, index) => (
                  <Reveal key={year.year} delay={index * 0.05} className="border-t border-line pt-5">
                    <h3 className="flex items-baseline gap-3 text-[1.1rem] text-ink">
                      <span className="font-serif text-sm text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {year.year}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {year.subjects.map((subject) => (
                        <li key={subject} className="flex items-start gap-2.5 text-[0.87rem] text-ink/80">
                          <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
              <p className="mt-6 text-[0.75rem] leading-relaxed text-moss">
                Subject lists follow the prescribed diploma curriculum of the Board of Technical
                Education, Uttar Pradesh.
              </p>
            </div>

            <div className="mt-12">
              <p className="eyebrow">Admission process</p>
              <h2 className="mt-4 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">
                How to secure a seat.
              </h2>
              <ol className="mt-6 divide-y divide-line border-y border-line">
                {course.admissionProcess.map((step, index) => (
                  <li key={step} className="flex gap-5 py-4">
                    <span className="font-serif text-sm text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[0.9rem] leading-relaxed text-ink/85">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12">
              <p className="eyebrow">Career opportunities</p>
              <h2 className="mt-4 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">
                Where the diploma can take you.
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {course.careers.map((career) => (
                  <li
                    key={career}
                    className="flex items-start gap-2.5 border-t border-line pt-3 text-[0.87rem] leading-relaxed text-ink/85"
                  >
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    {career}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.75rem] leading-relaxed text-moss">
                Career outcomes depend on registration, further study and employer requirements. The
                institute does not publish placement guarantees.
              </p>
            </div>

            {documents.length > 0 ? (
              <div className="mt-12">
                <p className="eyebrow">Approval documents</p>
                <h2 className="mt-4 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">
                  Institute documents.
                </h2>
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {documents.map((document) => (
                    <li key={document.id} className="flex items-start justify-between gap-4 py-4">
                      <div className="flex gap-3">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                        <div>
                          <p className="text-[0.9rem] font-medium text-ink">{document.title}</p>
                          {document.description ? (
                            <p className="mt-1 text-[0.8rem] text-moss">{document.description}</p>
                          ) : null}
                        </div>
                      </div>
                      <a
                        href={document.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 border border-forest/20 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-forest transition hover:bg-cream"
                      >
                        View PDF
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {relevantNotices.length > 0 ? (
              <div className="mt-12">
                <h2 className="text-[1.2rem] text-ink">Admission notices</h2>
                <ul className="mt-4 space-y-2">
                  {relevantNotices.map((notice) => (
                    <li key={notice.id}>
                      <Link
                        href={`/notices/${notice.id}`}
                        className="flex items-center justify-between gap-4 border border-line bg-white px-4 py-3 text-[0.87rem] text-ink transition hover:border-forest/30 hover:bg-cream"
                      >
                        {notice.title}
                        <ArrowRight className="h-4 w-4 shrink-0 text-line-dark" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-cream p-6">
              <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                Key facts
              </h2>
              <dl className="mt-4 space-y-3 text-[0.82rem]">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="flex items-start justify-between gap-3 border-b border-line pb-3 last:border-none last:pb-0">
                    <dt className="flex items-center gap-2 text-moss">
                      <fact.icon className="h-3.5 w-3.5 text-forest-soft" aria-hidden />
                      {fact.label}
                    </dt>
                    <dd className="text-right font-medium text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-forest p-6 text-paper">
              <h2 className="text-[1.15rem] text-paper">Admission enquiry</h2>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-paper/70">
                Send your details and the institute office will get in touch about seat availability and
                documents.
              </p>
              <ButtonLink
                href="/admissions#enquiry"
                variant="light"
                className="mt-4 w-full"
                icon={<ArrowRight className="h-4 w-4" aria-hidden />}
              >
                Enquire now
              </ButtonLink>
              <a
                href={telHref(settings.phones[0] ?? "")}
                className="mt-3 block text-center text-[0.8rem] text-paper/80 underline decoration-paper/30 underline-offset-4 hover:text-paper"
              >
                Call {formatPhone(settings.phones[0] ?? "")}
              </a>
            </div>

            <div className="border border-line p-5">
              <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-moss">
                Approval documents
              </h2>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-moss">
                Affiliation and approval documents are available for inspection at the institute office.
                Request copies at the campus or by email.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-deep"
              >
                Request documents <ArrowUpRightIcon />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex gap-5">
            <div className="relative hidden h-24 w-32 shrink-0 overflow-hidden bg-line sm:block">
              <Image
                src="/images/pharmacy-lab.jpg"
                alt="Pharmacy laboratory at the institute"
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl leading-tight text-ink">Ready to begin your application?</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-moss">
                Review the admission information, complete the enquiry form, and the office will guide you
                through JEECUP counselling and document verification.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/admissions">Admission information</ButtonLink>
            <ButtonLink href="/fees" variant="outline">
              Fee structure
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight className="h-3.5 w-3.5" aria-hidden />;
}
