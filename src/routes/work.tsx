import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { WorkSection } from "@/components/work-section";
import { ContactSection } from "@/components/contact-section";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/work")({
  head: () => pageMetadata("Selected Website Projects | NEXT WEB", "Explore six selected NEXT WEB projects across web applications, hospitality, technology, gaming, interiors and real estate."),
  component: WorkPage,
});

function WorkPage() {
  return <main className="page-enter">
    <PageHero eyebrow="SELECTED WORK" title="BUILT TO BE" accent="REMEMBERED." description="Six distinct digital experiences, each with its own visual language and a clear connection to the brand it represents." />
    <WorkSection showIntroLink />
    <ContactSection />
  </main>;
}
