import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Building2,
  FlaskConical,
  GraduationCap,
  MapPin,
  Monitor,
  Phone,
  Trophy,
  Zap,
} from "lucide-react";
import { getContent } from "@/lib/content-store";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { NoticeList } from "@/components/site/notice-list";
import { SITE_URL, formatCurrency, formatPhone, telHref } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "RKYIOMS — D.Pharm College in Sultanpur, Uttar Pradesh",
  description:
    "Ram Kumar Yadav Institute of Medical Science (RKYIOMS), Khairaha, Motigarpur, Sultanpur — a two-year Diploma in Pharmacy affiliated to BTE Uttar Pradesh. 60 seats, ₹45,000 per year, admissions through JEECUP.",
  alternates: { canonical: "/" },
};

const facilityIcons = [FlaskConical, BookOpen, Monitor, Trophy, Zap, GraduationCap];

export default async function HomePage() {
  const content = await getContent();
  const { settings, home, courses, notices, gallery, testimonials, faculty } = content;
  const course = courses.find((item) => item.published) ?? courses[0];
  const latestNotices = [...notices]
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date))
    .slice(0, 4);
  const previewGallery = gallery.slice(0, 5);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.name,
    url: SITE_URL,
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/notices?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <JsonLd data={websiteSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(118deg,#effdfa_0%,#f9fdff_50%,#fff8e7_100%)]">
        <span className="color-orb -left-32 top-10 h-72 w-72 bg-sky-strong/15" aria-hidden />
        <span className="color-orb -right-24 -top-24 h-80 w-80 bg-gold/15" aria-hidden />
        <div className="container-page relative grid items-center gap-10 pb-12 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pb-16 lg:pt-16">
          <div className="relative">
            <p className="eyebrow">{home.hero.eyebrow}</p>
            <h1 className="mt-5 max-w-2xl text-[2.15rem] leading-[1.08] text-ink sm:text-[2.8rem] lg:text-[3.3rem]">
              {home.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-[0.975rem] leading-relaxed text-[#44534d] sm:text-[1.05rem]">
              {home.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/admissions#enquiry" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
                Admission enquiry
              </ButtonLink>
              <ButtonLink href="/courses/d-pharm" variant="outline">
                Explore D.Pharm
              </ButtonLink>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-2 text-[0.75rem] font-medium text-forest">
              <li className="flex items-center gap-2 rounded-full border border-forest/15 bg-white/75 px-3 py-2 shadow-sm">
                <BadgeCheck className="h-4 w-4 text-forest-soft" aria-hidden /> BTE Uttar Pradesh affiliation
              </li>
              <li className="flex items-center gap-2 rounded-full border border-gold/25 bg-gold-pale/70 px-3 py-2 text-ink shadow-sm">
                <BadgeCheck className="h-4 w-4 text-gold" aria-hidden /> {settings.approval}
              </li>
            </ul>
          </div>

          <div className="relative">
            <div
              className="pointer-events-none absolute -left-4 -top-4 hidden h-full w-full rounded-[1.25rem] border-2 border-gold/45 lg:block"
              aria-hidden
            />
            <div className="absolute -bottom-5 -right-5 hidden h-20 w-20 rounded-full border-[10px] border-sky bg-paper lg:block" aria-hidden />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-cream shadow-[0_24px_50px_-32px_rgba(16,42,67,0.55)] lg:aspect-[5/4]">
              <Image
                src={home.hero.image}
                alt={home.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/70 bg-white/65 px-3 py-2.5 text-[0.72rem] text-moss shadow-sm backdrop-blur">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden />
                Khairaha, Motigarpur · Sultanpur
              </span>
              <Link href="/gallery" className="inline-flex items-center gap-1 transition hover:text-forest">
                Campus gallery <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        {/* Key facts */}
        <div className="relative border-t border-line bg-white/65 backdrop-blur">
          <div className="container-page grid grid-cols-2 lg:grid-cols-4">
            {home.stats.map((stat, index) => (
              <div
                key={`${stat.label}-${index}`}
                className={[
                  "border-line py-5 lg:px-8",
                  index % 2 === 1 ? "border-l pl-5" : "pl-1",
                  index > 1 ? "border-t lg:border-t-0" : "",
                  index > 0 ? "lg:border-l" : "",
                  index === 0 ? "lg:pl-0" : "",
                ].join(" ")}
              >
                <p className="font-serif text-xl text-forest sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-moss">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission announcement */}
      {settings.admission.enabled ? (
        <section className="border-b border-gold/25 bg-[linear-gradient(90deg,#fff6db_0%,#fffdf4_52%,#e5f8ff_100%)]">
          <div className="container-page flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex shrink-0 items-center rounded-full border border-gold/40 bg-white/60 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold">
                Open
              </span>
              <p className="text-[0.9rem] leading-relaxed text-ink">
                <strong className="font-semibold">{settings.admission.headline}.</strong>{" "}
                <span className="text-[#4c5a54]">{settings.admission.note}</span>
              </p>
            </div>
            <Link
              href="/admissions"
              className="inline-flex shrink-0 items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:text-forest-deep"
            >
              Admission details <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </section>
      ) : null}

      {/* About */}
      <section className="container-page py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Image
                src={home.about.image}
                alt={home.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-moss">
                Established {settings.established}
              </p>
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-gold">
                PCI {settings.pciCode}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="eyebrow">{home.about.eyebrow}</p>
            <h2 className="mt-4 max-w-xl text-[1.8rem] leading-[1.15] sm:text-[2.3rem]">
              {home.about.title}
            </h2>
            <div className="prose-institute mt-5 max-w-xl">
              {home.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 space-y-3">
              {home.about.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.9rem] text-ink/85">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ButtonLink href="/about" variant="outline">
                About the institute
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-y border-line bg-[linear-gradient(135deg,#f4fcff_0%,#ffffff_48%,#fff8ea_100%)]">
        <div className="container-page py-14 lg:py-20">
          <SectionHeading
            eyebrow="Institute highlights"
            title="A small campus built around one professional programme."
            intro="Everything on campus supports the D.Pharm curriculum — from bench space to counselling guidance."
          />
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {home.highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04} className="surface-card group h-full p-5 transition-transform duration-300 hover:-translate-y-1">
                <p className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-pale font-serif text-sm text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[1.05rem] leading-snug text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-moss">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Course spotlight */}
      {course ? (
        <section className="relative overflow-hidden bg-[linear-gradient(120deg,#0c3d4a_0%,#087d79_56%,#0b7188_100%)] text-paper">
          <span className="color-orb -right-24 -top-20 h-96 w-96 bg-sky-strong/20" aria-hidden />
          <span className="color-orb -bottom-40 left-[28%] h-80 w-80 bg-gold/10" aria-hidden />
          <div className="container-page relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
            <Reveal>
              <p className="eyebrow text-gold-soft">Programme offered</p>
              <h2 className="mt-4 text-[1.9rem] leading-[1.14] text-paper sm:text-[2.5rem]">
                {course.name} — a two-year professional diploma.
              </h2>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-paper/75">
                {course.overview[0]}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-paper/15 pt-6 text-sm sm:grid-cols-3">
                {[
                  { term: "Duration", detail: course.duration },
                  { term: "Seats", detail: String(course.seats) },
                  { term: "Fee", detail: `${formatCurrency(course.feePerYear)} / year` },
                  { term: "Affiliation", detail: "BTE Uttar Pradesh" },
                  { term: "Approval", detail: course.approval },
                  { term: "Admission", detail: "JEECUP counselling" },
                ].map((row) => (
                  <div key={row.term}>
                    <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold-soft/80">
                      {row.term}
                    </dt>
                    <dd className="mt-1 text-[0.85rem] leading-snug text-paper">{row.detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`/courses/${course.slug}`} variant="light">
                  Course details
                </ButtonLink>
                <ButtonLink href="/fees" variant="ghost">
                  Fee structure
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="rounded-[1.25rem] border border-paper/20 bg-forest-deep/55 p-6 shadow-2xl backdrop-blur sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-paper/15 pb-4">
                <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                  Curriculum at a glance
                </h3>
                <GraduationCap className="h-5 w-5 text-paper/50" aria-hidden />
              </div>
              <div className="mt-5 space-y-6">
                {course.curriculum.map((year) => (
                  <div key={year.year}>
                    <p className="font-serif text-lg text-paper">{year.year}</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {year.subjects.slice(0, 6).map((subject) => (
                        <li key={subject} className="flex items-start gap-2 text-[0.8rem] leading-snug text-paper/70">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-soft" aria-hidden />
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-paper/15 pt-4 text-[0.72rem] leading-relaxed text-paper/55">
                Subject lists follow the prescribed BTE Uttar Pradesh diploma curriculum.
              </p>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Why choose */}
      <section className="bg-[linear-gradient(135deg,#eefbf8_0%,#f6fdff_55%,#eef6ff_100%)]">
        <div className="container-page py-16 lg:py-24">
          <SectionHeading eyebrow="Why RKYIOMS" title={home.whyChoose.title} intro={home.whyChoose.intro} />
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {home.whyChoose.items.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.05}>
                <div className="surface-card flex h-full gap-4 p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lilac font-serif text-sm text-forest">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[1.05rem] leading-snug text-ink">{item.title}</h3>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-[#51605a]">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="border-b border-line bg-paper">
        <div className="container-page py-16 lg:py-24">
          <SectionHeading
            eyebrow={home.facilities.eyebrow}
            title={home.facilities.title}
            intro={home.facilities.intro}
            aside={
              <ButtonLink href="/facilities" variant="outline">
                All facilities
              </ButtonLink>
            }
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { src: "/images/pharmacy-lab.jpg", alt: "Pharmacy laboratory benches", label: "Pharmacy laboratory" },
              { src: "/images/library.jpg", alt: "Library reading room", label: "Library & reading room" },
              { src: "/images/computer-lab.jpg", alt: "Computer laboratory desktops", label: "Computer laboratory" },
            ].map((tile, index) => (
              <Reveal key={tile.src} delay={index * 0.05}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-cream shadow-[0_18px_34px_-28px_rgba(16,42,67,0.6)]">
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.14em] text-moss">
                  <span className="h-px w-5 bg-gold" aria-hidden />
                  {tile.label}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {home.facilities.items.map((item, index) => {
              const Icon = facilityIcons[index % facilityIcons.length];
              return (
                <div key={item.title} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-strong/15 bg-sky text-forest">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[0.98rem] leading-snug text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-moss">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-b border-line bg-white/60">
        <div className="container-page py-16 lg:py-20">
          <SectionHeading
            eyebrow="Laboratory & library"
            title="Inside the campus."
            intro="Laboratory benches, the reading room and everyday teaching spaces."
            aside={
              <ButtonLink href="/gallery" variant="outline">
                Photo gallery
              </ButtonLink>
            }
          />
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {previewGallery.map((image, index) => (
              <Link
                key={image.id}
                href="/gallery"
                className={[
                  "group relative overflow-hidden bg-cream",
                  index === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-[1/1]" : "aspect-square",
                ].join(" ")}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={index === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3 pt-8 text-[0.7rem] text-paper opacity-0 transition-opacity group-hover:opacity-100">
                  {image.caption}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty introduction */}
      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Teaching at RKYIOMS</p>
            <h2 className="mt-4 max-w-xl text-[1.8rem] leading-[1.15] sm:text-[2.2rem]">
              Laboratory-first teaching, delivered in small batches.
            </h2>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-moss">
              The D.Pharm programme is delivered through lectures, practical sessions in the pharmacy and
              computer laboratories, and supervised internal assessment across four semesters. With 60
              sanctioned seats, students work in small groups rather than large anonymous batches.
            </p>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-moss">
              {faculty.length > 0
                ? "Individual teaching and non-teaching staff profiles are listed on the faculty page."
                : "Verified staff profiles are published on the faculty page as the department confirms them. For current staff details, please contact the institute office."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/faculty" variant="outline">
                Faculty directory
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost" className="!border-line !text-forest hover:!bg-cream">
                Contact the office
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-cream lg:aspect-auto">
            <Image
              src="/images/classroom.jpg"
              alt="Classroom teaching session at the institute"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Admission process */}
      <section className="border-y border-line bg-cream">
        <div className="container-page py-16 lg:py-24">
          <SectionHeading
            eyebrow="Admission process"
            title="Four steps from enquiry to enrolment."
            intro="Admissions follow the Uttar Pradesh JEECUP counselling process. The institute office can guide you through each step."
            aside={
              <ButtonLink href="/admissions" variant="primary">
                Admission information
              </ButtonLink>
            }
          />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {home.admissionSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.05} className="border-t border-line-dark pt-5">
                <span className="inline-flex h-8 w-8 items-center justify-center border border-forest/20 font-serif text-sm text-forest">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-[1.02rem] leading-snug text-ink">{step.title}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-[#51605a]">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Notices */}
      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow">Latest notices</p>
            <h2 className="mt-4 text-[1.8rem] leading-[1.15] sm:text-[2.2rem]">
              Announcements from the institute office.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-moss">
              Admission notices, examination updates and general circulars are published here.
            </p>
            <div className="mt-6">
              <ButtonLink href="/notices" variant="outline">
                All notices
              </ButtonLink>
            </div>
          </div>
          <NoticeList notices={latestNotices} />
        </div>
      </section>

      {/* Testimonials (only when the institute has published verified ones) */}
      {testimonials.length > 0 ? (
        <section className="border-y border-line bg-paper">
          <div className="container-page py-16 lg:py-20">
            <SectionHeading eyebrow="Student voices" title="In their own words." />
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Reveal key={testimonial.id} className="border-t border-line pt-5">
                  <blockquote className="font-serif text-[1.15rem] leading-[1.5] text-ink">
                    “{testimonial.quote}”
                  </blockquote>
                  <footer className="mt-4 text-[0.75rem] text-moss">
                    <span className="font-semibold text-ink">{testimonial.name}</span>
                    {testimonial.program ? ` · ${testimonial.program}` : ""}
                    {testimonial.year ? `, ${testimonial.year}` : ""}
                  </footer>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Contact CTA */}
      <section className="bg-forest text-paper">
        <div className="container-page grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
          <div>
            <p className="eyebrow text-gold-soft">Contact the institute</p>
            <h2 className="mt-4 max-w-xl text-[1.9rem] leading-[1.15] text-paper sm:text-[2.4rem]">
              {home.cta.title}
            </h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-paper/75">{home.cta.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/admissions#enquiry" variant="light">
                Send an enquiry
              </ButtonLink>
              <a
                href={telHref(settings.phones[0] ?? "")}
                className="inline-flex items-center gap-2.5 border border-paper/25 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:border-paper/60 hover:bg-paper/10"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {formatPhone(settings.phones[0] ?? "")}
              </a>
            </div>
          </div>
          <div className="border border-paper/15 p-6 sm:p-8">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
              Visit the campus
            </h3>
            <address className="mt-4 space-y-1 text-[0.9rem] not-italic leading-relaxed text-paper/80">
              <p className="font-medium text-paper">{settings.name}</p>
              <p>
                {settings.address.line1}, {settings.address.line2}
              </p>
              <p>
                {settings.address.district}, {settings.address.state} – {settings.address.pincode}
              </p>
            </address>
            <div className="mt-5 space-y-2 border-t border-paper/15 pt-4 text-[0.85rem] text-paper/75">
              <p className="flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5 text-gold-soft" aria-hidden /> {settings.officeHours}
              </p>
              <p className="flex items-center gap-2">
                <ArrowUpRight className="h-3.5 w-3.5 text-gold-soft" aria-hidden />
                <Link href="/contact" className="underline decoration-paper/30 underline-offset-4 hover:text-paper">
                  Map, directions and contact form
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
