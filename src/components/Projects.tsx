"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, Star, LineChart, BrainCircuit, LayoutDashboard, Globe } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import { projects, type Project } from "@/lib/data";

const filters = ["All", "Machine Learning", "Analytics", "BI Dashboard", "Web Development"] as const;

const categoryIcon: Record<Project["category"], typeof LineChart> = {
  Analytics: LineChart,
  "BI Dashboard": LayoutDashboard,
  "Machine Learning": BrainCircuit,
  "Web Development": Globe,
};

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-pad py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Work that turns data into decisions"
          subtitle="A selection of analytics, BI, and machine learning projects — click any card for the full breakdown."
        />

        <Reveal className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all focus-ring ${
                filter === f
                  ? "bg-primary text-white shadow-glow"
                  : "glass opacity-70 hover:opacity-100"
              }`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => {
            const Icon = categoryIcon[p.category];
            return (
              <Reveal key={p.slug} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="group glass-strong rounded-2xl overflow-hidden h-full flex flex-col cursor-pointer"
                  onClick={() => setActive(p)}
                >
                  <div className="relative h-36 bg-gradient-to-br from-primary/25 via-secondary/20 to-accent/25 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <Icon
                      size={38}
                      className="relative text-white/90 group-hover:scale-110 transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 text-[10px] font-mono px-2 py-1 rounded-full bg-black/30 text-white backdrop-blur-sm">
                      {p.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm opacity-65 leading-relaxed mb-4 flex-1">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {p.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] border border-black/5 dark:border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                      {p.tech.length > 3 && (
                        <span className="text-[10px] font-mono px-2 py-1 opacity-50">
                          +{p.tech.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/10">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-75 hover:opacity-100 hover:text-primary transition-colors focus-ring rounded"
                      >
                        <Github size={13} /> Code
                      </a>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono opacity-45">
                        <Star size={11} className="fill-current" /> {p.stars}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                        Details <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
