import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { visibleProjects } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function WorkSection({ showIntroLink = false }: { showIntroLink?: boolean }) {
  return (
    <section className="section-space">
      <div className="site-container">
        <Reveal className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="SELECTED WORK" title="SIX PROJECTS. SIX DISTINCT WORLDS." description="A selection of websites and digital experiences across productivity, hospitality, technology, gaming, interiors and real estate." />
          {showIntroLink && <Link to="/contact" className="btn btn-outline shrink-0 self-start md:self-auto">Create what’s next <ArrowUpRight size={16} /></Link>}
        </Reveal>
        <div className="project-grid mt-14 grid items-start gap-x-7 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {visibleProjects.map((project, index) => <Reveal key={project.name}><ProjectCard project={project} priority={index === 0} /></Reveal>)}
        </div>
      </div>
    </section>
  );
}
