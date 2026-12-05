import "server-only";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

const projectsPath = "src/lib/projects.json";
const resumePath = "public/resume/Harshit_Gupta_Portfolio.pdf";

export class GitHubApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "GitHubApiError";
  }
}

export async function getAdminToken(request: NextRequest) {
  const session = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });
  const adminUser = process.env.GITHUB_ADMIN_USER?.toLowerCase();
  if (
    !session ||
    !adminUser ||
    session.githubLogin !== adminUser
  ) {
    return null;
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN is not configured.");
  }
  return token;
}

export async function readProjects(token: string) {
  const result = await getFile(projectsPath, token);
  return result.content;
}

export async function saveProjects(token: string, content: string) {
  await saveFile(projectsPath, content, "Update portfolio projects", token);
}

export async function saveResume(token: string, content: string) {
  await saveFile(resumePath, content, "Update portfolio resume", token, "base64");
}

async function getFile(path: string, token: string) {
  const response = await fetch(getContentsUrl(path), {
    headers: githubHeaders(token),
    cache: "no-store",
  });
  if (!response.ok) {
    throw await toGitHubError(response);
  }

  const file = (await response.json()) as { content?: string; encoding?: string };
  if (file.encoding !== "base64" || typeof file.content !== "string") {
    throw new GitHubApiError(`GitHub did not return ${path} as a base64 file.`, 502);
  }
  return { content: Buffer.from(file.content, "base64").toString("utf8") };
}

async function saveFile(
  path: string,
  content: string,
  message: string,
  token: string,
  encoding: "utf8" | "base64" = "utf8",
) {
  const url = getContentsUrl(path);
  const current = await fetch(url, {
    headers: githubHeaders(token),
    cache: "no-store",
  });
  let sha: string | undefined;

  if (current.ok) {
    const file = (await current.json()) as { sha?: string };
    if (!file.sha) {
      throw new GitHubApiError(`GitHub did not return a file revision for ${path}.`, 502);
    }
    sha = file.sha;
  } else if (current.status !== 404) {
    throw await toGitHubError(current);
  }

  const response = await fetch(url, {
    method: "PUT",
    headers: githubHeaders(token),
    body: JSON.stringify({
      message,
      content: encoding === "base64" ? content : Buffer.from(content, "utf8").toString("base64"),
      branch: process.env.GITHUB_BRANCH || "main",
      ...(sha ? { sha } : {}),
    }),
  });
  if (!response.ok) {
    throw await toGitHubError(response);
  }
}

function getContentsUrl(path: string) {
  const owner = process.env.GITHUB_OWNER;
  const repo = process.env.GITHUB_REPO;
  if (!owner || !repo) {
    throw new Error("GITHUB_OWNER and GITHUB_REPO must be configured.");
  }
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`;
}

function githubHeaders(token: string) {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
  };
}

async function toGitHubError(response: Response) {
  return new GitHubApiError(
    `GitHub request failed with status ${response.status}.`,
    response.status >= 400 && response.status < 600 ? response.status : 502,
  );
}

export const adminPaths = { projectsPath, resumePath };
