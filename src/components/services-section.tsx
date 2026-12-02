import { AppWindow, ArrowUpRight, BriefcaseBusiness, Building2, Rocket, ShoppingBag, Sparkles, UserRound, UtensilsCrossed } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const icons = {
  business: BriefcaseBusiness,
  application: AppWindow,
  commerce: ShoppingBag,
  hospitality: UtensilsCrossed,
  property: Building2,
  portfolio: UserRound,
  landing: Rocket,
  custom: Sparkles,
};

function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <article className={cn("service-card", service.image && "service-card-with-image")}>
      {service.image && <><img src={service.image} alt={service.imageAlt ?? ""} className="editorial-image absolute inset-0" loading="lazy" /><div className="service-overlay" /></>}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <span className={cn("flex size-12 items-center justify-center rounded-2xl", service.image ? "bg-card text-foreground" : "bg-background text-electric")}><Icon size={22} /></span>
        <span className={cn("font-display text-sm font-bold", service.image ? "text-on-dark" : "text-muted-foreground")}>{service.number}</span>
      </div>
      <div className="relative z-10 mt-10">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.04em]">{service.title}</h3>
        <p className={cn("mt-3 text-sm leading-6", service.image ? "text-on-dark-muted" : "text-muted-foreground")}>{service.description}</p>
      </div>
    </article>
  );
}

export function ServicesSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section-space bg-secondary/45">
      <div className="site-container">
        <Reveal className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="WHAT WE CREATE" title="DIGITAL CRAFT, SHAPED TO FIT." description="From a focused first page to a custom application, each build starts with what your project actually needs." />
          <Link to="/contact" className="btn btn-outline shrink-0 self-start md:self-auto">Discuss your project <ArrowUpRight size={16} /></Link>
        </Reveal>
        <div className="service-grid mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(compact ? services.slice(0, 4) : services).map((service) => <Reveal key={service.number}><ServiceCard service={service} /></Reveal>)}
        </div>
        {compact && <div className="mt-9 text-center"><Link to="/services" className="btn btn-primary">Explore all services <ArrowUpRight size={16} /></Link></div>}
      </div>
    </section>
  );
}
