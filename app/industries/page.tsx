import type { Metadata } from "next";
import { IndustriesPageContent } from "@/components/industries/industries-page-content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "HBS supports architects, contractors, commercial fit-out, industrial facilities, warehouses, and public projects across Saudi Arabia.",
};

export default function IndustriesPage() {
  return <IndustriesPageContent />;
}
