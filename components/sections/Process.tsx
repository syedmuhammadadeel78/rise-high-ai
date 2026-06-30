import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Discover",
    copy: "We identify the repetitive work, bottlenecks, and missed opportunities costing your business time or revenue."
  },
  {
    number: "02",
    title: "Design",
    copy: "We map a clear, secure workflow around your team, customers, and existing tools."
  },
  {
    number: "03",
    title: "Automate",
    copy: "We build, test, and launch the system with practical safeguards and human oversight."
  },
  {
    number: "04",
    title: "Optimize",
    copy: "We measure the outcome, refine the workflow, and expand only where it creates real value."
  }
];

export function Process() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our process"
            title="From operational friction to a system that simply works."
            copy="A focused four-step process keeps implementation clear, low-risk, and tied to measurable outcomes."
          />
        </Reveal>
        <div className="relative mt-16 grid gap-3 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-primary/60 via-primary/20 to-white/5 lg:block" />
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <article className="relative rounded-2xl border border-white/[0.07] bg-white/[0.018] p-6 lg:border-0 lg:bg-transparent lg:p-0 lg:pr-7">
                <div className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-primary/25 bg-[#07110c] font-display text-xs font-semibold text-primary shadow-[0_0_30px_rgba(25,195,125,.1)]">
                  {step.number}
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/50">{step.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
