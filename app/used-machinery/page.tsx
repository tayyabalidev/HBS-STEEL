import type { Metadata } from "next";
import { UsedMachineryPageContent } from "@/components/used-machinery/used-machinery-page-content";

export const metadata: Metadata = {
  title: "Heavy Machinery Parts",
  description:
    "Heavy machinery replacement parts, custom fabricated components, and workshop equipment inquiries from HBS Steel Solutions.",
};

export default function UsedMachineryPage() {
  return <UsedMachineryPageContent />;
}
