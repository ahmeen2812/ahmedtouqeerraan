import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildWebPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional engineering timeline of Ahmed Touqeer Raan — Addins Expert (2022–Present) and Founder & CEO of Brivya Solutions (2026).",
  alternates: { canonical: "/experience" },
};

export default async function ExperiencePage() {
  const store = await readStore();
  const milestones = [...store.timeline].reverse();

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd
        data={buildWebPageSchema(store, {
          path: "/experience",
          name: "Experience",
          description:
            "Professional engineering timeline of Ahmed Touqeer Raan — Addins Expert (2022–Present) and Founder & CEO of Brivya Solutions (2026).",
        })}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            CHRONOLOGY · 2020 — PRESENT
          </span>
          <h1 className={styles.pageTitle}>Experience &amp; Milestones</h1>
          <p className={styles.pageLead}>
            Six years of continuous software engineering—from foundational study to shipping
            production Google Workspace Add-ons at Addins Expert and founding Brivya Solutions.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          {milestones.map((item) => (
            <article
              key={item.id}
              style={{
                paddingBottom: 44,
                borderBottom: "1px solid var(--hairline-light)",
              }}
            >
              <div className={styles.twoCol}>
                <div>
                  <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                    {item.period} · {item.location}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(28px, 3vw, 40px)",
                      fontWeight: 400,
                      margin: "10px 0 6px",
                    }}
                  >
                    {item.title}
                  </h2>
                  <p style={{ margin: "0 0 18px", fontWeight: 500 }}>
                    {item.organizationUrl ? (
                      <a
                        href={item.organizationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="arch-link"
                      >
                        <span>{item.organization}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      item.organization
                    )}
                  </p>
                  <p style={{ color: "var(--graphite)", margin: "0 0 16px" }}>{item.summary}</p>
                  <ul style={{ margin: 0, paddingLeft: 18, color: "var(--graphite)" }}>
                    {item.highlights.map((h, i) => (
                      <li key={i} style={{ marginBottom: 6 }}>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.projectThumb}>
                  <Image
                    src={item.image}
                    alt={`${item.organization} milestone visual`}
                    fill
                    sizes="(max-width: 900px) 100vw, 48vw"
                    className={styles.projectThumbImg}
                  />
                </div>
              </div>
            </article>
          ))}

          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <Link href="/education" className={styles.solidBtn}>
              <span>View Academic Qualifications</span>
              <ArrowRight size={15} />
            </Link>
            <Link href="/work" className="arch-link" style={{ alignSelf: "center" }}>
              <span>Inspect Published Work Archive</span>
              <ArrowRight size={14} className="arrow-glyph" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
