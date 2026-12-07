import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/storage";
import { buildProfilePageGraph } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import { PrintResumeButton } from "@/components/chrome/PrintResumeButton";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Executive Résumé",
  description:
    "Executive Founder & Full-Stack Software Engineer curriculum vitae for Ahmed Touqeer Raan — Addins Expert (2022–Present) & Brivya Solutions (Founder & CEO).",
  alternates: { canonical: "/resume" },
};

const CORE_COMPETENCIES = {
  executive: [
    "Venture Founding & Product Strategy",
    "SaaS Architecture & Go-to-Market",
    "Client Systems & Technical Scoping",
    "Connected Engineering & Growth Ops",
    "Cross-Functional Delivery Leadership",
  ],
  technical: [
    "Next.js App Router · React 19 · TypeScript",
    "Node.js · Python (FastAPI) · REST & Webhooks",
    "PostgreSQL · Supabase (pgvector) · MongoDB",
    "Google Apps Script & Workspace Add-ons",
    "AI Agents · LangGraph · OpenAI / Gemini APIs",
    "GSAP ScrollTrigger · Three.js / WebGL · Cloud",
  ],
};

const HOW_I_WORK = [
  {
    step: "01 · Problem-First Architecture",
    detail:
      "Every build starts with the real operational bottleneck—mapping data flow, failure states, and operator ergonomics before selecting UI components.",
  },
  {
    step: "02 · Typed End-to-End Contracts",
    detail:
      "Strict TypeScript boundaries between database schemas, server mutations, API integrations, and frontend state ensure predictable scaling and zero silent failures.",
  },
  {
    step: "03 · Guardrailed AI & Automation",
    detail:
      "LLM outputs are validated against strict schemas, grounded with citations or database lookups, and gated with human review before external side effects.",
  },
  {
    step: "04 · Performance & Restraint",
    detail:
      "Production delivery includes image optimization, clean semantic HTML, JSON-LD discoverability, and zero layout shift across desktop and mobile.",
  },
];

