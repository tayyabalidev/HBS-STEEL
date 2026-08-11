"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { clientWorkHighlights } from "@/content/client-profile";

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
            Laser cutting, custom fabrication, industrial structures, architectural metalwork, and
            finishing — precision craftsmanship for architects, contractors, and commercial clients.
          </p>
        </SectionReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {clientWorkHighlights.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <Link
                href={item.href}
                className="group block h-full overflow-hidden rounded-2xl border border-white/20 bg-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55"
              >
                <div className="relative h-44 overflow-hidden sm:h-48">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm font-light leading-[1.6] text-white/78">{item.description}</p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-accent-500 transition-colors duration-300 group-hover:text-accent-400">
                    View Division
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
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
