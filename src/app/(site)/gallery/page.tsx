import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Photo Gallery — Campus, Laboratories & Library",
  description:
    "Photographs of the RKYIOMS Sultanpur campus: academic building, pharmacy laboratories, computer laboratory, library, classrooms and institute events.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const { gallery } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Photo gallery"
        title="A look around the campus."
        intro="Teaching spaces, laboratories, the library and campus life at Khairaha, Motigarpur. Use the filters to browse by area."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Photo gallery" }]}
        meta={
          <div className="border border-line bg-paper px-5 py-4">
            <p className="font-serif text-2xl text-forest">{gallery.length}</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.14em] text-moss">Photographs</p>
          </div>
        }
      />

      <section className="container-page py-12 lg:py-16">
        <GalleryGrid images={gallery} />
      </section>

      <section className="border-t border-line bg-cream">
        <div className="container-page flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-relaxed text-moss">
            The institute office updates campus photography. If you would like to visit and see the
            laboratories and library in person, contact the office to arrange a campus visit.
          </p>
          <ButtonLink href="/contact" variant="outline">
            Plan a campus visit
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
