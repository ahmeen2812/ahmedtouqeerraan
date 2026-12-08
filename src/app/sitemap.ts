import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { readStore } from "@/lib/storage";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const store = await readStore({ revalidateSeconds: 3600 });
  const parsedBase = Date.parse(store.updatedAt || "");
  const storeLastMod = Number.isNaN(parsedBase)
    ? new Date("2026-12-07T13:19:04.778Z")
    : new Date(parsedBase);

  const staticPaths = [
    "/",
    "/about",
    "/work",
    "/products",
    "/experience",
    "/expertise",
    "/company/brivya-solutions",
    "/profiles",
    "/contact",
    "/writing",
    "/education",
    "/resume",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: storeLastMod,
  }));

  for (const prod of store.products) {
    if (prod.status !== "published") continue;
    entries.push({
      url: `${SITE_URL}/products/${prod.slug}`,
      lastModified: storeLastMod,
    });
  }

  for (const proj of store.projects) {
    if (proj.status === "draft") continue;
    entries.push({
      url: `${SITE_URL}/work/${proj.slug}`,
      lastModified: storeLastMod,
    });
  }

  for (const art of store.articles) {
    if (art.status !== "published") continue;
    const parsedArt = Date.parse(art.updatedAt || "");
    entries.push({
      url: `${SITE_URL}/writing/${art.slug}`,
      lastModified: Number.isNaN(parsedArt) ? storeLastMod : new Date(parsedArt),
    });
  }

  return entries;
}
