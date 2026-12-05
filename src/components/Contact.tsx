"use client";

import { useState } from "react";
import { Mail, Linkedin, Github, MapPin, Send, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "linkedin.com/in/harshit-guptaaaa", href: profile.linkedin },
  { icon: Github, label: `github.com/${profile.githubUsername}`, href: profile.github },
  { icon: MapPin, label: profile.location, href: undefined },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a recruiter"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="section-pad py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about your data problem"
          subtitle="Open to Data Scientist, machine learning, and data analyst opportunities — reach out directly or send a message below."
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8">
          <Reveal className="space-y-4">
            {contactLinks.map((c) => {
              const Icon = c.icon;
              const content = (
                <div className="glass-strong rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition-colors h-full">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center shrink-0">
                    <Icon size={16} className="text-white" />
                  </div>
                  <span className="text-sm font-medium break-all">{c.label}</span>
                </div>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="block focus-ring rounded-2xl"
                >
                  {content}
                </a>
              ) : (
                <div key={c.label}>{content}</div>
              );
            })}
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-7 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-mono opacity-55 mb-2 block">Your name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 px-4 py-3 text-sm focus-ring"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono opacity-55 mb-2 block">Your email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 px-4 py-3 text-sm focus-ring"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-mono opacity-55 mb-2 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 px-4 py-3 text-sm focus-ring resize-none"
                  placeholder="Tell me a bit about the role..."
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white font-semibold px-6 py-3.5 hover:bg-primary-dark transition-all shadow-glow focus-ring"
              >
                {sent ? (
                  <>
                    <Check size={16} /> Opening your email client…
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
              <p className="text-[11px] opacity-45 text-center">
                Opens your email client with this message pre-filled — nothing is
                sent from this page directly.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
