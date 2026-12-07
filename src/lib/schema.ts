import { SITE_URL } from "@/lib/site-config";
import type {
  BlogArticle,
  DigitalProduct,
  PortfolioStore,
  ProjectItem,
} from "@/types/portfolio";

export function buildPersonSchema(store: PortfolioStore) {
  const { settings, profiles, education, products } = store;
  const sameAs = Array.from(
    new Set([
      ...profiles.filter((p) => p.visible && p.url).map((p) => p.url),
      settings.companyUrl,
      settings.employerUrl,
    ].filter(Boolean))
  );

  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: settings.fullName,
    givenName: "Ahmed Touqeer",
    familyName: "Raan",
    alternateName: ["Ahmed Touqeer", "Ahmed Raan", "Ahmed Touqeer Raan Pakistan"],
    jobTitle: "Founder & CEO at Brivya Solutions | Full-Stack Software Engineer",
    description: settings.bioShort,
    url: `${SITE_URL}/`,
    mainEntityOfPage: `${SITE_URL}/about`,
    email: `mailto:${settings.email}`,
    nationality: {
      "@type": "Country",
      name: "Pakistan",
    },
    homeLocation: {
      "@type": "Place",
      name: settings.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mozzamabad, Sargodha",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mozzamabad, Sargodha",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    image: [
      {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/portrait/portrait-square.webp`,
        caption: `${settings.fullName} — Founder & CEO of ${settings.companyName}`,
      },
      {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/portrait/portrait-4x3.webp`,
        caption: `${settings.fullName} — Studio Portrait`,
      },
      {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/portrait/portrait-wide.webp`,
        caption: `${settings.fullName} — Software Engineer`,
      },
    ],
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "Founder & Chief Executive Officer",
        occupationLocation: { "@type": "Country", name: "Pakistan" },
      },
      {
        "@type": "Occupation",
        name: "Full-Stack Software Engineer",
        occupationLocation: { "@type": "Country", name: "Pakistan" },
      },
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
      address: {
        "@type": "PostalAddress",
        addressLocality: ed.location,
        addressCountry: "PK",
      },
    })),
    hasCredential: education.map((ed) => ({
      "@type": "EducationalOccupationalCredential",
      name: ed.degree,
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: ed.institution,
      },
    })),
    knowsAbout: [
      "Full-Stack Web Engineering",
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Python FastAPI",
      "PostgreSQL & Supabase",
      "AI Agents & Workflow Automation",
      "Google Workspace Add-ons",
      "Google Apps Script",
      "Cloud Infrastructure",
      "SaaS Product Architecture",
      "Google Ads & Meta Ads Performance Marketing",
    ],
    makesOffer: products
      .filter((p) => p.status === "published")
      .map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: p.title,
          url: `${SITE_URL}/products/${p.slug}`,
          applicationCategory: "BusinessApplication",
        },
      })),
    sameAs,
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
    location: {
      "@type": "Place",
      name: settings.location,
    },
    description:
      "Software engineering, AI business automation, cloud infrastructure, Google Workspace add-ons, and proprietary SaaS products studio founded by Ahmed Touqeer Raan.",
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
  const publishedProducts = store.products.filter((p) => p.status === "published");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: `${store.settings.fullName} — Architecture of an Engineer`,
        alternateName: store.settings.fullName,
        description: store.settings.bioShort,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": ["WebPage", "ProfilePage"],
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: `${store.settings.fullName} — Founder & CEO of ${store.settings.companyName} | Software Engineer`,
        description: store.settings.bioShort,
        inLanguage: "en",
        dateModified: store.updatedAt,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/portrait/portrait-wide.webp`,
          width: 1600,
          height: 900,
        },
      },
      buildPersonSchema(store),
      buildOrganizationSchema(store),
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#products`,
        name: `Digital Products Built by ${store.settings.fullName}`,
        numberOfItems: publishedProducts.length,
        itemListElement: publishedProducts.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: p.title,
          url: `${SITE_URL}/products/${p.slug}`,
        })),
      },
    ],
  };
}

export function buildProfilePageGraph(
  store: PortfolioStore,
  path: string = "/about",
  pageTitle?: string
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}${path}#profilepage`,
        url: `${SITE_URL}${path}`,
        name: pageTitle || `About ${store.settings.fullName}`,
        inLanguage: "en",
        dateModified: store.updatedAt,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      buildPersonSchema(store),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: pageTitle || "About", path },
      ]),
    ],
  };
}

export function buildCollectionPageSchema(
  store: PortfolioStore,
  options: {
    path: string;
    name: string;
    description: string;
    items: { name: string; path: string }[];
  }
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}${options.path}#collection`,
        url: `${SITE_URL}${options.path}`,
        name: options.name,
        description: options.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: options.items.length,
          itemListElement: options.items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            url: `${SITE_URL}${item.path}`,
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: options.name, path: options.path },
      ]),
    ],
  };
}

export function buildWebPageSchema(
  store: PortfolioStore,
  options: {
    type?: "WebPage" | "ContactPage";
    path: string;
    name: string;
    description: string;
  }
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": options.type || "WebPage",
        "@id": `${SITE_URL}${options.path}#webpage`,
        url: `${SITE_URL}${options.path}`,
        name: options.name,
        description: options.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: options.name, path: options.path },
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
        author: { "@id": `${SITE_URL}/#person` },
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
        author: { "@id": `${SITE_URL}/#person` },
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
        mainEntityOfPage: `${SITE_URL}/writing/${article.slug}`,
        image: `${SITE_URL}${article.coverImage || "/images/portrait/portrait-wide.webp"}`,
        author: buildPersonSchema(store),
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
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
