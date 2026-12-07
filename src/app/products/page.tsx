import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildCollectionPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Digital Products",
  description:
    "Six proprietary digital products architected by Ahmed Touqeer Raan and Brivya Solutions: VaultPulse, ProofGrid, FieldFlow, SignalDock, RelayDesk, and VoiceBook AI.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const store = await readStore();
  const products = store.products.filter((p) => p.status === "published");

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd
        data={buildCollectionPageSchema(store, {
          path: "/products",
          name: "Digital Products",
          description:
            "Six proprietary digital products architected by Ahmed Touqeer Raan and Brivya Solutions.",
          items: products.map((p) => ({
            name: p.title,
            path: `/products/${p.slug}`,
          })),
        })}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            PRODUCTS I HAVE BUILT · 01 — 06
          </span>
          <h1 className={styles.pageTitle}>Proprietary Software Products</h1>
          <p className={styles.pageLead}>
            Six focused SaaS systems built to eliminate real operational bottlenecks across FinOps,
            SOC 2 compliance, field trades, product intelligence, client portals, and voice AI.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container" style={{ display: "flex", flexDirection: "column", gap: 64 }}>
          {products.map((product) => (
            <article
              key={product.id}
              style={{
                paddingBottom: 56,
                borderBottom: "1px solid var(--hairline-light)",
              }}
            >
              <div className={styles.twoCol}>
                <div>
                  <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                    {product.index} · {product.eyebrow}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(32px, 3.6vw, 48px)",
                      fontWeight: 400,
                      margin: "10px 0 12px",
                    }}
                  >
                    {product.title}
                  </h2>
                  <p style={{ color: "var(--graphite)", margin: "0 0 18px", fontSize: 16 }}>
                    {product.description}
                  </p>
                  <p className="mono-label" style={{ marginBottom: 20 }}>
                    {product.pricing}
                  </p>
                  <ul style={{ margin: "0 0 28px", paddingLeft: 18, color: "var(--graphite)" }}>
                    {product.capabilities.slice(0, 3).map((cap, i) => (
                      <li key={i} style={{ marginBottom: 6 }}>
                        {cap}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
                    <Link href={`/products/${product.slug}`} className={styles.solidBtn}>
                      <span>Read Product Story &amp; 7 Screens</span>
                      <ArrowRight size={15} />
                    </Link>
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="arch-link"
                    >
                      <span>Brivya Products</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>

                <Link href={`/products/${product.slug}`} className={styles.projectThumb}>
                  <Image
                    src={product.showcaseImage}
                    alt={`${product.title} studio showcase`}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className={styles.projectThumbImg}
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
