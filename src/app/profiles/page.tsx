import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildProfilePageGraph } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Official Profiles",
  description:
    "Verified official social and engineering profiles for Ahmed Touqeer Raan across LinkedIn, GitHub, X, Instagram, Facebook, and TikTok.",
  alternates: { canonical: "/profiles" },
};

export default async function ProfilesPage() {
  const store = await readStore();
  const visible = store.profiles.filter((p) => p.visible);

  return (
    <PageShell store={store} surface="dark">
      <JsonLd data={buildProfilePageGraph(store, "/profiles", "Official Profiles")} />
      <section className={styles.pageHeaderDark}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            CROSS-PLATFORM IDENTITY
          </span>
          <h1 className={styles.pageTitle}>Official Profiles</h1>
          <p className={styles.pageLeadDark}>
            Direct verified destinations connecting {store.settings.fullName} across GitHub,
            LinkedIn, X, Instagram, Facebook, and TikTok.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.hairlineTableDark}>
            {visible.map((prof, idx) => (
              <a
                key={prof.id}
                href={prof.url}
                target="_blank"
                rel="noreferrer me"
                className={styles.hairlineRowDark}
              >
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {String(idx + 1).padStart(2, "0")} · {prof.handle}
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
                    {prof.platform}
                  </h2>
                  <p style={{ margin: 0, color: "var(--stone)", fontSize: 15 }}>
                    {prof.description}
                  </p>
                </div>
                <span className="mono-label" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span>Open</span>
                  <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
