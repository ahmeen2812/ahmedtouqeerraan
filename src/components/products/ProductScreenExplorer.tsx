"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { ProductScreen } from "@/types/portfolio";
import styles from "@/components/chrome/SharedPages.module.css";

interface ProductScreenExplorerProps {
  title: string;
  showcaseImage: string;
  screens: ProductScreen[];
}

export function ProductScreenExplorer({
  title,
  showcaseImage,
  screens,
}: ProductScreenExplorerProps) {
  const [idx, setIdx] = useState(-1);
  const activeSrc = idx >= 0 && screens[idx] ? screens[idx].src : showcaseImage;
  const activeLabel = idx >= 0 && screens[idx] ? screens[idx].title : "Editorial Studio Showcase";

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
          src={activeSrc}
          alt={`${title} — ${activeLabel}`}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 90vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <p className="mono-label" style={{ color: "var(--muted-steel)", marginBottom: 12 }}>
        {idx === -1
          ? "00 · STUDIO SHOWCASE"
          : `${String(idx + 1).padStart(2, "0")} / ${String(screens.length).padStart(2, "0")} · ${activeLabel}`}
      </p>

      <div className={styles.filterBar}>
        <button
          type="button"
          onClick={() => setIdx(-1)}
          className={`${styles.filterBtn} ${idx === -1 ? styles.filterBtnActive : ""}`}
        >
          00 · Showcase
        </button>
        {screens.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIdx(i)}
            className={`${styles.filterBtn} ${idx === i ? styles.filterBtnActive : ""}`}
          >
            {String(i + 1).padStart(2, "0")} · {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
