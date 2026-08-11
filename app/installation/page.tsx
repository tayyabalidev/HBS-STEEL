import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { installationCapabilities } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Installation & Erection",
  description:
    "Professional on-site installation for structural steel, architectural metalwork, sheds, and equipment fit-up across Saudi Arabia.",
};

const installationGroups = [
  {
    title: "Professional Installation",
    items: [
      "On-site delivery and positioning",
      "Structural steel erection",
      "Architectural metalwork installation",
      "Handrail and staircase fit-up",
      "Doors, windows, and building steel works",
    ] as const,
  },
  {
    title: "Site Execution Support",
    items: installationCapabilities,
  },
] as const;

export default function InstallationPage() {
  return (
    <CapabilityPage
      eyebrow="Professional Installation"
      title="On-Site Delivery to Your Specifications"
      description="From workshop fabrication to site installation — coordinated erection for structural steel, architectural features, industrial sheds, and equipment support."
      introTitle="Installation Built Around Project Sequencing"
      introText="Our teams support safe, orderly installation so fabricated components arrive ready and fit correctly in active project environments."
      groups={installationGroups}
      image="/images/handrail-welding.jpg"
      imageAlt="Welder installing a curved metal handrail on site"
    />
  );
}
