import type { Metadata } from "next";
import { ArrowUpRight, ExternalLink, Info } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Results — BTE Uttar Pradesh Diploma Results",
  description:
    "D.Pharm results are declared by the Board of Technical Education, Uttar Pradesh. Check semester results on the official BTEUP portal and find guidance on revaluation and marksheets.",
  alternates: { canonical: "/results" },
};

const portals = [
  {
    title: "BTE Uttar Pradesh results",
    href: "https://bteup.ac.in/",
    body: "Semester examination results for diploma courses, including D.Pharm, are declared by the Board of Technical Education, Uttar Pradesh.",
    cta: "Check BTEUP results",
  },
  {
    title: "JEECUP counselling",
    href: "https://jeecup.admissions.nic.in/",
    body: "Counselling schedules, seat allotment results and reporting instructions for diploma admissions in Uttar Pradesh.",
    cta: "Open JEECUP portal",
  },
  {
    title: "UP scholarship status",
    href: "http://scholarship.up.gov.in/",
    body: "Application status, renewal and disbursal information for Uttar Pradesh state scholarship schemes.",
    cta: "Open scholarship portal",
  },
];

export default async function ResultsPage() {
  const { settings } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Examination & results"
        title="Results are declared by the Board."
        intro="RKYIOMS does not declare diploma results independently. Semester results, marksheets and revaluation notices are published by the Board of Technical Education, Uttar Pradesh."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Results" }]}
      />

      <section className="container-page py-14 lg:py-20">
        <SectionHeading
          eyebrow="Official portals"
          title="Use the official result portals."
          intro="Keep your roll number and enrolment details ready. The institute office can help if you cannot access your result."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {portals.map((portal) => (
            <a
              key={portal.href}
              href={portal.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-line bg-white p-6 transition hover:border-forest/30"
            >
              <div>
                <ExternalLink className="h-5 w-5 text-gold" aria-hidden />
                <h2 className="mt-4 text-[1.1rem] leading-snug text-ink">{portal.title}</h2>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-moss">{portal.body}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest">
                {portal.cta}
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="text-[1.5rem] leading-tight text-ink sm:text-[1.8rem]">
              How to check your result
            </h2>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {[
                "Open the BTE Uttar Pradesh results portal from the link above.",
                "Select the diploma result link for your semester and examination session.",
                "Enter your roll number exactly as printed on your admit card.",
                "Download or print the provisional result for your records.",
                "Collect the original marksheet from the institute office once received from the Board.",
              ].map((step, index) => (
                <li key={step} className="flex gap-4 py-3.5">
                  <span className="font-serif text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-[0.88rem] leading-relaxed text-ink/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="border border-line bg-cream p-6">
            <h2 className="flex items-center gap-2 text-[1.1rem] text-ink">
              <Info className="h-4 w-4 text-gold" aria-hidden /> Need help?
            </h2>
            <p className="mt-3 text-[0.87rem] leading-relaxed text-moss">
              For marksheet collection, revaluation applications or examination form issues, contact the
              institute office during working hours.
            </p>
            <p className="mt-3 text-[0.87rem] leading-relaxed text-moss">
              {settings.name}
              <br />
              {settings.officeHours}
            </p>
            <div className="mt-5">
              <ButtonLink href="/contact" variant="primary">
                Contact the office
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
