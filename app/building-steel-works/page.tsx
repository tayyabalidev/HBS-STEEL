import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { buildingSteelWorks } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Building Steel Works",
  description:
    "Laser-cut doors and windows, railings, gates, and architectural metalwork for commercial and residential spaces.",
};

const buildingWorksGroups = [
  {
    title: "Decorative Doors & Windows",
    items: [
      "Intricate laser-cut door designs",
      "Custom metal window frames",
      "Security with architectural aesthetics",
      "Commercial and residential applications",
    ] as const,
  },
  {
    title: "Architectural Metalwork",
    items: [
      "Design consultation",
      "Expert fabrication",
      "Professional installation",
      "Curved handrails and stair features",
    ] as const,
  },
  {
    title: "Building Components",
    items: buildingSteelWorks,
  },
] as const;

export default function BuildingSteelWorksPage() {
  return (
    <CapabilityPage
      eyebrow="Building Steel Works"
      title="Doors, Windows & Architectural Metalwork"
      description="Decorative laser-cut doors, custom window frames, railings, and architectural metalwork that combine security, durability, and refined design."
      introTitle="Transforming Spaces with Metal"
      introText="We craft custom architectural metalwork from grand entrance features to intricate interior details — with design consultation, workshop fabrication, and on-site installation."
      groups={buildingWorksGroups}
      image="/images/laser-cut-doors.jpg"
      imageAlt="Decorative laser-cut metal double doors with geometric pattern"
    />
  );
}
