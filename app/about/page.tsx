import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { corePositioning } from "@/content/company-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HBS Steel Solutions and Workshop, our engineering-driven approach, core capabilities, and commitment to precision, quality, and reliability.",
};

const values = ["Precision", "Strength", "Quality", "Reliability", "Technology", "Professionalism"];

export default function AboutPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="About HBS"
        title="Engineering Excellence in Steel Solutions"
        description="HBS Steel Solutions and Workshop delivers integrated steel engineering, fabrication, construction, and installation capability for industrial and infrastructure clients across Saudi Arabia and the GCC."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Who We Are"
          title="A Complete Industrial Steel Solutions Partner"
          description="Our delivery model combines material supply, engineering understanding, fabrication precision, and on-site execution into one coordinated workflow."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {corePositioning.map((item) => (
            <div key={item} className="rounded-lg border border-steel-300 bg-surface px-4 py-3 text-sm text-steel-700">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-2">
          <article className="rounded-xl border border-steel-300 bg-surface p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-steel-900">Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-steel-700 md:text-base">
              To be a trusted regional reference for industrial steel solutions through precision engineering, dependable execution, and long-term client partnerships.
            </p>
          </article>
          <article className="rounded-xl border border-steel-300 bg-surface p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-steel-900">Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-steel-700 md:text-base">
              To deliver steel supply, fabrication, construction, and installation services with technical rigor, schedule discipline, and uncompromising quality.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Core Values"
          title="Built on Industrial Discipline"
          description="Our values guide decision-making from engineering and procurement through fabrication, erection, and project handover."
        />
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value}
              className="rounded-lg border border-steel-300 bg-surface px-4 py-3 text-sm font-medium uppercase tracking-[0.15em] text-steel-700"
            >
              {value}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <SectionHeader
            eyebrow="Why HBS"
            title="Execution Confidence for Complex Requirements"
            description="Industrial clients choose HBS for integrated scope ownership, practical engineering alignment, and consistent project coordination."
          />
          <div className="grid gap-3">
            {[
              "Integrated supply-to-installation model",
              "Capability for industrial fabrication and construction workloads",
              "Structured process controls and quality-first execution",
              "Client-focused communication and reliable delivery planning",
            ].map((item) => (
              <div key={item} className="rounded-lg border border-steel-300 bg-surface px-4 py-3 text-sm text-steel-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
