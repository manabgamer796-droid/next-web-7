import { Check, Code2, LayoutTemplate, MousePointer2 } from "lucide-react";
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
    <section className="section-space overflow-hidden bg-peach/65">
      <div className="site-container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="WHY NEXT WEB" title="YOUR BRIEF IS THE BLUEPRINT." description="No forced formulas or one-size-fits-all thinking. The design and development choices follow your goals, content and audience." />
          <div className="mt-8 grid gap-x-5 gap-y-4 sm:grid-cols-2">
            {reasons.map((reason) => <div key={reason} className="flex items-start gap-3 text-sm font-semibold leading-6"><span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-electric"><Check size={14} strokeWidth={3} /></span><span>{reason}</span></div>)}
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[36rem] py-5 lg:mx-0">
          <div className="craft-window" aria-hidden="true">
            <div className="craft-window-bar">
              <div className="flex gap-1.5"><span className="size-2 rounded-full bg-coral" /><span className="size-2 rounded-full bg-tangerine" /><span className="size-2 rounded-full bg-mint" /></div>
              <span>DESIGN / DEVELOP / REFINE</span>
              <Code2 size={16} />
            </div>
            <div className="craft-window-body">
              <div className="craft-sidebar"><LayoutTemplate size={19} /><Code2 size={19} /><MousePointer2 size={19} /></div>
              <div className="min-w-0 flex-1 p-5 sm:p-7">
                <p className="eyebrow text-[0.55rem] text-tangerine">FROM IDEA TO INTERFACE</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-[0.85fr_1.15fr]">
                  <div>
                    <div className="craft-code-line w-3/4" /><div className="craft-code-line mt-3 w-full" /><div className="craft-code-line mt-3 w-2/3" />
                    <div className="mt-6 flex flex-wrap gap-2"><span className="craft-tag">DESIGN</span><span className="craft-tag">CODE</span></div>
                  </div>
                  <div className="craft-preview">
                    <div className="craft-preview-orb" />
                    <p>NEXT<br /><span>WEB.</span></p>
                    <div className="craft-preview-button" />
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2"><span className="craft-status" /><span className="craft-status" /><span className="craft-status" /></div>
              </div>
            </div>
          </div>
          <div className="soft-card absolute -bottom-5 left-3 max-w-[15rem] p-5 sm:-left-5 sm:p-6">
            <p className="font-display text-xl font-bold tracking-[-0.03em] text-electric">One brief. One vision.</p>
            <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.08em] text-muted-foreground">Designed and developed around you</p>
          </div>
          <div className="absolute -right-5 top-0 -z-10 h-40 w-32 rounded-[2rem] bg-violet" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
