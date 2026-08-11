import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900 text-white">
      <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-5 py-12 sm:gap-10 sm:py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="text-sm font-semibold tracking-[0.02em]">{siteConfig.companyName}</p>
          <p className="text-sm text-white/75">{siteConfig.location}</p>
          <p className="text-sm text-white/75">Engineering Excellence for KSA and GCC industrial projects.</p>
        </div>

        <div className="space-y-3 text-sm text-white/80">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">Contact</p>
          <Link
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="block rounded-sm transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            {siteConfig.phone}
          </Link>
          <Link
            href={`mailto:${siteConfig.email}`}
            className="block break-all rounded-sm transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            {siteConfig.email}
          </Link>
        </div>

        <div className="space-y-3 text-sm text-white/80">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">Quick Links</p>
          <Link
            href="/services"
            className="block rounded-sm transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            Services
          </Link>
          <Link
            href="/industries"
            className="block rounded-sm transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            Industries
          </Link>
          <Link
            href="/projects"
            className="block rounded-sm transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            Projects
          </Link>
          <Link
            href="/quality-hse"
            className="block rounded-sm transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            Quality &amp; HSE
          </Link>
        </div>

        <div className="space-y-3 text-sm text-white/80">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">Legal</p>
          <p>CR: {siteConfig.cr}</p>
          <p>VAT: {siteConfig.vat}</p>
          <div className="flex gap-3 pt-2 text-xs">
            <Link href="/about" className="transition-colors duration-300 hover:text-white">
              About
            </Link>
            <Link href="/contact" className="transition-colors duration-300 hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {siteConfig.shortName}. All rights reserved.
      </div>
    </footer>
  );
}
