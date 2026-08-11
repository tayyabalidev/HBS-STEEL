import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-steel-300 bg-navy-900 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:grid-cols-4 md:px-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold">{siteConfig.companyName}</p>
          <p className="text-sm text-white/80">{siteConfig.location}</p>
        </div>

        <div className="space-y-2 text-sm text-white/80">
          <Link href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="block hover:text-white">
            {siteConfig.phone}
          </Link>
          <Link href={`mailto:${siteConfig.email}`} className="block break-all hover:text-white">
            {siteConfig.email}
          </Link>
        </div>

        <div className="space-y-2 text-sm text-white/80">
          <p className="text-white">Quick Links</p>
          <Link href="/services" className="block hover:text-white">
            Services
          </Link>
          <Link href="/projects" className="block hover:text-white">
            Projects
          </Link>
          <Link href="/quality-hse" className="block hover:text-white">
            Quality &amp; HSE
          </Link>
        </div>

        <div className="space-y-2 text-sm text-white/80">
          <p>CR: {siteConfig.cr}</p>
          <p>VAT: {siteConfig.vat}</p>
        </div>
      </div>
    </footer>
  );
}
