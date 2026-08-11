import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { buildingSteelWorks } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Building Steel Works",
  description:
    "Building steel works for doors, windows, gates, railings, barriers, and architectural steel elements.",
};

const buildingWorksGroups = [
  {
    title: "Doors, Windows, and Access Systems",
    items: buildingSteelWorks.slice(0, 7),
  },
  {
    title: "Safety and Perimeter Systems",
    items: buildingSteelWorks.slice(7, 10),
  },
  {
    title: "Architectural and Finishing Elements",
    items: buildingSteelWorks.slice(10),
  },
] as const;

export default function BuildingSteelWorksPage() {
  return (
    <CapabilityPage
      eyebrow="Building Steel Works"
      title="Architectural and Functional Steel Building Works"
      description="This division combines structural utility with architectural detailing for commercial and industrial environments."
      introTitle="Building Works Scope"
      introText="HBS delivers steel building components spanning access, protection, and decorative architectural features."
      groups={buildingWorksGroups}
    />
  );
}
