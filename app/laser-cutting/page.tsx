import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { serviceCategories } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Laser Cutting",
  description:
    "Precision laser and profile cutting solutions for sheets, plates, pipes, and custom steel components.",
};

const laserGroups = [
  {
    title: "Precision Cutting Services",
    items: serviceCategories[0].items,
  },
  {
    title: "Production Advantages",
    items: [
      "Complex profile capability",
      "Consistent dimensional control",
      "Reduced rework through precision",
      "Industrial-grade turnaround planning",
    ] as const,
  },
] as const;

export default function LaserCuttingPage() {
  return (
    <CapabilityPage
      eyebrow="Laser Cutting"
      title="High-Precision Cutting Capability"
      description="Laser and profile cutting operations are structured for repeatable quality and efficient workflow integration."
      introTitle="Cutting and Profiling Division"
      introText="Capabilities support custom geometry, production repeatability, and process control for industrial steel applications."
      groups={laserGroups}
    />
  );
}
