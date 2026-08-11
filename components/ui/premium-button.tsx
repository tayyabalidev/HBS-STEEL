"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type PremiumButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  ariaLabel?: string;
};

export function PremiumButton({
  href,
  children,
  variant = "primary",
  className = "",
  ariaLabel,
}: PremiumButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const styles =
    variant === "primary"
      ? "bg-[linear-gradient(135deg,#ff6b35_0%,#ff8a5f_100%)] text-white shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-accent-500 focus-visible:ring-offset-navy-900"
      : "border border-white/35 bg-white/5 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-navy-900";

  return (
    <Link href={href} aria-label={ariaLabel} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
