import { BriefcaseBusiness, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { founderProfile } from "@/data/about";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[.88fr_1.12fr] lg:gap-24">
          <Reveal>
            <div className="relative mx-auto max-w-md">
              <div className="pointer-events-none absolute inset-10 rounded-full bg-primary/10 blur-[90px]" />
              <MediaPlaceholder
                src={founderProfile.image}
                alt="Founder portrait placeholder"
                label="Founder image placeholder"
                className="aspect-[4/5] rounded-[2rem] shadow-[0_24px_80px_rgba(0,0,0,.35)]"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-xl">
                <p className="font-display text-sm font-semibold text-white">
                  {founderProfile.name}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-primary">
                  {founderProfile.role}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">About Rise High AI</span>
            <h2 className="text-balance mt-5 font-display text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
              AI should make business feel simpler.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/55 sm:text-lg">
              {founderProfile.biography}
            </p>

            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <div className="flex items-center gap-3">
                <BriefcaseBusiness className="text-primary" size={18} />
                <h3 className="font-display text-sm font-semibold">Experience</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/50">
                {founderProfile.experience}
              </p>
            </div>

            <div className="mt-7">
              <div className="flex items-center gap-3">
                <Sparkles className="text-primary" size={17} />
                <h3 className="font-display text-sm font-semibold">Skills</h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {founderProfile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] text-white/55"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <h3 className="font-display text-sm font-semibold">Technology stack</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {founderProfile.technology.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-primary/15 bg-primary/[0.045] px-3 py-1.5 text-[11px] font-medium text-primary/80"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
