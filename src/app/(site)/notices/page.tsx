import type { Metadata } from "next";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { NoticeList } from "@/components/site/notice-list";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Latest Notices & Announcements",
  description:
    "Admission notices, examination updates and institute announcements from Ram Kumar Yadav Institute of Medical Science, Sultanpur.",
  alternates: { canonical: "/notices" },
};

export default async function NoticesPage() {
  const { notices } = await getContent();
  const sorted = [...notices].sort(
    (a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date),
  );
  const categories = Array.from(new Set(sorted.map((notice) => notice.category)));

  return (
    <>
      <PageHero
        eyebrow="Latest notices"
        title="Announcements from the institute office."
        intro="Admission circulars, examination information and general notices are published here. Pinned notices appear first."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Notices" }]}
        meta={
          <div className="border border-line bg-paper px-5 py-4 text-left">
            <p className="font-serif text-2xl text-forest">{sorted.length}</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.14em] text-moss">Published notices</p>
            {categories.length > 0 ? (
              <p className="mt-2 text-[0.68rem] text-moss">{categories.join(" · ")}</p>
            ) : null}
          </div>
        }
      />

      <section className="container-page py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <div>
            <NoticeList
              notices={sorted}
              emptyMessage="No notices have been published yet. Please check back after the next institute circular."
            />
          </div>
          <aside className="space-y-5">
            <div className="border border-line bg-white p-6">
              <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                Looking for something?
              </h2>
              <p className="mt-2 text-[0.83rem] leading-relaxed text-moss">
                Admission dates and counselling steps are summarised on the admissions page. Fee details
                are published on the fee structure page.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <ButtonLink href="/admissions" variant="outline" className="w-full">
                  Admission information
                </ButtonLink>
                <ButtonLink href="/fees" variant="outline" className="w-full">
                  Fee structure
                </ButtonLink>
              </div>
            </div>
            <div className="bg-forest p-6 text-paper">
              <h2 className="text-[1.05rem]">Official portals</h2>
              <ul className="mt-3 space-y-2 text-[0.82rem] text-paper/75">
                <li>
                  <a
                    href="https://bteup.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-paper/30 underline-offset-4 hover:text-paper"
                  >
                    BTE Uttar Pradesh
                  </a>
                </li>
                <li>
                  <a
                    href="https://jeecup.admissions.nic.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-paper/30 underline-offset-4 hover:text-paper"
                  >
                    JEECUP counselling
                  </a>
                </li>
                <li>
                  <a
                    href="http://scholarship.up.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-paper/30 underline-offset-4 hover:text-paper"
                  >
                    UP scholarship portal
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
