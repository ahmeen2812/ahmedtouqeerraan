import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildProductSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import { ProductScreenExplorer } from "@/components/products/ProductScreenExplorer";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const product = store.products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.title} — ${product.eyebrow}`,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.title} — Built by Ahmed Touqeer Raan`,
      description: product.description,
      images: [product.showcaseImage],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const product = store.products.find((p) => p.slug === slug && p.status === "published");
  if (!product) notFound();

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd data={buildProductSchema(product, store)} />

      <section className={styles.pageHeader}>
        <div className="container">
          <Link href="/products" className="arch-link mono-label">
            <ArrowLeft size={14} />
            <span>Back to All Products</span>
          </Link>

          <div style={{ marginTop: 22 }}>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              PRODUCT {product.index} · {product.eyebrow}
            </span>
            <h1 className={styles.pageTitle}>{product.title}</h1>
            <p className={styles.pageLead}>{product.description}</p>
          </div>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <ProductScreenExplorer
            title={product.title}
            showcaseImage={product.showcaseImage}
            screens={product.screens}
          />

          <div className={styles.twoCol} style={{ marginTop: 56 }}>
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 32,
                  fontWeight: 400,
                  margin: "0 0 14px",
                }}
              >
                Market Problem Solved
              </h2>
              <p style={{ color: "var(--graphite)", margin: "0 0 28px" }}>
                {product.painPoint}
              </p>

              <h3 className="mono-label" style={{ color: "var(--muted-steel)" }}>
                CORE CAPABILITIES
              </h3>
              <ul style={{ margin: "12px 0 0", paddingLeft: 18, color: "var(--graphite)" }}>
                {product.capabilities.map((cap, idx) => (
                  <li key={idx} style={{ marginBottom: 10 }}>
                    {cap}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className={styles.hairlineTable}>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Target Buyer</span>
                  <span>{product.targetBuyer}</span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Pricing Model</span>
                  <span>{product.pricing}</span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Design System</span>
                  <span>{product.visualArchitecture}</span>
                </div>
                <div className={styles.hairlineRow}>
                  <span className="mono-label">Tech Stack</span>
                  <div className={styles.chipRow}>
                    {product.techStack.map((t) => (
                      <span key={t} className={styles.chip}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 28, display: "flex", gap: 18, flexWrap: "wrap" }}>
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.solidBtn}
                >
                  <span>View on Brivya Products</span>
                  <ArrowUpRight size={15} />
                </a>
                <Link href="/contact" className="arch-link" style={{ alignSelf: "center" }}>
                  <span>Inquire About {product.title}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
