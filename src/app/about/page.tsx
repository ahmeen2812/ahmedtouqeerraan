import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildProfilePageGraph } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description:
    "Biography of Ahmed Touqeer Raan — Full-Stack Developer at Addins Expert since 2022 and Founder & CEO of Brivya Solutions.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const store = await readStore();
  const { settings, education, timeline } = store;

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd data={buildProfilePageGraph(store)} />

      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            BIOGRAPHY &amp; PROFILE · {settings.location}
          </span>
          <h1 className={styles.pageTitle}>{settings.fullName}</h1>
          <p className={styles.pageLead}>{settings.bioShort}</p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4 / 5",
                  backgroundColor: "var(--stone)",
                  border: "1px solid var(--hairline-light)",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={settings.portraitLight}
                  alt={`${settings.fullName} studio portrait`}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 42vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 12,
                }}
              >
                <span className="mono-label">{settings.fullName}</span>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  1920 · PORTRAIT
                </span>
              </div>
            </div>

            <div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(28px, 3vw, 40px)",
                  fontWeight: 400,
                  margin: "0 0 20px",
                }}
              >
                Engineering first. Company leadership grounded in production systems.
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, color: "var(--graphite)" }}>
                {settings.bioLong.map((p, idx) => (
                  <p key={idx} style={{ margin: 0 }}>
                    {p}
                  </p>
                ))}
              </div>

              <div className={styles.hairlineTable} style={{ marginTop: 32 }}>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Location</span>
                  <span>{settings.location}</span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Founded</span>
                  <span>
                    <a
                      href={settings.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="arch-link"
                    >
                      {settings.companyName} (2026)
                    </a>
                  </span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Full-Stack Role</span>
                  <span>
                    <a
                      href={settings.employerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="arch-link"
                    >
                      {settings.employerName} (2022–Present)
                    </a>
                  </span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Education</span>
                  <span>
                    {education.map((e) => `${e.degree} (${e.institution}, ${e.period})`).join(" · ")}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 20 }}>
                <Link href="/experience" className={styles.solidBtn}>
                  <span>Career Timeline ({timeline.length})</span>
                  <ArrowRight size={15} />
                </Link>
                <Link href="/resume" className="arch-link" style={{ alignSelf: "center" }}>
                  <span>Printable Résumé</span>
                  <ArrowRight size={14} className="arrow-glyph" />
                </Link>
                <a
                  href={settings.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="arch-link"
                  style={{ alignSelf: "center" }}
                >
                  <span>Brivya Solutions</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
