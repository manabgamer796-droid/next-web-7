import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article className="project-card">
      <Dialog>
      <DialogTrigger asChild>
      <Button variant="ghost" className="group block h-auto w-full whitespace-normal p-0 text-left hover:bg-transparent" aria-label={`Preview ${project.name}`}>
        <div className="project-image-wrap">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="project-image"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
          />
          <div className="absolute right-4 top-4 flex size-12 translate-y-2 items-center justify-center rounded-full bg-card text-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={21} aria-hidden="true" />
          </div>
        </div>
        <div className="flex items-start justify-between gap-5 px-1 pt-5">
          <div>
            <p className="mb-2 text-xs font-medium text-muted-foreground">{project.category}</p>
            <h3 className="font-display text-2xl font-bold">{project.name}</h3>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">{project.description}</p>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-bold uppercase tracking-[0.09em] text-electric">View <ArrowUpRight size={14} /></span>
        </div>
      </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto p-4 sm:p-6">
        <DialogTitle className="pr-8 font-display text-2xl">{project.name}</DialogTitle>
        <DialogDescription>{project.description}</DialogDescription>
        <img src={project.image} alt={project.imageAlt} width={1920} height={1080} className="w-full rounded-lg object-contain" />
        <Button asChild className="justify-self-start"><a href={project.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={16} /></a></Button>
      </DialogContent>
      </Dialog>
    </article>
  );
}
