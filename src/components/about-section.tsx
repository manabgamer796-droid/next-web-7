import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { visibleProjects } from "@/data/projects";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function AboutSection() {
  const featuredProjects = visibleProjects.slice(0, 3);
  const leadProject = featuredProjects[0];

  return (
    <section className="section-space overflow-hidden">
      <div className="site-container grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal className="relative">
          <div className="about-showcase">
            <div className="about-showcase-bar">
              <span className="flex items-center gap-2"><Asterisk size={16} className="text-coral" />NEXT WEB / SELECTED DIGITAL WORK</span>
              <span>01—03</span>
            </div>
            {leadProject && (
              <a href={leadProject.url} target="_blank" rel="noreferrer" className="about-lead-project group" aria-label={`View ${leadProject.name} project (opens in a new tab)`}>
                <img src={leadProject.image} alt={leadProject.imageAlt} className="editorial-image group-hover:scale-[1.025]" loading="lazy" />
                <span>{leadProject.name}</span>
              </a>
            )}
            <div className="mt-3 grid grid-cols-2 gap-3">
              {featuredProjects.slice(1).map((project) => (
                <a key={project.name} href={project.url} target="_blank" rel="noreferrer" className="about-small-project group" aria-label={`View ${project.name} project (opens in a new tab)`}>
                  <img src={project.image} alt={project.imageAlt} className="editorial-image group-hover:scale-[1.035]" loading="lazy" />
                  <span>{project.name}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -left-5 -z-10 size-32 rounded-[2rem] bg-tangerine" aria-hidden="true" />
          <div className="absolute -right-8 -top-8 -z-10 size-36 rounded-full bg-lavender" aria-hidden="true" />
        </Reveal>

        <Reveal>
          <SectionHeading eyebrow="ABOUT NEXT WEB" title="CREATIVE THINKING. DIGITAL EXECUTION." />
          <p className="mt-7 text-base leading-8 text-muted-foreground">NEXT WEB creates modern websites and web applications designed around each client’s requirements. We bring visual thinking and practical development together, so every project has a clear purpose and a distinctive point of view.</p>
          <p className="mt-4 text-base leading-8 text-muted-foreground">Every brief is approached with curiosity, care and a belief that useful digital experiences can also be beautiful.</p>
          <div className="mt-8 flex flex-wrap gap-2.5" aria-label="NEXT WEB capabilities">
            {['Strategy', 'Visual design', 'Development', 'Responsive experiences'].map((capability) => <span key={capability} className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground">{capability}</span>)}
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-electric">Meet the founder <ArrowUpRight size={17} /></Link>
        </Reveal>
      </div>
    </section>
  );
}
