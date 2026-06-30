import { ArrowUpRight, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="pb-24 pt-8 sm:pb-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-[#08120d] px-6 py-16 text-center shadow-[0_0_100px_rgba(25,195,125,.08)] sm:px-12 sm:py-24">
            <div className="grid-fade absolute inset-0 opacity-80" />
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/15 blur-[100px]" />
            <div className="relative mx-auto max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Ready when you are
              </span>
              <h2 className="text-balance mt-5 font-display text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">
                Let&apos;s Automate Your Business
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/55">
                Tell us what is slowing your team down. We&apos;ll help you find the
                clearest, highest-value place to begin.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={siteConfig.consultation}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:bg-accent"
                >
                  Open Consultation Form <ArrowUpRight size={17} />
                </a>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold transition hover:bg-white/[0.08]"
                >
                  <MessageCircle size={17} /> WhatsApp
                </a>
              </div>
              <div className="mt-8 flex justify-center gap-3">
                <a aria-label="LinkedIn" href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/50 transition hover:border-primary/30 hover:text-primary">
                  <Linkedin size={16} />
                </a>
                <a aria-label="Email" href={`mailto:${siteConfig.email}`} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/50 transition hover:border-primary/30 hover:text-primary">
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
