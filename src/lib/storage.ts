import fs from "node:fs";
import path from "node:path";
import type { PortfolioStore } from "@/types/portfolio";
import seedData from "@/data/seed.json";

const LOCAL_STORE_PATH = path.join(process.cwd(), "data", "cms-store.local.json");

export type StorageBackend = "supabase" | "github" | "local-json" | "readonly-seed";

export function detectStorageBackend(): StorageBackend {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return "supabase";
  }
  if (process.env.GITHUB_TOKEN && process.env.GITHUB_REPO) {
    return "github";
  }
  if (!process.env.VERCEL) {
    return "local-json";
  }
  return "readonly-seed";
}

function getSeedStore(): PortfolioStore {
  return JSON.parse(JSON.stringify(seedData)) as PortfolioStore;
}

async function readFromSupabase(): Promise<PortfolioStore | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;

  try {
    const res = await fetch(
      `${url.replace(/\/+$/, "")}/rest/v1/portfolio_store?id=eq.primary&select=payload`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ payload?: PortfolioStore }>;
    if (rows.length > 0 && rows[0]?.payload) {
      return rows[0].payload;
    }
    return null;
  } catch {
    return null;
  }
}

async function writeToSupabase(store: PortfolioStore): Promise<void> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase environment variables are not configured.");

  const res = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/portfolio_store`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify({
      id: "primary",
      payload: store,
      updated_at: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase write failed (${res.status}): ${text}`);
  }
}

async function readFromGitHub(revalidateSeconds?: number): Promise<PortfolioStore | null> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token || !repo) return null;

  try {
    const fetchOpts: RequestInit & { next?: { revalidate: number } } = {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.raw+json",
      },
      ...(typeof revalidateSeconds === "number"
        ? { next: { revalidate: revalidateSeconds } }
        : { cache: "no-store" }),
    };
    const res = await fetch(
      `https://api.github.com/repos/${repo}/contents/src/data/seed.json?ref=${branch}`,
      fetchOpts
    );
    if (!res.ok) return null;
    const raw = await res.text();
    const parsed = JSON.parse(raw) as PortfolioStore;
    if (parsed && parsed.settings && Array.isArray(parsed.projects)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

async function writeToGitHub(store: PortfolioStore): Promise<void> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token || !repo) throw new Error("GitHub storage is not configured.");

  const filePath = "src/data/seed.json";
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;

  const getRes = await fetch(`${apiUrl}?ref=${branch}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
    },
    cache: "no-store",
  });

  let sha: string | undefined;
  if (getRes.ok) {
    const meta = (await getRes.json()) as { sha?: string };
    sha = meta.sha;
  }

  const content = Buffer.from(JSON.stringify(store, null, 2), "utf8").toString("base64");
  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: "chore(cms): update portfolio store from admin portal",
      content,
      branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const text = await putRes.text();
    throw new Error(`GitHub commit failed (${putRes.status}): ${text}`);
  }
}

export async function readStore(options?: {
  revalidateSeconds?: number;
}): Promise<PortfolioStore> {
  const backend = detectStorageBackend();

  if (backend === "supabase") {
    const remote = await readFromSupabase();
    if (remote) return remote;
  }

  if (backend === "github") {
    const remote = await readFromGitHub(options?.revalidateSeconds);
    if (remote) return remote;
  }

  if (fs.existsSync(LOCAL_STORE_PATH)) {
    try {
      const raw = fs.readFileSync(LOCAL_STORE_PATH, "utf8");
      return JSON.parse(raw) as PortfolioStore;
    } catch {
      return getSeedStore();
    }
  }

  return getSeedStore();
}

export async function writeStore(
  nextStore: PortfolioStore
): Promise<{ store: PortfolioStore; backend: StorageBackend }> {
  const updated: PortfolioStore = {
    ...nextStore,
    updatedAt: new Date().toISOString(),
  };

  const backend = detectStorageBackend();

  if (backend === "supabase") {
    await writeToSupabase(updated);
    return { store: updated, backend };
  }

  if (backend === "github") {
    await writeToGitHub(updated);
    if (!process.env.VERCEL) {
      fs.mkdirSync(path.dirname(LOCAL_STORE_PATH), { recursive: true });
      fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(updated, null, 2), "utf8");
    }
    return { store: updated, backend };
  }

  if (backend === "local-json") {
    fs.mkdirSync(path.dirname(LOCAL_STORE_PATH), { recursive: true });
    fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(updated, null, 2), "utf8");
    return { store: updated, backend };
  }

  throw new Error(
    "Production serverless filesystem is read-only. Configure SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (or GITHUB_TOKEN + GITHUB_REPO) in Vercel environment variables, or use Export JSON."
  );
}
