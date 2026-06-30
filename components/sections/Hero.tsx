"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";

const AINetwork = dynamic(() => import("@/components/three/AINetwork"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-primary/[0.025]" />
});

const technologies = ["OpenAI", "n8n", "GoHighLevel", "Claude", "Google AI"];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        opacity: 0,
        y: 36,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out"
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[780px] items-center overflow-hidden pb-20 pt-32 lg:min-h-screen"
    >
      <div className="grid-fade pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute right-[-22%] top-[6%] h-[82%] w-[80%] opacity-75 sm:right-[-15%] lg:right-[-7%] lg:w-[58%]">
        <AINetwork />
      </div>
      <div className="pointer-events-none absolute right-[14%] top-1/3 h-56 w-56 rounded-full bg-primary/10 blur-[100px]" />
      <Container className="relative z-10">
        <div className="max-w-4xl">
          <div data-hero-reveal className="eyebrow">
            AI automation for growing businesses
          </div>
          <h1
            data-hero-reveal
            className="text-balance mt-7 font-display text-[clamp(3.35rem,8vw,7.4rem)] font-semibold leading-[0.88] tracking-[-0.075em]"
          >
            SAVE TIME.
            <br />
            REDUCE COSTS.
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SCALE FASTER.
            </span>
          </h1>
          <p
            data-hero-reveal
            className="mt-8 max-w-2xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8"
          >
            Rise High AI builds intelligent automation systems using AI, n8n and
            GoHighLevel to eliminate repetitive work and accelerate business growth.
          </p>
          <div data-hero-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#solutions"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-[#03160d] transition hover:-translate-y-0.5 hover:bg-[#32d994]"
            >
              Explore Solutions
              <ArrowDownRight className="transition-transform group-hover:translate-x-0.5" size={17} />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              Book Free Consultation
              <ArrowUpRight size={17} />
            </a>
          </div>
          <div data-hero-reveal className="mt-14 border-t border-white/[0.08] pt-5">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white/30">
              Built with the tools your business trusts
            </p>
            <div className="flex flex-wrap gap-2.5">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] font-semibold text-white/45"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
