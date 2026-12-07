import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { readStore } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const store = await readStore();
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0 },
    { path: "/about", priority: 0.95 },
    { path: "/work", priority: 0.95 },
    { path: "/products", priority: 0.9 },
    { path: "/experience", priority: 0.85 },
    { path: "/expertise", priority: 0.85 },
    { path: "/company/brivya-solutions", priority: 0.85 },
    { path: "/profiles", priority: 0.85 },
    { path: "/contact", priority: 0.85 },
    { path: "/writing", priority: 0.8 },
    { path: "/education", priority: 0.75 },
    { path: "/resume", priority: 0.7 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: r.priority,
  }));

  for (const prod of store.products) {
    if (prod.status !== "published") continue;
    entries.push({
      url: `${SITE_URL}/products/${prod.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const proj of store.projects) {
    if (proj.status === "draft") continue;
    entries.push({
      url: `${SITE_URL}/work/${proj.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: proj.featuredOnHome ? 0.85 : 0.75,
    });
  }

  for (const art of store.articles) {
    if (art.status !== "published") continue;
    entries.push({
      url: `${SITE_URL}/writing/${art.slug}`,
      lastModified: new Date(art.updatedAt || now),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return entries;
}