export default async function ResumePage() {
  const store = await readStore();
  const { settings, education, products, profiles, projects } = store;
  const featuredBuilds = projects.filter((p) => p.featuredOnHome).slice(0, 6);

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd data={buildProfilePageGraph(store, "/resume", "Executive Résumé")} />
      <section className={styles.pageHeader}>
        <div
          className="container"
          style={{
            maxWidth: 1020,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ flex: "1 1 520px" }}>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              EXECUTIVE CURRICULUM VITAE · FOUNDER &amp; FULL-STACK ENGINEER
            </span>
            <h1 className={styles.pageTitle} style={{ marginBottom: 8 }}>
              {settings.fullName}
            </h1>
            <p
              style={{
                margin: "0 0 12px",
                fontSize: 18,
                fontWeight: 500,
                color: "var(--ink-black)",
              }}
            >
              {settings.headline} · {settings.subHeadline}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px 18px",
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: "var(--graphite)",
              }}
            >
              <span>{settings.location}</span>
              <span>·</span>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
              <span>·</span>
              <span>ahmedtouqeerraan.website</span>
              <span>·</span>
              <a href={settings.companyUrl} target="_blank" rel="noreferrer">
                brivyasols.live
              </a>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 14,
            }}
          >
            <div
              style={{
                position: "relative",
                width: 124,
                height: 150,
                border: "1px solid var(--ink-black)",
                backgroundColor: "var(--stone)",
                overflow: "hidden",
              }}
            >
              <Image
                src={settings.portraitLight}
                alt={`${settings.fullName} Executive Portrait`}
                fill
                sizes="140px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
            </div>
            <PrintResumeButton />
          </div>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container" style={{ maxWidth: 1020 }}>
          {/* 01. EXECUTIVE SUMMARY */}
          <div style={{ marginBottom: 40 }}>
            <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 10 }}>
              EXECUTIVE PROFILE
            </h2>
            <p
              style={{
                margin: "0 0 12px",
                fontSize: 16,
                lineHeight: 1.72,
                color: "var(--ink-black)",
              }}
            >
              {settings.bioShort}
            </p>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "var(--graphite)" }}>
              Combining 4+ years of production full-stack engineering at{" "}
              <a href={settings.employerUrl} target="_blank" rel="noreferrer" className="arch-link">
                Addins Expert
              </a>{" "}
              with executive venture leadership as Founder &amp; CEO of{" "}
              <a href={settings.companyUrl} target="_blank" rel="noreferrer" className="arch-link">
                Brivya Solutions
              </a>
              . Proven track record shipping Google Workspace AI Add-ons, multi-tenant SaaS
              products, autonomous AI agents, cloud infrastructure consoles, and conversion-tracked
              client platforms.
            </p>
          </div>

          {/* 02. CORE COMPETENCIES */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: 28,
              padding: "24px 0",
              borderTop: "1px solid var(--hairline-light)",
              borderBottom: "1px solid var(--hairline-light)",
              marginBottom: 44,
            }}
          >
            <div>
              <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 12 }}>
                EXECUTIVE &amp; PRODUCT LEADERSHIP
              </h2>
              <ul style={{ margin: 0, paddingLeft: 18, color: "var(--graphite)", lineHeight: 1.7 }}>
                {CORE_COMPETENCIES.executive.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 12 }}>
                TECHNICAL &amp; SYSTEMS ARCHITECTURE
              </h2>
              <ul style={{ margin: 0, paddingLeft: 18, color: "var(--graphite)", lineHeight: 1.7 }}>
                {CORE_COMPETENCIES.technical.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 03. PROFESSIONAL EXPERIENCE */}
          <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 12 }}>
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className={styles.hairlineTable} style={{ marginBottom: 44 }}>
            <div className={styles.hairlineRow}>
              <span className="mono-label">2026 – PRESENT</span>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 20, fontFamily: "var(--font-serif)" }}>
                  Founder &amp; Chief Executive Officer —{" "}
                  <a href={settings.companyUrl} target="_blank" rel="noreferrer" className="arch-link">
                    Brivya Solutions
                  </a>
                </h3>
                <p style={{ margin: "0 0 10px", fontSize: 14, color: "var(--graphite)" }}>
                  Founded a connected technology &amp; product studio unifying full-stack engineering,
                  AI automation, Google Workspace add-ons, cloud backends, and performance growth.
                </p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: "var(--graphite)" }}>
                  <li>
                    Architected and launched 6 proprietary vertical SaaS products: VaultPulse,
                    ProofGrid, FieldFlow, SignalDock, RelayDesk, and VoiceBook AI.
                  </li>
                  <li>
                    Directed full-stack web and AI automation delivery across client portals,
                    healthcare, real estate, logistics, and e-commerce platforms.
                  </li>
                  <li>
                    Integrated engineering builds directly with Google Ads and Meta Ads acquisition
                    funnels for measurable lead and revenue attribution.
                  </li>
                </ul>
              </div>
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                Sargodha · Global
              </span>
            </div>

            <div className={styles.hairlineRow}>
              <span className="mono-label">2022 – PRESENT</span>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 20, fontFamily: "var(--font-serif)" }}>
                  Full-Stack Developer —{" "}
                  <a href={settings.employerUrl} target="_blank" rel="noreferrer" className="arch-link">
                    Addins Expert
                  </a>
                </h3>
                <p style={{ margin: "0 0 10px", fontSize: 14, color: "var(--graphite)" }}>
                  Engineering production Google Workspace Add-ons and full-stack web extensions across
                  Gmail, Google Docs, Sheets, Slides, Drive, and Calendar.
                </p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: "var(--graphite)" }}>
                  <li>
                    Shipped 30+ Workspace Add-on capabilities including AI Client Requirement
                    Interpreter Pro, AI Data Scientist for Sheets, Automated Invoice Systems, and
                    WhatsApp/Gmail Outreach Automators.
                  </li>
                  <li>
                    Solved Google Apps Script execution limits and payload constraints by offloading
                    heavy AI &amp; data pipelines to Node.js and Python backends.
                  </li>
                  <li>
                    Built human-in-the-loop draft &amp; risk-scoring sidebars using OpenAI and
                    Gemini APIs with structured JSON validation.
                  </li>
                </ul>
              </div>
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                Remote · Full-Time
              </span>
            </div>

            <div className={styles.hairlineRow}>
              <span className="mono-label">2020 – 2022</span>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 20, fontFamily: "var(--font-serif)" }}>
                  Software Engineering Foundations &amp; Independent Builds
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--graphite)" }}>
                  Self-directed systems engineering across JavaScript, TypeScript, React, REST APIs,
                  and relational database modeling prior to joining Addins Expert in 2022.
                </p>
              </div>
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                Pakistan
              </span>
            </div>
          </div>

          {/* 04. HOW I WORK (ENGINEERING METHODOLOGY) */}
          <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 14 }}>
            HOW I WORK · ENGINEERING METHODOLOGY
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 18,
              marginBottom: 44,
            }}
          >
            {HOW_I_WORK.map((item) => (
              <div
                key={item.step}
                style={{
                  padding: 18,
                  border: "1px solid var(--hairline-light)",
                  backgroundColor: "var(--stone)",
                }}
              >
                <p className="mono-label" style={{ margin: "0 0 8px" }}>
                  {item.step}
                </p>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--graphite)" }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 05. PROPRIETARY DIGITAL PRODUCTS */}
          <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 12 }}>
            PROPRIETARY SOFTWARE PRODUCTS
          </h2>
          <div className={styles.hairlineTable} style={{ marginBottom: 44 }}>
            {products.map((prod) => (
              <div key={prod.id} className={styles.hairlineRow}>
                <span className="mono-label">
                  {prod.index} · {prod.eyebrow}
                </span>
                <div>
                  <strong style={{ fontSize: 17 }}>{prod.title}</strong> — {prod.description}
                  <div style={{ marginTop: 4, fontSize: 13, color: "var(--graphite)" }}>
                    Stack: {prod.techStack.join(" · ")}
                  </div>
                </div>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {prod.pricing}
                </span>
              </div>
            ))}
          </div>

          {/* 06. SELECTED FLAGSHIP SYSTEMS */}
          <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 12 }}>
            SELECTED SYSTEMS &amp; CLIENT BUILDS
          </h2>
          <div className={styles.hairlineTable} style={{ marginBottom: 44 }}>
            {featuredBuilds.map((proj) => (
              <div key={proj.id} className={styles.hairlineRow}>
                <span className="mono-label">{proj.year}</span>
                <div>
                  <Link href={`/work/${proj.slug}`} style={{ fontWeight: 600, fontSize: 16 }}>
                    {proj.title}
                  </Link>{" "}
                  — <span style={{ color: "var(--graphite)", fontSize: 14 }}>{proj.summary}</span>
                </div>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {proj.categoryLabel.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>

          {/* 07. EDUCATION */}
          <h2 className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 12 }}>
            EDUCATION
          </h2>
          <div className={styles.hairlineTable} style={{ marginBottom: 40 }}>
            {education.map((ed) => (
              <div key={ed.id} className={styles.hairlineRow}>
                <span className="mono-label">{ed.period}</span>
                <div>
                  <strong style={{ fontSize: 17 }}>{ed.degree}</strong> — {ed.institution}
                  <p style={{ margin: "4px 0 0", color: "var(--graphite)", fontSize: 14 }}>
                    {ed.focus}
                  </p>
                </div>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {ed.status}
                </span>
              </div>
            ))}
          </div>

          {/* 08. VERIFIED LINKS */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px 24px",
              paddingTop: 18,
              borderTop: "1px solid var(--hairline-light)",
              fontSize: 13,
            }}
          >
            {profiles
              .filter((p) => p.visible)
              .map((p) => (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="arch-link"
                >
                  <span>
                    {p.platform}: {p.handle}
                  </span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
