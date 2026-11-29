import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { SectionForm } from "@/components/admin/section-form";
import { managementFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Management" };
export const dynamic = "force-dynamic";

export default async function AdminManagementPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Website content"
        title="Management & governing body"
        description="The manager's message and the governing body member list shown on the management page."
        publicHref="/management"
        publicLabel="View management"
      />
      <SectionForm
        sectionKey="management"
        fields={managementFields}
        initial={content.management as unknown as Record<string, unknown>}
      />
    </div>
  );
}
