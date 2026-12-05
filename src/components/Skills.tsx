"use client";

import { motion } from "framer-motion";
import {
  Code2,
  LineChart,
  BarChart3,
  BrainCircuit,
  Database,
  Wrench,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { skillCategories } from "@/lib/data";

const icons = [Code2, LineChart, BarChart3, BrainCircuit, Database, Wrench];

export default function Skills() {
  return (
    <section id="skills" className="section-pad py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The analytics stack I work in"
          subtitle="From raw SQL queries to polished BI dashboards — the tools I reach for at every step."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={cat.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-strong rounded-2xl p-6 h-full group"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={19} className="text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-1.5">
                    {cat.title}
                  </h3>
                  <p className="text-xs opacity-55 mb-4 leading-relaxed">
                    {cat.blurb}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-black/5 dark:border-white/10"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
