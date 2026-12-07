import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/storage";
import { buildCollectionPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import { WorkArchiveClient } from "@/components/work/WorkArchiveClient";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work Archive",
  description:
    "Complete software engineering, AI automation, cloud infrastructure, Google Workspace add-ons, and growth marketing archive by Ahmed Touqeer Raan.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const store = await readStore();
  const params = await searchParams;
  const publishedProjects = store.projects.filter((p) => p.status !== "draft");

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd
        data={buildCollectionPageSchema(store, {
          path: "/work",
          name: "Work Archive",
          description:
            "Complete software engineering, AI automation, cloud infrastructure, Google Workspace add-ons, and growth marketing archive by Ahmed Touqeer Raan.",
          items: publishedProjects.map((p) => ({
            name: p.title,
            path: `/work/${p.slug}`,
          })),
        })}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            COMPLETE ARCHIVE · ENGINEERING &amp; GROWTH
          </span>
          <h1 className={styles.pageTitle}>Selected Work &amp; Systems</h1>
          <p className={styles.pageLead}>
            Every custom web platform, autonomous AI agent, cloud infrastructure console, Google
            Workspace add-on, and acquisition campaign documented with real interface captures.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <WorkArchiveClient
            projects={store.projects}
            initialCategory={params.category || "all"}
          />
        </div>
      </section>
    </PageShell>
  );
}
