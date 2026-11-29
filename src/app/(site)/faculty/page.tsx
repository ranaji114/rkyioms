import type { Metadata } from "next";
import { ArrowUpRight, Mail, UserRound } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { initials, telHref, formatPhone } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Faculty & Staff",
  description:
    "Teaching and non-teaching staff at Ram Kumar Yadav Institute of Medical Science, Sultanpur. Verified faculty profiles are published here as the institute confirms them.",
  alternates: { canonical: "/faculty" },
};

export default async function FacultyPage() {
  const { faculty, settings } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Faculty & staff"
        title="The teaching team behind the diploma."
        intro="Faculty and staff profiles are published only after the institute verifies designation, qualification and department."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Faculty" }]}
        meta={
          <div className="border border-line bg-paper px-5 py-4">
            <p className="font-serif text-2xl text-forest">{faculty.length}</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.14em] text-moss">
              Profiles published
            </p>
          </div>
        }
      />

      <section className="container-page py-14 lg:py-20">
        {faculty.length === 0 ? (
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <div className="flex items-start gap-4 border border-line bg-cream p-6 sm:p-8">
                <UserRound className="mt-0.5 h-6 w-6 shrink-0 text-gold" aria-hidden />
                <div>
                  <h2 className="text-[1.4rem] leading-snug text-ink">
                    Faculty profiles are being published.
                  </h2>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-moss">
                    The institute is confirming teaching and non-teaching staff details before publishing
                    them here. To avoid sharing inaccurate information, individual profiles will appear on
                    this page only once verified.
                  </p>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-moss">
                    For current staff details, contact the institute office directly — the office can confirm
                    faculty names, designations and departments for the D.Pharm programme.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href="/contact" icon={<ArrowUpRight className="h-4 w-4" aria-hidden />}>
                      Contact the office
                    </ButtonLink>
                    <a
                      href={telHref(settings.phones[0] ?? "")}
                      className="inline-flex items-center border border-forest/20 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:bg-cream"
                    >
                      Call {formatPhone(settings.phones[0] ?? "")}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-[1.2rem] text-ink">Teaching at the institute</h2>
              <ul className="mt-4 space-y-4 text-[0.88rem] leading-relaxed text-moss">
                <li className="border-t border-line pt-4">
                  <span className="font-medium text-ink">Laboratory supervision.</span> Practical sessions in
                  the pharmacy and computer laboratories are supervised in small groups.
                </li>
                <li className="border-t border-line pt-4">
                  <span className="font-medium text-ink">BTE curriculum.</span> Classroom teaching follows
                  the prescribed diploma syllabus and examination pattern of the Board of Technical
                  Education, Uttar Pradesh.
                </li>
                <li className="border-t border-line pt-4">
                  <span className="font-medium text-ink">Non-teaching support.</span> Office, laboratory and
                  library staff support day-to-day academic administration.
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((member, index) => (
              <Reveal key={member.id} delay={(index % 3) * 0.04} className="border border-line bg-white p-6">
                <span className="flex h-14 w-14 items-center justify-center border border-forest/15 bg-cream font-serif text-lg text-forest">
                  {initials(member.name)}
                </span>
                <h2 className="mt-4 text-[1.1rem] leading-snug text-ink">{member.name}</h2>
                <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gold">
                  {member.designation}
                </p>
                <dl className="mt-4 space-y-2 border-t border-line pt-4 text-[0.82rem]">
                  {member.qualification ? (
                    <div className="flex justify-between gap-3">
                      <dt className="text-moss">Qualification</dt>
                      <dd className="text-right text-ink">{member.qualification}</dd>
                    </div>
                  ) : null}
                  {member.department ? (
                    <div className="flex justify-between gap-3">
                      <dt className="text-moss">Department</dt>
                      <dd className="text-right text-ink">{member.department}</dd>
                    </div>
                  ) : null}
                  {member.experience ? (
                    <div className="flex justify-between gap-3">
                      <dt className="text-moss">Experience</dt>
                      <dd className="text-right text-ink">{member.experience}</dd>
                    </div>
                  ) : null}
                </dl>
                {member.email ? (
                  <a
                    href={`mailto:${member.email}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.75rem] text-forest hover:text-forest-deep"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden /> Email
                  </a>
                ) : null}
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
