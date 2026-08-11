"use client";

import { ShieldCheck, HeartPulse, Leaf, HardHat } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { clientProfile } from "@/content/client-profile";

const qualityBlocks = [
  {
    title: "Precision Craftsmanship",
    detail: "Attention to detail from cutting and forming through welding and final finish.",
  },
  {
    title: "Inspection Discipline",
    detail: "Checks for dimensional accuracy, weld integrity, and finish quality before delivery.",
  },
  {
    title: "Process Consistency",
    detail: "Repeatable workshop workflows that support reliable results across project sizes.",
  },
  {
    title: "Premium Materials",
    detail: "Quality steel and finishing systems selected for durability in demanding conditions.",
  },
];

const hseBlocks = [
  {
    title: "Workshop Safety",
    detail: "Safe operating practices around laser, CNC, welding, and finishing equipment.",
    icon: HardHat,
  },
  {
    title: "Site Care",
    detail: "Coordinated installation methods that reduce risk on active project sites.",
    icon: ShieldCheck,
  },
  {
    title: "Workforce Focus",
    detail: "Practical health and safety awareness built into day-to-day fabrication work.",
    icon: HeartPulse,
  },
  {
    title: "Responsible Finishing",
    detail: "Careful handling of coatings and materials, including powder-coating processes.",
    icon: Leaf,
  },
];

export function QualityHsePageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Quality & HSE"
        title="Quality Without Compromise"
        description="Premium workmanship, controlled workshop processes, and responsible site practices — so every project meets the standard our clients expect."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Quality Commitment
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Craftsmanship You Can Count On
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              From small custom pieces to large industrial installations, every job receives the same
              attention to detail and commitment to excellence.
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

          <SectionReveal className="mt-8">
            <ul className="grid gap-2 sm:grid-cols-2">
              {clientProfile.commitments.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </SectionReveal>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">HSE Focus</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Safe Workshop and Site Practices
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Safety and responsible execution are part of daily workshop operations and on-site
              installation coordination.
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
              Certifications are listed only when officially provided and verified by the company.
            </p>
          </SectionReveal>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/22 bg-white/10 px-6 py-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Quality Discussion</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Share your finish and safety expectations for the scope.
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
