import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { serviceCategories } from "@/content/company-data";

export const metadata: Metadata = {
  title: "CNC & Bending",
  description:
    "CNC bending, plate rolling, pipe rolling, and steel forming services for engineered fabrication and structural assemblies.",
};

const cncGroups = [
  {
    title: "CNC Bending and Forming",
    items: serviceCategories[1].items,
  },
  {
    title: "Applied Work Types",
    items: [
      "Structural and support brackets",
      "Architectural formed steel elements",
      "Pipe and tube curved assemblies",
      "Custom profile bending requirements",
    ] as const,
  },
] as const;

export default function CncBendingPage() {
  return (
    <CapabilityPage
      eyebrow="CNC & Bending"
      title="Controlled Forming and Rolling Operations"
      description="CNC and rolling capability supports dimensional consistency for fabrication, construction, and installation workflows."
      introTitle="Forming Division"
      introText="Precision-controlled bending and rolling processes are aligned with design tolerances and project constructability."
      groups={cncGroups}
    />
  );
}
