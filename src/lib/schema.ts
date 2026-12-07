import { SITE_URL } from "@/lib/site-config";
import type {
  BlogArticle,
  DigitalProduct,
  PortfolioStore,
  ProjectItem,
} from "@/types/portfolio";

export function buildPersonSchema(store: PortfolioStore) {
  const { settings, profiles, education } = store;
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: settings.fullName,
    alternateName: "Ahmed Touqeer",
    jobTitle: "Founder & CEO | Full-Stack & AI Systems Engineer",
    description: settings.bioShort,
    url: `${SITE_URL}/`,
    email: `mailto:${settings.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mozzamabad, Sargodha",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    image: [
      `${SITE_URL}/images/portrait/portrait-square.webp`,
      `${SITE_URL}/images/portrait/portrait-4x3.webp`,
      `${SITE_URL}/images/portrait/portrait-wide.webp`,
    ],
    worksFor: [
      {
        "@type": "Organization",
        "@id": `${settings.companyUrl.replace(/\/+$/, "")}/#organization`,
        name: settings.companyName,
        url: settings.companyUrl,
      },
      {
        "@type": "Organization",
        name: settings.employerName,
        url: settings.employerUrl,
      },
    ],
    founder: {
      "@type": "Organization",
      "@id": `${settings.companyUrl.replace(/\/+$/, "")}/#organization`,
      name: settings.companyName,
      url: settings.companyUrl,
      foundingDate: "2026",
    },
    alumniOf: education.map((ed) => ({
      "@type": "EducationalOrganization",
      name: ed.institution,
    })),
    knowsAbout: [
      "Full-Stack Web Engineering",
      "Next.js",
      "TypeScript",
      "AI Agents & Workflow Automation",
      "Google Workspace Add-ons",
      "Cloud Infrastructure",
      "SaaS Product Architecture",
    ],
    sameAs: profiles.filter((p) => p.visible && p.url).map((p) => p.url),
  };
}

export function buildOrganizationSchema(store: PortfolioStore) {
  const { settings } = store;
  return {
    "@type": "Organization",
    "@id": `${settings.companyUrl.replace(/\/+$/, "")}/#organization`,
    name: settings.companyName,
    url: settings.companyUrl,
    foundingDate: "2026",
    founder: {
      "@id": `${SITE_URL}/#person`,
    },
    description:
      "Software engineering, AI business automation, cloud infrastructure, Google Workspace add-ons, and digital products studio founded by Ahmed Touqeer Raan.",
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildHomepageGraph(store: PortfolioStore) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: `${store.settings.fullName} — Architecture of an Engineer`,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: `${store.settings.fullName} — Founder & CEO of ${store.settings.companyName} | Software Engineer`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: `${SITE_URL}/images/portrait/portrait-wide.webp`,
      },
      buildPersonSchema(store),
      buildOrganizationSchema(store),
    ],
  };
}

export function buildProfilePageGraph(store: PortfolioStore) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#profilepage`,
        url: `${SITE_URL}/about`,
        name: `About ${store.settings.fullName}`,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      buildPersonSchema(store),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };
}

export function buildProductSchema(product: DigitalProduct, store: PortfolioStore) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: product.title,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: product.description,
        url: `${SITE_URL}/products/${product.slug}`,
        image: `${SITE_URL}${product.showcaseImage}`,
        creator: { "@id": `${SITE_URL}/#person` },
        publisher: buildOrganizationSchema(store),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: product.title, path: `/products/${product.slug}` },
      ]),
    ],
  };
}

export function buildProjectSchema(project: ProjectItem) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        headline: project.subtitle,
        description: project.summary,
        dateCreated: project.year,
        url: `${SITE_URL}/work/${project.slug}`,
        image: `${SITE_URL}${project.coverImage}`,
        creator: { "@id": `${SITE_URL}/#person` },
        keywords: project.stack.join(", "),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.title, path: `/work/${project.slug}` },
      ]),
    ],
  };
}

export function buildArticleSchema(article: BlogArticle, store: PortfolioStore) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        url: `${SITE_URL}/writing/${article.slug}`,
        author: buildPersonSchema(store),
        keywords: article.tags.join(", "),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Writing", path: "/writing" },
        { name: article.title, path: `/writing/${article.slug}` },
      ]),
    ],
  };
}
