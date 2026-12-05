"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { GraduationCap, Target, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile, stats, education } from "@/lib/data";

function Stat({ value, suffix, label }: { value: string; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState("0");
  const numeric = parseFloat(value);
  const isNumeric = !Number.isNaN(numeric);

  useEffect(() => {
    if (!inView) return;
    if (!isNumeric) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, numeric, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        setDisplay(Number.isInteger(numeric) ? Math.round(v).toString() : v.toFixed(2));
      },
    });
    return () => controls.stop();
  }, [inView, isNumeric, numeric, value]);

  return (
    <div className="glass rounded-2xl px-5 py-6 text-center">
      <span ref={ref} className="font-display font-bold text-3xl text-gradient">
        {display}
        {suffix}
      </span>
      <p className="text-xs font-mono opacity-55 mt-2">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-pad py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="From spreadsheets to stories that move decisions"
          subtitle="A quick look at who I am, what I'm building toward, and the value I bring to a data team."
        />

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base sm:text-lg leading-relaxed opacity-80">
              <p>{profile.summary}</p>
              <p>{profile.goals}</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mt-10">
              <div className="glass-strong rounded-2xl p-5">
                <GraduationCap className="text-primary mb-3" size={22} />
                <h3 className="font-display font-semibold text-sm mb-1">Education</h3>
                <p className="text-xs opacity-65 leading-relaxed">
                  {education.degree}, {education.school} — GPA {education.gpa}
                </p>
              </div>
              <div className="glass-strong rounded-2xl p-5">
                <Sparkles className="text-secondary mb-3" size={22} />
                <h3 className="font-display font-semibold text-sm mb-1">Interests</h3>
                <p className="text-xs opacity-65 leading-relaxed">
                  Dashboards, SQL querying, statistical analysis, and applied
                  machine learning.
                </p>
              </div>
              <div className="glass-strong rounded-2xl p-5">
                <Target className="text-accent mb-3" size={22} />
                <h3 className="font-display font-semibold text-sm mb-1">
                  Career Goal
                </h3>
                <p className="text-xs opacity-65 leading-relaxed">
                  Seeking an entry-level Data Scientist role, with a strong
                  base in machine learning, SQL, and BI.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
