import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

import { approachSteps as steps } from "@/data/agency";

export function ProcessSection() {
  return (
    <section className="section-space overflow-hidden">
      <div className="site-container">
        <Reveal><SectionHeading align="center" eyebrow="OUR APPROACH" title="FROM FIRST CONVERSATION TO LAUNCH." description="Six considered stages, one shared direction. From understanding your requirements to delivery and launch." /></Reveal>
        <div className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          
          {steps.map((step) => (
            <Reveal key={step.number} className="relative">
              <article className="h-full border-t border-input py-6">
                <div className="font-display text-4xl font-semibold text-electric">{step.number}</div>
                <h3 className="mt-7 font-display text-xl font-bold tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
