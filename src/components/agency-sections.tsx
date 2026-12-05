import { Compass, ArrowUpRight, Target } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { agency } from "@/data/agency";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { Button } from "./ui/button";

export function CompanySection() {
  return <section className="section-space bg-background"><div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
    <Reveal><SectionHeading eyebrow="ABOUT NEXT WEB" title="Design meets possibility." /></Reveal>
    <Reveal><p className="font-display text-2xl leading-relaxed md:text-3xl">{agency.introduction}</p><p className="mt-6 text-base leading-8 text-muted-foreground">{agency.purpose}</p><p className="mt-4 text-base leading-8 text-muted-foreground">Quality means considering the details: clear content, intuitive journeys, careful development and a finished experience that serves its purpose. Innovation starts with choosing the right solution for the brief.</p><Button asChild variant="link" className="mt-6 px-0"><Link to="/about">Inside NEXT WEB <ArrowUpRight /></Link></Button></Reveal>
  </div></section>;
}

export function VisionSection() {
  return <section className="section-space border-y border-border bg-mint/35"><div className="site-container">
    <Reveal><SectionHeading eyebrow="OUR DIRECTION" title="Built for what comes next." /></Reveal>
    <div className="mt-12 grid gap-10 md:grid-cols-2">
      {[{icon:Compass,title:"Our vision",text:agency.vision},{icon:Target,title:"Our mission",text:agency.mission}].map(({icon:Icon,title,text}) => <Reveal key={title} className="border-t border-input pt-7"><Icon className="text-electric" size={30}/><h3 className="mt-5 font-display text-3xl font-semibold">{title}</h3><p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">{text}</p></Reveal>)}
    </div><Reveal className="mt-12 border-t border-input pt-8"><p className="eyebrow text-electric">LOOKING AHEAD</p><p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">{agency.direction}</p></Reveal>
  </div></section>;
}
