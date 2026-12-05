import { NextRequest, NextResponse } from "next/server";
import {
  getAdminToken,
  GitHubApiError,
  saveResume,
} from "@/lib/github-admin";

const maxResumeBytes = 1_500_000;

export async function POST(request: NextRequest) {
  try {
    const token = await getAdminToken(request);
    if (!token) {
      return NextResponse.json({ error: "Sign in with the authorized GitHub account." }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "Choose a PDF resume to upload." }, { status: 400 });
    }
    if (file.size > maxResumeBytes) {
      return NextResponse.json({ error: "The resume PDF must be smaller than 1.5 MB." }, { status: 413 });
    }
    if (file.type !== "application/pdf" || !file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Only PDF resume files are accepted." }, { status: 400 });
    }

    const content = Buffer.from(await file.arrayBuffer());
    if (content.subarray(0, 5).toString("ascii") !== "%PDF-") {
      return NextResponse.json({ error: "The selected file is not a valid PDF." }, { status: 400 });
    }

    await saveResume(token, content.toString("base64"));
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof GitHubApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Portfolio resume upload failed.", error);
    return NextResponse.json({ error: "Could not upload the resume to GitHub." }, { status: 500 });
  }
}
