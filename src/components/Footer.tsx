import { Github, Linkedin, Mail, Download } from "lucide-react";
import { profile } from "@/lib/data";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Github, href: profile.github, label: "GitHub" },
  { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="section-pad pt-16 pb-8 border-t border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row justify-between gap-10 mb-12">
          <div className="max-w-xs">
            <span className="font-display font-bold text-xl">
              HG<span className="text-primary">.</span>
            </span>
            <p className="text-sm opacity-55 mt-3 leading-relaxed">
              {profile.name} — Data Scientist turning raw data into decisions
              through SQL, Python, and BI dashboards.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest opacity-50 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest opacity-50 mb-4">
                Connect
              </h4>
              <div className="flex gap-2.5 mb-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 grid place-items-center rounded-full glass hover:border-primary/40 hover:text-primary transition-colors focus-ring"
                  >
                    <s.icon size={15} />
                  </a>
                ))}
              </div>
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center gap-1.5 text-sm font-medium opacity-70 hover:opacity-100 hover:text-primary transition-colors"
              >
                <Download size={13} /> Resume
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-black/5 dark:border-white/10 text-xs opacity-45 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>Built with Next.js &amp; Tailwind CSS.</span>
        </div>
      </div>
    </footer>
  );
}
