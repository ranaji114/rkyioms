import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { CollectionManager } from "@/components/admin/collection-manager";
import { galleryFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Photo gallery" };
export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Academics"
        title="Photo gallery"
        description="Upload campus photographs, write descriptive alt text and organise images by category. Images are optimised automatically by the website."
        publicHref="/gallery"
        publicLabel="View gallery"
      />
      <CollectionManager
        sectionKey="gallery"
        fields={galleryFields}
        initial={content.gallery as unknown as Record<string, unknown>[]}
        itemLabelKey="caption"
        singular="photograph"
        helper="Upload JPG, PNG or WebP images up to 8 MB. Alt text describes the photograph for screen readers and search engines — please write it carefully."
      />
    </div>
  );
}
