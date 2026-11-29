import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { CollectionManager } from "@/components/admin/collection-manager";
import { courseFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Courses" };
export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Academics"
        title="Courses & programmes"
        description="Programme details, seats, fees, eligibility, curriculum, admission steps and careers. Unpublished courses are hidden from the website."
        publicHref="/courses"
        publicLabel="View courses"
      />
      <CollectionManager
        sectionKey="courses"
        fields={courseFields}
        initial={content.courses as unknown as Record<string, unknown>[]}
        itemLabelKey="name"
        singular="course"
        helper="The URL slug is used for the course detail page (for example /courses/d-pharm). Keep the D.Pharm slug as d-pharm so existing links keep working."
      />
    </div>
  );
}
