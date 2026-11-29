import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileText, Info, MessageCircle, Phone } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatCurrency, formatPhone, telHref, whatsappHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admission Information — D.Pharm Admission 2026–27",
  description:
    "D.Pharm admission at RKYIOMS Sultanpur: eligibility, JEECUP counselling steps, documents required, fees and the institute enquiry form. 60 seats, ₹45,000 per year.",
  alternates: { canonical: "/admissions" },
};

export default async function AdmissionsPage() {
  const content = await getContent();
  const { admissions, settings, courses } = content;
  const course = courses.find((item) => item.published);

  return (
    <>
      <PageHero
        eyebrow={admissions.eyebrow}
        title={admissions.title}
        intro={admissions.intro}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Admissions" }]}
        meta={
          <div className="border border-forest/20 bg-forest px-5 py-4 text-paper">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
              Session
            </p>
            <p className="mt-1 font-serif text-xl">{admissions.session}</p>
            <p className="mt-1 text-[0.72rem] text-paper/70">
              {course ? `${course.seats} seats · ${formatCurrency(course.feePerYear)} / year` : "60 seats"}
            </p>
          </div>
        }
      />

      {settings.admission.enabled ? (
        <div className="border-b border-gold/25 bg-gold-pale">
          <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.88rem] leading-relaxed text-ink">
              <strong className="font-semibold">{settings.admission.headline}.</strong>{" "}
              {settings.admission.note}
            </p>
            <a
              href="https://jeecup.admissions.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-forest hover:text-forest-deep"
            >
              JEECUP portal <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      ) : null}

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">Admission process</p>
            <h2 className="mt-4 text-[1.75rem] leading-tight text-ink sm:text-[2.1rem]">
              Step by step through counselling.
            </h2>
            <ol className="mt-8 space-y-8">
              {admissions.process.map((step, index) => (
                <Reveal as="li" key={step.title} delay={index * 0.04} className="flex gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-forest/20 bg-cream font-serif text-sm text-forest">
                    {index + 1}
                  </span>
                  <div className="border-b border-line pb-6">
                    <h3 className="text-[1.05rem] leading-snug text-ink">{step.title}</h3>
                    <p className="mt-1.5 text-[0.88rem] leading-relaxed text-moss">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="flex items-center gap-2 text-[1.15rem] text-ink">
                  <FileText className="h-4 w-4 text-gold" aria-hidden /> Documents required
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {admissions.documents.map((document) => (
                    <li key={document} className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink/80">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-soft" aria-hidden />
                      {document}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="flex items-center gap-2 text-[1.15rem] text-ink">
                  <Info className="h-4 w-4 text-gold" aria-hidden /> Please note
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {admissions.instructions.map((instruction) => (
                    <li key={instruction} className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink/80">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden />
                      {instruction}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 border border-line bg-cream p-6 sm:p-7">
              <h2 className="text-[1.15rem] text-ink">Fee for {admissions.session}</h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-moss">
                {course
                  ? `The published D.Pharm fee is ${formatCurrency(course.feePerYear)} per academic year for ${course.seats} sanctioned seats, payable at the time of reporting after seat allotment.`
                  : "The published D.Pharm fee is ₹45,000 per academic year, payable at the time of reporting after seat allotment."}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonLink href="/fees" variant="outline">
                  Full fee structure
                </ButtonLink>
                <ButtonLink href="/courses/d-pharm" variant="outline">
                  Course details
                </ButtonLink>
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-white p-6">
              <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                Talk to the office
              </h2>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-moss">
                For seat availability and document checks, call or message during office hours.
              </p>
              <div className="mt-4 space-y-2.5 text-[0.85rem]">
                {settings.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="flex items-center gap-2 text-ink transition hover:text-forest"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" aria-hidden /> {formatPhone(phone)}
                  </a>
                ))}
                <a
                  href={whatsappHref(
                    settings.whatsapp,
                    "Hello RKYIOMS, I would like to know more about D.Pharm admission.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-ink transition hover:text-forest"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold" aria-hidden /> WhatsApp the office
                </a>
              </div>
              <p className="mt-4 border-t border-line pt-3 text-[0.72rem] text-moss">
                {settings.officeHours}
              </p>
            </div>

            <div className="border border-line p-5">
              <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-moss">
                College codes
              </h2>
              <p className="mt-2 text-[0.8rem] text-ink">BTE code: {settings.bteCode}</p>
              <p className="text-[0.8rem] text-ink">PCI code: {settings.pciCode}</p>
              <Link
                href="/notices"
                className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-deep"
              >
                Admission notices <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 border-y border-line bg-cream">
        <div className="container-page py-14 lg:py-20">
          <SectionHeading
            eyebrow="Admission enquiry"
            title="Tell us about yourself."
            intro="Complete this form and the institute office will contact you about the current session. Fields marked * are required."
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
            <EnquiryForm
              courses={(course ? [course.name] : []).concat("General enquiry")}
              whatsapp={settings.whatsapp}
            />
            <div className="space-y-5">
              <div className="border border-line bg-paper p-6">
                <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                  What happens next
                </h3>
                <ol className="mt-4 space-y-3 text-[0.82rem] leading-relaxed text-moss">
                  <li className="flex gap-2.5">
                    <span className="font-serif text-gold">1.</span> The office reviews your enquiry and
                    checks current seat availability.
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-serif text-gold">2.</span> You are called on the mobile number
                    provided, usually within one working day.
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-serif text-gold">3.</span> You are guided on JEECUP counselling
                    and the document checklist.
                  </li>
                </ol>
              </div>
              <div className="bg-forest p-6 text-paper">
                <h3 className="text-[1.1rem] text-paper">Prefer to talk?</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-paper/70">
                  Call the campus office on {formatPhone(settings.phones[0] ?? "")} during working hours.
                </p>
                <a
                  href={whatsappHref(settings.whatsapp, "Hello RKYIOMS, I have a question about D.Pharm admission.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 border border-paper/25 px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:bg-paper/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
