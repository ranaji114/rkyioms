import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { SectionForm } from "@/components/admin/section-form";
import { contactFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Contact information" };
export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Website content"
        title="Contact information"
        description="Address, phone numbers, WhatsApp, email, office hours and the map search text used on the contact page and in the footer."
        publicHref="/contact"
        publicLabel="View contact page"
      />
      <SectionForm
        sectionKey="settings"
        fields={contactFields}
        initial={content.settings as unknown as Record<string, unknown>}
      />
    </div>
  );
}
