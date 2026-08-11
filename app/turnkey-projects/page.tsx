import type { Metadata } from "next";
import { TurnkeyPageContent } from "@/components/turnkey/turnkey-page-content";

export const metadata: Metadata = {
  title: "Turnkey Projects",
  description:
    "From design consultation to expert fabrication and professional installation — complete steel and metalwork project delivery.",
};

export default function TurnkeyProjectsPage() {
  return <TurnkeyPageContent />;
}
