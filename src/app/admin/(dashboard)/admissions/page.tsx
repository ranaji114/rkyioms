import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { SectionForm } from "@/components/admin/section-form";
import { admissionsFields, announcementFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Admissions content" };
export const dynamic = "force-dynamic";

export default async function AdminAdmissionsPage() {
  const content = await getContent();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Website content"
        title="Admissions"
        description="Control the admission announcement banner and the admission information page: process steps, documents and instructions."
        publicHref="/admissions"
        publicLabel="View admissions"
      />

      <section>
        <h2 className="text-[1rem] font-medium text-ink">Announcement banner</h2>
        <p className="mt-1 mb-4 text-[0.8rem] text-moss">
          The banner appears above the navigation on every public page and in the admission sections.
        </p>
        <SectionForm
          sectionKey="settings"
          fields={announcementFields}
          initial={content.settings as unknown as Record<string, unknown>}
        />
      </section>

      <section>
        <h2 className="text-[1rem] font-medium text-ink">Admission page content</h2>
        <p className="mt-1 mb-4 text-[0.8rem] text-moss">
          Intro copy, counselling steps, the document checklist and office instructions.
        </p>
        <SectionForm
          sectionKey="admissions"
          fields={admissionsFields}
          initial={content.admissions as unknown as Record<string, unknown>}
        />
      </section>
    </div>
  );
}
