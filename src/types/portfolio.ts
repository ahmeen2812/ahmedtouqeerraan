export type CategoryId =
  | "web-development"
  | "ai-business-automation"
  | "cloud-technology-solutions"
  | "google-addons-development"
  | "google-ads"
  | "meta-ads"
  | "office-addin-development";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  discipline: "engineering" | "growth" | "upcoming";
  comingSoon?: boolean;
}

export interface ProjectGalleryItem {
  src: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  categoryLabel: string;
  year: string;
  role: string;
  clientOrContext: string;
  summary: string;
  problem: string;
  solution: string;
  architectureNotes: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  coverImage: string;
  gallery: ProjectGalleryItem[];
  liveUrl?: string;
  featuredOnHome: boolean;
  featuredOrder: number;
  status: "published" | "draft" | "coming-soon";
  kind: "client" | "production" | "concept" | "campaign";
}

export interface ProductScreen {
  title: string;
  src: string;
}

export interface DigitalProduct {
  id: string;
  slug: string;
  index: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  targetBuyer: string;
  pricing: string;
  painPoint: string;
  capabilities: string[];
  visualArchitecture: string;
  techStack: string[];
  showcaseImage: string;
  screens: ProductScreen[];
  liveUrl: string;
  status: "published" | "draft";
}

export interface ArticleSection {
  heading: string;
  body: string[];
  codeSnippet?: {
    language: string;
    caption: string;
    code: string;
  };
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  tags: string[];
  coverImage?: string;
  sections: ArticleSection[];
  status: "published" | "draft";
}

export interface CareerMilestone {
  id: string;
  period: string;
  yearMarker: string;
  title: string;
  organization: string;
  organizationUrl?: string;
  location: string;
  type: "career" | "company" | "learning";
  summary: string;
  highlights: string[];
  image: string;
}

export interface EducationEntry {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  focus: string;
  status: string;
}

export interface SocialProfile {
  id: string;
  platform: string;
  handle: string;
  url: string;
  description: string;
  visible: boolean;
}

export interface SiteSettings {
  fullName: string;
  headline: string;
  subHeadline: string;
  location: string;
  email: string;
  formspreeEndpoint: string;
  companyName: string;
  companyUrl: string;
  employerName: string;
  employerUrl: string;
  availabilityText: string;
  bioShort: string;
  bioLong: string[];
  portraitDark: string;
  portraitLight: string;
  portraitAlt: string;
  youtubeUrl: string;
  cvUrl: string;
  allowSearchIndexing: boolean;
}

export interface PortfolioStore {
  settings: SiteSettings;
  timeline: CareerMilestone[];
  education: EducationEntry[];
  profiles: SocialProfile[];
  products: DigitalProduct[];
  projects: ProjectItem[];
  articles: BlogArticle[];
  updatedAt: string;
}
