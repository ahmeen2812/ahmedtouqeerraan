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
  title: "Technical Expertise",
  description:
    "Full-stack web engineering, AI agents & automation, Google Workspace add-ons, cloud infrastructure, and performance marketing capabilities.",
  alternates: { canonical: "/expertise" },
};

const CAPABILITY_DOMAINS = [
  {
    code: "01",
    title: "Full-Stack Web & SaaS Systems",
    categoryHref: "/work?category=web-development",
    summary:
      "End-to-end architecture from server-rendered Next.js interfaces and WebGL showcases down to relational schemas and billing pipelines.",
    stack: ["Next.js App Router", "React 19", "TypeScript", "GSAP ScrollTrigger", "Three.js", "Stripe"],
  },
  {
    code: "02",
    title: "AI Agents & Business Automation",
    categoryHref: "/work?category=ai-business-automation",
    summary:
      "Production LLM workflows, RAG assistants, document extraction pipelines, CRM sync, and WhatsApp/Email automation with human-in-the-loop gates.",
    stack: ["OpenAI & Gemini", "LangGraph", "Python FastAPI", "PostgreSQL / pgvector", "Webhooks"],
  },
  {
    code: "03",
    title: "Google Workspace Add-ons",
    categoryHref: "/work?category=google-addons-development",
    summary:
      "Native sidebars and workflow extensions inside Gmail, Google Docs, Sheets, Slides, Drive, and Calendar engineered since 2022.",
    stack: ["Google Apps Script", "CardService", "HTMLService", "Workspace REST APIs", "AI Sidebars"],
  },
  {
    code: "04",
    title: "Cloud Infrastructure & Databases",
    categoryHref: "/work?category=cloud-technology-solutions",
    summary:
      "Multi-tenant PostgreSQL & MongoDB design, GCP/Kubernetes control planes, Terraform IaC, distributed tracing, and zero-trust IAM.",
    stack: ["PostgreSQL", "Supabase", "MongoDB", "Docker", "Kubernetes", "Terraform"],
  },
  {
    code: "05",
    title: "Performance Marketing & Conversion Systems",
    categoryHref: "/work?category=google-ads",
    summary:
      "High-intent Google Search and Meta acquisition funnels engineered alongside conversion-focused landing pages and tracking.",
    stack: ["Google Ads", "Meta Ads Manager", "Conversion Tracking", "Landing Funnels"],
  },
];

export default async function ExpertisePage() {
  const store = await readStore();

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd
        data={buildWebPageSchema(store, {
          path: "/expertise",
          name: "Technical Expertise",
          description:
            "Full-stack web engineering, AI agents & automation, Google Workspace add-ons, cloud infrastructure, and performance marketing capabilities.",
        })}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            CAPABILITIES &amp; STACK
          </span>
          <h1 className={styles.pageTitle}>Technical Expertise</h1>
          <p className={styles.pageLead}>
            Connected engineering across frontend choreography, backend APIs, databases, Google
            Workspace extensions, and AI automation.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.hairlineTable}>
            {CAPABILITY_DOMAINS.map((domain) => (
              <div key={domain.code} className={styles.hairlineRow}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  DOMAIN {domain.code}
                </span>
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 30,
                      fontWeight: 400,
                      margin: "0 0 10px",
                    }}
                  >
                    {domain.title}
                  </h2>
                  <p style={{ color: "var(--graphite)", margin: "0 0 16px", maxWidth: "60ch" }}>
                    {domain.summary}
                  </p>
                  <div className={styles.chipRow}>
                    {domain.stack.map((tech) => (
                      <span key={tech} className={styles.chip}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={domain.categoryHref}
                  className="arch-link"
                  style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" }}
                >
                  <span>Inspect Work</span>
                  <ArrowRight size={14} className="arrow-glyph" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
