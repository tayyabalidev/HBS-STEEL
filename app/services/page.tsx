import type { Metadata } from "next";
import { ServicesPageContent } from "@/components/services/services-page-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore HBS Steel Solutions services across steel supply, fabrication, construction, installation, finishing, and structural execution.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
