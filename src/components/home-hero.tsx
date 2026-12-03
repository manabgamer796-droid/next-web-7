import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Braces, Check, Code2, Layers3, Sparkles } from "lucide-react";

const heroServices = ["WEBSITE DESIGN", "WEB DEVELOPMENT", "CUSTOM DIGITAL EXPERIENCES"];

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="home-hero-glow pointer-events-none absolute -left-40 top-1/4 size-[32rem] rounded-full" aria-hidden="true" />
      <div className="home-hero-glow home-hero-glow-secondary pointer-events-none absolute -right-40 -top-40 size-[38rem] rounded-full" aria-hidden="true" />

      <div className="site-container relative grid items-center gap-14 py-16 md:py-24 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:py-20">
        <div className="relative z-10 hero-enter">
          <p className="eyebrow text-on-dark-muted"><span className="eyebrow-dot" />INDEPENDENT WEB DESIGN &amp; DEVELOPMENT AGENCY</p>
          <h1 className="display-title mt-7 text-[clamp(3.5rem,7.2vw,7rem)] text-on-dark">
            <span className="block">YOUR NEXT</span>
            <span className="block">WEBSITE.</span>
            <span className="mt-2 block text-brand-hero">BUILT TO</span>
            <span className="block text-brand-hero">STAND OUT.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-on-dark-muted sm:text-lg">We design and develop distinctive websites, web applications and digital experiences that move ambitious ideas forward.</p>

          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Link to="/work" className="btn btn-light">Explore our work <ArrowDownRight size={17} /></Link>
            <Link to="/contact" className="btn btn-outline-dark">Start a project <ArrowUpRight size={17} /></Link>
          </div>

          <div className="hero-price-card mt-9 max-w-xl">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tangerine text-ink"><Sparkles size={22} /></div>
            <div className="min-w-0 flex-1">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-on-dark-muted">Projects start from</p>
              <p className="mt-1 font-display text-2xl font-bold tracking-[-0.04em] text-on-dark"><span className="mr-1 text-sm tracking-normal text-tangerine">AED</span>199</p>
            </div>
            <p className="max-w-[12rem] text-xs leading-5 text-on-dark-muted sm:text-right">A clear starting point. Your final quote follows your requirements.</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[37rem] hero-enter-late lg:mx-0 lg:justify-self-end" aria-hidden="true">
          <div className="hero-orbit" />
          <div className="hero-interface">
            <div className="hero-browser-bar">
              <div className="flex gap-1.5"><span className="size-2 rounded-full bg-coral" /><span className="size-2 rounded-full bg-tangerine" /><span className="size-2 rounded-full bg-mint" /></div>
              <span className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-on-dark-muted">NEXT WEB / DIGITAL CANVAS</span>
              <Braces size={15} className="text-tangerine" />
            </div>
            <div className="hero-interface-body">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-sm font-extrabold tracking-[-0.04em] text-on-dark">NEXT <span className="text-coral">WEB.</span></span>
                <span className="rounded-full border border-on-dark/15 px-3 py-1.5 text-[0.52rem] font-bold uppercase tracking-[0.13em] text-on-dark-muted">Design × Develop</span>
              </div>
              <div className="relative mt-9 min-h-[17rem] sm:min-h-[20rem]">
                <p className="eyebrow text-[0.56rem] text-tangerine">IDEAS INTO INTERFACES</p>
                <p className="relative z-10 mt-4 font-display text-[clamp(2.7rem,5vw,4.6rem)] font-bold leading-[0.88] tracking-[-0.065em] text-on-dark">WE MAKE<br />THE WEB<br /><span className="text-tangerine">FEEL NEW.</span></p>
                <div className="hero-orb"><div className="hero-orb-inner" /></div>
                <div className="hero-pointer"><Sparkles size={15} /></div>
              </div>
              <div className="mt-7 grid gap-2.5">
                {heroServices.map((service, index) => (
                  <div key={service} className="hero-service-row">
                    <span className="flex items-center gap-3"><span className="text-[0.58rem] font-bold text-tangerine">0{index + 1}</span>{service}</span>
                    <Check size={14} className="text-mint" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="floating-chip absolute -top-4 left-8 flex items-center gap-2 px-3.5 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-foreground">
            <Layers3 size={15} className="text-violet" /> Thoughtful design
          </div>
          <div className="floating-chip floating-chip-delayed absolute -bottom-1 right-0 flex items-center gap-3 rounded-2xl px-4 py-3 text-foreground sm:-right-5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric text-primary-foreground"><Code2 size={18} /></span>
            <div><p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Design + code</p><p className="mt-0.5 text-xs font-semibold">One creative partnership</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
