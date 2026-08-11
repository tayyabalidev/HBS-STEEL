import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { turnkeyWorkflow } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Turnkey Projects",
  description:
    "End-to-end turnkey steel project execution from consultation and engineering through fabrication, erection, and final handover.",
};

export default function TurnkeyProjectsPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Turnkey Projects"
        title="End-to-End Project Delivery Framework"
        description="HBS Steel Solutions and Workshop provides a complete project execution workflow for integrated steel delivery."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Execution Timeline"
          title="Integrated 11-Stage Delivery Process"
          description="Each stage is structured for coordination, quality control, and schedule visibility across engineering, fabrication, and site work."
        />

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {turnkeyWorkflow.map((step, index) => (
            <article key={step} className="rounded-lg border border-steel-300 bg-surface px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-sm font-semibold text-steel-900">{step}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 rounded-xl border border-steel-300 bg-surface p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Project Inquiry</p>
            <p className="mt-2 text-lg font-semibold text-steel-900">Discuss your turnkey scope with our team.</p>
          </div>
          <Link href="/contact" className="rounded-md bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-400">
            Start Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
