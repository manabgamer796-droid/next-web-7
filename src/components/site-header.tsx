import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./brand-logo";

const navigation = [
  { label: "Work", to: "/work" as const },
  { label: "Services", to: "/services" as const },
  { label: "About", to: "/about" as const },
  { label: "Pricing", to: "/pricing" as const },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="glass-header sticky top-0 z-50">
      <div className="site-container flex h-20 items-center justify-between gap-5">
        <BrandLogo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className="nav-link" activeProps={{ className: "nav-link nav-link-active" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="btn btn-primary hidden !min-h-11 !px-5 !py-2.5 lg:inline-flex">
          Start a project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-input bg-card text-foreground lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-4 pb-7 pt-3 lg:hidden" aria-label="Mobile navigation">
          <div className="site-container !w-full">
            {navigation.map((item, index) => (
              <Link key={item.to} to={item.to} className="flex items-center justify-between border-b border-border py-4 font-display text-2xl font-semibold">
                <span>{item.label}</span><span className="text-xs text-muted-foreground">0{index + 1}</span>
              </Link>
            ))}
            <Link to="/contact" className="btn btn-primary mt-6 w-full">Start a project <ArrowUpRight size={17} /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
