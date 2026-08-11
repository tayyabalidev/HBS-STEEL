import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { SectionHeader } from "@/components/ui/section-header";
import {
  constructionCapabilities,
  corePositioning,
  industriesServed,
  installationCapabilities,
  productCategories,
  serviceCategories,
  surfaceFinishing,
  turnkeyWorkflow,
} from "@/content/company-data";
import { mediaCatalog } from "@/content/media-catalog";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  const trustItems = [
    "Saudi Arabia & GCC Delivery",
    "Industrial-Grade Fabrication",
    "Turnkey Project Execution",
    "Engineering-First Process",
  ];

  const whyHbs = [
    "Integrated model from steel supply to final installation",
    "High-precision cutting, bending, welding, and finishing",
    "Process-driven delivery for complex industrial requirements",
    "Strong HSE and quality control mindset across workflow",
  ];

  return (
    <div className="w-full">
      <section className="relative border-b border-steel-300 bg-[linear-gradient(120deg,#0d1b2a_0%,#12263a_55%,#1b2430_100%)] px-4 py-20 md:px-6 md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <ImagePlaceholder
            src={mediaCatalog[2].publicPath}
            alt={mediaCatalog[2].alt}
            label="Industrial Hero Reference"
            showLabel={false}
            className="h-full w-full rounded-none border-none"
          />
        </div>
        <div className="mx-auto w-full max-w-7xl">
          <div className="relative z-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
              Saudi Arabia | GCC
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
              ENGINEERING STRENGTH.
              <br />
              PRECISION IN STEEL.
            </h1>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/80 md:text-lg">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="rounded-md bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-400"
              >
                Request a Quote
              </Link>
              <Link
                href="#capabilities"
                className="rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/60"
              >
                Explore Our Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-steel-300 bg-surface px-4 py-5 md:px-6">
        <div className="mx-auto grid w-full max-w-7xl gap-3 md:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-steel-300 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-steel-700"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20" id="company">
        <SectionHeader
          eyebrow="Company Introduction"
          title="Complete Industrial Steel Solutions"
          description="HBS Steel Solutions and Workshop serves contractors, consultants, developers, and industrial operators with end-to-end steel solutions across Saudi Arabia and the GCC."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {corePositioning.map((item) => (
              <div key={item} className="rounded-lg border border-steel-300 bg-surface px-4 py-3 text-sm text-steel-700">
                {item}
              </div>
            ))}
          </div>
          <ImagePlaceholder
            src={mediaCatalog[1].publicPath}
            alt={mediaCatalog[1].alt}
            label="Company Profile Reference"
            className="aspect-[16/10]"
          />
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20" id="capabilities">
        <div className="mx-auto grid w-full max-w-7xl gap-8">
          <SectionHeader
            eyebrow="Core Capabilities"
            title="Engineering, Fabrication, and Construction Capability"
            description="Designed for industrial and infrastructure delivery with process-controlled execution from planning through handover."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-lg font-semibold text-steel-900">Steel Supply</h3>
              <p className="mt-2 text-sm text-steel-700">Categorized industrial steel products for structural, piping, and fastening needs.</p>
            </article>
            <article className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-lg font-semibold text-steel-900">Advanced Fabrication</h3>
              <p className="mt-2 text-sm text-steel-700">Precision cutting, forming, welding, and custom fabrication services.</p>
            </article>
            <article className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-lg font-semibold text-steel-900">Industrial Construction</h3>
              <p className="mt-2 text-sm text-steel-700">Sheds, structures, and steel-intensive facilities for industrial environments.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20" id="steel-supply">
        <SectionHeader
          eyebrow="Steel Supply"
          title="Structured Product Portfolio"
          description="Product categories are organized for technical buyers to locate relevant steel materials quickly."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {productCategories.map((category) => (
            <article key={category.title} className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-base font-semibold text-steel-900">{category.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="rounded-full border border-steel-300 px-3 py-1 text-xs text-steel-700">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20" id="fabrication">
        <div className="mx-auto grid w-full max-w-7xl gap-8">
          <SectionHeader
            eyebrow="Advanced Fabrication"
            title="Precision Manufacturing and Metal Processing"
            description="Service groups are aligned with high-accuracy production workflows from profile cutting to structural assembly."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {serviceCategories.map((category) => (
              <article key={category.title} className="rounded-xl border border-steel-300 bg-surface p-5">
                <h3 className="text-base font-semibold text-steel-900">{category.title}</h3>
                <ul className="mt-3 grid gap-1 text-sm text-steel-700">
                  {category.items.slice(0, 6).map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20" id="construction">
        <SectionHeader
          eyebrow="Industrial Construction"
          title="From Structural Frames to Site Installation"
          description="Capability spans facility structures, support systems, and installation works for industrial-grade environments."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-steel-300 bg-surface p-5">
            <h3 className="text-base font-semibold text-steel-900">Construction Scope</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {constructionCapabilities.slice(0, 12).map((item) => (
                <span key={item} className="rounded-full border border-steel-300 px-3 py-1 text-xs text-steel-700">
                  {item}
                </span>
              ))}
            </div>
          </article>
          <article className="rounded-xl border border-steel-300 bg-surface p-5">
            <h3 className="text-base font-semibold text-steel-900">Installation & Finishing</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {[...installationCapabilities.slice(0, 6), ...surfaceFinishing.slice(0, 4)].map((item) => (
                <span key={item} className="rounded-full border border-steel-300 px-3 py-1 text-xs text-steel-700">
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20" id="turnkey">
        <div className="mx-auto grid w-full max-w-7xl gap-8">
          <SectionHeader
            eyebrow="Turnkey Project Capability"
            title="One Workflow, End-to-End Accountability"
            description="A clear multi-stage execution pipeline ensures coordination, traceability, and delivery confidence."
          />
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {turnkeyWorkflow.map((step, index) => (
              <div key={step} className="rounded-lg border border-steel-300 bg-surface px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-1 text-sm font-medium text-steel-800">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20" id="industries">
        <SectionHeader
          eyebrow="Industries Served"
          title="Built for Industrial and Infrastructure Sectors"
          description="Capability model is designed to support compliance-heavy and schedule-sensitive industries."
        />
        <div className="flex flex-wrap gap-2">
          {industriesServed.map((industry) => (
            <span key={industry} className="rounded-full border border-steel-300 bg-surface px-3 py-1.5 text-xs text-steel-700">
              {industry}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20" id="why-hbs">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <SectionHeader
            eyebrow="Why HBS"
            title="Precision, Reliability, and Professional Delivery"
            description="Our delivery approach combines engineering clarity, production quality, and operational discipline."
          />
          <div className="grid gap-3">
            {whyHbs.map((item) => (
              <div key={item} className="rounded-lg border border-steel-300 bg-surface px-4 py-3 text-sm text-steel-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20" id="projects">
        <SectionHeader
          eyebrow="Projects / Portfolio"
          title="Portfolio Structure Ready for Verified Project Data"
          description="No unverified project claims are displayed. The portfolio format is prepared for approved entries."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {["PROJECT NAME", "PROJECT NAME", "PROJECT NAME"].map((title, index) => (
            <article key={`${title}-${index}`} className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-base font-semibold text-steel-900">{title}</h3>
              <p className="mt-3 text-xs text-steel-500">CLIENT</p>
              <p className="text-sm text-steel-700">To be provided</p>
              <p className="mt-2 text-xs text-steel-500">LOCATION</p>
              <p className="text-sm text-steel-700">To be provided</p>
              <p className="mt-2 text-xs text-steel-500">SCOPE</p>
              <p className="text-sm text-steel-700">To be provided</p>
              <p className="mt-2 text-xs text-steel-500">YEAR</p>
              <p className="text-sm text-steel-700">To be provided</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20" id="quality-hse">
        <div className="mx-auto grid w-full max-w-7xl gap-8 md:grid-cols-2">
          <SectionHeader
            eyebrow="Quality & HSE"
            title="Quality Assurance and Safety-Driven Execution"
            description="Sections are structured around quality control, safety practices, and inspection discipline without claiming unverified certifications."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Quality Assurance",
              "Safety",
              "Health",
              "Environment",
              "Inspection",
              "Process Control",
              "Workplace Safety",
              "Quality Commitment",
            ].map((item) => (
              <div key={item} className="rounded-lg border border-steel-300 bg-surface px-4 py-3 text-sm text-steel-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-14 md:px-6 md:pb-20" id="contact">
        <div className="rounded-2xl border border-steel-300 bg-navy-900 p-6 text-white md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-400">Request a Quote</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Let&apos;s Build Something Exceptional</h2>
          <p className="mt-4 max-w-3xl text-sm text-white/80 md:text-base">
            Contact HBS Steel Solutions and Workshop for industrial steel supply, fabrication, installation, and turnkey project discussions.
          </p>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <Link href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="rounded-lg border border-white/30 px-4 py-3 text-sm hover:border-white/60">
              {siteConfig.phone}
            </Link>
            <Link href={`mailto:${siteConfig.email}`} className="rounded-lg border border-white/30 px-4 py-3 text-sm hover:border-white/60">
              {siteConfig.email}
            </Link>
            <p className="rounded-lg border border-white/30 px-4 py-3 text-sm">{siteConfig.location}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
