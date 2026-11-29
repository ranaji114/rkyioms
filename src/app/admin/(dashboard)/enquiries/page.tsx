import type { Metadata } from "next";
import { listEnquiries } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/page-header";
import { EnquiryManager } from "@/components/admin/enquiry-manager";

export const metadata: Metadata = { title: "Admission enquiries" };
export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const enquiries = await listEnquiries();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Admissions desk"
        title="Admission enquiries"
        description="Every submission from the public admission enquiry and contact forms. Update the status as you follow up, and keep internal notes for the office."
        publicHref="/admissions#enquiry"
        publicLabel="Open form"
      />
      <EnquiryManager initial={enquiries} />
    </div>
  );
}
