import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { surfaceFinishing } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Surface Finishing",
  description:
    "Surface finishing services including powder coating, preparation, polishing, industrial painting, and corrosion protection.",
};

const finishingGroups = [
  {
    title: "Surface Preparation",
    items: surfaceFinishing.slice(0, 4),
  },
  {
    title: "Coating and Protection",
    items: surfaceFinishing.slice(4),
  },
] as const;

export default function SurfaceFinishingPage() {
  return (
    <CapabilityPage
      eyebrow="Surface Finishing"
      title="Industrial Surface Treatment and Protection"
      description="Finishing processes are designed to improve durability, appearance, and long-term performance of steel components."
      introTitle="Finishing Capability"
      introText="From preparation to final protective layers, finishing workflows align with quality consistency and project requirements."
      groups={finishingGroups}
    />
  );
}
