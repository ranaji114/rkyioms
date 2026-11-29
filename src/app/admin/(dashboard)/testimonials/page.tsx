import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { CollectionManager } from "@/components/admin/collection-manager";
import { testimonialFields } from "@/lib/admin-schema";

export const metadata: Metadata = { title: "Testimonials" };
export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const content = await getContent();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Academics"
        title="Student testimonials"
        description="Verified student testimonials. The section is hidden on the homepage until at least one testimonial is published."
        publicHref="/"
        publicLabel="View homepage"
      />
      <CollectionManager
        sectionKey="testimonials"
        fields={testimonialFields}
        initial={content.testimonials as unknown as Record<string, unknown>[]}
        itemLabelKey="name"
        singular="testimonial"
        helper="Publish only testimonials the student has given with consent. Do not write testimonials on a student's behalf."
      />
    </div>
  );
}
