import type { Metadata } from "next";
import { IndustriesPageContent } from "@/components/industries/industries-page-content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry coverage across oil and gas, petrochemical, construction, infrastructure, manufacturing, logistics, and public-sector projects.",
};

export default function IndustriesPage() {
  return <IndustriesPageContent />;
}
