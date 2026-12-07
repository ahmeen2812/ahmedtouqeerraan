"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryId, ProjectItem } from "@/types/portfolio";
import { CATEGORY_DEFINITIONS } from "@/lib/site-config";
import styles from "@/components/chrome/SharedPages.module.css";

interface WorkArchiveClientProps {
  projects: ProjectItem[];
  initialCategory?: string;
}

const KIND_LABELS: Record<ProjectItem["kind"], string> = {
  client: "Client Build",
  production: "Production Add-on",
  concept: "Engineering Build",
  campaign: "Campaign Proof",
};

export function WorkArchiveClient({
  projects,
  initialCategory = "all",
}: WorkArchiveClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [discipline, setDiscipline] = useState<"all" | "engineering" | "growth">("all");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    return projects.filter((p) => {
      if (p.status === "draft") return false;
      if (selectedCategory !== "all" && p.categoryId !== selectedCategory) return false;
      if (discipline !== "all") {
        const meta = CATEGORY_DEFINITIONS.find((c) => c.id === p.categoryId);
        if (meta && meta.discipline !== discipline) return false;
      }
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${p.title} ${p.subtitle} ${p.summary} ${p.stack.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, selectedCategory, discipline, query]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: 0 };
    for (const p of projects) {
      if (p.status === "draft") continue;
      map.all += 1;
      map[p.categoryId] = (map[p.categoryId] || 0) + 1;
    }
    return map;
  }, [projects]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 20,
          marginBottom: 28,
        }}
      >
        <div className={styles.filterBar} style={{ marginBottom: 0 }}>
          {(["all", "engineering", "growth"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setDiscipline(d);
                setSelectedCategory("all");
              }}
              className={`${styles.filterBtn} ${
                discipline === d ? styles.filterBtnActive : ""
              }`}
            >
              {d === "all"
                ? "All Disciplines"
                : d === "engineering"
                  ? "Engineering Archive"
                  : "Growth & Ads"}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, stacks, or domains..."
          aria-label="Search work archive"
          className={styles.searchInput}
        />
      </div>

      <div className={styles.filterBar}>
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`${styles.filterBtn} ${
            selectedCategory === "all" ? styles.filterBtnActive : ""
          }`}
        >
          All ({counts.all || 0})
        </button>
        {CATEGORY_DEFINITIONS.filter(
          (c) => discipline === "all" || c.discipline === discipline
        ).map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id as CategoryId)}
            className={`${styles.filterBtn} ${
              selectedCategory === cat.id ? styles.filterBtnActive : ""
            }`}
          >
            {cat.shortLabel} (
            {cat.comingSoon ? "Soon" : counts[cat.id] || 0})
          </button>
        ))}
      </div>

      <p className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 28 }}>
        Showing {visibleProjects.length} archive entries
      </p>

      <div className={styles.editorialGrid}>
        {visibleProjects.map((project, index) => (
          <article key={project.id} className={styles.projectEntry}>
            <Link href={`/work/${project.slug}`} className={styles.projectThumb}>
              <Image
                src={project.coverImage}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 820px) 100vw, 48vw"
                className={styles.projectThumbImg}
              />
            </Link>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                {String(index + 1).padStart(2, "0")} · {project.categoryLabel}
              </span>
              <span className={styles.chip}>
                {project.status === "coming-soon"
                  ? "Coming Soon"
                  : KIND_LABELS[project.kind]}
              </span>
            </div>

            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(24px, 2.4vw, 32px)",
                fontWeight: 400,
                margin: 0,
              }}
            >
              <Link href={`/work/${project.slug}`}>{project.title}</Link>
            </h2>

            <p style={{ margin: 0, color: "var(--graphite)", fontSize: 15 }}>
              {project.summary}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                paddingTop: 6,
              }}
            >
              <div className={styles.chipRow}>
                {project.stack.slice(0, 3).map((s) => (
                  <span key={s} className={styles.chip}>
                    {s}
                  </span>
                ))}
              </div>
              <Link
                href={`/work/${project.slug}`}
                className="arch-link"
                style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" }}
              >
                <span>Case Study</span>
                <ArrowRight size={14} className="arrow-glyph" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
