import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { usedMachinery } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Used Machinery",
  description:
    "Professional used machinery division for industrial fabrication equipment, laser systems, presses, and workshop machines.",
};

export default function UsedMachineryPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Used Machinery"
        title="Industrial Machinery Marketplace Division"
        description="A structured platform for sourcing pre-owned fabrication and workshop equipment aligned with industrial production needs."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Equipment Portfolio"
          title="Fabrication and Workshop Machinery Categories"
          description="Machine categories are presented for clear browsing and technical inquiry planning."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {usedMachinery.map((machine) => (
            <article key={machine} className="rounded-xl border border-steel-300 bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">Used Equipment</p>
              <h3 className="mt-2 text-lg font-semibold text-steel-900">{machine}</h3>
              <p className="mt-2 text-sm text-steel-700">
                Contact our team for availability, condition details, and commercial terms.
              </p>
              <Link href="/contact" className="mt-4 inline-flex text-sm font-semibold text-accent-500 hover:text-accent-400">
                Request Availability
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
