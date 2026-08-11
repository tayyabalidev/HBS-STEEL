import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { constructionCapabilities, productCategories } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Structural Steel",
  description:
    "Structural steel capability for frames, support structures, platforms, and project-specific steel systems.",
};

const structuralGroups = [
  {
    title: "Structural Product Systems",
    items: productCategories[2].items,
  },
  {
    title: "Construction and Structural Applications",
    items: constructionCapabilities.slice(0, 12),
  },
] as const;

export default function StructuralSteelPage() {
  return (
    <CapabilityPage
      eyebrow="I-Beams & H-Beams"
      title="Structural Excellence in Beams & Frames"
      description="High-quality I-beams and H-beams fabricated to exact specifications for construction and industrial applications — essential components for major structural projects."
      introTitle="Custom Lengths, Multiple Sizes, Quality Steel"
      introText="Structural steel systems support frame assemblies, platforms, and project-integrated installation with high-grade materials and precise measurements."
      groups={structuralGroups}
      image="/images/i-beams-stock.jpg"
      imageAlt="Stacked industrial steel I-beams in warehouse storage"
    />
  );
}
