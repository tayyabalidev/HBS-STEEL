"use client";

import Link from "next/link";
import { Building2, Factory, HardHat, Layers3, Route, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

const capabilities = [
  {
    title: "Steel Supply",
    description: "Structural materials, piping, fastenings, and project-ready steel packages.",
    href: "/steel-supply",
    icon: Layers3,
  },
  {
    title: "Fabrication",
    description: "Laser cutting, CNC forming, welding, and precision custom steel fabrication.",
    href: "/fabrication",
    icon: Factory,
  },
  {
    title: "Industrial Construction",
    description: "Facility structures, PEB systems, platforms, and industrial building steel works.",
    href: "/industrial-construction",
    icon: Building2,
  },
  {
    title: "Installation & Erection",
    description: "On-site erection, equipment positioning, and structural fit-up execution.",
    href: "/installation",
    icon: HardHat,
  },
  {
    title: "Turnkey Projects",
    description: "End-to-end ownership from consultation and engineering through final handover.",
    href: "/turnkey-projects",
    icon: Route,
  },
  {
    title: "Surface Finishing",
    description: "Protective coatings, industrial painting, polishing, and corrosion control.",
    href: "/surface-finishing",
    icon: Wrench,
  },
] as const;

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="bg-navy-900 py-16 sm:py-20 md:py-24">
      <Container>
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
            Core Capabilities
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
            What We Deliver
          </h2>
          <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
            Integrated steel capability for industrial, infrastructure, and construction clients —
            from supply and fabrication through installation and turnkey delivery.
          </p>
        </SectionReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} variants={fadeUp}>
                <GlassCard className="group h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55 hover:shadow-[0_16px_42px_rgba(0,0,0,0.4)]">
                  <Icon className="h-7 w-7 text-accent-500" />
                  <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm font-light leading-[1.6] text-white/78">{item.description}</p>
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex text-sm font-semibold text-accent-500 transition-colors duration-300 hover:text-accent-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                  >
                    View Division
                  </Link>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        <SectionReveal className="mt-10">
          <PremiumButton href="/services" variant="secondary">
            View Full Services Portfolio
          </PremiumButton>
        </SectionReveal>
      </Container>
    </section>
  );
}
