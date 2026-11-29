import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/site/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_URL,
  formatPhone,
  fullAddress,
  telHref,
  whatsappHref,
} from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us — RKYIOMS Sultanpur",
  description:
    "Contact Ram Kumar Yadav Institute of Medical Science, Khairaha, Motigarpur, Jaisinghpur, Sultanpur (U.P.) 228141. Phone 9451774735 / 7309648150, email directorrky007@gmail.com.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { settings } = await getContent();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(settings.mapQuery)}`;

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${settings.name}`,
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "CollegeOrUniversity",
      name: settings.name,
      telephone: settings.phones.map((phone) => `+91-${phone}`),
      email: settings.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${settings.address.line1}, ${settings.address.line2}`,
        addressLocality: settings.address.district,
        addressRegion: settings.address.state,
        postalCode: settings.address.pincode,
        addressCountry: "IN",
      },
    },
  };

  return (
    <>
      <JsonLd data={contactSchema} />
      <PageHero
        eyebrow="Contact us"
        title="Talk to the institute office."
        intro="Admission queries, fee receipts, document verification and campus visits are handled at the Khairaha campus office. Call, message or write to us."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="container-page py-12 lg:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-line bg-white p-5">
            <MapPin className="h-5 w-5 text-gold" aria-hidden />
            <h2 className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-moss">
              Campus address
            </h2>
            <address className="mt-2 text-[0.87rem] not-italic leading-relaxed text-ink">
              {settings.address.line1},<br />
              {settings.address.line2},<br />
              {settings.address.district}, {settings.address.state} – {settings.address.pincode}
            </address>
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-deep"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden /> Get directions
            </a>
          </div>

          <div className="border border-line bg-white p-5">
            <Phone className="h-5 w-5 text-gold" aria-hidden />
            <h2 className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-moss">
              Call the office
            </h2>
            <div className="mt-2 space-y-1 text-[0.87rem]">
              {settings.phones.map((phone) => (
                <a key={phone} href={telHref(phone)} className="block text-ink hover:text-forest">
                  {formatPhone(phone)}
                </a>
              ))}
            </div>
            <a
              href={whatsappHref(settings.whatsapp, "Hello RKYIOMS, I would like to enquire about admission.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-deep"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
            </a>
          </div>

          <div className="border border-line bg-white p-5">
            <Mail className="h-5 w-5 text-gold" aria-hidden />
            <h2 className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-moss">
              Email
            </h2>
            <a
              href={`mailto:${settings.email}`}
              className="mt-2 block break-all text-[0.87rem] text-ink hover:text-forest"
            >
              {settings.email}
            </a>
            <p className="mt-3 text-[0.75rem] leading-relaxed text-moss">
              Please include your full name and mobile number in any email.
            </p>
          </div>

          <div className="border border-line bg-white p-5">
            <Clock className="h-5 w-5 text-gold" aria-hidden />
            <h2 className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-moss">
              Office hours
            </h2>
            <p className="mt-2 text-[0.87rem] leading-relaxed text-ink">{settings.officeHours}</p>
            <p className="mt-3 text-[0.75rem] leading-relaxed text-moss">
              Closed on Sundays and public holidays.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page pb-12 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-[1.6rem] leading-tight text-ink sm:text-[1.9rem]">Find us on the map</h2>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-moss">
              {fullAddress(settings.address)}
            </p>
            <div className="mt-5 aspect-[4/3] overflow-hidden border border-line bg-cream">
              <iframe
                src={mapSrc}
                title={`Map showing the location of ${settings.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-[0.72rem] leading-relaxed text-moss">
              The map is provided by Google Maps. If it does not load, use the directions link above.
            </p>
          </div>

          <div>
            <h2 className="text-[1.6rem] leading-tight text-ink sm:text-[1.9rem]">Send a message</h2>
            <p className="mt-2 mb-5 text-[0.88rem] leading-relaxed text-moss">
              For admission queries, use the{" "}
              <a href="/admissions#enquiry" className="text-forest underline underline-offset-2">
                admission enquiry form
              </a>{" "}
              so that we capture your qualification and course interest. Use this form for everything else.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
