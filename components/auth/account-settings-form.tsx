"use client";

import { type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Building2, CheckCircle2, LogOut, Mail, Phone, UserRound } from "lucide-react";
import { useAuth, type AuthUser } from "@/components/auth/auth-provider";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { SectionReveal } from "@/components/home/section-reveal";
import { fadeUp, staggerContainer } from "@/lib/motion";

const fieldClass =
  "rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-accent-500 focus:ring-2 focus:ring-accent-500";

function SettingsForm({ user }: { user: AuthUser }) {
  const router = useRouter();
  const { updateProfile, logout } = useAuth();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [company, setCompany] = useState(user.company);
  const [saved, setSaved] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfile({ name, email, phone, company });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  const initials = (name || email || "H")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <motion.aside
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 self-start"
      >
        <motion.div variants={fadeUp}>
          <GlassCard className="border-white/20">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-xl border border-accent-500/40 bg-accent-500/15 text-lg font-semibold text-accent-500">
                {initials}
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.16em] text-white/55">Profile</p>
                <p className="mt-1 truncate text-lg font-semibold text-white">{name || "Your Name"}</p>
                <p className="truncate text-sm text-white/65">{email}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <p className="flex items-center gap-2 text-sm text-white/75">
                <Phone className="h-4 w-4 text-accent-500" />
                {phone || "Phone not set"}
              </p>
              <p className="flex items-center gap-2 text-sm text-white/75">
                <Building2 className="h-4 w-4 text-accent-500" />
                {company || "Company not set"}
              </p>
              <p className="flex items-center gap-2 text-sm text-white/75">
                <Mail className="h-4 w-4 text-accent-500" />
                {email}
              </p>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={fadeUp}>
          <GlassCard className="border-white/20">
            <p className="text-xs uppercase tracking-[0.16em] text-white/55">Quick Links</p>
            <div className="mt-4 grid gap-2">
              <Link
                href="/services"
                className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white/85 transition-colors hover:border-accent-500/45 hover:text-white"
              >
                Browse Services
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white/85 transition-colors hover:border-accent-500/45 hover:text-white"
              >
                Request a Quote
              </Link>
              <Link
                href="/"
                className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white/85 transition-colors hover:border-accent-500/45 hover:text-white"
              >
                Back to Home
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </motion.aside>

      <motion.form variants={fadeUp} initial="hidden" animate="visible" onSubmit={onSubmit}>
        <GlassCard className="border-white/20">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-500">Account</p>
              <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Personal Settings</h1>
              <p className="mt-2 text-sm font-light leading-[1.6] text-white/75">
                Update your profile details stored locally for this account session.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              <LogOut className="h-4 w-4 text-accent-500" />
              Logout
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm text-white/80">
              Full Name
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={fieldClass}
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-white/80">
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={fieldClass}
                placeholder="you@company.com"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-white/80">
              Phone
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className={fieldClass}
                placeholder="+966..."
              />
            </label>
            <label className="grid gap-1.5 text-sm text-white/80">
              Company
              <input
                type="text"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                className={fieldClass}
                placeholder="Company name"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center rounded-md bg-[linear-gradient(135deg,#ff6b35_0%,#ff8a5f_100%)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,107,53,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              Save Settings
            </button>
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Settings saved
              </span>
            ) : null}
          </div>
        </GlassCard>
      </motion.form>
    </div>
  );
}

function LoginRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login");
  }, [router]);

  return (
    <GlassCard className="border-white/20">
      <p className="text-sm text-white/75">Redirecting to login...</p>
    </GlassCard>
  );
}

export function AccountSettingsForm() {
  const { user, isReady } = useAuth();

  if (!isReady) {
    return (
      <GlassCard className="border-white/20">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 animate-pulse rounded-xl bg-white/10" />
          <div className="space-y-2">
            <div className="h-3 w-28 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-44 animate-pulse rounded bg-white/10" />
          </div>
        </div>
        <p className="mt-5 text-sm text-white/60">Loading account...</p>
      </GlassCard>
    );
  }

  if (!user) {
    return <LoginRedirect />;
  }

  return <SettingsForm key={user.email} user={user} />;
}

export function AccountSettingsPageView() {
  return (
    <div className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-[url('/images/hero-industrial.png')] bg-cover bg-center opacity-25" />
      <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(10,22,40,0.96)_0%,rgba(10,22,40,0.9)_100%)]" />

      <Container className="relative z-10 py-14 sm:py-16 md:py-20">
        <SectionReveal className="mb-8 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/5">
              <UserRound className="h-5 w-5 text-accent-500" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
                Account Center
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">Your Profile Workspace</h2>
            </div>
          </div>
          <p className="mt-4 text-sm font-light leading-[1.6] text-white/75 sm:text-base">
            Keep your personal details current for this local account session.
          </p>
        </SectionReveal>

        <AccountSettingsForm />

        <SectionReveal className="mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-5 backdrop-blur-md sm:flex-row sm:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-accent-500">Need Project Support?</p>
              <p className="mt-1 text-base font-semibold text-white">
                Contact HBS for technical quotations and capability alignment.
              </p>
            </div>
            <PremiumButton href="/contact">Contact Our Team</PremiumButton>
          </div>
        </SectionReveal>
      </Container>
    </div>
  );
}
