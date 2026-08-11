import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { productCategories } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Steel Supply",
  description:
    "Industrial steel supply for sheets, plates, pipes, structural sections, and fastening systems across Saudi Arabia and GCC.",
};

export default function SteelSupplyPage() {
  return (
    <CapabilityPage
      eyebrow="Steel Supply"
      title="Industrial Steel Supply Portfolio"
      description="Reliable sourcing and supply of structural and industrial steel products aligned with project specifications."
      introTitle="Product Families for Technical Procurement"
      introText="Organized product categories support faster identification, specification matching, and project planning."
      groups={productCategories}
    />
  );
}
