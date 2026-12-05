import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { DevelopmentDetails } from "@/components/development-section";
import { PricingSection } from "@/components/pricing-section";
import { ProcessSection } from "@/components/process-section";
import { ContactSection } from "@/components/contact-section";
import { developmentExperiences } from "@/data/agency";
import { pageMetadata } from "@/lib/metadata";
export const Route = createFileRoute("/website-development")({head:()=>pageMetadata("Website Development & USD Packages | NEXT WEB","Custom business, corporate, portfolio and e-commerce websites. NEXT WEB website packages start at $199, with scope agreed before development."),component:WebsitePage});
function WebsitePage(){return <main><PageHero eyebrow="WEBSITE DEVELOPMENT" title="Your business." accent="Beautifully connected." description={developmentExperiences.website.description}/><DevelopmentDetails kind="website"/><PricingSection/><ProcessSection/><ContactSection initialProject="Business website"/></main>;}
