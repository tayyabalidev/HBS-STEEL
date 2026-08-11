import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/about-page-content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HBS Steel Solutions and Workshop, our engineering-driven approach, core capabilities, and commitment to precision, quality, and reliability.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
