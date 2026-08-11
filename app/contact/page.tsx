import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/contact-page-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HBS Steel Solutions and Workshop in Saudi Arabia for steel supply, fabrication, installation, and turnkey project inquiries.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
