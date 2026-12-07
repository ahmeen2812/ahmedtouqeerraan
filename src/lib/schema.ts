import {
  BRIVYA_LEADERSHIP_URL,
  BRIVYA_WEBSITE_URL,
  SHARED_ORGANIZATION_ID,
  SHARED_PERSON_ID,
  SITE_URL,
} from "@/lib/site-config";
import type {
  BlogArticle,
  DigitalProduct,
  PortfolioStore,
  ProjectItem,
} from "@/types/portfolio";

export function buildPersonSchema(store: PortfolioStore) {
  const { settings, profiles, education, products } = store;
  const sameAs = Array.from(
    new Set(
      [
        ...profiles.filter((p) => p.visible && p.url).map((p) => p.url),
        settings.companyUrl || BRIVYA_WEBSITE_URL,
        BRIVYA_LEADERSHIP_URL,
        settings.employerUrl,
      ].filter(Boolean)
    )
  );

  return {
    "@type": "Person",
    "@id": SHARED_PERSON_ID,
    identifier: "ahmed-touqeer-raan",
    name: settings.fullName,
    givenName: "Ahmed",
    additionalName: "Touqeer",
    familyName: "Raan",
    alternateName: [
      "Ahmed Touqeer",
      "Ahmed Raan",
      "Touqeer Raan",
      "ahmedtouqeerr",
      "ahmedtouqeerraan",
      "ahmeen2812",
    ],
    jobTitle: "Founder, CEO & Software Engineer",
    disambiguatingDescription:
      "Ahmed Touqeer Raan is the Founder, CEO & Software Engineer at Brivya Solutions (brivyasols.live) and Full-Stack Developer at Addins Expert, specializing in Next.js, TypeScript, SaaS architecture, AI agents, and Google Workspace Add-ons.",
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
        contentUrl: `${SITE_URL}/images/portrait/portrait-square.webp`,
        width: 1200,
        height: 1200,
        caption: `${settings.fullName} — Founder, CEO & Software Engineer`,
      },
      {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/portrait/portrait-4x3.webp`,
        contentUrl: `${SITE_URL}/images/portrait/portrait-4x3.webp`,
        width: 1200,
        height: 900,
        caption: `${settings.fullName} — Studio Portrait`,
      },
      {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/portrait/portrait-wide.webp`,
        contentUrl: `${SITE_URL}/images/portrait/portrait-wide.webp`,
        width: 1600,
        height: 900,
        caption: `${settings.fullName} — Founder & CEO of ${settings.companyName}`,
      },
    ],
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "Chief Executive Officer & Full-Stack Software Architect",
        occupationalCategory: "11-1011.00",
        occupationLocation: { "@type": "Country", name: "Pakistan" },
        skills:
          "Full-Stack Development, Next.js, TypeScript, AI Agents, RAG, Business Automation, Google Workspace Add-ons, SaaS Architecture",
      },
      {
        "@type": "Occupation",
        name: "Full-Stack Software Engineer",
        occupationLocation: { "@type": "Country", name: "Pakistan" },
      },
    ],
    worksFor: [
      {
        "@id": SHARED_ORGANIZATION_ID,
      },
      {
        "@type": "Organization",
        name: settings.employerName,
        url: settings.employerUrl,
      },
    ],
    affiliation: {
      "@id": SHARED_ORGANIZATION_ID,
    },
    founder: {
      "@id": SHARED_ORGANIZATION_ID,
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
      "Full-Stack Development",
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Python FastAPI",
      "PostgreSQL & Supabase",
      "LLM & RAG Systems",
      "AI Agents & Business Automation",
      "Google Workspace Add-ons",
      "Google Apps Script",
      "Microsoft Office Add-ins",
      "Cloud Infrastructure",
      "SaaS Product Architecture",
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
    "@id": SHARED_ORGANIZATION_ID,
    name: settings.companyName,
    url: settings.companyUrl || BRIVYA_WEBSITE_URL,
    foundingDate: "2026",
    founder: {
      "@id": SHARED_PERSON_ID,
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
        name: `${store.settings.fullName} | Founder, CEO & Software Engineer`,
        alternateName: store.settings.fullName,
        description:
          "Ahmed Touqeer Raan is the Founder, CEO & Software Engineer at Brivya Solutions, building AI-powered software, SaaS products, full-stack applications and intelligent business automation systems.",
        inLanguage: "en",
        publisher: { "@id": SHARED_PERSON_ID },
      },
      {
        "@type": ["WebPage", "ProfilePage"],
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: `${store.settings.fullName} | Founder, CEO & Software Engineer`,
        description:
          "Ahmed Touqeer Raan is the Founder, CEO & Software Engineer at Brivya Solutions, building AI-powered software, SaaS products, full-stack applications and intelligent business automation systems.",
        inLanguage: "en",
        dateModified: store.updatedAt,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": SHARED_PERSON_ID },
        about: { "@id": SHARED_PERSON_ID },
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
        mainEntity: { "@id": SHARED_PERSON_ID },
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
        author: { "@id": SHARED_PERSON_ID },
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
        about: { "@id": SHARED_PERSON_ID },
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
        creator: { "@id": SHARED_PERSON_ID },
        author: { "@id": SHARED_PERSON_ID },
        publisher: { "@id": SHARED_ORGANIZATION_ID },
      },
      buildOrganizationSchema(store),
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
        creator: { "@id": SHARED_PERSON_ID },
        author: { "@id": SHARED_PERSON_ID },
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
        publisher: { "@id": SHARED_PERSON_ID },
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
