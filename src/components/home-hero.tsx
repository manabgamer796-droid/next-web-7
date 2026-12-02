import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Asterisk, Code2, Sparkles } from "lucide-react";
import founderImage from "@/assets/manab-suttradhar.webp.asset.json";
import qorviImage from "@/assets/qorvi.webp.asset.json";
import studioImage from "@/assets/studio-office.webp.asset.json";

export function HomeHero() {
  return (
    <section className="hero-surface">
      <div className="decorative-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-20 top-36 size-56 rounded-full bg-tangerine/20 blur-3xl" aria-hidden="true" />
      <div className="site-container relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6 lg:py-16">
        <div className="relative z-10 hero-enter">
          <p className="eyebrow text-electric"><span className="eyebrow-dot" />INDEPENDENT DIGITAL DEVELOPMENT AGENCY</p>
          <h1 className="display-title mt-7 text-[clamp(3.25rem,7.8vw,7.1rem)]">
            <span className="block">YOUR NEXT</span>
            <span className="block">WEBSITE.</span>
            <span className="mt-2 block text-brand">BUILT TO</span>
            <span className="block text-brand">STAND OUT.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">From bold business websites to powerful web applications, we create digital experiences that help ambitious brands move forward.</p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Link to="/work" className="btn btn-primary">Explore our work <ArrowDownRight size={17} /></Link>
            <Link to="/contact" className="btn btn-outline">Start a project <ArrowUpRight size={17} /></Link>
          </div>
          <div className="mt-9 flex max-w-xl items-center gap-4 border-t border-border pt-6">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tangerine text-ink"><Asterisk size={25} /></div>
            <div>
              <p className="font-display text-lg font-bold tracking-[-0.02em]">PROJECTS START FROM <span className="text-electric">$199</span></p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Final pricing depends on your project requirements.</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto min-h-[29rem] w-full max-w-[35rem] hero-enter-late sm:min-h-[35rem] lg:min-h-[39rem]">
          <div className="absolute left-[4%] top-[7%] hidden h-40 w-48 rotate-[-8deg] overflow-hidden rounded-[2rem] border-4 border-card shadow-xl sm:block">
            <img src={studioImage.url} alt="Modern creative working environment" className="editorial-image" fetchPriority="high" />
          </div>
          <div className="absolute right-[7%] top-0 aspect-square w-48 sm:w-60 lg:w-64">
            <div className="portrait-ring" aria-hidden="true" />
            <div className="portrait-ring portrait-ring-secondary" aria-hidden="true" />
            <div className="absolute inset-0 overflow-hidden rounded-full border-[6px] border-card bg-lavender shadow-2xl">
              <img src={founderImage.url} alt="Manab Suttradhar, founder and owner of NEXT WEB" className="h-full w-full object-cover object-center" fetchPriority="high" />
            </div>
            <div className="floating-chip absolute -right-3 top-[18%] flex items-center gap-2 px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.09em] text-foreground sm:-right-8">
              <Sparkles size={14} className="text-violet" /> Founder-led
            </div>
          </div>

          <div className="absolute bottom-[4%] left-0 w-[88%] rotate-[-4deg] rounded-[1.6rem] border border-card/70 bg-card p-2.5 shadow-2xl sm:bottom-[6%] sm:p-3">
            <div className="mb-2.5 flex items-center justify-between px-2 pt-1">
              <div className="flex gap-1.5" aria-hidden="true"><span className="size-2 rounded-full bg-coral" /><span className="size-2 rounded-full bg-tangerine" /><span className="size-2 rounded-full bg-mint" /></div>
              <span className="text-[0.58rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">Selected digital experience</span>
            </div>
            <div className="aspect-[1.55] overflow-hidden rounded-[1rem] bg-night">
              <img src={qorviImage.url} alt="QORVI website project preview" className="h-full w-full object-cover object-top" fetchPriority="high" />
            </div>
          </div>

          <div className="floating-chip absolute bottom-[1%] right-0 flex items-center gap-3 rounded-2xl px-4 py-3 sm:bottom-[2%] sm:right-[2%]">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric text-primary-foreground"><Code2 size={18} /></span>
            <div><p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Design + code</p><p className="mt-0.5 text-xs font-semibold">Made for what’s next</p></div>
          </div>
          <p className="absolute right-0 top-[48%] max-w-[9rem] text-right text-[0.65rem] font-semibold uppercase leading-5 tracking-[0.1em] text-muted-foreground sm:right-[1%]">Manab Suttradhar<br /><span className="text-violet">Founder & owner</span></p>
        </div>
      </div>
    </section>
  );
}
