import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";

export const metadata: Metadata = {
  title: "Fabrication",
  description:
    "Custom steel fabrication for structural components, architectural elements, and heavy machinery parts.",
};

const fabricationGroups = [
  {
    title: "Structural Components",
    items: [
      "Heavy-duty steel frames",
      "Beams and support structures",
      "Engineered assemblies for strength and durability",
    ] as const,
  },
  {
    title: "Architectural Elements",
    items: [
      "Railings and staircases",
      "Decorative metalwork",
      "Custom features designed to enhance any space",
    ] as const,
  },
  {
    title: "Machinery Parts",
    items: [
      "Precision-fabricated components",
      "Heavy machinery parts",
      "Industrial equipment assemblies",
    ] as const,
  },
] as const;

export default function FabricationPage() {
  return (
    <CapabilityPage
      eyebrow="Custom Steel Fabrication"
      title="Structural, Architectural & Machinery Fabrication"
      description="Heavy-duty steel frames, architectural metalwork, and precision-fabricated components for industrial equipment — engineered for strength and durability."
      introTitle="Fabrication Built Around Your Scope"
      introText="Whether you need structural frames, architectural elements, or machinery parts, our workshop delivers precision craftsmanship from cutting and welding through final finish."
      groups={fabricationGroups}
      image="/images/structural-frame.jpg"
      imageAlt="Welded steel structural frame fabricated in the workshop"
    />
  );
}
