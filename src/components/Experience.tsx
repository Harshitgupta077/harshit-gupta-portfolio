"use client";

import { Briefcase, MapPin, Calendar } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've put analysis into practice"
        />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent" />

          {experience.map((exp, i) => (
            <Reveal key={exp.role} delay={i * 0.1} className="relative mb-10 last:mb-0">
              <span className="absolute -left-8 sm:-left-10 top-1.5 w-5 h-5 rounded-full bg-ink dark:bg-paper grid place-items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              </span>

              <div className="glass-strong rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display font-semibold text-xl flex items-center gap-2">
                      <Briefcase size={17} className="text-primary" />
                      {exp.role}
                    </h3>
                    <p className="text-sm opacity-70 mt-1">{exp.org}</p>
                  </div>
                  <div className="text-right text-xs font-mono opacity-55 space-y-1">
                    <div className="flex items-center gap-1.5 justify-end">
                      <Calendar size={12} /> {exp.duration}
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <MapPin size={12} /> {exp.location}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm opacity-80 leading-relaxed">
                      <span className="text-accent mt-1.5 shrink-0">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-black/5 dark:border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
