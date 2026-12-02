import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import officeImage from "@/assets/studio-office.webp.asset.json";
import { visibleTeamMembers } from "@/data/team";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function AboutSection() {
  const founder = visibleTeamMembers[0];
  return (
    <section className="section-space overflow-hidden">
      <div className="site-container grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative">
          <div className="aspect-[4/4.4] overflow-hidden rounded-[2rem] bg-peach sm:aspect-[4/3.5] lg:aspect-[4/4.4]">
            <img src={officeImage.url} alt="Light-filled modern creative office" className="editorial-image" loading="lazy" />
          </div>
          {founder && (
            <div className="soft-card absolute -bottom-6 left-4 right-4 flex items-center gap-4 p-4 sm:left-auto sm:-right-6 sm:w-[22rem] sm:p-5">
              <img src={founder.photo} alt={founder.photoAlt} className="size-16 rounded-full border-2 border-lavender object-cover" loading="lazy" />
              <div><p className="font-display text-sm font-bold">{founder.name}</p><p className="mt-1 text-[0.62rem] font-bold uppercase leading-4 tracking-[0.1em] text-electric">{founder.role}</p></div>
            </div>
          )}
          <div className="absolute -left-5 -top-5 -z-10 size-28 rounded-[2rem] bg-tangerine" aria-hidden="true" />
        </Reveal>
        <Reveal>
          <SectionHeading eyebrow="ABOUT NEXT WEB" title="CREATIVE THINKING. DIGITAL EXECUTION." />
          <p className="mt-7 text-base leading-8 text-muted-foreground">NEXT WEB creates modern websites and web applications designed around each client’s requirements. We bring visual thinking and practical development together, so every project has a clear purpose and a distinctive point of view.</p>
          <p className="mt-4 text-base leading-8 text-muted-foreground">Founded and owned by Manab Suttradhar, the agency approaches every brief with curiosity, care and a belief that useful digital experiences can also be beautiful.</p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-electric">Meet the founder <ArrowUpRight size={17} /></Link>
        </Reveal>
      </div>
    </section>
  );
}
