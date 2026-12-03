import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, accent, description, children }: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-surface border-b border-border">
      <div className="decorative-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-violet/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-[16%] h-1 w-40 rounded-full bg-gradient-to-r from-electric via-violet to-coral" aria-hidden="true" />
      <div className="site-container relative py-20 md:py-28">
        <div className="max-w-5xl page-enter">
          <p className="eyebrow text-electric"><span className="eyebrow-dot" />{eyebrow}</p>
          <h1 className="display-title mt-7 text-5xl sm:text-7xl lg:text-8xl">{title}{accent && <> <span className="text-brand">{accent}</span></>}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
          {children && <div className="mt-9">{children}</div>}
        </div>
      </div>
    </section>
  );
}
