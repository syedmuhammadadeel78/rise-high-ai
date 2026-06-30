"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutions } from "@/data/solutions";

export function Solutions() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="solutions" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Business outcomes"
          title="Your team should run the business—not chase busywork."
          copy="We turn repetitive processes into reliable systems that work quietly in the background, so your people can focus on customers and growth."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                className="glass group relative overflow-hidden rounded-[1.5rem] p-6 sm:p-7"
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -6, rotateX: 1.2, rotateY: -1.2 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.04 }}
              >
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/10" />
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <ArrowUpRight className="text-white/20 transition group-hover:text-primary" size={18} />
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold tracking-[-0.035em]">
                  {item.title}
                </h3>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/30">
                      The problem
                    </dt>
                    <dd className="mt-1.5 text-sm leading-6 text-white/55">{item.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/30">
                      The solution
                    </dt>
                    <dd className="mt-1.5 text-sm leading-6 text-white/55">{item.solution}</dd>
                  </div>
                </dl>
                <div className="mt-6 flex gap-2 border-t border-white/[0.07] pt-5 text-sm leading-6 text-white/75">
                  <Check className="mt-1 shrink-0 text-primary" size={15} />
                  {item.benefit}
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
