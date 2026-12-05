"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { useTheme } from "@/lib/theme-provider";
import { profile } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="section-pad">
        <nav
          className={`mx-auto max-w-6xl flex items-center justify-between rounded-2xl px-4 sm:px-5 py-2.5 transition-all duration-300 ${
            scrolled ? "glass-strong" : ""
          }`}
        >
          <a
            href="#top"
            className="font-display font-bold text-lg tracking-tight focus-ring rounded"
          >
            HG<span className="text-primary">.</span>
          </a>

          <ul className="hidden lg:flex items-center gap-7 font-medium text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="opacity-75 hover:opacity-100 transition-opacity focus-ring rounded"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="w-9 h-9 grid place-items-center rounded-full glass hover:border-primary/40 transition-colors focus-ring"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-4 py-2 hover:bg-primary-dark transition-colors shadow-glow focus-ring"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="w-9 h-9 grid place-items-center rounded-full glass focus-ring"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="w-9 h-9 grid place-items-center rounded-full glass focus-ring"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              className="lg:hidden mx-auto max-w-6xl mt-2 overflow-hidden"
            >
              <div className="glass-strong rounded-2xl p-4 flex flex-col gap-1">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-sm font-medium opacity-80 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={profile.resumeFile}
                  download
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-white text-sm font-semibold px-4 py-2.5"
                >
                  <Download size={14} /> Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
