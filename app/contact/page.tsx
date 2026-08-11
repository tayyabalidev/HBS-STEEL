import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/contact-page-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HBS Steel Solutions in Al Qozain, Saudi Arabia for laser cutting, fabrication, powder coating, and metalwork quotations.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
