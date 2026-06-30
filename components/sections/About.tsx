import { ArrowUpRight, Clock3, Layers3, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  { icon: Clock3, label: "Time returned to your team" },
  { icon: Layers3, label: "Systems that fit how you work" },
  { icon: TrendingUp, label: "Growth without avoidable overhead" }
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
          <Reveal>
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#08100c]">
              <div className="grid-fade absolute inset-0 opacity-70" />
              <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20 bg-primary/[0.04] shadow-[0_0_100px_rgba(25,195,125,.15)]">
                <div className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 rotate-45 place-items-center rounded-[1.5rem] border border-primary/40 bg-primary/10">
                  <span className="h-5 w-5 rounded-md bg-primary shadow-[0_0_24px_rgba(25,195,125,.8)]" />
                </div>
              </div>
              <span className="absolute left-[16%] top-[23%] h-2 w-2 rounded-full bg-primary shadow-[0_0_15px_#19C37D]" />
              <span className="absolute bottom-[19%] right-[19%] h-2 w-2 rounded-full bg-accent shadow-[0_0_15px_#A8E063]" />
              <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-xl">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-white/35">Our focus</p>
                  <p className="mt-1 font-display text-sm font-semibold">Useful intelligence</p>
                </div>
                <ArrowUpRight className="text-primary" size={18} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">About Rise High AI</span>
            <h2 className="text-balance mt-5 font-display text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
              AI should make business feel simpler.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/55 sm:text-lg">
              Rise High AI helps growing businesses remove repetitive work and build
              dependable operations. We combine practical automation with thoughtful AI
              to create systems your team can understand, trust, and use every day.
            </p>
            <p className="mt-4 text-base leading-8 text-white/55">
              We begin with the business outcome—not the technology. That keeps every
              solution focused, maintainable, and worth the investment.
            </p>
            <div className="mt-8 space-y-3">
              {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                  <div key={principle.label} className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4">
                    <Icon className="text-primary" size={18} />
                    <span className="text-sm text-white/70">{principle.label}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
