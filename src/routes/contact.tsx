import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/contact-section";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { project?: string } => {
    return typeof search["project"] === "string" ? { project: search["project"] } : {};
  },
  head: () => pageMetadata("Start a Project | NEXT WEB", "Tell NEXT WEB about your website or web application project, or email Manab Suttradhar directly at manabsuttradhar@gmail.com."),
  component: ContactPage,
});

function ContactPage() {
  const { project } = Route.useSearch();
  return <main className="page-enter"><ContactSection initialProject={project} /></main>;
}
