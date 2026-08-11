import type { Metadata } from "next";
import { QualityHsePageContent } from "@/components/quality/quality-hse-page-content";

export const metadata: Metadata = {
  title: "Quality & HSE",
  description:
    "Quality craftsmanship, inspection discipline, and safe workshop and site practices from HBS Steel Solutions.",
};

export default function QualityHsePage() {
  return <QualityHsePageContent />;
}
