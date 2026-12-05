import { Link } from "@tanstack/react-router";
import { BrandLogo } from "./brand-logo";
import { agency } from "@/data/agency";
import { ArrowUpRight, Mail, Linkedin } from "lucide-react";

const footerLinks = [
  { label: "Selected work", to: "/work" as const },
  { label: "Services", to: "/services" as const },
  { label: "About NEXT WEB", to: "/about" as const },
  { label: "Website Development", to: "/website-development" as const },
  { label: "Web App Development", to: "/web-app-development" as const },
  { label: "Digital Universe", to: "/digital-universe" as const },
  { label: "Pricing", to: "/pricing" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteFooter() {
  return (
    <footer className="dark-section relative overflow-hidden">
      <div className="site-container relative py-16 md:py-20">
        <div className="grid gap-12 border-b border-on-dark/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <BrandLogo className="rounded-lg bg-card p-3" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-on-dark-muted">Creative thinking, thoughtful development and colourful digital experiences built around your next move.</p>
          </div>
          <div>
            <p className="eyebrow text-on-dark-muted">EXPLORE</p>
            <nav className="mt-5 flex flex-col items-start gap-3" aria-label="Footer navigation">
              {footerLinks.map((link) => <Link key={link.to} to={link.to} className="text-sm text-on-dark transition-colors hover:text-tangerine">{link.label}</Link>)}
            </nav>
          </div>
          <div>
            <p className="eyebrow text-on-dark-muted">CONTACT</p>
            <p className="mt-5 font-display text-xl font-semibold text-on-dark">LET’S MAKE YOUR NEXT MOVE.</p>
            <div className="mt-5 flex flex-col items-start gap-5">
              <a href="mailto:manabsuttradhar@gmail.com" className="inline-flex items-center gap-2 break-all text-sm text-on-dark-muted transition-colors hover:text-tangerine"><Mail size={16} />manabsuttradhar@gmail.com</a>
              <a href={agency.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-on-dark-muted hover:text-tangerine"><Linkedin size={16}/>LinkedIn <ArrowUpRight size={16}/></a>
              <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-on-dark hover:text-tangerine">Start a conversation <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs leading-6 text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NEXT WEB. All rights reserved.</p>
          <p>Founder: Manab Suttradhar.</p>
        </div>
      </div>
    </footer>
  );
}
