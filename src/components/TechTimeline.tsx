"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { learningJourney } from "@/lib/data";

export default function TechTimeline() {
  return (
    <section className="section-pad py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Learning Journey"
          title="How I got here, one layer at a time"
          subtitle="Each stage builds on the last — from writing my first Python script to thinking about data pipelines end-to-end."
        />

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-primary via-secondary to-accent -translate-y-1/2" />
          <div className="lg:hidden absolute top-0 bottom-0 left-[19px] w-px bg-gradient-to-b from-primary via-secondary to-accent" />

          <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-3">
            {learningJourney.map((step, i) => (
              <Reveal
                key={step}
                delay={i * 0.08}
                className="relative flex lg:flex-col items-center lg:items-center gap-4 lg:gap-4 lg:flex-1"
              >
                <motion.span
                  whileHover={{ scale: 1.12 }}
                  className="relative z-10 shrink-0 w-10 h-10 rounded-full glass-strong grid place-items-center font-mono text-xs font-semibold"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <div className="glass rounded-xl px-4 py-3 lg:text-center lg:w-full">
                  <p className="text-sm font-medium">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
