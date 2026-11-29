import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, GraduationCap, IndianRupee, Users } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Courses — Diploma in Pharmacy (D.Pharm)",
  description:
    "The Diploma in Pharmacy at RKYIOMS Sultanpur: two years, 60 sanctioned seats, ₹45,000 per year, affiliated to BTE Uttar Pradesh and AICTE approved. Eligibility, curriculum and admission details.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  const { courses } = await getContent();
  const published = courses.filter((course) => course.published);

  return (
    <>
      <PageHero
        eyebrow="Courses & programmes"
        title="One professional programme, taught properly."
        intro="RKYIOMS currently offers the two-year Diploma in Pharmacy — a laboratory-led diploma affiliated to the Board of Technical Education, Uttar Pradesh."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Courses" }]}
        meta={
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-moss">
            {published.length} programme{published.length === 1 ? "" : "s"} offered
          </p>
        }
      />

      <section className="container-page py-14 lg:py-20">
        {published.length === 0 ? (
          <div className="border border-dashed border-line-dark px-6 py-14 text-center">
            <GraduationCap className="mx-auto h-8 w-8 text-line-dark" aria-hidden />
            <p className="mt-4 text-sm text-moss">
              Course information is being updated. Please contact the institute office for the current
              programme list.
            </p>
            <div className="mt-6 flex justify-center">
              <ButtonLink href="/contact" variant="outline">
                Contact the office
              </ButtonLink>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {published.map((course, index) => (
              <Reveal key={course.id} delay={index * 0.04}>
                <article className="grid gap-8 border border-line bg-white p-6 sm:p-9 lg:grid-cols-[1.4fr_0.9fr]">
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                      Diploma programme
                    </p>
                    <h2 className="mt-3 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">
                      {course.name} <span className="text-moss">({course.shortName})</span>
                    </h2>
                    <p className="mt-4 max-w-2xl text-[0.92rem] leading-relaxed text-moss">
                      {course.overview[0]}
                    </p>

                    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 text-sm sm:grid-cols-4">
                      <div>
                        <dt className="flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.12em] text-moss">
                          <Clock className="h-3 w-3 text-gold" aria-hidden /> Duration
                        </dt>
                        <dd className="mt-1 text-ink">{course.duration}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.12em] text-moss">
                          <Users className="h-3 w-3 text-gold" aria-hidden /> Seats
                        </dt>
                        <dd className="mt-1 text-ink">{course.seats}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.12em] text-moss">
                          <IndianRupee className="h-3 w-3 text-gold" aria-hidden /> Fee
                        </dt>
                        <dd className="mt-1 text-ink">{formatCurrency(course.feePerYear)} / yr</dd>
                      </div>
                      <div>
                        <dt className="text-[0.6rem] uppercase tracking-[0.12em] text-moss">Approval</dt>
                        <dd className="mt-1 text-ink">{course.approval}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <ButtonLink
                        href={`/courses/${course.slug}`}
                        icon={<ArrowRight className="h-4 w-4" aria-hidden />}
                      >
                        Course details
                      </ButtonLink>
                      <ButtonLink href="/admissions#enquiry" variant="outline">
                        Apply / enquire
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-moss">
                      Eligibility
                    </h3>
                    <p className="mt-3 text-[0.85rem] leading-relaxed text-ink/85">{course.eligibility}</p>
                    <p className="mt-4 border-t border-line pt-4 text-[0.78rem] leading-relaxed text-moss">
                      {course.affiliation}
                    </p>
                    <Link
                      href="/fees"
                      className="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:text-forest-deep"
                    >
                      Fee structure <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-line bg-cream">
        <div className="container-page py-14 lg:py-16">
          <h2 className="text-[1.6rem] leading-tight text-ink sm:text-[1.9rem]">
            Official links students should use
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-moss">
            Application, counselling and examination processes are run by government bodies. Always use
            the official portals below.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "JEECUP counselling",
                href: "https://jeecup.admissions.nic.in/",
                body: "Online registration, choice filling and seat allotment for diploma admissions in Uttar Pradesh.",
              },
              {
                title: "BTE Uttar Pradesh",
                href: "https://bteup.ac.in/",
                body: "Board of Technical Education — curriculum, examination schedule and results.",
              },
              {
                title: "Pharmacy Council of India",
                href: "https://www.pci.nic.in/",
                body: "Pharmacy education regulations and institute registration information.",
              },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-line bg-paper p-5 transition hover:border-forest/30"
              >
                <span className="flex items-center justify-between text-[0.92rem] font-medium text-ink">
                  {link.title}
                  <ArrowUpRight className="h-4 w-4 text-line-dark transition group-hover:text-gold" aria-hidden />
                </span>
                <span className="mt-2 block text-[0.82rem] leading-relaxed text-moss">{link.body}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
