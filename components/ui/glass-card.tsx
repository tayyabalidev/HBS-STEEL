import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <article
      className={`rounded-2xl border border-white/20 bg-[linear-gradient(160deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.07)_100%)] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md ${className}`}
    >
      {children}
    </article>
  );
}
