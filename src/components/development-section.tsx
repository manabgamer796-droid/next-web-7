import { Link } from "@tanstack/react-router";
import { ArrowUpRight, AppWindow, Globe2, Check } from "lucide-react";
import { developmentExperiences } from "@/data/agency";
import { VisibleVideo } from "./visible-video";
import { services } from "@/data/services";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { Button } from "./ui/button";

export function DevelopmentSection() {
  return <section className="section-space bg-secondary/30"><div className="site-container"><Reveal><SectionHeading eyebrow="TWO DISCIPLINES. ONE PARTNER." title="Your presence. Your platform." description="A website introduces your business. An application helps it work. Choose the experience your next project needs." /></Reveal>
    <div className="mt-12 grid gap-8 lg:grid-cols-2">{([
      {key:"website",to:"/website-development",icon:Globe2,media:services[0]},
      {key:"application",to:"/web-app-development",icon:AppWindow,media:services[1]},
    ] as const).map(({key,to,icon:Icon,media}) => <Reveal key={key} className="border-t border-input pt-6"><div className="flex items-center gap-3 text-electric"><Icon size={24}/><p className="eyebrow">{developmentExperiences[key].eyebrow}</p></div><h3 className="mt-5 font-display text-3xl font-semibold">{developmentExperiences[key].title}</h3><p className="mt-4 min-h-24 text-sm leading-7 text-muted-foreground">{developmentExperiences[key].description}</p>{media && <div className="service-media mt-6 rounded-lg"><VisibleVideo src={media.video} poster={media.image} alt={media.imageAlt}/></div>}<Button asChild className="mt-6" variant="outline"><Link to={to}>Explore {key === "website" ? "websites" : "web applications"} <ArrowUpRight/></Link></Button></Reveal>)}</div>
  </div></section>;
}

export function DevelopmentDetails({ kind }: { kind: "website" | "application" }) {
  const experience = developmentExperiences[kind];
  return <section className="section-space"><div className="site-container"><SectionHeading eyebrow="WHAT WE CAN CREATE" title={kind === "website" ? "A presence that feels like you." : "Less friction. More possibility."}/><div className="mt-10 grid gap-4 border-y border-border py-8 sm:grid-cols-2 lg:grid-cols-3">{experience.types.map(type=><p key={type} className="flex items-center gap-3 text-sm font-semibold"><Check size={18} className="shrink-0 text-electric"/>{type}</p>)}</div><div className="mt-12 grid gap-8 md:grid-cols-3">{experience.features.map((feature,index)=><Reveal key={feature.title}><p className="eyebrow text-electric">0{index+1}</p><h3 className="mt-5 font-display text-2xl font-semibold">{feature.title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{feature.text}</p></Reveal>)}</div></div></section>;
}
