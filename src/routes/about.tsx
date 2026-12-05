import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { CompanySection, VisionSection } from "@/components/agency-sections";
import { TeamSection } from "@/components/team-section";
import { WhySection } from "@/components/why-section";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/about")({
  head: () => pageMetadata("About NEXT WEB & Manab Suttradhar", "Meet NEXT WEB, a digital development agency founded and owned by Manab Suttradhar, built around creative thinking and collaborative work."),
  component: AboutPage,
});

function AboutPage() {
  return <main className="page-enter">
    <PageHero eyebrow="ABOUT NEXT WEB" title="CURIOUS MINDS." accent="CLEAR PURPOSE." description="A founder-led digital development agency where design, technology and client requirements meet in the same conversation." />
    <CompanySection />
    <VisionSection />
    <TeamSection />
    <WhySection />
  </main>;
}
