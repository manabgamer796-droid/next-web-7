import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import universeAsset from "@/assets/next-web-digital-universe.webp.asset.json";
import { Button } from "./ui/button";
import { Reveal } from "./reveal";

export function DigitalUniverse({ full = false }: { full?: boolean }) {
  return <section className="universe-section relative isolate overflow-hidden dark-section">
    <img src={universeAsset.url} alt="Illuminated glass pathways forming an original digital architecture" className="universe-image absolute inset-0 h-full w-full object-cover" loading={full ? "eager" : "lazy"}/><div className="universe-shade pointer-events-none absolute inset-0"/>
    <div className="universe-particles pointer-events-none absolute inset-0" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i}/>)}</div>
    <div className="site-container relative py-24 md:py-32"><Reveal className="max-w-3xl"><p className="eyebrow text-tangerine">NEXT WEB / CREATIVE TECHNOLOGY</p>{full ? <h1 className="display-title mt-7 text-5xl text-on-dark sm:text-7xl lg:text-8xl">DIGITAL<br/>UNIVERSE.</h1> : <h2 className="display-title mt-7 text-5xl text-on-dark sm:text-7xl lg:text-8xl">DIGITAL<br/>UNIVERSE.</h2>}<p className="mt-7 max-w-lg font-display text-2xl leading-relaxed text-on-dark">Ideas without boundaries.<br/>Experiences with purpose.</p><p className="mt-5 max-w-lg text-base leading-8 text-on-dark-muted">A meeting point for design, code and imagination. We explore how motion, interaction and thoughtful technology can make digital experiences feel more human.</p><Button asChild variant="secondary" className="mt-8">{full ? <Link to="/contact">Bring your idea into focus <ArrowUpRight/></Link> : <Link to="/digital-universe">Enter Digital Universe <ArrowUpRight/></Link>}</Button></Reveal></div>
  </section>;
}
