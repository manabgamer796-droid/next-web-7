import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { pricingPlans } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function PricingSection() {
  return (
    <section className="section-space bg-lavender/45">
      <div className="site-container">
        <Reveal><SectionHeading align="center" eyebrow="STARTING PRICE GUIDE" title="A CLEAR PLACE TO BEGIN." description="Choose the closest starting point. We’ll shape the final scope and quotation around your actual requirements." /></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pricingPlans.map((plan) => (
            <Reveal key={plan.name}>
              <article className={cn("price-card", plan.popular && "price-card-popular")}>
                {plan.popular && <span className="absolute right-5 top-5 rounded-full bg-tangerine px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ink">Most popular</span>}
                <p className={cn("eyebrow", plan.popular ? "text-primary-foreground" : "text-electric")}>{plan.name}</p>
                <p className="mt-8 font-display text-[clamp(1.75rem,2.3vw,2.3rem)] font-bold leading-tight tracking-[-0.05em]">{plan.price}</p>
                <p className={cn("mt-5 text-sm leading-7", plan.popular ? "text-primary-foreground/80" : "text-muted-foreground")}>{plan.description}</p>
                <div className={cn("my-6 border-t", plan.popular ? "border-primary-foreground/20" : "border-border")} />
                <p className={cn("flex items-start gap-2 text-xs leading-5", plan.popular ? "text-primary-foreground/80" : "text-muted-foreground")}><Check size={15} className="mt-0.5 shrink-0" />Scope agreed before work begins</p>
                <Link to="/contact" search={{ project: plan.name }} className={cn("btn mt-auto w-full", plan.popular ? "btn-light" : "btn-outline")}>Enquire now <ArrowUpRight size={16} /></Link>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-muted-foreground">Final pricing depends on pages, functionality, content and project requirements. Package inclusions are confirmed in the agreed scope; no unlisted features are implied.</p>
      </div>
    </section>
  );
}
