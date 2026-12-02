import { ArrowRight, UsersRound } from "lucide-react";
import { Link } from "@tanstack/react-router";
import collaborationImage from "@/assets/collaboration.webp.asset.json";
import { visibleTeamMembers } from "@/data/team";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function TeamSection() {
  return (
    <section className="dark-section section-space relative overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-0 size-96 rounded-full bg-violet/20 blur-3xl" aria-hidden="true" />
      <div className="site-container relative">
        <Reveal><SectionHeading dark eyebrow="OUR TEAM" title="THE PEOPLE BEHIND THE IDEAS" description="NEXT WEB is built through a collaborative team approach: open conversation, complementary skills and a shared focus on the work." /></Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal className="relative min-h-[24rem] overflow-hidden rounded-[2rem]">
            <img src={collaborationImage.url} alt="Creative colleagues collaborating around a table" className="editorial-image absolute inset-0" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-lg p-7 sm:p-9">
              <UsersRound className="text-tangerine" size={28} />
              <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em]">Different perspectives. One shared direction.</h3>
              <p className="mt-3 text-sm leading-7 text-on-dark-muted">Collaboration is shaped around the needs of each project, without losing the clarity of founder-led communication.</p>
            </div>
          </Reveal>
          <div className="grid gap-5">
            {visibleTeamMembers.map((member) => (
              <Reveal key={member.name} className="rounded-[2rem] border border-on-dark/15 bg-night-soft p-6 sm:p-8">
                <div className="flex items-center gap-5">
                  <img src={member.photo} alt={member.photoAlt} className="size-20 rounded-full border-2 border-violet object-cover" loading="lazy" />
                  <div><h3 className="font-display text-xl font-bold">{member.name}</h3><p className="mt-1 text-[0.65rem] font-bold uppercase leading-5 tracking-[0.1em] text-tangerine">{member.role}</p></div>
                </div>
                <p className="mt-6 text-sm leading-7 text-on-dark-muted">{member.description}</p>
                <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-on-dark hover:text-tangerine">Talk with NEXT WEB <ArrowRight size={16} /></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
