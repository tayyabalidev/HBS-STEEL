"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { fadeUp, staggerContainer } from "@/lib/motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[url('/images/hero-industrial.png')] bg-cover bg-center">
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.82)_55%,rgba(10,22,40,0.9)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,107,53,0.16)_0%,transparent_42%)]" />
      <Container className="relative z-10 py-16 sm:py-20 md:py-28">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-500"
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-3xl text-sm font-light leading-[1.6] text-white/80 sm:text-base md:text-lg"
          >
            {description}
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
