import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore HBS Steel Solutions services across steel supply, fabrication, construction, installation, finishing, and structural execution.",
};

const servicePages = [
  {
    title: "Steel Supply",
    description: "Industrial steel products and structural materials for project execution.",
    href: "/steel-supply",
  },
  {
    title: "Fabrication",
    description: "Custom steel fabrication with precision workflow and production control.",
    href: "/fabrication",
  },
  {
    title: "Laser Cutting",
    description: "High-accuracy sheet, plate, and profile cutting services.",
    href: "/laser-cutting",
  },
  {
    title: "CNC & Bending",
    description: "CNC bending, rolling, and forming for engineered components.",
    href: "/cnc-bending",
  },
  {
    title: "Structural Steel",
    description: "Structural sections, assemblies, and support steel capabilities.",
    href: "/structural-steel",
  },
  {
    title: "Industrial Construction",
    description: "Steel-intensive facility structures and project-based construction solutions.",
    href: "/industrial-construction",
  },
  {
    title: "PEB Buildings",
    description: "Pre-engineered building systems for workshops, warehouses, and industrial facilities.",
    href: "/peb-buildings",
  },
  {
    title: "Installation & Erection",
    description: "On-site structural installation, equipment positioning, and steel fit-up execution.",
    href: "/installation",
  },
  {
    title: "Building Steel Works",
    description: "Doors, windows, railings, barriers, and architectural steel components.",
    href: "/building-steel-works",
  },
  {
    title: "Surface Finishing",
    description: "Powder coating, painting, polishing, and corrosion-protection treatments.",
    href: "/surface-finishing",
  },
  {
    title: "Used Machinery",
    description: "Professional marketplace division for pre-owned fabrication and workshop equipment.",
    href: "/used-machinery",
  },
  {
    title: "Turnkey Projects",
    description: "Integrated project lifecycle from consultation to final handover.",
    href: "/turnkey-projects",
  },
  {
    title: "Industries",
    description: "Sector-focused capability coverage across industrial and infrastructure markets.",
    href: "/industries",
  },
  {
    title: "Contact for Project Scope",
    description: "Discuss complete capability requirements and integrated delivery.",
    href: "/contact",
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Services"
        title="Integrated Steel Capability Portfolio"
        description="HBS Steel Solutions and Workshop provides engineering-driven steel services for industrial, infrastructure, and construction demands in Saudi Arabia and the GCC."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader
          eyebrow="Capabilities"
          title="Explore Service Divisions"
          description="Each capability area is structured to support technical decision-making, procurement planning, and execution clarity."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((service) => (
            <article key={service.title} className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-lg font-semibold text-steel-900">{service.title}</h3>
              <p className="mt-2 text-sm text-steel-700">{service.description}</p>
              <Link href={service.href} className="mt-4 inline-flex text-sm font-semibold text-accent-500 hover:text-accent-400">
                View Details
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
