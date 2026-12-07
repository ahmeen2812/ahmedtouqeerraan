import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildProjectSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import { ProjectGalleryViewer } from "@/components/work/ProjectGalleryViewer";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const project = store.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.categoryLabel}`,
      description: project.summary,
      images: [project.coverImage],
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const project = store.projects.find((p) => p.slug === slug && p.status !== "draft");
  if (!project) notFound();

  const related = store.projects
    .filter((p) => p.slug !== project.slug && p.categoryId === project.categoryId && p.status === "published")
    .slice(0, 2);

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd data={buildProjectSchema(project)} />

      <section className={styles.pageHeader}>
        <div className="container">
          <Link href="/work" className="arch-link mono-label" style={{ marginBottom: 20 }}>
            <ArrowLeft size={14} />
            <span>Back to Work Archive</span>
          </Link>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 12,
              marginTop: 20,
            }}
          >
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              {project.categoryLabel} · {project.year}
            </span>
            <span className={styles.chip}>{project.clientOrContext}</span>
          </div>

          <h1 className={styles.pageTitle}>{project.title}</h1>
          <p className={styles.pageLead}>{project.subtitle}</p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <ProjectGalleryViewer title={project.title} items={project.gallery} />

          <div className={styles.twoCol} style={{ marginTop: 56 }}>
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 32,
                  fontWeight: 400,
                  margin: "0 0 16px",
                }}
              >
                Overview &amp; Problem
              </h2>
              <p style={{ color: "var(--graphite)", margin: "0 0 24px" }}>
                {project.summary}
              </p>
              <h3 className="mono-label" style={{ color: "var(--muted-steel)" }}>
                CHALLENGE
              </h3>
              <p style={{ color: "var(--graphite)", margin: "8px 0 24px" }}>
                {project.problem}
              </p>
              <h3 className="mono-label" style={{ color: "var(--muted-steel)" }}>
                ENGINEERING SOLUTION
              </h3>
              <p style={{ color: "var(--graphite)", margin: "8px 0 0" }}>
                {project.solution}
              </p>
            </div>

            <div>
              <div className={styles.hairlineTable}>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Role</span>
                  <span>{project.role}</span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Context</span>
                  <span>{project.clientOrContext}</span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Architecture</span>
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {project.architectureNotes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Stack</span>
                  <div className={styles.chipRow}>
                    {project.stack.map((tech) => (
                      <span key={tech} className={styles.chip}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.liveUrl && (
                <div style={{ marginTop: 28 }}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.solidBtn}
                  >
                    <span>Visit Live Destination</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: 72, paddingTop: 40, borderTop: "1px solid var(--hairline-light)" }}>
              <p className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 24 }}>
                RELATED IN {project.categoryLabel}
              </p>
              <div className={styles.editorialGrid}>
                {related.map((r) => (
                  <Link key={r.id} href={`/work/${r.slug}`} className={styles.projectEntry}>
                    <span className="mono-label">{r.year}</span>
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: 28,
                        fontWeight: 400,
                        margin: 0,
                      }}
                    >
                      {r.title}
                    </h3>
                    <p style={{ margin: 0, color: "var(--graphite)", fontSize: 14 }}>
                      {r.summary}
                    </p>
                    <span className="arch-link" style={{ alignSelf: "flex-start", fontSize: 13 }}>
                      <span>Inspect Build</span>
                      <ArrowRight size={14} className="arrow-glyph" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
