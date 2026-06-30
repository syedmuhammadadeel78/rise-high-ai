"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Play,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/types/project";

function ProjectModal({ project, close }: { project: Project; close: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] overflow-y-auto bg-black/80 p-3 backdrop-blur-xl sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => event.target === event.currentTarget && close()}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto my-6 max-w-5xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0a0a0a] shadow-2xl"
      >
        <div className="relative aspect-[16/8] min-h-64">
          <Image src={project.cover} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 1024px" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/20 to-transparent" />
          <button
            onClick={close}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/45 backdrop-blur-md transition hover:bg-black/80"
            aria-label="Close project"
          >
            <X size={18} />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              {project.year} · Automation system
            </span>
            <h3 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
              {project.title}
            </h3>
          </div>
        </div>
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="text-lg leading-8 text-white/60">{project.description}</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">Business problem</span>
                <p className="mt-3 text-sm leading-6 text-white/60">{project.problem}</p>
              </div>
              <div className="rounded-2xl border border-primary/15 bg-primary/[0.045] p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">The solution</span>
                <p className="mt-3 text-sm leading-6 text-white/65">{project.solution}</p>
              </div>
            </div>
            <h4 className="mt-10 font-display text-lg font-semibold">Workflow</h4>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
              {project.workflow.map((step, index) => (
                <div className="contents" key={step}>
                  <span className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-center text-xs text-white/65">
                    {step}
                  </span>
                  {index < project.workflow.length - 1 ? (
                    <ArrowRight className="mx-auto rotate-90 text-primary/60 sm:rotate-0" size={14} />
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {project.images.slice(0, 2).map((image, index) => (
                <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/[0.08]">
                  <Image src={image} alt={`${project.title} interface ${index + 1}`} fill className="object-cover" sizes="(max-width: 640px) 50vw, 320px" />
                </div>
              ))}
            </div>
          </div>
          <aside>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <h4 className="font-display text-lg font-semibold">Business benefits</h4>
              <ul className="mt-5 space-y-4">
                {project.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm leading-6 text-white/60">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={17} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mt-4 grid aspect-video place-items-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1511]">
              <Image src={project.cover} alt="" fill className="object-cover opacity-25" sizes="380px" />
              <span className="relative grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md">
                <Play size={19} className="ml-1" />
              </span>
              <span className="absolute bottom-4 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">Demo video placeholder</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span key={technology} className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[11px] text-white/45">
                  {technology}
                </span>
              ))}
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <a className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold hover:bg-white/5" href={project.github} target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub
              </a>
              <a className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold text-black hover:bg-accent" href={project.demo} target="_blank" rel="noreferrer">
                <ExternalLink size={15} /> Live Demo
              </a>
            </div>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section id="projects" className="border-y border-white/[0.06] bg-white/[0.012] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Featured systems"
          title="Automation designed around real business friction."
          copy="A closer look at how disconnected tasks become clear, dependable systems."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.button
              key={project.slug}
              onClick={() => setSelected(project)}
              className={`group relative overflow-hidden rounded-[1.5rem] border border-white/[0.09] text-left ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <div className={`relative ${index === 0 ? "aspect-[16/9] lg:aspect-[16/8.1]" : "aspect-[4/5] lg:h-full"}`}>
                <Image src={project.cover} alt="" fill className="object-cover transition duration-700 group-hover:scale-[1.025]" sizes={index === 0 ? "(max-width: 1024px) 100vw, 760px" : "(max-width: 1024px) 100vw, 380px"} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">{project.year} · Case study</span>
                  <div className="mt-2 flex items-end justify-between gap-6">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{project.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">{project.description}</p>
                    </div>
                    <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 transition group-hover:bg-primary group-hover:text-black sm:grid">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </Container>
      <AnimatePresence>{selected ? <ProjectModal project={selected} close={() => setSelected(null)} /> : null}</AnimatePresence>
    </section>
  );
}
