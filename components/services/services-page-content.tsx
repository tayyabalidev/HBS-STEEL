"use client";

import Link from "next/link";
import {
  Building2,
  Factory,
  Flame,
  Hammer,
  HardHat,
  Layers3,
  Route,
  ScanSearch,
  Settings2,
  SquareStack,
  Warehouse,
  Wrench,
  BriefcaseBusiness,
  MessagesSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

const servicePages = [
  {
    title: "Steel Supply",
    description: "Industrial steel products and structural materials for project execution.",
    href: "/steel-supply",
    icon: Layers3,
  },
  {
    title: "Fabrication",
    description: "Custom steel fabrication with precision workflow and production control.",
    href: "/fabrication",
    icon: Factory,
  },
  {
    title: "Laser Cutting",
    description: "High-accuracy sheet, plate, and profile cutting services.",
    href: "/laser-cutting",
    icon: ScanSearch,
  },
  {
    title: "CNC & Bending",
    description: "CNC bending, rolling, and forming for engineered components.",
    href: "/cnc-bending",
    icon: Settings2,
  },
  {
    title: "Structural Steel",
    description: "Structural sections, assemblies, and support steel capabilities.",
    href: "/structural-steel",
    icon: SquareStack,
  },
  {
    title: "Industrial Construction",
    description: "Steel-intensive facility structures and project-based construction solutions.",
    href: "/industrial-construction",
    icon: Building2,
  },
  {
    title: "PEB Buildings",
    description: "Pre-engineered building systems for workshops, warehouses, and industrial facilities.",
    href: "/peb-buildings",
    icon: Warehouse,
  },
  {
    title: "Installation & Erection",
    description: "On-site structural installation, equipment positioning, and steel fit-up execution.",
    href: "/installation",
    icon: HardHat,
  },
  {
    title: "Building Steel Works",
    description: "Doors, windows, railings, barriers, and architectural steel components.",
    href: "/building-steel-works",
    icon: Hammer,
  },
  {
    title: "Surface Finishing",
    description: "Powder coating, painting, polishing, and corrosion-protection treatments.",
    href: "/surface-finishing",
    icon: Flame,
  },
  {
    title: "Used Machinery",
    description: "Professional marketplace division for pre-owned fabrication and workshop equipment.",
    href: "/used-machinery",
    icon: Wrench,
  },
  {
    title: "Turnkey Projects",
    description: "Integrated project lifecycle from consultation to final handover.",
    href: "/turnkey-projects",
    icon: Route,
  },
  {
    title: "Industries",
    description: "Sector-focused capability coverage across industrial and infrastructure markets.",
    href: "/industries",
    icon: BriefcaseBusiness,
  },
  {
    title: "Contact for Project Scope",
    description: "Discuss complete capability requirements and integrated delivery.",
    href: "/contact",
    icon: MessagesSquare,
  },
] as const;

export function ServicesPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Services"
        title="Integrated Steel Capability Portfolio"
        description="Premium laser cutting, metalwork fabrication, industrial structures, architectural steelwork, and finishing — precision craftsmanship for architects, contractors, and commercial clients across Saudi Arabia."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">Capabilities</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Explore Service Divisions
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Each capability area is structured to support technical decision-making, procurement
              planning, and execution clarity.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {servicePages.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} variants={fadeUp}>
                  <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55 hover:shadow-[0_16px_42px_rgba(0,0,0,0.4)]">
                    <Icon className="h-7 w-7 text-accent-500" />
                    <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
                    <p className="mt-3 text-sm font-light leading-[1.6] text-white/78">{service.description}</p>
                    <Link
                      href={service.href}
                      className="mt-5 inline-flex text-sm font-semibold text-accent-500 transition-colors hover:text-accent-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                    >
                      View Details
                    </Link>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto max-w-3xl rounded-2xl border border-white/22 bg-white/10 px-5 py-9 text-center backdrop-blur-md sm:rounded-3xl sm:px-8 sm:py-11">
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">Need a Custom Scope?</h2>
              <p className="mt-4 text-sm font-light leading-[1.6] text-white/85 sm:text-base">
                Share your technical requirement and our team will guide material, fabrication, and
                installation planning.
              </p>
              <div className="mt-8">
                <PremiumButton href="/contact" className="px-8 py-3.5 text-base">
                  Request a Quote
                </PremiumButton>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </div>
  );
}
