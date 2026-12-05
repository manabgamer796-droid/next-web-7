import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/home-hero";
import { CompanySection, VisionSection } from "@/components/agency-sections";
import { DevelopmentSection } from "@/components/development-section";
import { DigitalUniverse } from "@/components/digital-universe";
import { TeamSection } from "@/components/team-section";
import { WorkSection } from "@/components/work-section";
import { WhySection } from "@/components/why-section";
import { ProcessSection } from "@/components/process-section";
import { PricingSection } from "@/components/pricing-section";
import { ContactSection } from "@/components/contact-section";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/")({
  head: () => pageMetadata(
    "NEXT WEB | Digital Development Agency",
    "NEXT WEB creates standout business websites, web applications, e-commerce and custom digital experiences. Projects start from $199.",
  ),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="page-enter">
      <HomeHero />
      <CompanySection />
      <DevelopmentSection />
      <DigitalUniverse />
      <VisionSection />
      <WorkSection />
      <WhySection />
      <ProcessSection />
      <PricingSection />
      <TeamSection />
      <ContactSection />
    </main>
  );
}
