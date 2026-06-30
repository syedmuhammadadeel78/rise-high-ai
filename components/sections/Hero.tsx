"use client";

import dynamic from "next/dynamic";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  CalendarDays,
  Clock3,
  Database,
  Mail,
  TrendingDown,
  UserPlus,
  Zap
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const AINetwork = dynamic(() => import("@/components/three/AINetwork"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-primary/[0.025]" />
});

const technologies = ["OpenAI", "n8n", "GoHighLevel", "Claude", "Google AI"];

const workflowNodes = [
  { label: "Lead Capture", icon: UserPlus, x: 7, y: 42 },
  { label: "AI Agent", icon: BrainCircuit, x: 28.5, y: 72 },
  { label: "CRM", icon: Database, x: 50, y: 38 },
  { label: "Email", icon: Mail, x: 71.5, y: 72 },
  { label: "Calendar", icon: CalendarDays, x: 93, y: 42 }
];

const kpis = [
  { label: "Leads Automated", value: "1,284", icon: Zap },
  { label: "Time Saved", value: "96h", icon: Clock3 },
  { label: "Cost Reduced", value: "32%", icon: TrendingDown },
  { label: "AI Agent Online", value: "Active", icon: Activity }
];

function AutomationVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div data-hero-reveal className="relative mx-auto w-full max-w-[520px] lg:top-[-36px] lg:mx-0 lg:ml-auto">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(25,195,125,.18)_0%,rgba(25,195,125,.08)_38%,transparent_72%)] blur-[70px]" />
      <motion.div
        className="glass relative overflow-hidden rounded-[1.75rem] border-white/[0.11] bg-[#080c0a]/80 p-4 shadow-[0_34px_110px_rgba(0,0,0,.52),0_0_70px_rgba(25,195,125,.08)] sm:p-5"
        animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        whileHover={reduceMotion ? undefined : { y: -7 }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_0%,rgba(25,195,125,.1),transparent_36%)]" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
              <BrainCircuit size={15} />
            </span>
            <div>
              <p className="font-display text-xs font-semibold text-white/85">Automation Engine</p>
              <p className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-white/30">
                Live workflow
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.08] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_#19C37D]" />
            Running
          </span>
        </div>

        <div className="relative mt-5 h-[150px] overflow-hidden rounded-2xl border border-white/[0.07] bg-black/20 px-2">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:28px_28px]" />
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 500 150"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M35 66C72 66 104 96 142 96C179 96 211 62 250 62C289 62 321 96 358 96C396 96 428 66 465 66"
              stroke="rgba(255,255,255,.08)"
              strokeWidth="1.5"
            />
            <motion.path
              d="M35 66C72 66 104 96 142 96C179 96 211 62 250 62C289 62 321 96 358 96C396 96 428 66 465 66"
              stroke="#19C37D"
              strokeOpacity=".62"
              strokeWidth="1.5"
              strokeDasharray="7 10"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -34] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
          </svg>
          {workflowNodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.label}
                className="absolute z-10 flex -translate-x-1/2 flex-col items-center"
                style={{ left: `${node.x}%`, top: node.y }}
                animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
                transition={{
                  duration: 3.8 + index * 0.25,
                  delay: index * 0.18,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.span
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[#0d1511] text-white/55 shadow-[0_8px_25px_rgba(0,0,0,.32)] sm:h-11 sm:w-11"
                  whileHover={reduceMotion ? undefined : { scale: 1.08, borderColor: "rgba(25,195,125,.45)" }}
                >
                  <Icon size={15} className={node.label === "AI Agent" ? "text-primary" : ""} />
                </motion.span>
                <span className="mt-2 w-16 text-center text-[8px] font-semibold leading-3 text-white/45 sm:w-20 sm:text-[9px]">
                  {node.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="relative mt-3 grid grid-cols-2 gap-2">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3 transition-colors hover:border-primary/20 hover:bg-primary/[0.035]"
                animate={reduceMotion ? undefined : { y: [0, index % 2 === 0 ? -2 : 2, 0] }}
                transition={{
                  duration: 4.5 + index * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-medium text-white/35">{kpi.label}</span>
                  <Icon size={12} className="shrink-0 text-primary/75" />
                </div>
                <p className="mt-2 font-display text-lg font-semibold tracking-[-0.04em] text-white/85">
                  {kpi.value}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="relative mt-3 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] font-medium text-white/35">Automation volume</p>
              <p className="mt-1 font-display text-sm font-semibold text-white/75">+24.8%</p>
            </div>
            <span className="text-[9px] text-primary/70">Last 30 days</span>
          </div>
          <svg className="mt-2 h-12 w-full" viewBox="0 0 420 48" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="automation-chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#19C37D" stopOpacity=".22" />
                <stop offset="1" stopColor="#19C37D" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 42L0 36L42 33L84 35L126 24L168 27L210 17L252 21L294 9L336 14L378 5L420 8V48H0Z" fill="url(#automation-chart-fill)" />
            <motion.path
              d="M0 36L42 33L84 35L126 24L168 27L210 17L252 21L294 9L336 14L378 5L420 8"
              stroke="#19C37D"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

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
      <Container className="relative z-10 grid items-center gap-16 lg:grid-cols-[minmax(0,3fr)_minmax(380px,2fr)] lg:gap-7">
        <div className="max-w-4xl">
          <div data-hero-reveal className="eyebrow">
            AI automation for growing businesses
          </div>
          <h1
            data-hero-reveal
            className="text-balance mt-9 max-w-[700px] font-display text-[clamp(2.85rem,12.35vw,3.8rem)] font-semibold leading-[0.94] tracking-[-0.065em] sm:text-[clamp(3.8rem,8.55vw,4.75rem)] lg:text-[clamp(4.04rem,5.32vw,4.87rem)]"
          >
            Automating Businesses.
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Accelerating Growth.
            </span>
          </h1>
          <p
            data-hero-reveal
            className="mt-10 max-w-[560px] text-base leading-7 text-white/60 sm:text-lg sm:leading-8"
          >
            We build AI automation systems using n8n, AI Agents and GoHighLevel that
            eliminate repetitive work and accelerate business growth.
          </p>
          <div data-hero-reveal className="mt-11 flex flex-col gap-3 sm:flex-row">
            <a
              href="#solutions"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-[#03160d] transition hover:-translate-y-0.5 hover:bg-[#32d994]"
            >
              Explore Solutions
              <ArrowDownRight className="transition-transform group-hover:translate-x-0.5" size={17} />
            </a>
            <a
              href={siteConfig.consultation}
              target="_blank"
              rel="noreferrer"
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
        <AutomationVisual />
      </Container>
    </section>
  );
}
