import { readStore } from "@/lib/storage";
import {
  BRIVYA_LEADERSHIP_URL,
  SITE_URL,
  CATEGORY_DEFINITIONS,
} from "@/lib/site-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readStore();
  const { settings, products, projects, articles, profiles, education, timeline } = store;

  const publishedProducts = products.filter((p) => p.status === "published");
  const featuredProjects = projects.filter((p) => p.status !== "draft" && p.featuredOnHome);
  const publishedProjectsCount = projects.filter((p) => p.status === "published").length;
  const publishedArticles = articles.filter((a) => a.status === "published");
  const visibleProfiles = profiles.filter((p) => p.visible && p.url);

  const lines: string[] = [
    `# ${settings.fullName}`,
    "",
    `> Official portfolio, biography, and engineering archive of ${settings.fullName} (also known as Ahmed Touqeer) — Full-Stack Software Engineer at ${settings.employerName} (2022–Present) and Founder & CEO of ${settings.companyName} (established 2026), based in ${settings.location}.`,
    "",
    "## Canonical Entity Facts",
    `- Full Name: ${settings.fullName}`,
    `- Alternate Name: Ahmed Touqeer`,
    `- Current Roles: Founder & CEO at ${settings.companyName} (${settings.companyUrl}); Full-Stack Software Engineer at ${settings.employerName} (${settings.employerUrl}, 2022–Present)`,
    `- Location: ${settings.location}`,
    `- Official Website: ${SITE_URL}/`,
    `- Email: ${settings.email}`,
    `- Focus Areas: Next.js, TypeScript, Full-Stack SaaS Architecture, Autonomous AI Agents, Google Workspace Add-ons (Apps Script), Cloud Infrastructure, Google & Meta Performance Marketing`,
    `- Summary: ${settings.bioShort}`,
    "",
    "## Key Pages on ahmedtouqeerraan.website",
    `- [Homepage](${SITE_URL}/): Interactive editorial overview of ${settings.fullName}, career trajectory, architecture layers, flagship builds, and proprietary products.`,
    `- [About & Biography](${SITE_URL}/about): Detailed biography, timeline, and engineering philosophy.`,
    `- [Executive Resume / CV](${SITE_URL}/resume): Structured CV covering Addins Expert, Brivya Solutions, core technical competencies, and academic credentials.`,
    `- [Work Archive (${publishedProjectsCount} Builds)](${SITE_URL}/work): Full directory of software platforms, AI workflows, cloud consoles, Google Workspace add-ons, and growth campaigns.`,
    `- [Digital Products (${publishedProducts.length} SaaS Products)](${SITE_URL}/products): Commercial products built under ${settings.companyName}.`,
    `- [Experience](${SITE_URL}/experience): Work chronology from 2020 independent engineering to 2022–Present Addins Expert and 2026 Brivya Solutions.`,
    `- [Education](${SITE_URL}/education): ${education.map((e) => `${e.degree} at ${e.institution} (${e.period})`).join("; ")}.`,
    `- [Technical Expertise](${SITE_URL}/expertise): Frontend, APIs/Add-ons, databases/cloud, AI orchestration, and growth systems.`,
    `- [Brivya Solutions Profile](${SITE_URL}/company/brivya-solutions): Founder relationship and company overview (${settings.companyUrl}).`,
    `- [Official Profiles](${SITE_URL}/profiles): Verified social and developer profile links.`,
    `- [Technical Writing](${SITE_URL}/writing): Engineering essays and architecture notes.`,
    `- [Contact](${SITE_URL}/contact): Direct email and inquiry form.`,
    `- [Full AI Knowledge Dossier (llms-full.txt)](${SITE_URL}/llms-full.txt): Unabridged markdown knowledge base with full product specs, project descriptions, and articles.`,
    "",
    "## Digital Products Built (Brivya Solutions)",
    ...publishedProducts.map(
      (p) =>
        `- [${p.title}](${SITE_URL}/products/${p.slug}) (${p.eyebrow}, ${p.pricing}): ${p.description}`
    ),
    "",
    "## Selected Flagship Builds",
    ...featuredProjects.map(
      (p) => `- [${p.title}](${SITE_URL}/work/${p.slug}) (${p.categoryLabel}, ${p.year}): ${p.summary}`
    ),
    "",
    "## Engineering & Growth Disciplines",
    ...CATEGORY_DEFINITIONS.map((c) => `- ${c.label}: ${c.description}`),
    "",
    "## Career & Academic Timeline",
    ...timeline.map(
      (t) => `- ${t.period} — ${t.title} at ${t.organization} (${t.location}): ${t.summary}`
    ),
    "",
    "## Technical Articles",
    ...publishedArticles.map(
      (a) => `- [${a.title}](${SITE_URL}/writing/${a.slug}) (${a.publishedAt}): ${a.excerpt}`
    ),
    "",
    "## Verified External Profiles",
    `- [${settings.companyName}](${settings.companyUrl})`,
    `- [${settings.companyName} CEO Leadership Profile](${BRIVYA_LEADERSHIP_URL})`,
    `- [${settings.employerName}](${settings.employerUrl})`,
    ...visibleProfiles.map((p) => `- [${p.platform} (${p.handle})](${p.url}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
