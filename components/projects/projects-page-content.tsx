"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

const placeholderProjects = [1, 2, 3, 4, 5, 6];

const fields = [
  { label: "Client", value: "To be provided" },
  { label: "Location", value: "To be provided" },
  { label: "Scope", value: "To be provided" },
  { label: "Year", value: "To be provided" },
] as const;

export function ProjectsPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Projects / Portfolio"
        title="Project Portfolio Framework"
        description="This portfolio is intentionally structured for verified project data only. No unconfirmed project claims are published."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Portfolio Structure
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Prepared for Approved Project Entries
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Each project card uses a standard information model to ensure consistent technical and
              commercial presentation.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {placeholderProjects.map((item) => (
              <motion.div key={item} variants={fadeUp}>
                <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">
                    Project {String(item).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">PROJECT NAME</h3>
                  <div className="mt-4 space-y-3">
                    {fields.map((field) => (
                      <div key={field.label}>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-white/50">{field.label}</p>
                        <p className="mt-1 text-sm text-white/80">{field.value}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-industrial.png')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/22 bg-white/10 px-6 py-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Submit Project Data</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Share verified project information for publication.
                </p>
              </div>
              <PremiumButton href="/contact">Contact Our Team</PremiumButton>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </div>
  );
}
