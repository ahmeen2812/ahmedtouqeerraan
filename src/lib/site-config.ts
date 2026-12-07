import type { CategoryMeta } from "@/types/portfolio";

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ahmedtouqeerraan.website"
).replace(/\/+$/, "");

export const SITE_URL = rawSiteUrl.replace(
  "://ahmedtouqeerraan.website",
  "://www.ahmedtouqeerraan.website"
);

export const BRIVYA_WEBSITE_URL = "https://www.brivyasols.live/";
export const BRIVYA_LEADERSHIP_URL =
  "https://www.brivyasols.live/leadership/ahmed-touqeer-raan";
export const SHARED_PERSON_ID =
  "https://www.brivyasols.live/#ahmed-toqeer-r";
export const SHARED_ORGANIZATION_ID =
  "https://www.brivyasols.live/#organization";

export const CATEGORY_DEFINITIONS: CategoryMeta[] = [
  {
    id: "web-development",
    label: "Web Development & Custom Software",
    shortLabel: "Web & Software",
    description:
      "Full-stack web applications, interactive 3D product architectures, SaaS consoles, API portals, and custom business platforms.",
    discipline: "engineering",
  },
  {
    id: "ai-business-automation",
    label: "AI & Business Automation",
    shortLabel: "AI & Automation",
    description:
      "Autonomous AI agents, RAG assistants, multi-step workflow orchestrators, CRM pipelines, and WhatsApp/Email automation systems.",
    discipline: "engineering",
  },
  {
    id: "cloud-technology-solutions",
    label: "Cloud & Technology Solutions",
    shortLabel: "Cloud & Infra",
    description:
      "Kubernetes control planes, Terraform IaC platforms, distributed tracing, FinOps telemetry, GitOps CI/CD, and serverless edge gateways.",
    discipline: "engineering",
  },
  {
    id: "google-addons-development",
    label: "Google Workspace Add-ons",
    shortLabel: "Google Add-ons",
    description:
      "Production Apps Script & Workspace add-ons across Gmail, Docs, Sheets, Slides, Drive, and Calendar integrated with OpenAI and Gemini.",
    discipline: "engineering",
  },
  {
    id: "google-ads",
    label: "Google Ads & Performance Marketing",
    shortLabel: "Google Ads",
    description:
      "Search and conversion-engineered acquisition campaigns for regional service businesses, SaaS, and e-commerce clients.",
    discipline: "growth",
  },
  {
    id: "meta-ads",
    label: "Meta Ads & Social Growth",
    shortLabel: "Meta Ads",
    description:
      "Targeted Facebook and Instagram acquisition funnels, lead generation sprints, and creative testing systems.",
    discipline: "growth",
  },
  {
    id: "office-addin-development",
    label: "Microsoft Office Add-ins",
    shortLabel: "Office Add-ins",
    description:
      "Office.js task panes and AI productivity extensions for Word, Excel, Outlook, and PowerPoint (currently expanding into public release).",
    discipline: "upcoming",
    comingSoon: true,
  },
];

export const CHAPTERS = [
  { id: "chapter-01", number: "01", title: "Impression" },
  { id: "chapter-02", number: "02", title: "Identity" },
  { id: "chapter-03", number: "03", title: "Journey" },
  { id: "chapter-04", number: "04", title: "Architecture" },
  { id: "chapter-05", number: "05", title: "Work" },
  { id: "chapter-06", number: "06", title: "Products" },
  { id: "chapter-07", number: "07", title: "Brivya" },
  { id: "chapter-08", number: "08", title: "Profiles" },
  { id: "chapter-09", number: "09", title: "Next" },
] as const;
