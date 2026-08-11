import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio structure for HBS Steel Solutions projects. Placeholder format prepared for verified project entries only.",
};

const placeholderProjects = [1, 2, 3, 4, 5, 6];

export default function ProjectsPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Projects / Portfolio"
        title="Project Portfolio Framework"
        description="This portfolio is intentionally structured for verified project data only. No unconfirmed project claims are published."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Portfolio Structure"
          title="Prepared for Approved Project Entries"
          description="Each project card uses a standard information model to ensure consistent technical and commercial presentation."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {placeholderProjects.map((item) => (
            <article key={item} className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-base font-semibold text-steel-900">PROJECT NAME</h3>
              <p className="mt-3 text-xs uppercase tracking-[0.12em] text-steel-500">CLIENT</p>
              <p className="text-sm text-steel-700">To be provided</p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-steel-500">LOCATION</p>
              <p className="text-sm text-steel-700">To be provided</p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-steel-500">SCOPE</p>
              <p className="text-sm text-steel-700">To be provided</p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-steel-500">YEAR</p>
              <p className="text-sm text-steel-700">To be provided</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 rounded-xl border border-steel-300 bg-surface p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Submit Project Data</p>
            <p className="mt-2 text-lg font-semibold text-steel-900">Share verified project information for publication.</p>
          </div>
          <Link href="/contact" className="rounded-md bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-400">
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
