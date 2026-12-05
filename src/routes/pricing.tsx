import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { PricingSection } from "@/components/pricing-section";
import { ProcessSection } from "@/components/process-section";
import { ContactSection } from "@/components/contact-section";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/pricing")({
  head: () => pageMetadata("Website Pricing From $199 | NEXT WEB", "Explore NEXT WEB website price ranges, from $199 landing pages to custom quotations for advanced digital projects."),
  component: PricingPage,
});

function PricingPage() {
  return <main className="page-enter">
    <PageHero eyebrow="PRICING" title="START CLEAR." accent="BUILD WITH CONFIDENCE." description="Straightforward starting ranges, followed by a project-specific scope and quotation based on what you actually need." />
    <PricingSection />
    <PricingSection application />
    <ProcessSection />
    <ContactSection />
  </main>;
}
