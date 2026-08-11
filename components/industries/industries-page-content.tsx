"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { industriesServed } from "@/content/company-data";

export function IndustriesPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Industries"
        title="Sector-Focused Steel Execution Capability"
        description="HBS supports diverse industrial sectors where reliability, coordination, and technical execution are critical."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Industries Served
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Built for Demanding Project Environments
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Our capability model aligns with sectors that require schedule certainty, quality
              consistency, and integrated steel delivery.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {industriesServed.map((industry) => (
              <motion.article
                key={industry}
                variants={fadeUp}
                className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-4 text-sm font-semibold text-white/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50"
              >
                {industry}
              </motion.article>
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
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Industry Project Support</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Request capability alignment for your sector.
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
