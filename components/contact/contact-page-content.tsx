"use client";

import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { ContactForm } from "@/components/sections/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { siteConfig } from "@/lib/site-config";
import { clientProfile } from "@/content/client-profile";

const channels = [
  {
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    icon: Phone,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: "Start a Conversation",
    href: "https://wa.me/966504429763",
    icon: MessageCircle,
    external: true,
  },
] as const;

export function ContactPageContent() {
  return (
    <div className="w-full bg-navy-900">
      <PageHero
        eyebrow="Contact HBS"
        title={clientProfile.ctaTitle}
        description="Ready to start your project? Contact us for a consultation, expert recommendations, and a detailed quote for laser cutting, fabrication, architectural metalwork, or industrial structures."
      />

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Get In Touch
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Direct Communication Channels
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/80 sm:text-base">
              Reach us by phone, email, or WhatsApp for quotations, drawings review, and project
              coordination.
            </p>
          </SectionReveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 grid gap-4 md:grid-cols-3"
          >
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <motion.div key={channel.label} variants={fadeUp}>
                  <Link
                    href={channel.href}
                    target={"external" in channel ? "_blank" : undefined}
                    rel={"external" in channel ? "noopener noreferrer" : undefined}
                    className="block h-full"
                  >
                    <GlassCard className="h-full border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55">
                      <Icon className="h-6 w-6 text-accent-500" />
                      <p className="mt-4 text-xs uppercase tracking-[0.16em] text-white/55">{channel.label}</p>
                      <p className="mt-2 break-all text-base font-semibold text-white">{channel.value}</p>
                    </GlassCard>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-16 sm:py-20 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <SectionReveal>
              <ContactForm />
            </SectionReveal>

            <motion.aside
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-4"
            >
              <motion.div variants={fadeUp}>
                <GlassCard className="border-white/20">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/55">Workshop</p>
                  <p className="mt-2 text-base font-semibold text-white">{siteConfig.companyName}</p>
                  <p className="mt-1 text-sm text-white/65">{clientProfile.brandLine}</p>
                  <p className="mt-3 flex items-start gap-2 text-sm text-white/75">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                    {siteConfig.location}
                  </p>
                </GlassCard>
              </motion.div>

              <motion.div variants={fadeUp}>
                <GlassCard className="border-white/20">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/55">Our Commitment</p>
                  <ul className="mt-3 space-y-2">
                    {clientProfile.commitments.map((item) => (
                      <li key={item} className="text-sm text-white/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>

              <motion.div variants={fadeUp}>
                <GlassCard className="border-white/20">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/55">Legal</p>
                  <p className="mt-2 text-sm text-white/80">CR: {siteConfig.cr}</p>
                  <p className="text-sm text-white/80">VAT: {siteConfig.vat}</p>
                </GlassCard>
              </motion.div>

              <motion.div variants={fadeUp}>
                <GlassCard className="border-dashed border-white/20">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/55">Location Map</p>
                  <div className="mt-3 grid h-44 place-items-center rounded-lg border border-white/15 bg-white/[0.04] px-4 text-center">
                    <p className="text-sm text-white/55">
                      Map embed ready once the exact street address is provided.
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
