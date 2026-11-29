import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { CollectionManager } from "@/components/admin/collection-manager";
import { documentFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Documents" };
export const dynamic = "force-dynamic";

export default async function AdminDocumentsPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Academics"
        title="Prospectus & approval documents"
        description="Upload the prospectus, affiliation letters, approval documents and other PDFs. Published documents appear on the D.Pharm course page."
        publicHref="/courses/d-pharm"
        publicLabel="View course page"
      />
      <CollectionManager
        sectionKey="documents"
        fields={documentFields}
        initial={content.documents as unknown as Record<string, unknown>[]}
        itemLabelKey="title"
        singular="document"
        helper="PDF uploads are limited to 8 MB. Publish only documents the institute is authorised to share publicly."
      />
    </div>
  );
}
