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
      eyebrow="Structural Steel"
      title="Structural Steel Engineering and Fabrication"
      description="End-to-end structural steel capability from material readiness to fabricated assemblies for industrial and infrastructure use."
      introTitle="Structural Scope"
      introText="Structural service streams support frame systems, platforms, support steel, and project-integrated installation readiness."
      groups={structuralGroups}
    />
  );
}
