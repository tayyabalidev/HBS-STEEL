import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";

export const metadata: Metadata = {
  title: "PEB Buildings",
  description:
    "Industrial steel sheds, warehouses, workshops, and pre-engineered building structures engineered for Saudi Arabia's climate.",
};

const pebGroups = [
  {
    title: "Built to Last",
    items: [
      "Warehouses — large-scale storage solutions",
      "Workshops — protected work environments",
      "Facilities — custom industrial spaces",
      "Factory buildings and PEB systems",
    ] as const,
  },
  {
    title: "Building Systems",
    items: [
      "Roof structures and roofing systems",
      "Wall cladding",
      "Steel canopies",
      "Expansion structures",
    ] as const,
  },
  {
    title: "Functional Additions",
    items: [
      "Mezzanine floors",
      "Steel platforms",
      "Walkways and staircases",
      "Guard rails and access systems",
    ] as const,
  },
] as const;

export default function PebBuildingsPage() {
  return (
    <CapabilityPage
      eyebrow="Industrial Shed Structures"
      title="PEB & Industrial Buildings Built to Last"
      description="Robust industrial sheds and pre-engineered buildings that protect equipment, inventory, and operations — engineered for Saudi Arabia's demanding climate conditions."
      introTitle="Warehouses, Workshops & Custom Facilities"
      introText="From large-scale storage to protected workshop environments, we deliver steel building systems with structural integrity and practical day-to-day usability."
      groups={pebGroups}
      image="/images/industrial-shed.jpg"
      imageAlt="Interior of a large industrial steel shed with truss roof"
    />
  );
}
