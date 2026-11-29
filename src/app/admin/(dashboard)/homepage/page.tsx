import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { SectionForm } from "@/components/admin/section-form";
import { homeFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Homepage content" };
export const dynamic = "force-dynamic";

export default async function AdminHomepagePage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Website content"
        title="Homepage"
        description="Hero headline, key facts, about section, highlights, facilities, admission steps and the closing call to action. Changes appear on the homepage as soon as you save."
        publicHref="/"
        publicLabel="View homepage"
      />
      <SectionForm
        sectionKey="home"
        fields={homeFields}
        initial={content.home as unknown as Record<string, unknown>}
      />
    </div>
  );
}
