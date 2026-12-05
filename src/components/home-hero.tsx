import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import universeAsset from "@/assets/next-web-digital-universe.webp.asset.json";
import { Button } from "./ui/button";

export function HomeHero() {
  return <section className="cinematic-hero relative isolate overflow-hidden dark-section">
    <img src={universeAsset.url} alt="Sculptural illuminated digital pathways" className="hero-art absolute inset-0 h-full w-full object-cover" fetchPriority="high"/><div className="universe-shade pointer-events-none absolute inset-0"/>
    <div className="site-container relative py-10 md:py-16"><div className="hero-enter max-w-3xl"><p className="eyebrow text-on-dark-muted"><span className="eyebrow-dot"/>DESIGN & DEVELOPMENT / NEXT WEB</p><h1 className="display-title mt-6 text-6xl text-on-dark sm:text-7xl lg:text-8xl">NEXT <span className="text-tangerine">WEB.</span></h1><p className="mt-5 font-display text-3xl font-semibold leading-tight text-on-dark sm:text-5xl">Modern websites.<br/>Custom web applications.</p><p className="mt-5 max-w-lg text-base leading-7 text-on-dark-muted">Thoughtful design. Purposeful technology. We turn your next idea into a digital experience built around your business.</p><div className="mt-6 flex flex-wrap gap-3"><Button asChild size="lg" variant="secondary"><Link to="/work">Explore our work <ArrowDownRight size={17}/></Link></Button><Button asChild size="lg"><Link to="/contact">Start a project <ArrowUpRight size={17}/></Link></Button></div><p className="mt-6 text-sm text-on-dark-muted">Your first website starts at just <strong className="font-display text-2xl text-tangerine">$199.</strong></p></div>
    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-on-dark/20 pt-5 text-xs font-semibold text-on-dark"><Link to="/website-development" className="inline-flex items-center gap-2 hover:text-tangerine">Website Development <ArrowUpRight size={16}/></Link><Link to="/web-app-development" className="inline-flex items-center gap-2 hover:text-tangerine">Web App Development <ArrowUpRight size={16}/></Link><Link to="/digital-universe" className="inline-flex items-center gap-2 hover:text-tangerine">Digital Universe <ArrowUpRight size={16}/></Link></div></div>
  </section>;
}
