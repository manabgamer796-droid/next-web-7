import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article className="project-card">
      <a href={project.url} target="_blank" rel="noreferrer" className="group block" aria-label={`View ${project.name} project (opens in a new tab)`}>
        <div className="project-image-wrap">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="project-image group-hover:scale-[1.04]"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
          />
          <div className="absolute right-4 top-4 flex size-12 translate-y-2 items-center justify-center rounded-full bg-card text-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={21} aria-hidden="true" />
          </div>
          <span className="absolute bottom-4 left-4 rounded-full bg-card/90 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-foreground backdrop-blur-md">{project.category}</span>
        </div>
        <div className="flex items-start justify-between gap-5 px-1 pt-5">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.04em]">{project.name}</h3>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">{project.description}</p>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-bold uppercase tracking-[0.09em] text-electric">View <ArrowUpRight size={14} /></span>
        </div>
      </a>
    </article>
  );
}
