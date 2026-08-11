"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { usedMachinery } from "@/content/company-data";

const partsSupport = [
  {
    title: "Replacement Parts",
    detail: "Fast sourcing for critical machinery components that keep operations running.",
  },
  {
    title: "Custom Fabrication",
    detail: "Engineer and manufacture parts to OEM specifications or custom requirements.",
  },
  {
    title: "Quality Assurance",
    detail: "Careful checks to support reliability and performance on every component.",
  },
] as const;

export function UsedMachineryPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Heavy Machinery Parts"
        title="Parts Supply & Workshop Equipment Support"
        description="Beyond fabrication, we support heavy machinery replacement parts, custom components, and inquiries for workshop equipment categories."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <SectionReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
                  Parts Supply
                </p>
                <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
                  Keep Your Operations Running
                </h2>
                <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
                  Whether you need OEM-aligned replacements or custom-engineered solutions, we help
                  source and fabricate quality parts for industrial equipment.
                </p>
              </SectionReveal>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-10 grid gap-4"
              >
                {partsSupport.map((item) => (
                  <motion.div key={item.title} variants={fadeUp}>
                    <GlassCard className="border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm font-light leading-[1.6] text-white/75">{item.detail}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <SectionReveal className="lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 sm:aspect-[3/4]">
                <Image
                  src="/images/heavy-machinery-parts.jpg"
                  alt="Heavy machinery gears and replacement parts on a workshop bench"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/55 via-transparent to-transparent" />
              </div>
            </SectionReveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Equipment Categories
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Workshop Machinery Inquiries
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Ask about availability, condition, and commercial terms for fabrication and workshop
              equipment categories.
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
                    Equipment Inquiry
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{machine}</h3>
                  <p className="mt-2 text-sm font-light leading-[1.6] text-white/75">
                    Contact our team for current availability and technical details.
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

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/22 bg-white/10 px-6 py-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Parts & Equipment</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Tell us the part or machine category you need.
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
