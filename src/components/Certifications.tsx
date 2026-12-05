"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Structured learning, backed by credentials"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass-strong rounded-2xl p-6 h-full flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-primary grid place-items-center">
                    <Award size={17} className="text-white" />
                  </div>
                  {c.date && (
                    <span className="text-[11px] font-mono opacity-50">{c.date}</span>
                  )}
                </div>
                <h3 className="font-display font-semibold text-base mb-1.5 leading-snug">
                  {c.name}
                </h3>
                <p className="text-xs opacity-60 mb-3">{c.issuer}</p>
                <p className="text-xs opacity-55 leading-relaxed mt-auto">{c.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
