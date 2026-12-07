import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { isAdminAuthenticated } from "@/lib/auth";

async function uploadToGitHub(filename: string, buffer: Buffer): Promise<void> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token || !repo) throw new Error("GitHub storage is not configured.");

  const apiUrl = `https://api.github.com/repos/${repo}/contents/public/images/uploads/${filename}`;
  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: `chore(cms): upload image asset ${filename}`,
      content: buffer.toString("base64"),
      branch,
    }),
  });

  if (!putRes.ok) {
    const text = await putRes.text();
    throw new Error(`GitHub upload failed (${putRes.status}): ${text}`);
  }
}

export async function POST(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const hasGitHub = Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO);
  if (process.env.VERCEL && !hasGitHub) {
    return NextResponse.json(
      {
        error:
          "Direct local uploads are disabled on Vercel serverless without GITHUB_TOKEN + GITHUB_REPO. Configure GitHub storage or paste a hosted image URL.",
      },
      { status: 400 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    if (![".png", ".jpg", ".jpeg", ".webp", ".avif"].includes(ext)) {
      return NextResponse.json(
        { error: "Unsupported file format. Use PNG, JPG, WebP, or AVIF." },
        { status: 400 }
      );
    }

    const safeBase = path
      .parse(file.name)
      .name.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const filename = `${Date.now()}-${safeBase || "asset"}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (hasGitHub) {
      await uploadToGitHub(filename, buffer);
    }

    if (!process.env.VERCEL) {
      const destDir = path.join(process.cwd(), "public", "images", "uploads");
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, filename), buffer);
    }

    return NextResponse.json({ url: `/images/uploads/${filename}` });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed." },
      { status: 500 }
    );
  }
}
