"use client";

import { Download, Eye, FileText } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function ResumeSection() {
  return (
    <section className="section-pad py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Resume"
          title="Want the full picture?"
          align="center"
        />

        <Reveal delay={0.1}>
          <div className="glass-strong rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8">
            <div className="w-24 h-32 shrink-0 rounded-lg bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/20 border border-black/5 dark:border-white/10 grid place-items-center">
              <FileText size={30} className="opacity-60" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-display font-semibold text-xl mb-1.5">
                {profile.name} — Resume
              </h3>
              <p className="text-sm opacity-60 leading-relaxed mb-5">
                One-page PDF covering education, internship experience,
                certifications, and technical skills.
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                <a
                  href={profile.resumeFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass font-semibold text-sm px-5 py-2.5 hover:border-primary/40 transition-colors focus-ring"
                >
                  <Eye size={15} /> Preview
                </a>
                <a
                  href={profile.resumeFile}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-white font-semibold text-sm px-5 py-2.5 hover:bg-primary-dark transition-colors shadow-glow focus-ring"
                >
                  <Download size={15} /> Download PDF
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
