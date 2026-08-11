"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

type CapabilityPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  introTitle: string;
  introText: string;
  groups: readonly { title: string; items: readonly string[] }[];
  image?: string;
  imageAlt?: string;
};

export function CapabilityPage({
  eyebrow,
  title,
  description,
  introTitle,
  introText,
  groups,
  image,
  imageAlt,
}: CapabilityPageProps) {
  return (
    <div className="w-full bg-navy-900">
      <PageHero eyebrow={eyebrow} title={title} description={description} />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <div className={`grid gap-8 ${image ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-start" : ""}`}>
            <div>
              <SectionReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">Overview</p>
                <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
                  {introTitle}
                </h2>
                <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
                  {introText}
                </p>
              </SectionReveal>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="mt-10 grid gap-4 lg:grid-cols-2"
              >
                {groups.map((group) => (
                  <motion.div key={group.title} variants={fadeUp}>
                    <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                      <h3 className="text-base font-semibold text-white">{group.title}</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs text-white/80 transition-colors duration-200 hover:border-accent-500/45 hover:text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {image ? (
              <SectionReveal className="lg:sticky lg:top-24">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 sm:aspect-[3/4]">
                  <Image
                    src={image}
                    alt={imageAlt || title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 via-transparent to-transparent" />
                </div>
              </SectionReveal>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/22 bg-white/10 px-6 py-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">
                  Request Project Discussion
                </p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Get technical support and quotation guidance.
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
