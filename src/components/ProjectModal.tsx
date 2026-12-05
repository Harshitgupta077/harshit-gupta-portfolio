"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, Star, CheckCircle2 } from "lucide-react";
import type { Project } from "@/lib/data";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (project) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-strong rounded-3xl p-7 sm:p-9"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 w-9 h-9 grid place-items-center rounded-full glass hover:border-primary/40 focus-ring"
            >
              <X size={16} />
            </button>

            <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary dark:text-primary-light">
              {project.category}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl mt-3 mb-1 pr-10">
              {project.title}
            </h3>
            <div className="flex items-center gap-1.5 text-xs opacity-50 mb-6 font-mono">
              <Star size={12} className="fill-current" /> {project.stars} on GitHub
            </div>

            <div className="space-y-6 text-sm leading-relaxed">
              <div>
                <h4 className="font-display font-semibold text-xs uppercase tracking-wider opacity-50 mb-2">
                  Overview
                </h4>
                <p className="opacity-80">{project.longDescription}</p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-xs uppercase tracking-wider opacity-50 mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2.5 opacity-80">
                      <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display font-semibold text-xs uppercase tracking-wider opacity-50 mb-3">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-black/5 dark:border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-5 py-2.5 hover:bg-primary-dark transition-colors focus-ring"
              >
                <Github size={15} /> View Full Code &amp; Results
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
