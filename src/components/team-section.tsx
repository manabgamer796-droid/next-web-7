import { ArrowUpRight, BadgeCheck, MessagesSquare, PenTool } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { visibleTeamMembers } from "@/data/team";
import { Reveal } from "./reveal";

const founderPrinciples = [
  { icon: MessagesSquare, title: "Direct conversation", text: "Founder-led communication from the first brief." },
  { icon: PenTool, title: "Thoughtful direction", text: "Design choices shaped around your requirements." },
  { icon: BadgeCheck, title: "Careful execution", text: "A clear focus on useful, polished digital work." },
];

export function TeamSection() {
  const founder = visibleTeamMembers[0];
  if (!founder) return null;

  return (
    <section className="founder-section dark-section section-space relative overflow-hidden">
      <div className="founder-glow pointer-events-none absolute -right-40 -top-40 size-[38rem] rounded-full" aria-hidden="true" />
      <div className="decorative-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="site-container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
            <div className="founder-portrait-wrap">
              <div className="founder-portrait-index" aria-hidden="true">FOUNDER / 01</div>
              <img src={founder.photo} alt={founder.photoAlt} className="founder-portrait" loading="lazy" />
              <div className="founder-portrait-caption">
                <span className="size-2.5 rounded-full bg-mint" />
                <span>FOUNDER-LED DIGITAL AGENCY</span>
              </div>
            </div>
            <div className="founder-shape" aria-hidden="true" />
          </Reveal>

          <Reveal>
            <p className="eyebrow text-tangerine"><span className="eyebrow-dot" />THE PERSON BEHIND NEXT WEB</p>
            <h2 className="display-title mt-7 text-[clamp(3.2rem,6.4vw,6.6rem)] text-on-dark">
              {founder.name.split(" ").map((part) => <span key={part} className="block">{part}</span>)}
            </h2>
            <p className="mt-6 font-display text-lg font-semibold uppercase tracking-[0.08em] text-tangerine sm:text-xl">{founder.role}</p>
            <p className="mt-7 max-w-2xl text-base leading-8 text-on-dark-muted sm:text-lg">{founder.description}</p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-on-dark-muted">Manab brings visual thinking and practical development into one clear, collaborative process—giving every project personal attention from idea to launch.</p>
            <Link to="/contact" className="btn btn-light mt-8">Start a conversation <ArrowUpRight size={17} /></Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-on-dark/15 bg-on-dark/15 md:grid-cols-3">
          {founderPrinciples.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-night-soft p-6 sm:p-7">
              <Icon size={21} className="text-tangerine" />
              <h3 className="mt-4 font-display text-lg font-bold text-on-dark">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-on-dark-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
