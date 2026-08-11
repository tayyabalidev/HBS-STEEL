"use client";

import { type FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { fadeUp, staggerContainer } from "@/lib/motion";

const fieldClass =
  "rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-accent-500 focus:ring-2 focus:ring-accent-500";

export function LoginForm() {
  const router = useRouter();
  const { login, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) {
    return (
      <GlassCard className="border-white/20">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-500">Signed In</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">Welcome back</h2>
        <p className="mt-2 text-sm text-white/75">
          You are already signed in as <span className="text-white">{user.email}</span>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/account/settings"
            className="inline-flex items-center gap-2 rounded-md bg-[linear-gradient(135deg,#ff6b35_0%,#ff8a5f_100%)] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
          >
            Open Settings
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="rounded-md border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Go Home
          </Link>
        </div>
      </GlassCard>
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push("/account/settings");
  }

  return (
    <form onSubmit={onSubmit}>
      <GlassCard className="border-white/20">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/5">
            <LockKeyhole className="h-5 w-5 text-accent-500" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-500">Account Access</p>
            <h1 className="mt-1 text-2xl font-semibold text-white">Sign in</h1>
          </div>
        </div>
        <p className="mt-4 text-sm font-light leading-[1.6] text-white/75">
          Access your personal account settings. This is a local demo login for this site session.
        </p>

        <label className="mt-6 grid gap-1.5 text-sm text-white/80">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
            placeholder="you@company.com"
          />
        </label>

        <label className="mt-4 grid gap-1.5 text-sm text-white/80">
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            minLength={4}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={fieldClass}
            placeholder="••••••••"
          />
        </label>

        {error ? (
          <p className="mt-4 rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[linear-gradient(135deg,#ff6b35_0%,#ff8a5f_100%)] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,107,53,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 disabled:translate-y-0 disabled:opacity-60"
        >
          {isSubmitting ? "Signing in..." : "Login"}
          {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
        </button>

        <p className="mt-4 text-center text-xs text-white/50">
          Need a quotation instead?{" "}
          <Link href="/contact" className="font-semibold text-accent-500 hover:text-accent-400">
            Contact our team
          </Link>
        </p>
      </GlassCard>
    </form>
  );
}

export function LoginPageView() {
  return (
    <div className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-[url('/images/hero-industrial.png')] bg-cover bg-center opacity-35" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(10,22,40,0.96)_0%,rgba(10,22,40,0.88)_55%,rgba(10,22,40,0.92)_100%)]" />

      <Container className="relative z-10 py-14 sm:py-16 md:py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <motion.div variants={fadeUp} className="max-w-xl">
            <div className="relative mb-6 h-14 w-14 overflow-hidden rounded-xl border border-white/15 bg-white">
              <Image
                src="/images/company-logo.jpeg"
                alt="HBS Steel Solutions logo"
                fill
                sizes="56px"
                className="object-contain p-1"
                priority
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">HBS Account</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-[2.5rem]">
              Manage Your Personal Workspace
            </h2>
            <p className="mt-4 text-sm font-light leading-[1.65] text-white/80 sm:text-base">
              Sign in to update profile details used across your local session. Project RFQs and technical
              inquiries remain available through Contact.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Update name, phone, and company details",
                "Keep a personal session on this device",
                "Continue browsing services and project pages",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
            <LoginForm />
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
}
