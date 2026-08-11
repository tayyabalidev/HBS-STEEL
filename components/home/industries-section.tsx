"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { industriesServed } from "@/content/company-data";

const featured = industriesServed.slice(0, 12);

export function IndustriesSection() {
  return (
    <section id="industries" className="border-t border-white/8 bg-navy-900 py-16 sm:py-20 md:py-24">
      <Container>
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
            Industries Served
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
            Engineered for Demanding Sectors
          </h2>
          <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
            Capability model designed for industrial operators, contractors, and infrastructure
            stakeholders requiring controlled, professional steel execution.
          </p>
        </SectionReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-3"
        >
          {featured.map((industry) => (
            <motion.span
              key={industry}
              variants={fadeUp}
              className="rounded-full border border-white/18 bg-white/[0.06] px-3 py-1.5 text-xs text-white/85 backdrop-blur-sm transition-colors duration-300 hover:border-accent-500/50 hover:text-white sm:px-4 sm:py-2 sm:text-sm"
            >
              {industry}
            </motion.span>
          ))}
        </motion.div>

        <SectionReveal className="mt-10">
          <PremiumButton href="/industries" variant="secondary">
            Browse All Industries
          </PremiumButton>
        </SectionReveal>
      </Container>
    </section>
  );
}
