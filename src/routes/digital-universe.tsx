import { createFileRoute } from "@tanstack/react-router";
import { DigitalUniverse } from "@/components/digital-universe";
import { DevelopmentSection } from "@/components/development-section";
import { ContactSection } from "@/components/contact-section";
import { pageMetadata } from "@/lib/metadata";
export const Route = createFileRoute("/digital-universe")({head:()=>pageMetadata("Digital Universe | NEXT WEB Creative Technology","Explore NEXT WEB’s Digital Universe, where design, code, motion and imagination meet to create purposeful digital experiences."),component:UniversePage});
function UniversePage(){return <main><DigitalUniverse full/><DevelopmentSection/><ContactSection/></main>;}
