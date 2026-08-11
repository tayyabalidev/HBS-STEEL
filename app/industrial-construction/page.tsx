import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { constructionCapabilities, installationCapabilities } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Industrial Construction",
  description:
    "Industrial steel construction solutions for sheds, warehouses, platforms, support structures, and related site execution.",
};

const constructionGroups = [
  {
    title: "Facility and Structural Scope",
    items: constructionCapabilities.slice(0, 10),
  },
  {
    title: "Access and Safety Structures",
    items: constructionCapabilities.slice(10, 16),
  },
  {
    title: "Envelope and Expansion Works",
    items: constructionCapabilities.slice(16),
  },
  {
    title: "Site Integration",
    items: installationCapabilities.slice(0, 5),
  },
] as const;

export default function IndustrialConstructionPage() {
  return (
    <CapabilityPage
      eyebrow="Industrial Shed Structures"
      title="Industrial Sheds Built to Last"
      description="Our industrial sheds provide robust protection for equipment, inventory, and operations — engineered for Saudi Arabia's demanding climate conditions."
      introTitle="Warehouses, Workshops & Custom Facilities"
      introText="Large-scale storage solutions, protected work environments, and custom industrial spaces delivered with structural steel systems built for long-term performance."
      groups={constructionGroups}
      image="/images/industrial-shed.jpg"
      imageAlt="Interior of a large industrial steel shed with truss structure"
    />
  );
}
