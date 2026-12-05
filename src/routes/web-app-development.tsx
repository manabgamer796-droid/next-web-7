import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { DevelopmentDetails } from "@/components/development-section";
import { PricingSection } from "@/components/pricing-section";
import { ProcessSection } from "@/components/process-section";
import { ContactSection } from "@/components/contact-section";
import { developmentExperiences } from "@/data/agency";
import { pageMetadata } from "@/lib/metadata";
export const Route = createFileRoute("/web-app-development")({head:()=>pageMetadata("Custom Web App Development & Pricing | NEXT WEB","Purpose-built business platforms, dashboards, booking systems and SaaS-style applications. NEXT WEB web app starting ranges from $398."),component:ApplicationPage});
function ApplicationPage(){return <main><PageHero eyebrow="WEB APP DEVELOPMENT" title="Complex needs." accent="Clear experiences." description={developmentExperiences.application.description}/><DevelopmentDetails kind="application"/><PricingSection application/><ProcessSection/><ContactSection initialProject="Web application"/></main>;}
