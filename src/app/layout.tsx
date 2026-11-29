import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { getContent } from "@/lib/content-store";
import { SITE_URL } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RKYIOMS — D.Pharm College in Sultanpur, Uttar Pradesh",
    template: "%s | RKYIOMS Sultanpur",
  },
  description:
    "Ram Kumar Yadav Institute of Medical Science (RKYIOMS), Khairaha, Motigarpur, Jaisinghpur, Sultanpur, offers a two-year Diploma in Pharmacy affiliated to BTE Uttar Pradesh. 60 sanctioned seats, ₹45,000 per year.",
  applicationName: "RKYIOMS",
  keywords: [
    "pharmacy college in Sultanpur",
    "D.Pharm college in Sultanpur",
    "diploma in pharmacy admission",
    "pharmacy institute in Uttar Pradesh",
    "RKYIOMS",
    "BTE college code 2529",
  ],
  authors: [{ name: "Ram Kumar Yadav Institute of Medical Science" }],
  openGraph: {
    type: "website",
    siteName: "Ram Kumar Yadav Institute of Medical Science",
    title: "RKYIOMS — D.Pharm College in Sultanpur, Uttar Pradesh",
    description:
      "A two-year Diploma in Pharmacy at Khairaha, Motigarpur, Sultanpur. Affiliated to BTE Uttar Pradesh, AICTE approved, 60 seats, ₹45,000 per year.",
    url: SITE_URL,
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-campus.jpg",
        width: 1392,
        height: 752,
        alt: "The RKYIOMS academic building and campus lawn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RKYIOMS — D.Pharm College in Sultanpur",
    description:
      "Diploma in Pharmacy at Khairaha, Motigarpur, Sultanpur. Affiliated to BTE Uttar Pradesh.",
    images: ["/images/hero-campus.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#14453a",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getContent();

  const organisationSchema = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    "@id": `${SITE_URL}/#institute`,
    name: settings.name,
    alternateName: settings.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/images/hero-campus.jpg`,
    description:
      "Ram Kumar Yadav Institute of Medical Science is a pharmacy institute at Khairaha, Motigarpur, Jaisinghpur, Sultanpur, Uttar Pradesh, offering a two-year Diploma in Pharmacy affiliated to the Board of Technical Education, Uttar Pradesh.",
    foundingDate: settings.established,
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
    areaServed: ["Sultanpur", "Jaisinghpur", "Ambedkar Nagar", "Jaunpur", "Uttar Pradesh"],
    identifier: [
      { "@type": "PropertyValue", name: "PCI institute code", value: settings.pciCode },
      { "@type": "PropertyValue", name: "BTE college code", value: settings.bteCode },
    ],
    ...(settings.social.facebook || settings.social.instagram || settings.social.youtube
      ? {
          sameAs: [settings.social.facebook, settings.social.instagram, settings.social.youtube].filter(
            Boolean,
          ),
        }
      : {}),
  };

  return (
    <html lang="en-IN" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to main content
        </a>
        {children}
        <JsonLd data={organisationSchema} />
      </body>
    </html>
  );
}
