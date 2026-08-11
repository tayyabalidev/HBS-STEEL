import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { serviceCategories } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Fabrication",
  description:
    "Steel fabrication services including cutting, forming, welding, and custom manufacturing for industrial and construction requirements.",
};

export default function FabricationPage() {
  return (
    <CapabilityPage
      eyebrow="Fabrication"
      title="Advanced Steel Fabrication Services"
      description="From precision components to heavy fabrication, HBS executes production workflows with engineering discipline."
      introTitle="Fabrication Scope"
      introText="Capabilities cover profile cutting, forming, welding, and custom fabrication streams for varied project scales."
      groups={serviceCategories}
    />
  );
}
