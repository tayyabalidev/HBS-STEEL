"use client";

import { CheckCircle2, Target, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { corePositioning, companyIdentity } from "@/content/company-data";
import { siteConfig } from "@/lib/site-config";

const values = ["Precision", "Strength", "Quality", "Reliability", "Technology", "Professionalism"];

const whyHbs = [
  "Integrated supply-to-installation model",
  "Capability for industrial fabrication and construction workloads",
  "Structured process controls and quality-first execution",
  "Client-focused communication and reliable delivery planning",
];

export function AboutPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="About HBS"
        title="Engineering Excellence in Steel Solutions"
        description="HBS Steel Solutions and Workshop delivers integrated steel engineering, fabrication, construction, and installation capability for industrial and infrastructure clients across Saudi Arabia and the GCC."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">Who We Are</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              A Complete Industrial Steel Solutions Partner
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Our delivery model combines material supply, engineering understanding, fabrication
              precision, and on-site execution into one coordinated workflow.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {corePositioning.map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-4 text-sm text-white/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50"
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-6 lg:grid-cols-2"
          >
            <motion.div variants={fadeUp}>
              <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                <Eye className="h-7 w-7 text-accent-500" />
                <h2 className="mt-4 text-2xl font-semibold text-white">Vision</h2>
                <p className="mt-3 text-sm font-light leading-[1.6] text-white/80 sm:text-base">
                  To be a trusted regional reference for industrial steel solutions through precision
                  engineering, dependable execution, and long-term client partnerships.
                </p>
              </GlassCard>
            </motion.div>
            <motion.div variants={fadeUp}>
              <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                <Target className="h-7 w-7 text-accent-500" />
                <h2 className="mt-4 text-2xl font-semibold text-white">Mission</h2>
                <p className="mt-3 text-sm font-light leading-[1.6] text-white/80 sm:text-base">
                  To deliver steel supply, fabrication, construction, and installation services with
                  technical rigor, schedule discipline, and uncompromising quality.
                </p>
              </GlassCard>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">Core Values</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Built on Industrial Discipline
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Our values guide decision-making from engineering and procurement through fabrication,
              erection, and project handover.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3"
          >
            {values.map((value) => (
              <motion.div
                key={value}
                variants={fadeUp}
                className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50"
              >
                {value}
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <SectionReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">Why HBS</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
                Execution Confidence for Complex Requirements
              </h2>
              <p className="mt-4 max-w-xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
                Industrial clients choose HBS for integrated scope ownership, practical engineering
                alignment, and consistent project coordination.
              </p>
              <div className="mt-8">
                <PremiumButton href="/services" variant="secondary">
                  Explore Services
                </PremiumButton>
              </div>
            </SectionReveal>

            <SectionReveal>
              <GlassCard className="border-white/20 bg-white/[0.07]">
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="space-y-4"
                >
                  {whyHbs.map((item, index) => (
                    <motion.li
                      key={item}
                      variants={fadeUp}
                      className="flex items-start gap-3 border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <p className="mt-1 text-sm leading-[1.6] text-white/88">{item}</p>
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </GlassCard>
            </SectionReveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <GlassCard className="border-white/20 bg-white/[0.07]">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
                    Company Details
                  </p>
                  <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
                    {companyIdentity.name}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.6] text-white/80">{siteConfig.description}</p>
                </div>
                <div className="grid gap-3 text-sm text-white/85">
                  <p className="rounded-lg border border-white/15 bg-white/5 px-4 py-3">
                    Location: {companyIdentity.location}
                  </p>
                  <p className="rounded-lg border border-white/15 bg-white/5 px-4 py-3">
                    Phone: {companyIdentity.phone}
                  </p>
                  <p className="rounded-lg border border-white/15 bg-white/5 px-4 py-3">
                    Email: {companyIdentity.email}
                  </p>
                  <p className="rounded-lg border border-white/15 bg-white/5 px-4 py-3">
                    CR: {companyIdentity.cr} | VAT: {companyIdentity.vat}
                  </p>
                </div>
              </div>
            </GlassCard>
          </SectionReveal>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-industrial.png')] bg-cover bg-center py-16 sm:py-20 md:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto max-w-3xl rounded-2xl border border-white/22 bg-white/10 px-5 py-9 text-center shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md sm:rounded-3xl sm:px-8 sm:py-11">
              <h2 className="text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
                Partner With HBS Steel Solutions
              </h2>
              <p className="mt-4 text-sm font-light leading-[1.6] text-white/85 sm:text-base">
                Discuss your next industrial steel supply, fabrication, installation, or turnkey
                project with our team.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <PremiumButton href="/contact" className="px-8 py-3.5 text-base">
                  Contact Our Team
                </PremiumButton>
                <PremiumButton href="/quality-hse" variant="secondary">
                  Quality &amp; HSE
                </PremiumButton>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </div>
  );
}
