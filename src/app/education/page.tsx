import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildWebPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic qualifications of Ahmed Touqeer Raan — ICS at Superior College Kot Momin (2022–2024) and ADP IT at Riphah International University (2024–2026).",
  alternates: { canonical: "/education" },
};

export default async function EducationPage() {
  const store = await readStore();

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd
        data={buildWebPageSchema(store, {
          path: "/education",
          name: "Education",
          description:
            "Academic qualifications of Ahmed Touqeer Raan — ICS at Superior College Kot Momin (2022–2024) and ADP IT at Riphah International University (2024–2026).",
        })}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            VERIFIED QUALIFICATIONS
          </span>
          <h1 className={styles.pageTitle}>Education</h1>
          <p className={styles.pageLead}>
            Formal computer science and information technology studies completed in parallel with
            production full-stack engineering.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.hairlineTable}>
            {store.education.map((ed) => (
              <div key={ed.id} className={styles.hairlineRow}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {ed.period}
                </span>
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 30,
                      fontWeight: 400,
                      margin: "0 0 6px",
                    }}
                  >
                    {ed.degree}
                  </h2>
                  <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
                    {ed.institution} · {ed.location}
                  </p>
                  <p style={{ margin: 0, color: "var(--graphite)" }}>{ed.focus}</p>
                </div>
                <span className={styles.chip}>{ed.status}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40 }}>
            <Link href="/about" className={styles.solidBtn}>
              <span>Back to Biography</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
