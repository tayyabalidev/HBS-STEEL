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
      eyebrow="Industrial Construction"
      title="Steel Construction for Industrial Facilities"
      description="HBS executes steel-intensive construction scopes from support structures to fully integrated industrial facility components."
      introTitle="Construction Capability"
      introText="This division covers structural frameworks, industrial utility structures, building systems, and execution-ready site integration."
      groups={constructionGroups}
    />
  );
}
