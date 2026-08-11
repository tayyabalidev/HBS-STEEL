"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Construction", href: "/industrial-construction" },
  { label: "Turnkey", href: "/turnkey-projects" },
  { label: "Quality & HSE", href: "/quality-hse" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-steel-300/70 bg-surface/95 backdrop-blur">
      <div className="mx-auto w-full max-w-7xl px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-block h-8 w-1 rounded bg-accent-500" />
            <div>
              <p className="text-sm font-semibold leading-none text-steel-900 md:text-base">
                HBS Steel Solutions
              </p>
              <p className="text-[11px] text-steel-500 md:text-xs">KSA Industrial Engineering</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-sm text-steel-700 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="transition-colors hover:text-navy-900 aria-[current=page]:text-navy-900 aria-[current=page]:font-semibold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="rounded-md border border-steel-300 px-3 py-1.5 text-xs font-semibold text-steel-700 lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            Menu
          </button>
        </div>

        {isOpen ? (
          <nav className="mt-3 grid gap-2 border-t border-steel-300 pt-3 lg:hidden">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="rounded-md px-3 py-2 text-sm text-steel-700 transition hover:bg-steel-300/30 aria-[current=page]:bg-steel-300/30 aria-[current=page]:font-semibold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
