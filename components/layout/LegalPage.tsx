import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Footer } from "@/components/layout/Footer";

type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  introduction: string;
  sections: LegalSection[];
};

export function LegalPage({
  eyebrow,
  title,
  introduction,
  sections
}: LegalPageProps) {
  return (
    <>
      <header className="border-b border-white/[0.07] py-5">
        <Container className="flex items-center justify-between">
          <a href="/" aria-label="Rise High AI home">
            <Logo useBrandMark />
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} /> Back to home
          </a>
        </Container>
      </header>

      <main className="relative overflow-hidden py-20 sm:py-28">
        <div className="grid-fade pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <Container className="relative">
          <article className="mx-auto max-w-3xl">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 text-base leading-8 text-white/55">{introduction}</p>
            <p className="mt-3 text-xs text-white/30">Last updated: June 30, 2026</p>

            <div className="mt-12 space-y-8">
              {sections.map((section) => (
                <section
                  key={section.title}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8"
                >
                  <h2 className="font-display text-xl font-semibold tracking-[-0.03em]">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-7 text-white/50">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </Container>
      </main>

      <Footer />
    </>
  );
}
