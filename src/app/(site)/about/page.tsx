import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { fullAddress, formatPhone } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About the Institute — Pharmacy College in Sultanpur",
  description:
    "Ram Kumar Yadav Institute of Medical Science was established in 2023 at Khairaha, Motigarpur, Jaisinghpur, Sultanpur. Affiliated to BTE Uttar Pradesh, AICTE approved, PCI code 8105 and BTE code 2529.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { settings, home, management } = await getContent();

  const facts: { label: string; value: string }[] = [
    { label: "Name of the institute", value: settings.name },
    { label: "Address", value: fullAddress(settings.address) },
    { label: "Date of establishment", value: settings.established },
    { label: "Affiliation", value: settings.affiliation },
    { label: "Approval", value: settings.approval },
    { label: "PCI institute code", value: settings.pciCode },
    { label: "BTE college code", value: settings.bteCode },
    { label: "Location", value: "Rural — Sultanpur district, Uttar Pradesh" },
    { label: "Email", value: settings.email },
    { label: "Contact", value: settings.phones.map(formatPhone).join(" · ") },
  ];

  return (
    <>
      <PageHero
        eyebrow="About the institute"
        title="A rural pharmacy institute with one focused purpose."
        intro={`Established in ${settings.established}, RKYIOMS offers the Diploma in Pharmacy at Khairaha, Motigarpur, so that students from rural Sultanpur can study pharmacy close to home.`}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
        meta={
          <div className="border border-line bg-paper px-5 py-4 text-left">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Institute codes
            </p>
            <p className="mt-2 font-serif text-lg text-ink">PCI {settings.pciCode}</p>
            <p className="font-serif text-lg text-ink">BTE {settings.bteCode}</p>
          </div>
        }
      />

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{home.about.eyebrow}</p>
            <h2 className="mt-4 max-w-xl text-[1.75rem] leading-[1.18] sm:text-[2.1rem]">
              {home.about.title}
            </h2>
            <div className="prose-institute mt-5 max-w-2xl">
              {home.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p>
                The institute operates from a rural campus in Sultanpur district and admits 60 students
                to the D.Pharm programme each session, with admissions routed through the Uttar Pradesh
                JEECUP counselling process.
              </p>
            </div>

            <ul className="mt-7 space-y-2.5">
              {home.about.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.9rem] text-ink/85">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Image
                src={home.about.image}
                alt={home.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 flex items-center gap-2 text-[0.72rem] text-moss">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden />
              {settings.address.line1}, {settings.address.line2}, {settings.address.district}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="container-page py-14 lg:py-20">
          <SectionHeading
            eyebrow="Institute at a glance"
            title="Published details, on the record."
            intro="These details match the institute's published record. The office can confirm any detail before you apply."
          />
          <dl className="mt-10 grid gap-x-12 border-t border-line sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:gap-6"
              >
                <dt className="w-full max-w-[13rem] shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-moss">
                  {fact.label}
                </dt>
                <dd className="text-[0.9rem] leading-relaxed text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Academic framework",
              body: "The D.Pharm programme is delivered under the academic framework and examinations of the Board of Technical Education, Uttar Pradesh.",
            },
            {
              title: "Approval",
              body: `The institute publishes its D.Pharm programme as ${settings.approval.toLowerCase()}, with the prescribed laboratory and library facilities for the diploma.`,
            },
            {
              title: "Professional registration",
              body: `The campus holds PCI institute code ${settings.pciCode}, and students are guided on pharmacy registration requirements after the diploma.`,
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} className="border-t border-line pt-5">
              <h3 className="text-[1.05rem] text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-moss">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="container-page py-14 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow">From the manager&apos;s desk</p>
              <h2 className="mt-4 text-[1.75rem] leading-[1.18] sm:text-[2.1rem]">
                Why this institute was started.
              </h2>
              <Link
                href="/management"
                className="mt-6 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:text-forest-deep"
              >
                Management & governing body <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <figure className="border-l-2 border-gold pl-6 sm:pl-8">
              <blockquote className="font-serif text-[1.35rem] leading-[1.5] text-ink sm:text-[1.55rem]">
                “{management.messageQuote}”
              </blockquote>
              <div className="prose-institute mt-5 text-[0.9rem]">
                {management.messageBody.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <figcaption className="mt-5 text-[0.75rem] text-moss">
                <span className="font-semibold text-ink">{management.messageName}</span> ·{" "}
                {management.messageRole}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl text-ink">Planning to apply this session?</h2>
            <p className="mt-1.5 text-sm text-moss">
              Read the admission process, eligibility and document checklist before you begin.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/admissions">Admission information</ButtonLink>
            <ButtonLink href="/courses/d-pharm" variant="outline">
              D.Pharm details
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
