import type { Metadata } from "next";
import { TurnkeyPageContent } from "@/components/turnkey/turnkey-page-content";

export const metadata: Metadata = {
  title: "Turnkey Projects",
  description:
    "End-to-end turnkey steel project execution from consultation and engineering through fabrication, erection, and final handover.",
};

export default function TurnkeyProjectsPage() {
  return <TurnkeyPageContent />;
}
