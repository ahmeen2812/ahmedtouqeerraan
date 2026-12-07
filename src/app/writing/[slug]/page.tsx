import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildArticleSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const article = store.articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const article = store.articles.find(
    (a) => a.slug === slug && a.status === "published"
  );
  if (!article) notFound();

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd data={buildArticleSchema(article, store)} />

      <article>
        <section className={styles.pageHeader}>
          <div className="container" style={{ maxWidth: 920 }}>
            <Link href="/writing" className="arch-link mono-label">
              <ArrowLeft size={14} />
              <span>All Technical Writing</span>
            </Link>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
                marginTop: 24,
                color: "var(--muted-steel)",
              }}
            >
              <span className="mono-label">{article.publishedAt}</span>
              <span className="mono-label">·</span>
              <span className="mono-label">{article.readTime}</span>
              <span className="mono-label">·</span>
              <span className="mono-label">By {store.settings.fullName}</span>
            </div>

            <h1 className={styles.pageTitle}>{article.title}</h1>
            <p className={styles.pageLead}>{article.subtitle}</p>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className="container" style={{ maxWidth: 920 }}>
            {article.coverImage && (
              <div
                style={{
                  position: "relative",
                  aspectRatio: "16 / 9",
                  border: "1px solid var(--hairline-light)",
                  marginBottom: 48,
                  overflow: "hidden",
                }}
              >
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 900px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              {article.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(24px, 2.6vw, 34px)",
                      fontWeight: 400,
                      margin: "0 0 14px",
                    }}
                  >
                    {sec.heading}
                  </h2>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                      color: "var(--graphite)",
                      fontSize: 17,
                      lineHeight: 1.75,
                    }}
                  >
                    {sec.body.map((para, pIdx) => (
                      <p key={pIdx} style={{ margin: 0 }}>
                        {para}
                      </p>
                    ))}
                  </div>
                  {sec.codeSnippet && sec.codeSnippet.code && (
                    <div>
                      <p
                        className="mono-label"
                        style={{ color: "var(--muted-steel)", margin: "20px 0 6px" }}
                      >
                        {sec.codeSnippet.caption} ({sec.codeSnippet.language})
                      </p>
                      <pre className={styles.codeBlock}>
                        <code>{sec.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
