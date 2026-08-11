"use client";

import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function ProjectsTeaserSection() {
  return (
    <section id="projects" className="border-t border-white/8 bg-navy-900 py-20 md:py-24">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Projects / Portfolio
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Verified Project Showcase
            </h2>
            <p className="mt-4 max-w-2xl text-base font-light leading-[1.6] text-white/80">
              Our portfolio page is structured for approved project entries only. No unverified
              claims are published — ready for client, location, scope, and delivery data.
            </p>
            <div className="mt-8">
              <PremiumButton href="/projects" variant="secondary">
                View Portfolio Structure
              </PremiumButton>
            </div>
          </SectionReveal>

          <motion.div variants={fadeUp}>
            <GlassCard className="border-white/20 bg-white/[0.07]">
              <FolderKanban className="h-8 w-8 text-accent-500" />
              <h3 className="mt-4 text-xl font-semibold text-white">What we publish</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-[1.6] text-white/80">
                <li>• Project name and client (when approved)</li>
                <li>• Location and year of delivery</li>
                <li>• Scope across supply, fabrication, or turnkey</li>
              </ul>
              <Link
                href="/contact"
                className="mt-5 inline-flex text-sm font-semibold text-accent-500 transition-colors hover:text-accent-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                Submit verified project data
              </Link>
            </GlassCard>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
