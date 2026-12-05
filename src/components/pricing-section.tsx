import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { pricingPlans, webAppPlans } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { Button } from "./ui/button";

export function PricingSection({ application = false }: { application?: boolean }) {
  const plans = application ? webAppPlans : pricingPlans;
  return (
    <section className="section-space bg-lavender/45">
      <div className="site-container">
        <Reveal><SectionHeading align="center" eyebrow={application ? "WEB APP PRICE GUIDE / USD" : "WEBSITE PRICE GUIDE / USD"} title="A CLEAR PLACE TO BEGIN." description="Choose the closest starting point. We’ll shape the final scope and quotation around your actual requirements." /></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <Reveal key={plan.name} className="h-full">
              <article className={cn("price-card h-full", plan.popular && "price-card-popular")}>
                <div className="mb-5 h-6">{plan.popular && <span className="inline-block rounded-full bg-tangerine px-3 py-1.5 text-[0.6rem] font-bold uppercase text-ink">Most popular</span>}</div>
                <p className={cn("eyebrow", plan.popular ? "text-primary-foreground" : "text-electric")}>{plan.name}</p>
                <p className="mt-8 font-display text-3xl font-bold leading-tight tracking-[-0.05em]">{plan.price}</p>
                <p className={cn("mt-5 text-sm leading-7", plan.popular ? "text-primary-foreground/80" : "text-muted-foreground")}>{plan.description}</p>
                <ul className="mt-5 space-y-3">{plan.scope.map(item => <li key={item} className="flex gap-2 text-xs leading-5"><Check size={14} className="mt-0.5 shrink-0" />{item}</li>)}</ul>
                <div className={cn("my-6 border-t", plan.popular ? "border-primary-foreground/20" : "border-border")} />
                <p className={cn("flex items-start gap-2 text-xs leading-5", plan.popular ? "text-primary-foreground/80" : "text-muted-foreground")}><Check size={15} className="mt-0.5 shrink-0" />Scope agreed before work begins</p>
                <Button asChild variant={plan.popular ? "secondary" : "outline"} className="mt-5 w-full"><Link to="/contact" search={{ project: plan.name }}>Enquire now <ArrowUpRight size={16} /></Link></Button>
              </article>
            </Reveal>
          ))}
        </div>
        {application && <p className="mt-8 text-center text-sm font-semibold text-electric">Web app starting ranges are exactly twice the corresponding website ranges. Custom platforms receive a tailored quotation.</p>}
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-muted-foreground">Final pricing depends on pages, functionality, content and project requirements. Package inclusions are confirmed in the agreed scope; no unlisted features are implied.</p>
      </div>
    </section>
  );
}
