"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { clientGallery, clientWorkHighlights } from "@/content/client-profile";

const showcase = [...clientWorkHighlights.slice(0, 3), ...clientGallery].slice(0, 9);

export function ProjectsPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Our Work Speaks for Itself"
        title="Project & Capability Showcase"
        description="From small custom pieces to large-scale industrial installations, we deliver exceptional results with the same attention to detail on every project."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Workshop Gallery
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Real Work from Our Fabrication Capability
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Visual proof of laser cutting, fabrication, structural steel, architectural metalwork,
              and finishing capability. Named client project entries can be added when approved.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {showcase.map((item) => (
              <motion.article
                key={item.title + ("image" in item ? item.image : "")}
                variants={fadeUp}
                className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05]"
              >
                <div className="relative h-56">
                  <Image
                    src={item.image}
                    alt={"alt" in item ? item.alt : item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent" />
                  <div className="absolute bottom-0 p-4">
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    {"description" in item ? (
                      <p className="mt-1 line-clamp-2 text-xs font-light text-white/75">{item.description}</p>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center py-16 sm:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.78)_100%)]" />
        <Container className="relative z-10">
          <SectionReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/22 bg-white/10 px-6 py-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Start Your Project</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Share your scope for a detailed quotation.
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
