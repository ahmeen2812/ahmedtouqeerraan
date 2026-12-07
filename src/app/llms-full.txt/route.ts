import { readStore } from "@/lib/storage";
import { SITE_URL } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readStore();
  const { settings, products, projects, articles, profiles, education, timeline } = store;

  const publishedProducts = products.filter((p) => p.status === "published");
  const publishedProjects = projects.filter((p) => p.status !== "draft");
  const publishedArticles = articles.filter((a) => a.status === "published");
  const visibleProfiles = profiles.filter((p) => p.visible && p.url);

  const lines: string[] = [
    `# ${settings.fullName} — Complete Engineering & Entity Dossier`,
    "",
    `> Complete machine-readable profile of ${settings.fullName} (${SITE_URL}/), Founder & CEO of ${settings.companyName} (${settings.companyUrl}) and Full-Stack Software Engineer at ${settings.employerName} (${settings.employerUrl}).`,
    "",
    "## 1. Biography & Identity",
    `Full Name: ${settings.fullName} (also cited as Ahmed Touqeer)`,
    `Location: ${settings.location}`,
    `Email: ${settings.email}`,
    `Canonical URL: ${SITE_URL}/`,
    `Short Bio: ${settings.bioShort}`,
    "",
    ...settings.bioLong.map((para) => `${para}\n`),
    "## 2. Career & Academic Chronology",
    ...timeline.flatMap((t) => [
      `### ${t.period}: ${t.title} — ${t.organization}`,
      `Location: ${t.location}`,
      t.summary,
      ...t.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## 3. Formal Education",
    ...education.map(
      (e) =>
        `- ${e.degree} | ${e.institution} (${e.location}, ${e.period}) [${e.status}] — ${e.focus}`
    ),
    "",
    "## 4. Six Proprietary Digital Products (Brivya Solutions)",
    ...publishedProducts.flatMap((p) => [
      `### ${p.index}. ${p.title} (${p.eyebrow})`,
      `URL: ${SITE_URL}/products/${p.slug}`,
      `Pricing: ${p.pricing}`,
      `Description: ${p.description}`,
      `Capabilities: ${p.capabilities.join("; ")}`,
      "",
    ]),
    `## 5. Complete Engineering & Growth Archive (${publishedProjects.length} Entries)`,
    ...publishedProjects.map(
      (p) =>
        `- **${p.title}** (${p.categoryLabel}, ${p.year}) — ${p.summary} [Stack: ${p.stack.join(", ")}] -> ${SITE_URL}/work/${p.slug}`
    ),
    "",
    "## 6. Technical Articles",
    ...publishedArticles.flatMap((a) => [
      `### ${a.title} (${a.publishedAt} · ${a.readTime})`,
      `URL: ${SITE_URL}/writing/${a.slug}`,
      `Excerpt: ${a.excerpt}`,
      `Tags: ${a.tags.join(", ")}`,
      ...a.sections.flatMap((sec) => [`#### ${sec.heading}`, ...sec.body]),
      "",
    ]),
    "## 7. Verified Profiles & Websites",
    `- Portfolio: ${SITE_URL}/`,
    `- ${settings.companyName}: ${settings.companyUrl}`,
    `- ${settings.employerName}: ${settings.employerUrl}`,
    ...visibleProfiles.map((p) => `- ${p.platform} (${p.handle}): ${p.url}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
