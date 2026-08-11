"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AuthNavControls } from "@/components/auth/auth-nav-controls";
import { useAuth } from "@/components/auth/auth-provider";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Quality & HSE", href: "/quality-hse" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 lg:h-[72px]">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
        >
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white">
            <Image
              src="/images/company-logo.jpeg"
              alt="HBS Steel Solutions logo"
              fill
              sizes="44px"
              className="object-contain p-1"
              priority
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-none text-white transition-colors group-hover:text-white sm:text-[15px]">
              HBS Steel Solutions
            </p>
            <p className="mt-1 truncate text-[11px] tracking-[0.08em] text-white/55 uppercase">
              KSA Industrial Engineering
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-md px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 ${
                  isActive ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent-500 transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className="hidden rounded-md bg-[linear-gradient(135deg,#ff6b35_0%,#ff8a5f_100%)] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(255,107,53,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 md:inline-flex"
          >
            Request a Quote
          </Link>

          <div className="hidden sm:block">
            <AuthNavControls />
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/5 text-white transition-colors duration-300 hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 xl:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-navy-900/95 xl:hidden">
          <nav className="mx-auto grid w-full max-w-[1280px] gap-1 px-5 py-4" aria-label="Mobile">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-3 text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 ${
                    isActive
                      ? "bg-white/10 font-semibold text-white"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-md bg-[linear-gradient(135deg,#ff6b35_0%,#ff8a5f_100%)] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Request a Quote
            </Link>

            <div className="mt-2 space-y-2 border-t border-white/10 pt-3 sm:hidden">
              <AuthNavControls onNavigate={() => setIsOpen(false)} />
            </div>

            {user ? (
              <Link
                href="/account/settings"
                onClick={() => setIsOpen(false)}
                className="hidden rounded-lg px-3 py-3 text-sm text-white/85 hover:bg-white/5 sm:block"
              >
                Settings
              </Link>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
