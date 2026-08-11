import { HeroSection } from "@/components/home/hero-section";
import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { WhyHbsSection } from "@/components/home/why-hbs-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { ProjectsTeaserSection } from "@/components/home/projects-teaser-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";

export function HomePage() {
  return (
    <div className="w-full bg-navy-900">
      <HeroSection />
      <CapabilitiesSection />
      <WhyHbsSection />
      <IndustriesSection />
      <ProjectsTeaserSection />
      <FinalCtaSection />
    </div>
  );
}
