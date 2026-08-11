import type { Metadata } from "next";
import { QualityHsePageContent } from "@/components/quality/quality-hse-page-content";

export const metadata: Metadata = {
  title: "Quality & HSE",
  description:
    "Quality, health, safety, and environment framework for HBS Steel Solutions with process-focused execution and inspection discipline.",
};

export default function QualityHsePage() {
  return <QualityHsePageContent />;
}
