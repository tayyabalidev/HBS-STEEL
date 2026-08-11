import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";

export const metadata: Metadata = {
  title: "PEB Buildings",
  description:
    "Pre-engineered steel building capabilities including design-aligned components, erection readiness, and industrial use cases.",
};

const pebGroups = [
  {
    title: "PEB Building Types",
    items: [
      "PEB Buildings",
      "Industrial Steel Sheds",
      "Factory Buildings",
      "Warehouses",
      "Workshops",
    ] as const,
  },
  {
    title: "Building Systems",
    items: [
      "Roof Structures",
      "Roofing Systems",
      "Wall Cladding",
      "Steel Canopies",
      "Expansion Structures",
    ] as const,
  },
  {
    title: "Functional Additions",
    items: [
      "Mezzanine Floors",
      "Steel Platforms",
      "Walkways",
      "Staircases",
      "Guard Rails",
    ] as const,
  },
] as const;

export default function PebBuildingsPage() {
  return (
    <CapabilityPage
      eyebrow="PEB Buildings"
      title="Pre-Engineered Building Solutions"
      description="PEB delivery is structured for industrial performance, build efficiency, and long-term operational reliability."
      introTitle="PEB Scope"
      introText="HBS supports steel building programs with systemized components, envelope solutions, and site-ready integration."
      groups={pebGroups}
    />
  );
}
