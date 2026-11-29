import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatCurrency, formatPhone, telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Fee Structure — D.Pharm Fee at RKYIOMS Sultanpur",
  description:
    "Published D.Pharm fee structure at RKYIOMS Sultanpur: ₹45,000 per academic year, 60 sanctioned seats. Fee details for the current session and guidance on payment at the institute office.",
  alternates: { canonical: "/fees" },
};

export default async function FeesPage() {
  const { fees, courses, settings } = await getContent();
  const course = courses.find((item) => item.published);
  const total = fees.reduce((sum, row) => sum + row.amount, 0);

  return (
    <>
      <PageHero
        eyebrow="Fee structure"
        title="Published fees, without hidden extras."
        intro="The institute publishes the D.Pharm fee openly so that families can plan for the two-year programme. Fees are payable per academic year."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Fee structure" }]}
        meta={
          course ? (
            <div className="border border-line bg-paper px-5 py-4">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold">
                D.Pharm tuition
              </p>
              <p className="mt-1 font-serif text-xl text-ink">
                {formatCurrency(course.feePerYear)} <span className="text-sm text-moss">/ year</span>
              </p>
              <p className="mt-1 text-[0.72rem] text-moss">{course.seats} sanctioned seats</p>
            </div>
          ) : null
        }
      />

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Session fees"
              title="Fee schedule."
              intro="The table below is maintained by the institute office and reflects the currently published fee."
            />

            <div className="mt-8 overflow-x-auto border border-line bg-white">
              <table className="w-full min-w-[34rem] border-collapse text-left">
                <caption className="sr-only">D.Pharm fee structure at RKYIOMS</caption>
                <thead>
                  <tr className="bg-cream">
                    <th scope="col" className="px-5 py-3 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-moss">
                      Particular
                    </th>
                    <th scope="col" className="px-5 py-3 text-right text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-moss">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {fees.map((row) => (
                    <tr key={row.id}>
                      <th scope="row" className="px-5 py-4 align-top text-[0.9rem] font-normal text-ink">
                        {row.particular}
                        {row.note ? (
                          <span className="mt-1 block text-[0.75rem] font-normal leading-relaxed text-moss">
                            {row.note}
                          </span>
                        ) : null}
                      </th>
                      <td className="whitespace-nowrap px-5 py-4 text-right align-top text-[0.95rem] font-medium text-ink">
                        {formatCurrency(row.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                {fees.length > 0 ? (
                  <tfoot>
                    <tr className="border-t border-line bg-cream">
                      <th scope="row" className="px-5 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink">
                        Total listed
                      </th>
                      <td className="px-5 py-4 text-right font-serif text-lg text-forest">
                        {formatCurrency(total)}
                      </td>
                    </tr>
                  </tfoot>
                ) : null}
              </table>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-[1.15rem] text-ink">What the fee covers</h2>
                <ul className="mt-3 space-y-2.5 text-[0.87rem] leading-relaxed text-ink/80">
                  <li className="border-t border-line pt-2.5">
                    Tuition for the D.Pharm programme as prescribed for the academic year.
                  </li>
                  <li className="border-t border-line pt-2.5">
                    Access to the institute&apos;s laboratories, library and classrooms.
                  </li>
                  <li className="border-t border-line pt-2.5">
                    Internal assessment and academic administration at the institute.
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="text-[1.15rem] text-ink">Before you pay</h2>
                <ul className="mt-3 space-y-2.5 text-[0.87rem] leading-relaxed text-ink/80">
                  <li className="border-t border-line pt-2.5">
                    Pay only at the institute office or through the officially advised channel. The
                    institute does not authorise agents to collect fees.
                  </li>
                  <li className="border-t border-line pt-2.5">
                    Ask for a receipt for every payment and keep it safely.
                  </li>
                  <li className="border-t border-line pt-2.5">
                    Confirm any refund or adjustment policy in writing with the office before paying.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex items-start gap-3 border border-line bg-cream p-5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <p className="text-[0.8rem] leading-relaxed text-moss">
                Examination fees, statutory charges or charges payable to the Board are not listed here
                unless explicitly stated. The institute office will confirm the total payable amount for
                the current session before you report for admission.
              </p>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-white p-6">
              <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                Fee enquiries
              </h2>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-moss">
                For a fee receipt copy or clarification about instalments, contact the office.
              </p>
              <div className="mt-4 space-y-2 text-[0.85rem]">
                {settings.phones.map((phone) => (
                  <a key={phone} href={telHref(phone)} className="block text-ink hover:text-forest">
                    {formatPhone(phone)}
                  </a>
                ))}
                <a href={`mailto:${settings.email}`} className="block break-all text-ink hover:text-forest">
                  {settings.email}
                </a>
              </div>
            </div>
            <div className="bg-forest p-6 text-paper">
              <h2 className="text-[1.1rem]">Admission {settings.admission.session}</h2>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-paper/70">
                Complete the enquiry form to confirm seat availability before paying any fee.
              </p>
              <ButtonLink href="/admissions#enquiry" variant="light" className="mt-4 w-full">
                Enquire now
              </ButtonLink>
            </div>
            <div className="border border-line p-5">
              <Link
                href="/courses/d-pharm"
                className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-deep"
              >
                D.Pharm course details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
