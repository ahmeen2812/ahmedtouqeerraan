import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildOrganizationSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Brivya Solutions — Founder & CEO",
  description:
    "How Ahmed Touqeer Raan founded Brivya Solutions in 2026 to unify full-stack software, proprietary SaaS products, AI automation, and growth engineering.",
  alternates: { canonical: "/company/brivya-solutions" },
};

export default async function BrivyaCompanyPage() {
  const store = await readStore();
  const { settings, products } = store;

  return (
    <PageShell store={store} surface="dark">
      <JsonLd data={{ "@context": "https://schema.org", ...buildOrganizationSchema(store) }} />

      <section className={styles.pageHeaderDark}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            FOUNDER &amp; COMPANY RELATIONSHIP · ESTABLISHED 2026
          </span>
          <h1 className={styles.pageTitle}>{settings.companyName}</h1>
          <p className={styles.pageLeadDark}>
            Founded in 2026 by {settings.fullName} (Founder &amp; CEO), Brivya Solutions builds
            custom software platforms, six proprietary SaaS products, AI business automation,
            Google Workspace add-ons, and measurable performance marketing systems.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 18, flexWrap: "wrap" }}>
            <a
              href={settings.companyUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.solidBtnLight}
            >
              <span>Visit Official Company Site</span>
              <ArrowUpRight size={15} />
            </a>
            <Link href="/products" className="arch-link" style={{ alignSelf: "center" }}>
              <span>Explore 06 Digital Products</span>
              <ArrowRight size={14} className="arrow-glyph" />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 34,
                  fontWeight: 400,
                  margin: "0 0 16px",
                }}
              >
                Connected Thinking: Engineering Meets Distribution
              </h2>
              <p style={{ color: "var(--stone)", margin: "0 0 18px" }}>
                Most agencies split software builders from growth teams. Brivya Solutions was
                structured around connected thinking—building reliable web platforms, AI agents, and
                cloud backends alongside conversion-tracked Google Ads and Meta Ads acquisition.
              </p>
              <p style={{ color: "var(--stone)", margin: 0 }}>
                Alongside client systems, Brivya builds proprietary vertical SaaS tools—VaultPulse,
                ProofGrid, FieldFlow, SignalDock, RelayDesk, and VoiceBook AI—turning recurring
                operational bottlenecks into focused software products.
              </p>
            </div>

            <div className={styles.hairlineTableDark}>
              <div className={styles.hairlineRowDark}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  Founder &amp; CEO
                </span>
                <span>{settings.fullName}</span>
              </div>
              <div className={styles.hairlineRowDark}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  Founded
                </span>
                <span>2026</span>
              </div>
              <div className={styles.hairlineRowDark}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  Website
                </span>
                <a href={settings.companyUrl} target="_blank" rel="noreferrer" className="arch-link">
                  {settings.companyUrl}
                </a>
              </div>
              <div className={styles.hairlineRowDark}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  Leadership Profile
                </span>
                <a
                  href="https://www.brivyasols.live/leadership/ahmed-touqeer-raan"
                  target="_blank"
                  rel="noreferrer"
                  className="arch-link"
                >
                  brivyasols.live/leadership/ahmed-touqeer-raan
                </a>
              </div>
              <div className={styles.hairlineRowDark}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  Product Suite
                </span>
                <span>{products.map((p) => p.title).join(" · ")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
