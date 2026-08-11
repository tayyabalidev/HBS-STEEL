import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { industriesServed } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry coverage across oil and gas, petrochemical, construction, infrastructure, manufacturing, logistics, and public-sector projects.",
};

export default function IndustriesPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Industries"
        title="Sector-Focused Steel Execution Capability"
        description="HBS supports diverse industrial sectors where reliability, coordination, and technical execution are critical."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Industries Served"
          title="Built for Demanding Project Environments"
          description="Our capability model aligns with sectors that require schedule certainty, quality consistency, and integrated steel delivery."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industriesServed.map((industry) => (
            <article key={industry} className="rounded-lg border border-steel-300 bg-surface px-4 py-3">
              <h3 className="text-sm font-semibold text-steel-900">{industry}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 rounded-xl border border-steel-300 bg-surface p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Industry Project Support</p>
            <p className="mt-2 text-lg font-semibold text-steel-900">Request capability alignment for your sector.</p>
          </div>
          <Link href="/contact" className="rounded-md bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-400">
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
