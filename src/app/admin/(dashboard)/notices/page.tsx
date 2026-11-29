import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { CollectionManager } from "@/components/admin/collection-manager";
import { noticeFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Notices" };
export const dynamic = "force-dynamic";

export default async function AdminNoticesPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Academics"
        title="Notices & announcements"
        description="Publish, edit and delete notices. Pinned notices appear first on the homepage and notices page. Attach a PDF for detailed circulars."
        publicHref="/notices"
        publicLabel="View notices"
      />
      <CollectionManager
        sectionKey="notices"
        fields={noticeFields}
        initial={content.notices as unknown as Record<string, unknown>[]}
        itemLabelKey="title"
        singular="notice"
        helper="Each notice gets its own public page at /notices/<id>. Changes are live immediately after saving."
      />
    </div>
  );
}
