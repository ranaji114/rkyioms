import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ram Kumar Yadav Institute of Medical Science, Sultanpur collects, uses and protects personal information submitted through admission enquiries and the contact form.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "Information we collect",
    body: [
      "When you submit the admission enquiry form, we collect the student's name, father's name, mobile number, email address (optional), highest qualification, course of interest, address and your message.",
      "When you submit the contact form, we collect your name, mobile number, email address, subject and message.",
      "When you call, email or message the institute office, we may record the details you provide so that we can respond to your query.",
    ],
  },
  {
    title: "Why we use it",
    body: [
      "We use enquiry details only to respond to your admission or general query, to guide you through JEECUP counselling and document verification, and to maintain a record of the enquiry for follow-up.",
      "We do not sell, rent or trade personal information. We do not use enquiry details for unrelated marketing.",
    ],
  },
  {
    title: "Sharing with third parties",
    body: [
      "We do not share your personal information with third parties except where required by law, by a competent authority, or to comply with an admission or examination process that you have asked us to assist with.",
      "Our website links to official portals such as JEECUP, the Board of Technical Education Uttar Pradesh and the Uttar Pradesh scholarship portal. Those websites operate under their own privacy policies.",
    ],
  },
  {
    title: "Cookies and analytics",
    body: [
      "This website uses only the cookies necessary for its operation, including a secure session cookie when an authorised administrator signs in to the content dashboard.",
      "We do not set advertising or cross-site tracking cookies. The embedded Google Map on the contact page is provided by Google and may set cookies when it loads; it is loaded lazily and only when you reach that section.",
    ],
  },
  {
    title: "Data retention and security",
    body: [
      "Enquiry records are retained for as long as needed to respond to the query and to meet the institute's administrative requirements, after which they are removed.",
      "Access to enquiry records is restricted to authorised institute staff. Enquiries are stored on access-controlled servers, and the public website has no direct access to the database.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You may ask us to correct or delete the enquiry details you have submitted, or to stop contacting you, by writing to the institute office using the contact details below.",
      "You may also choose not to submit an enquiry form and to contact the institute by telephone instead.",
    ],
  },
];

export default async function PrivacyPage() {
  const { settings } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Privacy policy"
        title="How we handle your information."
        intro="This policy explains what we collect through this website, why we collect it and how it is protected."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]}
        meta={
          <p className="text-[0.68rem] uppercase tracking-[0.12em] text-moss">
            Last updated: 29 November 2026
          </p>
        }
      />

      <section className="container-page py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article className="max-w-3xl">
            {sections.map((section, index) => (
              <div key={section.title} className={index === 0 ? "" : "mt-9 border-t border-line pt-8"}>
                <h2 className="text-[1.3rem] leading-snug text-ink">{section.title}</h2>
                <div className="prose-institute mt-3 text-[0.92rem]">
                  {section.body.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-10 border-t border-line pt-8">
              <h2 className="text-[1.3rem] leading-snug text-ink">Contact for privacy requests</h2>
              <div className="prose-institute mt-3 text-[0.92rem]">
                <p>
                  {settings.name}
                  <br />
                  {settings.address.line1}, {settings.address.line2}, {settings.address.district},{" "}
                  {settings.address.state} – {settings.address.pincode}
                </p>
                <p>
                  Email:{" "}
                  <a href={`mailto:${settings.email}`} className="break-all">
                    {settings.email}
                  </a>
                  <br />
                  Phone: {settings.phones.map((phone) => `+91 ${phone}`).join(", ")}
                </p>
              </div>
            </div>
          </article>

          <aside>
            <div className="border border-line bg-cream p-5">
              <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold">
                On this page
              </h2>
              <ul className="mt-3 space-y-2 text-[0.82rem]">
                {sections.map((section) => (
                  <li key={section.title} className="text-moss">
                    {section.title}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-4 inline-block border-t border-line pt-3 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-deep"
              >
                Contact the institute
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
