import type { Metadata } from "next";
import { ProjectsPageContent } from "@/components/projects/projects-page-content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio structure for HBS Steel Solutions projects. Placeholder format prepared for verified project entries only.",
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
