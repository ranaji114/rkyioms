import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { listEnquiries } from "@/lib/content-store";
import { AdminNav } from "@/components/admin/admin-nav";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  let newEnquiries = 0;
  try {
    const enquiries = await listEnquiries();
    newEnquiries = enquiries.filter((enquiry) => enquiry.status === "new").length;
  } catch (error) {
    console.error("[admin] could not load enquiry count", error);
  }

  return (
    <div className="min-h-screen lg:pl-64">
      <AdminNav email={session.sub} newEnquiries={newEnquiries} />
      <main className="mx-auto w-full max-w-[1100px] px-5 pb-16 pt-5 lg:px-8 lg:pt-8">{children}</main>
    </div>
  );
}
