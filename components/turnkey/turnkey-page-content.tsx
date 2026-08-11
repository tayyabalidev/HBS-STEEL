"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { turnkeyWorkflow } from "@/content/company-data";

export function TurnkeyPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Turnkey Projects"
        title="End-to-End Project Delivery Framework"
        description="HBS Steel Solutions and Workshop provides a complete project execution workflow for integrated steel delivery."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Execution Timeline
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Integrated 11-Stage Delivery Process
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Each stage is structured for coordination, quality control, and schedule visibility across
              engineering, fabrication, and site work.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {turnkeyWorkflow.map((step, index) => (
              <motion.div key={step} variants={fadeUp}>
                <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-white">{step}</h3>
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
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Project Inquiry</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Discuss your turnkey scope with our team.
                </p>
              </div>
              <PremiumButton href="/contact">Start Consultation</PremiumButton>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </div>
  );
}
