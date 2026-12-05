"use client";

import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import type { Project } from "@/lib/data";

const categories: Project["category"][] = [
  "Analytics",
  "Machine Learning",
  "BI Dashboard",
  "Web Development",
];

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingProjects, setSavingProjects] = useState(false);
  const [savingResume, setSavingResume] = useState(false);
  const [resume, setResume] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProjects() {
      try {
        const response = await fetch("/api/admin/projects", { cache: "no-store" });
        const result = (await response.json()) as { projects?: Project[]; error?: string };
        if (!response.ok || !result.projects) {
          setError(result.error || "Could not load projects.");
        } else {
          setProjects(result.projects);
        }
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Could not load projects.");
      } finally {
        setLoading(false);
      }
    }
    void loadProjects();
  }, []);

  function updateProject<K extends keyof Project>(
    index: number,
    key: K,
    value: Project[K],
  ) {
    setProjects((current) =>
      current.map((project, projectIndex) =>
        projectIndex === index ? { ...project, [key]: value } : project,
      ),
    );
  }

  function addProject() {
    setProjects((current) => [
      ...current,
      {
        slug: `new-project-${Date.now()}`,
        title: "New project",
        description: "",
        longDescription: "",
        tech: [],
        features: [],
        category: "Analytics",
        github: "",
        stars: 0,
      },
    ]);
    setMessage("New project added. Fill in its details, then publish changes.");
    setError("");
  }

  async function publishProjects() {
    setSavingProjects(true);
    setMessage("");
    setError("");
    try {
      const response = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || "Could not publish projects.");
      }
      setMessage("Projects saved to GitHub. The live website will update after Vercel finishes its deployment.");
    } catch (publishError) {
      setError(publishError instanceof Error ? publishError.message : "Could not publish projects.");
    } finally {
      setSavingProjects(false);
    }
  }

  async function publishResume() {
    if (!resume) {
      setError("Choose a PDF resume first.");
      return;
    }
    setSavingResume(true);
    setMessage("");
    setError("");
    try {
      const formData = new FormData();
      formData.set("file", resume);
      const response = await fetch("/api/admin/resume", { method: "POST", body: formData });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || "Could not upload the resume.");
      }
      setMessage("Resume saved to GitHub. The live website will update after Vercel finishes its deployment.");
      setResume(null);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Could not upload the resume.");
    } finally {
      setSavingResume(false);
    }
  }

  return (
    <main className="min-h-screen px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary dark:text-primary-light mb-2">
              Portfolio
            </p>
            <h1 className="font-display font-bold text-3xl">Content Admin</h1>
          </div>
          <button
            type="button"
            onClick={() => void signOut({ callbackUrl: "/admin" })}
            className="rounded-full glass px-4 py-2 text-sm font-medium hover:border-primary/40"
          >
            Sign out
          </button>
        </header>

        {(message || error) && (
          <p
            role={error ? "alert" : "status"}
            className={`mb-6 rounded-xl border p-4 text-sm ${
              error ? "border-red-500/30 text-red-600" : "border-accent/30 text-accent"
            }`}
          >
            {error || message}
          </p>
        )}

        <section className="glass-strong rounded-2xl p-6 sm:p-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display font-semibold text-xl">Projects</h2>
              <p className="text-sm opacity-60 mt-1">Add, edit, or remove portfolio project cards.</p>
            </div>
            <button
              type="button"
              onClick={addProject}
              className="rounded-full glass px-4 py-2 text-sm font-semibold hover:border-primary/40"
            >
              Add project
            </button>
          </div>

          {loading ? (
            <p className="text-sm opacity-60">Loading projects…</p>
          ) : (
            <div className="space-y-5">
              {projects.map((project, index) => (
                <article key={`${project.slug}-${index}`} className="rounded-xl border border-black/10 dark:border-white/10 p-4 sm:p-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Project title">
                      <input value={project.title} onChange={(event) => updateProject(index, "title", event.target.value)} />
                    </Field>
                    <Field label="URL slug (lowercase, hyphens)">
                      <input value={project.slug} onChange={(event) => updateProject(index, "slug", event.target.value)} />
                    </Field>
                    <Field label="Category">
                      <select value={project.category} onChange={(event) => updateProject(index, "category", event.target.value)}>
                        {categories.map((category) => <option key={category}>{category}</option>)}
                      </select>
                    </Field>
                    <Field label="GitHub project URL">
                      <input value={project.github} onChange={(event) => updateProject(index, "github", event.target.value)} />
                    </Field>
                    <Field label="Short description">
                      <textarea rows={2} value={project.description} onChange={(event) => updateProject(index, "description", event.target.value)} />
                    </Field>
                    <Field label="Full description">
                      <textarea rows={2} value={project.longDescription} onChange={(event) => updateProject(index, "longDescription", event.target.value)} />
                    </Field>
                    <Field label="Technologies (comma separated)">
                      <textarea rows={2} value={project.tech.join(", ")} onChange={(event) => updateProject(index, "tech", parseCommaList(event.target.value))} />
                    </Field>
                    <Field label="Features (one per line)">
                      <textarea rows={2} value={project.features.join("\n")} onChange={(event) => updateProject(index, "features", parseLines(event.target.value))} />
                    </Field>
                    <Field label="GitHub stars">
                      <input type="number" min={0} step={1} value={project.stars} onChange={(event) => updateProject(index, "stars", Number(event.target.value))} />
                    </Field>
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Remove "${project.title}" from the project list?`)) {
                            setProjects((current) => current.filter((_, itemIndex) => itemIndex !== index));
                          }
                        }}
                        className="rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-600 hover:bg-red-500/5"
                      >
                        Remove project
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <button
            type="button"
            disabled={loading || savingProjects}
            onClick={() => void publishProjects()}
            className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
          >
            {savingProjects ? "Publishing…" : "Publish project changes"}
          </button>
        </section>

        <section className="glass-strong rounded-2xl p-6 sm:p-8">
          <h2 className="font-display font-semibold text-xl mb-1">Resume PDF</h2>
          <p className="text-sm opacity-60 mb-5">Upload a PDF under 1.5 MB to replace the current resume.</p>
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={(event) => setResume(event.target.files?.[0] ?? null)}
              className="max-w-full text-sm"
            />
            <button
              type="button"
              disabled={!resume || savingResume}
              onClick={() => void publishResume()}
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
            >
              {savingResume ? "Uploading…" : "Upload and publish resume"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-xs font-medium opacity-75">
      <span className="block mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function parseCommaList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function parseLines(value: string) {
  return value.split("\n").map((item) => item.trim()).filter(Boolean);
}
