import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { BrandLogo } from "./brand-logo";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "About", to: "/about" as const },
  { label: "Services", to: "/services" as const },
  { label: "Digital Universe", to: "/digital-universe" as const },
  { label: "Work", to: "/work" as const },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="glass-header sticky top-0 z-50">
      <div className="site-container flex h-20 items-center justify-between gap-5">
        <BrandLogo />
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className="nav-link" activeProps={{ className: "nav-link nav-link-active" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild className="hidden lg:inline-flex"><Link to="/contact">
          Contact <ArrowUpRight size={16} aria-hidden="true" />
        </Link></Button>
        <Button variant="outline" size="icon"
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-input bg-card text-foreground lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </Button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-4 pb-7 pt-3 lg:hidden" aria-label="Mobile navigation">
          <div className="site-container !w-full">
            {navigation.map((item, index) => (
              <Link key={item.to} to={item.to} className="flex items-center justify-between border-b border-border py-4 font-display text-2xl font-semibold">
                <span>{item.label}</span><span className="text-xs text-muted-foreground">0{index + 1}</span>
              </Link>
            ))}
            <div className="mt-5 flex flex-col gap-4 text-sm"><Link to="/website-development">Website Development</Link><Link to="/web-app-development">Web App Development</Link></div><Button asChild className="mt-6 w-full"><Link to="/contact">Contact <ArrowUpRight size={17} /></Link></Button>
          </div>
        </nav>
      )}
    </header>
  );
}
