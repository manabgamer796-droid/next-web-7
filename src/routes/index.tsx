import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/home-hero";
import { AboutSection } from "@/components/about-section";
import { TeamSection } from "@/components/team-section";
import { ServicesSection } from "@/components/services-section";
import { WorkSection } from "@/components/work-section";
import { WhySection } from "@/components/why-section";
import { ProcessSection } from "@/components/process-section";
import { PricingSection } from "@/components/pricing-section";
import { ContactSection } from "@/components/contact-section";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/")({
  head: () => pageMetadata(
    "NEXT WEB | Digital Development Agency",
    "NEXT WEB creates standout business websites, web applications, e-commerce and custom digital experiences. Projects start from AED 199.",
  ),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="page-enter">
      <HomeHero />
      <AboutSection />
      <TeamSection />
      <ServicesSection />
      <WorkSection />
      <WhySection />
      <ProcessSection />
      <PricingSection />
      <ContactSection />
    </main>
  );
}
