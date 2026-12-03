import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";

const footerLinks = [
  { label: "Selected work", to: "/work" as const },
  { label: "Services", to: "/services" as const },
  { label: "About NEXT WEB", to: "/about" as const },
  { label: "Pricing", to: "/pricing" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteFooter() {
  return (
    <footer className="dark-section relative overflow-hidden">
      <div className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full bg-violet/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 size-64 rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
      <div className="site-container relative py-16 md:py-20">
        <div className="grid gap-12 border-b border-on-dark/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <Link to="/" className="font-display text-4xl font-extrabold tracking-[-0.06em] text-on-dark">NEXT <span className="text-coral">WEB</span><span className="text-tangerine">.</span></Link>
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
              <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-on-dark hover:text-tangerine">Start a conversation <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs leading-6 text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NEXT WEB. All rights reserved.</p>
          <p>Independent digital development agency.</p>
        </div>
      </div>
    </footer>
  );
}
