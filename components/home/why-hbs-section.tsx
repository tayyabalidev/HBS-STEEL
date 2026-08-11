"use client";

import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

const reasons = [
  "Integrated ownership from steel supply through fabrication and installation",
  "Engineering-aligned planning for schedule-sensitive industrial delivery",
  "Process discipline across cutting, forming, welding, and site execution",
  "Quality and HSE focus embedded into project workflow",
] as const;

export function WhyHbsSection() {
  return (
    <section id="why-hbs" className="border-t border-white/8 bg-navy-900 py-16 sm:py-20 md:py-24">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">Why HBS</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Built for Industrial Reliability
            </h2>
            <p className="mt-4 max-w-xl text-base font-light leading-[1.6] text-white/80">
              Clients engage HBS for coordinated execution, technical clarity, and dependable
              delivery across complex steel scopes in Saudi Arabia and the GCC.
            </p>
            <div className="mt-8">
              <PremiumButton href="/about" variant="secondary">
                About the Company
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
                {reasons.map((item, index) => (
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
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.35 }}
                className="mt-6 border-t border-white/10 pt-5"
              >
                <PremiumButton href="/quality-hse" variant="secondary" className="w-full sm:w-auto">
                  Quality &amp; HSE Framework
                </PremiumButton>
              </motion.div>
            </GlassCard>
          </SectionReveal>
        </div>
      </Container>
    </section>
  );
}
