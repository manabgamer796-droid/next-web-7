import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  { number: "01", title: "DISCOVER", description: "Understand the client’s business, goals and requirements.", color: "bg-sky" },
  { number: "02", title: "PLAN & DESIGN", description: "Develop the visual direction and website structure.", color: "bg-lavender" },
  { number: "03", title: "BUILD & REFINE", description: "Develop the website and refine it based on feedback.", color: "bg-peach" },
  { number: "04", title: "LAUNCH", description: "Prepare and launch the completed project.", color: "bg-mint" },
];

export function ProcessSection() {
  return (
    <section className="section-space overflow-hidden">
      <div className="site-container">
        <Reveal><SectionHeading align="center" eyebrow="OUR PROCESS" title="FROM FIRST CONVERSATION TO LAUNCH." description="A clear four-step process keeps the work understandable, collaborative and moving in the right direction." /></Reveal>
        <div className="relative mt-14 grid gap-5 md:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-10 hidden border-t-2 border-dashed border-input md:block" aria-hidden="true" />
          {steps.map((step) => (
            <Reveal key={step.number} className="relative">
              <article className="soft-card h-full p-6 text-center md:border-0 md:bg-transparent md:text-left md:shadow-none">
                <div className={`relative z-10 mx-auto flex size-20 items-center justify-center rounded-full ${step.color} font-display text-2xl font-bold shadow-lg md:mx-0`}>{step.number}</div>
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
