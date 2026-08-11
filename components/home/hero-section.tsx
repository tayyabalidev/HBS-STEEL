"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";
import { PremiumButton } from "@/components/ui/premium-button";
import { GlassCard } from "@/components/ui/glass-card";
import { siteConfig } from "@/lib/site-config";
import { fadeUp, staggerContainer } from "@/lib/motion";
import {
  corePositioning,
  turnkeyWorkflow,
} from "@/content/company-data";
import { clientIndustries } from "@/content/client-profile";

type Metric =
  | {
      type: "number";
      value: number;
      padStart?: number;
      label: string;
    }
  | {
      type: "text";
      value: string;
      label: string;
    };

const metrics: Metric[] = [
  {
    type: "number",
    value: corePositioning.length,
    padStart: 2,
    label: "Capability Streams",
  },
  {
    type: "number",
    value: turnkeyWorkflow.length,
    label: "Turnkey Delivery Stages",
  },
  {
    type: "number",
    value: clientIndustries.length,
    label: "Client Sectors Served",
  },
  {
    type: "text",
    value: "KSA",
    label: "Primary Market Coverage",
  },
];

function AnimatedNumber({ value, padStart }: { value: number; padStart?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    const next = Math.round(latest);
    return padStart ? String(next).padStart(padStart, "0") : String(next);
  });

  useEffect(() => {
    if (!inView) {
      return;
    }
    const controls = animate(count, value, { duration: 1.4, ease: "easeOut" });
    return () => controls.stop();
  }, [count, inView, value]);

  return (
    <span ref={ref} className="text-xl font-semibold text-white sm:text-2xl md:text-3xl">
      <motion.span>{rounded}</motion.span>
    </span>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] flex-col overflow-hidden bg-[url('/images/hero-workshop.jpg')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(10,22,40,0.96)_0%,rgba(10,22,40,0.82)_50%,rgba(10,22,40,0.9)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,107,53,0.18)_0%,transparent_42%)]" />

      <Container className="relative z-10 flex flex-1 items-center py-12 sm:py-16 md:py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid w-full gap-6 sm:gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end"
        >
          <div className="max-w-[720px]">
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-500"
            >
              Saudi Arabia | GCC
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-4 text-[2.15rem] font-bold leading-[1.08] tracking-tight text-white sm:mt-5 sm:text-[3.1rem] lg:text-[3.5rem]"
            >
              {siteConfig.shortName.toUpperCase()}.
              <br />
              PRECISION IN STEEL.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-sm font-light leading-[1.6] text-white/84 sm:mt-5 sm:text-base"
            >
              {siteConfig.description}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-3 sm:mt-8 sm:gap-3.5">
              <PremiumButton href="/contact" className="w-full sm:w-auto">
                Request a Quote
              </PremiumButton>
              <PremiumButton href="#capabilities" variant="secondary" className="w-full sm:w-auto">
                Explore Capabilities
              </PremiumButton>
            </motion.div>
          </div>

          <motion.div variants={fadeUp}>
            <GlassCard className="border-white/25 bg-white/10 p-4 sm:p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-accent-500">Workshop Focus</p>
              <div className="mt-3.5 space-y-2.5 text-sm text-white/90">
                <p className="rounded-lg border border-white/20 bg-white/5 px-3 py-2.5">
                  Laser Cutting → Fabrication → Finishing
                </p>
                <p className="rounded-lg border border-white/20 bg-white/5 px-3 py-2.5">
                  Structural Steel → Architectural Metalwork
                </p>
                <p className="rounded-lg border border-white/20 bg-white/5 px-3 py-2.5">
                  Serving architects, contractors &amp; commercial clients across KSA
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </Container>

      <Container className="relative z-10 pb-6 sm:pb-8 md:pb-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4"
        >
          {metrics.map((item) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              className="min-h-[96px] rounded-xl border border-white/18 bg-white/[0.08] px-3 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/55 sm:rounded-2xl sm:px-4 sm:py-4"
            >
              {item.type === "number" ? (
                <AnimatedNumber value={item.value} padStart={item.padStart} />
              ) : (
                <p className="text-xl font-semibold text-white sm:text-2xl md:text-3xl">{item.value}</p>
              )}
              <p className="mt-1.5 text-[10px] font-semibold uppercase leading-snug tracking-[0.1em] text-white/65 sm:text-[11px] sm:tracking-[0.14em]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
