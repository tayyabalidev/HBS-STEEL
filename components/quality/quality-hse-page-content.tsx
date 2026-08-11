"use client";

import { ShieldCheck, HeartPulse, Leaf, HardHat } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

const qualityBlocks = [
  { title: "Quality Assurance", detail: "Process checks across fabrication and delivery stages." },
  { title: "Inspection", detail: "Structured inspection points for dimensional and weld integrity." },
  { title: "Process Control", detail: "Documented workflows that support consistency and traceability." },
  { title: "Quality Commitment", detail: "Delivery discipline focused on reliability and finish quality." },
];

const hseBlocks = [
  { title: "Safety", detail: "Site practices designed to reduce operational risk.", icon: HardHat },
  { title: "Health", detail: "Workforce wellbeing considered in day-to-day execution.", icon: HeartPulse },
  { title: "Environment", detail: "Responsible handling of materials and finishing processes.", icon: Leaf },
  { title: "Workplace Safety", detail: "Clear coordination and safe installation procedures.", icon: ShieldCheck },
];

export function QualityHsePageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Quality & HSE"
        title="Quality-Driven and Safety-Focused Delivery"
        description="HBS applies a structured quality and HSE approach throughout planning, fabrication, installation, and handover stages."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Quality Framework
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Control, Inspection, and Traceability
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Project execution is guided by measurable process control and inspection checkpoints to
              support reliability and consistency.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {qualityBlocks.map((item) => (
              <motion.div key={item.title} variants={fadeUp}>
                <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm font-light leading-[1.6] text-white/75">{item.detail}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">HSE Focus</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Safe and Responsible Site Practices
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Operational safety and environmental awareness are embedded in day-to-day execution, site
              coordination, and workforce practices.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {hseBlocks.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={fadeUp}>
                  <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                    <Icon className="h-6 w-6 text-accent-500" />
                    <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm font-light leading-[1.6] text-white/75">{item.detail}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>

          <SectionReveal className="mt-8">
            <p className="rounded-xl border border-dashed border-white/20 bg-white/[0.04] px-4 py-3 text-sm text-white/70">
              Certifications are not listed here unless officially provided and verified.
            </p>
          </SectionReveal>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-industrial.png')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/22 bg-white/10 px-6 py-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Quality & Safety Inquiry</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Discuss quality and HSE expectations for your project scope.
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
