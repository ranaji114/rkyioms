import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { CollectionManager } from "@/components/admin/collection-manager";
import { facultyFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Faculty" };
export const dynamic = "force-dynamic";

export default async function AdminFacultyPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Academics"
        title="Faculty & staff"
        description="Individual teaching and non-teaching staff profiles. The faculty page shows a verification notice while this list is empty."
        publicHref="/faculty"
        publicLabel="View faculty"
      />
      <CollectionManager
        sectionKey="faculty"
        fields={facultyFields}
        initial={content.faculty as unknown as Record<string, unknown>[]}
        itemLabelKey="name"
        singular="faculty member"
        helper="Only add profiles the institute has verified. Do not publish names, qualifications or designations that have not been confirmed."
      />
    </div>
  );
}
