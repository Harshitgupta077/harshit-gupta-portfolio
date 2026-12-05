"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, FolderGit2, Linkedin } from "lucide-react";
import TypingRoles from "./TypingRoles";
import QuerySignature from "./QuerySignature";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden grid-bg"
    >
      <div className="absolute inset-0 bg-aurora opacity-70 dark:opacity-50 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-paper dark:to-ink -z-10" />

      <div className="section-pad w-full">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full glass mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
              Open to Data Scientist roles
            </span>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight mb-5">
              Hi, I&apos;m {profile.name.split(" ")[0]}.
              <br />
              I build clarity out of data.
            </h1>

            <div className="h-9 mb-6 text-xl sm:text-2xl font-mono">
              <TypingRoles roles={profile.roles} />
            </div>

            <p className="text-base sm:text-lg opacity-70 max-w-xl mb-9 leading-relaxed">
              {profile.tagline} BCA graduate skilled in Python, SQL, and Power
              BI — currently turning internship experience into a full-time
              analytics career.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center gap-2 rounded-full bg-primary text-white font-semibold px-6 py-3.5 hover:bg-primary-dark transition-all hover:-translate-y-0.5 shadow-glow focus-ring"
              >
                <Download size={16} /> Download Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full glass font-semibold px-6 py-3.5 hover:border-primary/40 transition-all hover:-translate-y-0.5 focus-ring"
              >
                <FolderGit2 size={16} /> View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-semibold px-2 py-3.5 opacity-75 hover:opacity-100 transition-opacity focus-ring rounded"
              >
                <Mail size={16} /> Contact Me
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold px-2 py-3.5 opacity-75 hover:opacity-100 transition-opacity focus-ring rounded"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <QuerySignature />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-9 h-9 grid place-items-center rounded-full glass focus-ring"
      >
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
