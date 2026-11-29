import type { Metadata } from "next";
import { ArrowUpRight, Users } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Management & Governing Body",
  description:
    "The managing committee of Ram Kumar Yadav Institute of Medical Science, Sultanpur — president, manager, secretary, treasurer and members, with a message from the founder-manager.",
  alternates: { canonical: "/management" },
};

export default async function ManagementPage() {
  const { management, settings } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Management"
        title="The people responsible for the institute."
        intro={management.intro}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Management" }]}
        meta={
          <div className="inline-flex items-center gap-3 border border-line bg-paper px-5 py-4">
            <Users className="h-5 w-5 text-gold" aria-hidden />
            <div className="text-left">
              <p className="font-serif text-xl leading-none text-ink">{management.members.length}</p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-[0.14em] text-moss">
                Committee members
              </p>
            </div>
          </div>
        }
      />

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Manager&apos;s message</p>
            <h2 className="mt-4 text-[1.75rem] leading-[1.18] sm:text-[2.1rem]">
              A message from the founder.
            </h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-moss">
              {settings.name}, {settings.address.line1}, was founded to serve students of rural
              Sultanpur and the surrounding districts.
            </p>
          </div>
          <Reveal>
            <figure className="border border-line bg-white p-6 sm:p-9">
              <blockquote className="font-serif text-[1.35rem] leading-[1.5] text-ink sm:text-[1.5rem]">
                “{management.messageQuote}”
              </blockquote>
              <div className="prose-institute mt-5 text-[0.9rem]">
                {management.messageBody.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <span className="flex h-10 w-10 items-center justify-center border border-forest/15 bg-cream font-serif text-forest">
                  {management.messageName
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span>
                  <span className="block text-[0.88rem] font-semibold text-ink">
                    {management.messageName}
                  </span>
                  <span className="block text-[0.7rem] uppercase tracking-[0.12em] text-moss">
                    {management.messageRole}
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="container-page py-14 lg:py-20">
          <SectionHeading
            eyebrow="Governing body"
            title="Managing committee of the institute."
            intro="Members are listed as published by the institute. Contact the office for any clarification regarding the committee."
          />

          {management.members.length === 0 ? (
            <div className="mt-10 border border-dashed border-line-dark px-6 py-12 text-sm text-moss">
              Committee details will be published shortly. Please contact the institute office.
            </div>
          ) : (
            <ol className="mt-10 border-t border-line">
              {management.members.map((member, index) => (
                <Reveal
                  as="li"
                  key={member.id}
                  delay={index * 0.03}
                  className="grid gap-2 border-b border-line py-5 sm:grid-cols-[3rem_1.2fr_1fr_1.2fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-serif text-sm text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.02rem] font-medium text-ink">{member.name}</span>
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest-soft">
                    {member.designation}
                  </span>
                  <span className="text-[0.85rem] text-moss">{member.address}</span>
                </Reveal>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section className="container-page flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl text-ink">Need to reach the institute office?</h2>
          <p className="mt-1.5 text-sm text-moss">
            Admission, fee and document queries are handled at the campus office during working hours.
          </p>
        </div>
        <ButtonLink href="/contact" icon={<ArrowUpRight className="h-4 w-4" aria-hidden />}>
          Contact the institute
        </ButtonLink>
      </section>
    </>
  );
}
