import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { productCategories } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Steel Supply",
  description:
    "Industrial steel supply for sheets, plates, pipes, I-beams, H-beams, and project materials supporting fabrication across Saudi Arabia.",
};

export default function SteelSupplyPage() {
  return (
    <CapabilityPage
      eyebrow="Steel Supply"
      title="Materials Ready for Fabrication & Build"
      description="Reliable sourcing of structural and industrial steel products — from sheets and pipes to I-beams and custom components — aligned with your project specifications."
      introTitle="Product Families for Faster Project Planning"
      introText="Organized categories help architects, contractors, and commercial clients identify materials quickly and match them to fabrication or construction scopes."
      groups={productCategories}
      image="/images/pipe-tube-stock.jpg"
      imageAlt="Stacked metal pipes and tubes ready for project supply"
    />
  );
}
