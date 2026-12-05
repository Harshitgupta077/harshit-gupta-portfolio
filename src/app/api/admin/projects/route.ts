import { NextRequest, NextResponse } from "next/server";
import type { Project } from "@/lib/data";
import {
  getAdminToken,
  GitHubApiError,
  readProjects,
  saveProjects,
} from "@/lib/github-admin";

const categories = new Set([
  "Analytics",
  "Machine Learning",
  "BI Dashboard",
  "Web Development",
]);

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const token = await getAdminToken(request);
    if (!token) {
      return NextResponse.json({ error: "Sign in with the authorized GitHub account." }, { status: 401 });
    }
    const projects: unknown = JSON.parse(await readProjects(token));
    if (!isProjectList(projects)) {
      return NextResponse.json({ error: "The projects file has an invalid format." }, { status: 500 });
    }
    return NextResponse.json({ projects }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return reportError(error);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = await getAdminToken(request);
    if (!token) {
      return NextResponse.json({ error: "Sign in with the authorized GitHub account." }, { status: 401 });
    }

    let payload: unknown;
    try {
      payload = await request.json();
    } catch (error) {
      if (error instanceof SyntaxError) {
        return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
      }
      throw error;
    }

    if (
      typeof payload !== "object" ||
      payload === null ||
      !("projects" in payload) ||
      !isProjectList(payload.projects)
    ) {
      return NextResponse.json({ error: "One or more projects have missing or invalid fields." }, { status: 400 });
    }

    await saveProjects(token, JSON.stringify(payload.projects, null, 2) + "\n");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return reportError(error);
  }
}

function isProjectList(value: unknown): value is Project[] {
  if (!Array.isArray(value)) {
    return false;
  }
  const slugs = new Set<string>();
  return value.every((item) => {
    if (
      typeof item !== "object" ||
      item === null ||
      !("slug" in item) ||
      !("title" in item) ||
      !("description" in item) ||
      !("longDescription" in item) ||
      !("tech" in item) ||
      !("features" in item) ||
      !("category" in item) ||
      !("github" in item) ||
      !("stars" in item)
    ) {
      return false;
    }
    const project = item as Record<string, unknown>;
    const valid =
      typeof project.slug === "string" &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) &&
      !slugs.has(project.slug) &&
      typeof project.title === "string" &&
      project.title.trim().length > 0 &&
      typeof project.description === "string" &&
      project.description.trim().length > 0 &&
      typeof project.longDescription === "string" &&
      project.longDescription.trim().length > 0 &&
      isTextList(project.tech) &&
      project.tech.length > 0 &&
      isTextList(project.features) &&
      project.features.length > 0 &&
      typeof project.category === "string" &&
      categories.has(project.category) &&
      typeof project.github === "string" &&
      isHttpsUrl(project.github) &&
      typeof project.stars === "number" &&
      Number.isInteger(project.stars) &&
      project.stars >= 0;
    if (valid) {
      slugs.add(project.slug as string);
    }
    return valid;
  });
}

function isTextList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string" && item.trim().length > 0);
}

function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:";
  } catch (error) {
    if (error instanceof TypeError) {
      return false;
    }
    throw error;
  }
}

function reportError(error: unknown) {
  if (error instanceof GitHubApiError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error("Portfolio project admin request failed.", error);
  return NextResponse.json({ error: "Could not complete the GitHub request." }, { status: 500 });
}
