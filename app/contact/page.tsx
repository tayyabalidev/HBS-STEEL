import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/sections/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HBS Steel Solutions and Workshop in Saudi Arabia for steel supply, fabrication, installation, and turnkey project inquiries.",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Contact HBS"
        title="Plan Your Next Steel Project With Us"
        description="Discuss your technical requirement with our team for steel supply, fabrication, erection, and industrial project execution."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Contact Details"
          title="Direct Communication Channels"
          description="Reach us by phone, email, or WhatsApp for RFQs, technical requirements, and project coordination."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Link
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="rounded-xl border border-steel-300 bg-surface p-5 text-sm text-steel-700 hover:border-accent-400"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-steel-500">Phone</p>
            <p className="mt-2 text-base font-semibold text-steel-900">{siteConfig.phone}</p>
          </Link>

          <Link
            href={`mailto:${siteConfig.email}`}
            className="rounded-xl border border-steel-300 bg-surface p-5 text-sm text-steel-700 hover:border-accent-400"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-steel-500">Email</p>
            <p className="mt-2 text-base font-semibold break-all text-steel-900">{siteConfig.email}</p>
          </Link>

          <Link
            href="https://wa.me/966504429763"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-steel-300 bg-surface p-5 text-sm text-steel-700 hover:border-accent-400"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-steel-500">WhatsApp</p>
            <p className="mt-2 text-base font-semibold text-steel-900">Start a Conversation</p>
          </Link>
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />

          <aside className="grid gap-4">
            <div className="rounded-xl border border-steel-300 bg-surface p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-steel-500">Company</p>
              <p className="mt-2 text-base font-semibold text-steel-900">{siteConfig.companyName}</p>
              <p className="mt-2 text-sm text-steel-700">{siteConfig.location}</p>
            </div>

            <div className="rounded-xl border border-steel-300 bg-surface p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-steel-500">Legal</p>
              <p className="mt-2 text-sm text-steel-700">CR: {siteConfig.cr}</p>
              <p className="text-sm text-steel-700">VAT: {siteConfig.vat}</p>
            </div>

            <div className="rounded-xl border border-dashed border-steel-300 bg-surface p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-steel-500">Map Placeholder</p>
              <div className="mt-3 grid h-44 place-items-center rounded-lg border border-steel-300 bg-background">
                <p className="text-sm text-steel-500">Google Maps embed placeholder</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
