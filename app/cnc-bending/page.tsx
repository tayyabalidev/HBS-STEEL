import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";

export const metadata: Metadata = {
  title: "CNC & Bending",
  description:
    "CNC press brake bending and pipe/tube rolling for precision forming up to 6 meters with CAD/CAM integration.",
};

const cncGroups = [
  {
    title: "CNC Press Brake Bending",
    items: [
      "Bends up to 6 meters in length",
      "Materials from 1mm to 25mm thickness",
      "Enclosures, brackets, and structural components",
      "CAD/CAM integration for complex geometries",
    ] as const,
  },
  {
    title: "Pipe & Tube Rolling",
    items: [
      "Architectural curves for facades and canopies",
      "Handrail systems with continuous curves",
      "Heavy-duty rolled sections for frames and supports",
      "Interior architectural features",
    ] as const,
  },
] as const;

export default function CncBendingPage() {
  return (
    <CapabilityPage
      eyebrow="Advanced Fabrication"
      title="CNC Press Brake & Pipe Rolling"
      description="State-of-the-art CNC press brake and rolling capability deliver consistent, repeatable bends and curves with exceptional accuracy for fabrication and architectural applications."
      introTitle="Precision Forming Technology"
      introText="From simple angles to complex multi-bend profiles and architectural curves, our forming division handles projects of all sizes with dimensional consistency."
      groups={cncGroups}
      image="/images/cnc-forming.jpg"
      imageAlt="CNC forming machine processing a steel beam with sparks"
    />
  );
}
