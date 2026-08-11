import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";

export const metadata: Metadata = {
  title: "Laser Cutting",
  description:
    "State-of-the-art laser cutting with unmatched precision and clean edges for complex designs across Saudi Arabia.",
};

const laserGroups = [
  {
    title: "Advanced Technology",
    items: [
      "Intricate patterns and custom shapes",
      "Multiple material thickness capabilities",
      "Fast turnaround times",
      "Minimal material waste",
    ] as const,
  },
  {
    title: "Applications",
    items: [
      "Decorative architectural panels",
      "Industrial sheet and plate cutting",
      "Complex profile fabrication",
      "Precision component profiling",
    ] as const,
  },
] as const;

export default function LaserCuttingPage() {
  return (
    <CapabilityPage
      eyebrow="Precision Laser Cutting"
      title="Advanced Laser Cutting Services"
      description="State-of-the-art laser cutting delivers unmatched precision and clean edges for complex designs. Our equipment handles various thicknesses and materials with exceptional accuracy."
      introTitle="Precision Cutting for Complex Designs"
      introText="From intricate decorative patterns to industrial production cutting, our laser division supports architects, contractors, and commercial clients with consistent quality and efficient turnaround."
      groups={laserGroups}
      image="/images/decorative-laser-cutting.jpg"
      imageAlt="Laser cutting ornate decorative patterns in sheet metal"
    />
  );
}
