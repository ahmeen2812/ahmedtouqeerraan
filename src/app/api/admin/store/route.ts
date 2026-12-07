import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { detectStorageBackend, readStore, writeStore } from "@/lib/storage";
import type { PortfolioStore } from "@/types/portfolio";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await readStore();
  return NextResponse.json({
    store,
    backend: detectStorageBackend(),
  });
}

export async function PUT(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await req.json()) as PortfolioStore;
    if (!payload || !payload.settings || !Array.isArray(payload.projects)) {
      return NextResponse.json({ error: "Invalid store payload." }, { status: 400 });
    }

    const result = await writeStore(payload);

    // Revalidate public routes so changes appear immediately
    const paths = [
      "/",
      "/work",
      "/products",
      "/writing",
      "/about",
      "/experience",
      "/education",
      "/expertise",
      "/profiles",
      "/contact",
      "/resume",
      "/company/brivya-solutions",
      "/sitemap.xml",
    ];
    for (const p of paths) {
      revalidatePath(p);
    }

    return NextResponse.json({
      ok: true,
      backend: result.backend,
      updatedAt: result.store.updatedAt,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Failed to persist store.",
      },
      { status: 500 }
    );
  }
}
