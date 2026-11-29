import type { Metadata } from "next";
import Image from "next/image";
import {
  BookOpen,
  FlaskConical,
  GraduationCap,
  Monitor,
  ShowerHead,
  Trophy,
  Zap,
} from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Campus Facilities — Laboratories, Library & Campus",
  description:
    "Facilities at RKYIOMS Sultanpur: pharmacy and computer laboratories, a library with 700+ subject books, standard classrooms, sports facilities, solar and generator power, and separate sanitation facilities.",
  alternates: { canonical: "/facilities" },
};

const facilityIcons = [FlaskConical, BookOpen, Monitor, Trophy, Zap, GraduationCap, ShowerHead];

const detailedFacilities = [
  {
    title: "Library",
    body: "The library holds more than 700 subject books, along with periodicals and daily newspapers. Students can use the reading room for reference work and borrow titles as per library rules.",
    image: "/images/library.jpg",
    alt: "Library shelves and reading tables at the institute",
  },
  {
    title: "Laboratories",
    body: "The institute maintains standard-equipped pharmacy laboratories and a computer laboratory. Practical work is timetabled through the semester as part of the diploma curriculum.",
    image: "/images/pharmacy-lab.jpg",
    alt: "Pharmacy laboratory benches with glassware",
  },
  {
    title: "Classrooms",
    body: "Classrooms are furnished to standard for lectures, tutorials and internal assessments across all four semesters of the D.Pharm programme.",
    image: "/images/classroom.jpg",
    alt: "Classroom with students at desks",
  },
];

export default async function FacilitiesPage() {
  const { home, settings } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Campus & facilities"
        title="The infrastructure that supports the diploma."
        intro={home.facilities.intro}
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Facilities" }]}
        meta={
          <div className="border border-line bg-paper px-5 py-4">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Campus location
            </p>
            <p className="mt-1 text-[0.85rem] text-ink">
              {settings.address.line1}, {settings.address.line2}
            </p>
            <p className="text-[0.85rem] text-ink">
              {settings.address.district}, {settings.address.state}
            </p>
          </div>
        }
      />

      <section className="container-page py-14 lg:py-20">
        <div className="space-y-14">
          {detailedFacilities.map((facility, index) => (
            <Reveal key={facility.title}>
              <article
                className={[
                  "grid items-center gap-8 lg:grid-cols-2 lg:gap-14",
                  index % 2 === 1 ? "lg:[&>figure]:order-2" : "",
                ].join(" ")}
              >
                <figure className="relative aspect-[4/3] overflow-hidden bg-cream">
                  <Image
                    src={facility.image}
                    alt={facility.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </figure>
                <div>
                  <span className="font-serif text-sm text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 text-[1.6rem] leading-tight text-ink sm:text-[1.95rem]">
                    {facility.title}
                  </h2>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-moss">{facility.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="container-page py-14 lg:py-20">
          <SectionHeading
            eyebrow={home.facilities.eyebrow}
            title={home.facilities.title}
            intro="Facilities listed below are those the institute currently publishes."
          />
          <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {home.facilities.items.map((item, index) => {
              const Icon = facilityIcons[index % facilityIcons.length];
              return (
                <div key={item.title} className="border-t border-line pt-5">
                  <Icon className="h-5 w-5 text-forest-soft" aria-hidden />
                  <h3 className="mt-3 text-[1.02rem] leading-snug text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-moss">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Student life</p>
            <h2 className="mt-4 text-[1.7rem] leading-tight text-ink sm:text-[2rem]">
              Sports, cultural activity and scholarship support.
            </h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-moss">
              The college sports council supports athletics, hockey, football, volleyball, cricket,
              badminton and kabaddi. Cultural programmes are held through the year, in addition to the
              Independence Day and Republic Day observances.
            </p>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-moss">
              Scholarship arrangements are facilitated for students, including Uttar Pradesh state
              scholarship schemes. The office assists with forms and documentation.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/gallery" variant="outline">
                Photo gallery
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Plan a campus visit
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-cream">
            <Image
              src="/images/seminar-hall.jpg"
              alt="Students at an institute seminar session"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="container-page grid gap-6 py-12 sm:grid-cols-3">
          {[
            { title: "Power backup", body: "Electricity, solar power and generator backup on campus." },
            { title: "Sanitation", body: "Separate toilet facilities for male and female students." },
            { title: "Campus setting", body: "A rural campus at Khairaha, Motigarpur, Sultanpur." },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-[0.95rem] text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-moss">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
