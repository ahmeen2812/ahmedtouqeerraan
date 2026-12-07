"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { ProjectGalleryItem } from "@/types/portfolio";
import styles from "@/components/chrome/SharedPages.module.css";

interface ProjectGalleryViewerProps {
  title: string;
  items: ProjectGalleryItem[];
}

export function ProjectGalleryViewer({ title, items }: ProjectGalleryViewerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  if (!items || items.length === 0) return null;

  const current = items[activeIdx] || items[0];

  return (
    <div>
      <div
        style={{
          position: "relative",
          aspectRatio: "16 / 10",
          border: "1px solid var(--hairline-light)",
          backgroundColor: "var(--stone)",
          overflow: "hidden",
          marginBottom: 16,
        }}
      >
        <Image
          src={current.src}
          alt={`${title} — ${current.label}`}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 90vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <span className="mono-label">
          VIEW {String(activeIdx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} ·{" "}
          {current.label}
        </span>
      </div>

      {items.length > 1 && (
        <div className={styles.filterBar}>
          {items.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`${styles.filterBtn} ${
                idx === activeIdx ? styles.filterBtnActive : ""
              }`}
            >
              {String(idx + 1).padStart(2, "0")} · {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
