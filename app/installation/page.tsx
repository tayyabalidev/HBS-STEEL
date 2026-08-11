import type { Metadata } from "next";
import { CapabilityPage } from "@/components/sections/capability-page";
import { installationCapabilities } from "@/content/company-data";

export const metadata: Metadata = {
  title: "Installation & Erection",
  description:
    "On-site steel installation and erection services including structural assembly, machinery placement, and maintenance support.",
};

const installationGroups = [
  {
    title: "Erection and Installation",
    items: installationCapabilities.slice(0, 6),
  },
  {
    title: "On-Site Execution",
    items: installationCapabilities.slice(6),
  },
] as const;

export default function InstallationPage() {
  return (
    <CapabilityPage
      eyebrow="Installation & Erection"
      title="On-Site Structural and Equipment Installation"
      description="Installation teams support structural, equipment, and steel building scopes with coordinated site execution."
      introTitle="Installation Capability"
      introText="HBS installation services are structured for safety, sequence control, and fit-up reliability in active project environments."
      groups={installationGroups}
    />
  );
}
