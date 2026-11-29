import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { CollectionManager } from "@/components/admin/collection-manager";
import { feeFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Fee structure" };
export const dynamic = "force-dynamic";

export default async function AdminFeesPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Academics"
        title="Fee structure"
        description="Fee lines shown in the public fee table. The course fee per year is edited separately in the Courses section."
        publicHref="/fees"
        publicLabel="View fee page"
      />
      <CollectionManager
        sectionKey="fees"
        fields={feeFields}
        initial={content.fees as unknown as Record<string, unknown>[]}
        itemLabelKey="particular"
        singular="fee line"
        helper="The total is calculated automatically from these lines. Update the course tuition fee in Courses so the course pages and admission sections stay consistent."
      />
    </div>
  );
}
