"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoPlaceholder } from "@/components/ui/VideoPlaceholder";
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
        className="mx-auto my-6 max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0a0a0a] shadow-[0_30px_100px_rgba(0,0,0,.55)]"
      >
        <header className="flex items-start justify-between gap-6 border-b border-white/[0.07] p-6 sm:p-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
              {project.year} · Automation system
            </span>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              {project.title}
            </h3>
            {project.subtitle ? (
              <p className="mt-2 text-sm text-white/45">{project.subtitle}</p>
            ) : null}
          </div>
          <button
            onClick={close}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/65 transition hover:bg-white/[0.08] hover:text-white"
            aria-label="Close project"
          >
            <X size={18} />
          </button>
        </header>

        <div className="border-b border-white/[0.07] bg-black/40 p-3 sm:p-6">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/[0.07] bg-black">
            <Image
              src={project.cover}
              alt={`${project.title} n8n workflow`}
              fill
              className="object-contain"
              sizes="(max-width: 1200px) 100vw, 1100px"
              priority
            />
          </div>
        </div>

        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_.72fr]">
          <div>
            <p className="text-lg leading-8 text-white/60">{project.description}</p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
                  Business problem
                </span>
                <p className="mt-3 text-sm leading-6 text-white/60">{project.problem}</p>
              </div>
              <div className="rounded-2xl border border-primary/15 bg-primary/[0.045] p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  The solution
                </span>
                <p className="mt-3 text-sm leading-6 text-white/65">{project.solution}</p>
              </div>
            </div>

            <h4 className="mt-9 font-display text-lg font-semibold">Workflow</h4>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {project.workflow.map((step, index) => (
                <div className="contents" key={step}>
                  <span className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-center text-xs text-white/65">
                    {step}
                  </span>
                  {index < project.workflow.length - 1 ? (
                    <ArrowRight className="text-primary/60" size={14} />
                  ) : null}
                </div>
              ))}
            </div>

            {project.images.length > 0 ? (
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {project.images.map((image, index) => (
                  <div
                    key={image}
                    className="relative aspect-video overflow-hidden rounded-2xl border border-white/[0.08] bg-black"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} workflow view ${index + 1}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 100vw, 360px"
                    />
                  </div>
                ))}
              </div>
            ) : null}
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

            <div className="mt-4">
              <VideoPlaceholder
                thumbnail={project.cover}
                title={project.title}
                videoUrl={project.video}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[11px] text-white/45"
                >
                  {technology}
                </span>
              ))}
            </div>

            {project.github || project.demo ? (
              <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {project.github ? (
                  <a
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold hover:bg-white/5"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={15} /> GitHub
                  </a>
                ) : null}
                {project.demo ? (
                  <a
                    className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold text-black hover:bg-accent"
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="border-y border-white/[0.06] bg-white/[0.012] py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Featured systems"
          title="Real automation systems, built for practical business outcomes."
          copy="Explore production workflows that turn repetitive content and publishing tasks into dependable automated systems."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.button
              key={project.slug}
              onClick={() => setSelected(project)}
              className="glass group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border-white/[0.09] text-left shadow-[0_18px_50px_rgba(0,0,0,.22)] transition-colors hover:border-primary/20"
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.07] bg-black">
                <Image
                  src={project.cover}
                  alt={`${project.title} n8n workflow`}
                  fill
                  className="object-contain transition duration-700 group-hover:scale-[1.015]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/[0.035] to-transparent" />
              </div>
              <div className="relative flex flex-1 flex-col p-6">
                <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/10" />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                  {project.year} · n8n workflow
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.04em]">
                  {project.title}
                </h3>
                {project.subtitle ? (
                  <p className="mt-1.5 text-xs font-medium text-white/40">{project.subtitle}</p>
                ) : null}
                <p className="mt-4 flex-1 text-sm leading-6 text-white/55">
                  {project.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-white/60 transition-colors group-hover:text-primary">
                  View workflow <ArrowUpRight size={15} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </Container>
      <AnimatePresence>
        {selected ? (
          <ProjectModal project={selected} close={() => setSelected(null)} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
