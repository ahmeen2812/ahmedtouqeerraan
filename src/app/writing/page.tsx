import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildCollectionPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Technical Writing",
  description:
    "First-hand engineering articles by Ahmed Touqeer Raan covering full-stack SaaS architecture, Google Workspace add-ons, and AI automation systems.",
  alternates: { canonical: "/writing" },
};

export default async function WritingPage() {
  const store = await readStore();
  const articles = store.articles.filter((a) => a.status === "published");

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd
        data={buildCollectionPageSchema(store, {
          path: "/writing",
          name: "Technical Writing",
          description:
            "First-hand engineering articles by Ahmed Touqeer Raan covering full-stack SaaS architecture, Google Workspace add-ons, and AI automation systems.",
          items: articles.map((a) => ({
            name: a.title,
            path: `/writing/${a.slug}`,
          })),
        })}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            TECHNICAL WRITING &amp; ENGINEERING NOTES
          </span>
          <h1 className={styles.pageTitle}>Writing</h1>
          <p className={styles.pageLead}>
            Architectural essays and engineering patterns drawn directly from production builds at
            Addins Expert and Brivya Solutions.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.hairlineTable}>
            {articles.map((article, idx) => (
              <article key={article.id} className={styles.hairlineRow}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {String(idx + 1).padStart(2, "0")} · {article.publishedAt}
                  <br />
                  {article.readTime}
                </span>
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(26px, 2.8vw, 36px)",
                      fontWeight: 400,
                      margin: "0 0 10px",
                    }}
                  >
                    <Link href={`/writing/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p style={{ color: "var(--graphite)", margin: "0 0 14px", maxWidth: "60ch" }}>
                    {article.excerpt}
                  </p>
                  <div className={styles.chipRow}>
                    {article.tags.map((t) => (
                      <span key={t} className={styles.chip}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={`/writing/${article.slug}`}
                  className="arch-link"
                  style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" }}
                >
                  <span>Read Article</span>
                  <ArrowRight size={14} className="arrow-glyph" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
