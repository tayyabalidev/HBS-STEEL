import type { Metadata } from "next";
import { UsedMachineryPageContent } from "@/components/used-machinery/used-machinery-page-content";

export const metadata: Metadata = {
  title: "Used Machinery",
  description:
    "Professional used machinery division for industrial fabrication equipment, laser systems, presses, and workshop machines.",
};

export default function UsedMachineryPage() {
  return <UsedMachineryPageContent />;
}
