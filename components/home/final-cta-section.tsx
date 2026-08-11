"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { PremiumButton } from "@/components/ui/premium-button";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { siteConfig } from "@/lib/site-config";

export function FinalCtaSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center py-16 sm:py-20 md:py-24"
    >
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl rounded-2xl border border-white/22 bg-white/10 px-5 py-9 text-center shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md sm:rounded-3xl sm:px-8 sm:py-11"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500"
          >
            Start a Project Discussion
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]"
          >
            Let&apos;s Build Something Exceptional
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm font-light leading-[1.6] text-white/85 sm:text-base"
          >
            Ready to start your project? Contact {siteConfig.shortName} for a consultation, expert
            recommendations, and a detailed quote for your metalwork needs.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <PremiumButton href="/contact" className="w-full px-8 py-3.5 text-base sm:w-auto">
              Contact Our Team
            </PremiumButton>
            <PremiumButton
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              {siteConfig.phone}
            </PremiumButton>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
