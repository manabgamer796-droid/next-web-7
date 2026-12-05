import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { DevelopmentSection } from "@/components/development-section";
import { ServicesSection } from "@/components/services-section";
import { ProcessSection } from "@/components/process-section";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/services")({
  head: () => pageMetadata("Web Design & Development Services | NEXT WEB", "Explore NEXT WEB services: business websites, web applications, e-commerce, hospitality, real estate, portfolios, landing pages and custom solutions."),
  component: ServicesPage,
});

function ServicesPage() {
  return <main className="page-enter">
    <PageHero eyebrow="SERVICES" title="ONE AGENCY." accent="MANY POSSIBILITIES." description="Websites and digital experiences designed around your business, your audience and the way you want to move forward.">
      <Link to="/contact" className="btn btn-primary">Tell us what you need <ArrowUpRight size={17} /></Link>
    </PageHero>
    <DevelopmentSection />
    <ServicesSection />
    <ProcessSection />
  </main>;
}
