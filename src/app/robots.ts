import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const allow = process.env.ALLOW_SEARCH_INDEXING !== "false";

  if (!allow) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  const disallowPrivate = ["/portal/", "/api/"];
  const allowPaths = ["/", "/llms.txt", "/llms-full.txt"];

  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/images/"],
        disallow: disallowPrivate,
      },
      {
        userAgent: "Google-Extended",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Bingbot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "ChatGPT-User",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "GPTBot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "PerplexityBot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Perplexity-User",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "ClaudeBot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Claude-SearchBot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Claude-User",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "anthropic-ai",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Applebot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Applebot-Extended",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "CCBot",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "Meta-ExternalAgent",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
      {
        userAgent: "*",
        allow: allowPaths,
        disallow: disallowPrivate,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
