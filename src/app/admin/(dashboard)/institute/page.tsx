import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { SectionForm } from "@/components/admin/section-form";
import { instituteFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Institute details" };
export const dynamic = "force-dynamic";

export default async function AdminInstitutePage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Website content"
        title="Institute details"
        description="Name, affiliation, approval and the institute codes used across the website, structured data and footer."
        publicHref="/about"
        publicLabel="View about page"
      />
      <SectionForm
        sectionKey="settings"
        fields={instituteFields}
        initial={content.settings as unknown as Record<string, unknown>}
      />
    </div>
  );
}
