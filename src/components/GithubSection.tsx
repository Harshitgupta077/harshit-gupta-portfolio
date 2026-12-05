"use client";

import { motion } from "framer-motion";
import { Github, Star, GitFork, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile, projects } from "@/lib/data";

export default function GithubSection() {
  return (
    <section id="github" className="section-pad py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="GitHub"
          title="Public repositories & code"
          subtitle="Every project below is public — feel free to read through the notebooks, or fork one to run it yourself."
        />

        <Reveal className="glass-strong rounded-2xl p-6 sm:p-8 mb-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
              <Github size={24} className="text-white" />
            </div>
            <div>
              <p className="font-display font-semibold text-lg">
                @{profile.githubUsername}
              </p>
              <p className="text-xs opacity-55 font-mono">7 public repositories</p>
            </div>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-5 py-2.5 hover:bg-primary-dark transition-colors focus-ring"
          >
            View Profile <ArrowUpRight size={14} />
          </a>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <motion.a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className="block glass rounded-xl p-5 h-full hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm font-medium truncate">
                    {p.github.split("/").pop()}
                  </span>
                  <Github size={14} className="opacity-40 shrink-0" />
                </div>
                <p className="text-xs opacity-55 leading-relaxed mb-4 line-clamp-2">
                  {p.description}
                </p>
                <div className="flex items-center gap-4 text-[11px] font-mono opacity-45">
                  <span className="flex items-center gap-1">
                    <Star size={11} className="fill-current" /> {p.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={11} /> 0
                  </span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
