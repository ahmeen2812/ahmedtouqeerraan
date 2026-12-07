"use client";

import React, { useEffect, useState } from "react";
import { CHAPTERS } from "@/lib/site-config";
import styles from "./HomeExperience.module.css";

export function ChapterNavigator() {
  const [activeId, setActiveId] = useState<string>("chapter-01");
  const [isIvory, setIsIvory] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target) {
          setActiveId(visibleEntry.target.id);
          setIsIvory(visibleEntry.target.getAttribute("data-surface") === "ivory");
        }
      },
      { threshold: [0.25, 0.55] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const currentIdx = CHAPTERS.findIndex((c) => c.id === activeId);
  const current = CHAPTERS[currentIdx >= 0 ? currentIdx : 0];

  return (
    <aside
      className={`${styles.chapterRail} ${isIvory ? styles.chapterRailIvory : styles.chapterRailDark} ${
        visible ? styles.chapterRailVisible : styles.chapterRailHidden
      }`}
      aria-label="Homepage chapters"
    >
      <div className={styles.chapterCounter}>
        <span className="mono-label">{current.number} / 09</span>
        <span className={styles.chapterCounterTitle}>{current.title}</span>
      </div>
      <nav className={styles.chapterDots}>
        {CHAPTERS.map((ch) => {
          const active = ch.id === activeId;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className={`${styles.chapterDot} ${active ? styles.chapterDotActive : ""}`}
              aria-label={`Jump to Chapter ${ch.number}: ${ch.title}`}
              title={`${ch.number} · ${ch.title}`}
            />
          );
        })}
      </nav>
    </aside>
  );
}
