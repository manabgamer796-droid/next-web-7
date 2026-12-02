import { Check } from "lucide-react";
import developmentImage from "@/assets/development.webp.asset.json";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const reasons = [
  "Custom-designed experiences",
  "Responsive development",
  "Modern visual design",
  "Clear communication",
  "Performance-conscious development",
  "Solutions based on client requirements",
];

export function WhySection() {
  return (
    <section className="section-space bg-peach/65">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="WHY NEXT WEB" title="YOUR BRIEF IS THE BLUEPRINT." description="No forced formulas or one-size-fits-all thinking. The design and development choices follow your goals, content and audience." />
          <div className="mt-8 grid gap-x-5 gap-y-4 sm:grid-cols-2">
            {reasons.map((reason, index) => <div key={reason} className="flex items-start gap-3 text-sm font-semibold leading-6"><span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-electric"><Check size={14} strokeWidth={3} /></span><span>{reason}</span><span className="sr-only"> benefit {index + 1}</span></div>)}
          </div>
        </Reveal>
        <Reveal className="relative pb-10 pl-5 sm:pl-12">
          <div className="aspect-[4/3.7] overflow-hidden rounded-[2rem] shadow-2xl">
            <img src={developmentImage.url} alt="Developer workspace with website code on a laptop" className="editorial-image" loading="lazy" />
          </div>
          <div className="soft-card absolute bottom-0 left-0 max-w-[15rem] p-5 sm:p-6">
            <p className="font-display text-4xl font-bold text-electric">01:01</p>
            <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.1em] text-muted-foreground">Direct attention to your project</p>
          </div>
          <div className="absolute -right-4 top-10 -z-10 h-40 w-32 rounded-[2rem] bg-violet" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
