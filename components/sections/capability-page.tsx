import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";

type CapabilityPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  introTitle: string;
  introText: string;
  groups: readonly { title: string; items: readonly string[] }[];
};

export function CapabilityPage({
  eyebrow,
  title,
  description,
  introTitle,
  introText,
  groups,
}: CapabilityPageProps) {
  return (
    <div className="w-full">
      <PageHero eyebrow={eyebrow} title={title} description={description} />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20">
        <SectionHeader eyebrow="Overview" title={introTitle} description={introText} />
        <div className="grid gap-4 lg:grid-cols-2">
          {groups.map((group) => (
            <article key={group.title} className="rounded-xl border border-steel-300 bg-surface p-5">
              <h3 className="text-base font-semibold text-steel-900">{group.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-steel-300 px-3 py-1 text-xs text-steel-700">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 rounded-xl border border-steel-300 bg-surface p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-500">Request Project Discussion</p>
            <p className="mt-2 text-lg font-semibold text-steel-900">Get technical support and quotation guidance.</p>
          </div>
          <Link href="/contact" className="rounded-md bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-400">
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
