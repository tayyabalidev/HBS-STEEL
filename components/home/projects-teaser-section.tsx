"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { clientGallery } from "@/content/client-profile";

export function ProjectsTeaserSection() {
  return (
    <section id="projects" className="border-t border-white/8 bg-navy-900 py-16 sm:py-20 md:py-24">
      <Container>
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
            Our Work Speaks for Itself
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
            From Custom Pieces to Industrial Installations
          </h2>
          <p className="mt-4 max-w-2xl text-base font-light leading-[1.6] text-white/80">
            Every project receives the same attention to detail and commitment to excellence —
            across fabrication, structural steel, architectural metalwork, and site installation.
          </p>
        </SectionReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {clientGallery.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <Link
                href="/projects"
                className="group relative block overflow-hidden rounded-2xl border border-white/15"
              >
                <div className="relative h-52 sm:h-56">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/25 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-sm font-semibold text-white">
                    {item.title}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <SectionReveal className="mt-10">
          <PremiumButton href="/projects" variant="secondary">
            View Portfolio
          </PremiumButton>
        </SectionReveal>
      </Container>
    </section>
  );
}
