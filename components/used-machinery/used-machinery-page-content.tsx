"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { usedMachinery } from "@/content/company-data";

export function UsedMachineryPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Used Machinery"
        title="Industrial Machinery Marketplace Division"
        description="A structured platform for sourcing pre-owned fabrication and workshop equipment aligned with industrial production needs."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Equipment Portfolio
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Fabrication and Workshop Machinery Categories
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Machine categories are presented for clear browsing and technical inquiry planning.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {usedMachinery.map((machine) => (
              <motion.div key={machine} variants={fadeUp}>
                <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">
                    Used Equipment
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{machine}</h3>
                  <p className="mt-2 text-sm font-light leading-[1.6] text-white/75">
                    Contact our team for availability, condition details, and commercial terms.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex text-sm font-semibold text-accent-500 transition-colors hover:text-accent-400"
                  >
                    Request Availability
                  </Link>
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
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Machinery Inquiry</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Ask about current used equipment availability.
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
