"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { turnkeyWorkflow } from "@/content/company-data";
import { clientDeliverySteps, clientProfile } from "@/content/client-profile";

export function TurnkeyPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Turnkey Projects"
        title="From Concept to Completion"
        description="Consultation, expert fabrication, and professional installation — a complete workflow for steel and metalwork projects across Saudi Arabia."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <SectionReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
                  How We Deliver
                </p>
                <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
                  Three Clear Project Stages
                </h2>
                <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
                  {clientProfile.ctaBody}
                </p>
              </SectionReveal>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-10 grid gap-4"
              >
                {clientDeliverySteps.map((step, index) => (
                  <motion.div key={step.title} variants={fadeUp}>
                    <GlassCard className="border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">
                        Stage {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm font-light leading-[1.6] text-white/75">{step.detail}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <SectionReveal className="lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 sm:aspect-[3/4]">
                <Image
                  src="/images/custom-fabrication-frame.jpg"
                  alt="Custom fabricated steel frame prepared for project delivery"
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
              Detailed Workflow
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Full Project Sequence
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              For larger scopes, we expand delivery into a structured sequence covering engineering,
              fabrication, finishing, transport, installation, and handover.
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

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/22 bg-white/10 px-6 py-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">
                  {clientProfile.ctaTitle}
                </p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Start with a consultation and detailed quotation.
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
