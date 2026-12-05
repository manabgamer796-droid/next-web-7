import { agency } from "@/data/agency";
import { ArrowUpRight, Mail, Linkedin } from "lucide-react";
import { ContactForm } from "./contact-form";
import { Reveal } from "./reveal";

export function ContactSection({ initialProject }: { initialProject?: string | undefined }) {
  return (
    <section className="section-space relative overflow-hidden bg-electric text-primary-foreground">
      <div className="decorative-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="site-container relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow text-primary-foreground/80"><span className="eyebrow-dot" />START A PROJECT</p>
          <h2 className="display-title mt-6 text-5xl sm:text-6xl lg:text-7xl">LET’S BUILD SOMETHING <span className="text-tangerine">EXTRAORDINARY.</span></h2>
          <p className="mt-7 max-w-lg text-base leading-8 text-primary-foreground/80">Have a project in mind? Tell us about your vision. Let’s create something meaningful together.</p>
          <div className="mt-9 border-t border-primary-foreground/20 pt-7">
            <p className="text-xs font-bold uppercase tracking-[0.13em] text-primary-foreground/65">Prefer email?</p>
            <a href="mailto:manabsuttradhar@gmail.com" className="mt-3 inline-flex max-w-full items-center gap-3 break-all font-display text-lg font-semibold hover:text-tangerine sm:text-xl"><Mail size={20} className="shrink-0" />manabsuttradhar@gmail.com<ArrowUpRight size={17} className="shrink-0" /></a>
            <a href={agency.linkedin} target="_blank" rel="noopener noreferrer" className="mt-6 flex w-fit items-center gap-3 text-sm font-semibold hover:text-tangerine"><Linkedin size={19}/>Connect on LinkedIn <ArrowUpRight size={17}/></a>
          </div>
        </Reveal>
        <Reveal className="rounded-[2rem] bg-background p-6 text-foreground shadow-2xl sm:p-8 lg:p-10">
          <div className="mb-8"><p className="eyebrow text-electric">YOUR PROJECT, IN YOUR WORDS</p><h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em]">Tell us what you want to make.</h3></div>
          <ContactForm initialProject={initialProject} />
        </Reveal>
      </div>
    </section>
  );
}
