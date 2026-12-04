import { AppWindow, ArrowUpRight, BriefcaseBusiness, Building2, Rocket, ShoppingBag, Sparkles, UserRound, UtensilsCrossed } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { services, type Service } from "@/data/services";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { VisibleVideo } from "./visible-video";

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
    <article className="service-card">
      <div className="service-media">
        <VisibleVideo src={service.video} poster={service.image} alt={service.imageAlt} />
      </div>
      <div className="service-copy">
        <div className="mb-5 flex items-center justify-between text-electric"><Icon size={21} /><span className="text-xs font-semibold text-muted-foreground">{service.number}</span></div>
        <h3 className="font-display text-xl font-bold leading-snug">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.description}</p>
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
        <div className="service-grid mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {(compact ? services.slice(0, 4) : services).map((service) => <Reveal key={service.number}><ServiceCard service={service} /></Reveal>)}
        </div>
        {compact && <div className="mt-9 text-center"><Link to="/services" className="btn btn-primary">Explore all services <ArrowUpRight size={16} /></Link></div>}
      </div>
    </section>
  );
}
