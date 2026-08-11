import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Quality & HSE",
  description:
    "Quality, health, safety, and environment framework for HBS Steel Solutions with process-focused execution and inspection discipline.",
};

const qualityBlocks = [
  "Quality Assurance",
  "Inspection",
  "Process Control",
  "Quality Commitment",
];

const hseBlocks = [
  "Safety",
  "Health",
  "Environment",
  "Workplace Safety",
];

export default function QualityHsePage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Quality & HSE"
        title="Quality-Driven and Safety-Focused Delivery"
        description="HBS applies a structured quality and HSE approach throughout planning, fabrication, installation, and handover stages."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Quality Framework"
          title="Control, Inspection, and Traceability"
          description="Project execution is guided by measurable process control and inspection checkpoints to support reliability and consistency."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {qualityBlocks.map((item) => (
            <article key={item} className="rounded-lg border border-steel-300 bg-surface px-4 py-3">
              <h2 className="text-sm font-semibold text-steel-900">{item}</h2>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8">
          <SectionHeader
            eyebrow="HSE Focus"
            title="Safe and Responsible Site Practices"
            description="Operational safety and environmental awareness are embedded in day-to-day execution, site coordination, and workforce practices."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {hseBlocks.map((item) => (
              <article key={item} className="rounded-lg border border-steel-300 bg-surface px-4 py-3">
                <h2 className="text-sm font-semibold text-steel-900">{item}</h2>
              </article>
            ))}
          </div>
          <p className="rounded-lg border border-dashed border-steel-300 bg-surface px-4 py-3 text-sm text-steel-700">
            Certifications are not listed here unless officially provided and verified.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-14 md:px-6 md:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-steel-300 bg-surface p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Quality & Safety Inquiry</p>
            <p className="mt-2 text-lg font-semibold text-steel-900">Discuss quality and HSE expectations for your project scope.</p>
          </div>
          <Link href="/contact" className="rounded-md bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-400">
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
