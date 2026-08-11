import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { surfaceFinishing } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Surface Finishing",
  description:
    "Professional powder coating and surface finishing with superior corrosion, UV, and weather protection.",
};

const finishingGroups = [
  {
    title: "Durable Protection",
    items: [
      "Wide range of colors and finishes",
      "Environmentally friendly process",
      "Superior corrosion resistance",
      "UV and weather protection",
      "Smooth, professional appearance",
    ] as const,
  },
  {
    title: "Finishing Services",
    items: surfaceFinishing,
  },
] as const;

export default function SurfaceFinishingPage() {
  return (
    <CapabilityPage
      eyebrow="Powder Coating Services"
      title="Professional Powder Coating & Surface Finishing"
      description="Advanced powder coating technology provides superior finish quality and long-lasting protection against corrosion, UV damage, and extreme weather conditions."
      introTitle="Finish Quality That Lasts"
      introText="From surface preparation to final protective coating, our finishing workflows deliver durability and a professional appearance for architectural and industrial steelwork."
      groups={finishingGroups}
      image="/images/powder-coating.jpg"
      imageAlt="Industrial powder coating line finishing metal components"
    />
  );
}
