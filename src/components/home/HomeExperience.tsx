"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import type { PortfolioStore } from "@/types/portfolio";
import { CATEGORY_DEFINITIONS } from "@/lib/site-config";
import { ArchitectureCanvas } from "./ArchitectureCanvas";
import { ChapterNavigator } from "./ChapterNavigator";
import styles from "./HomeExperience.module.css";

gsap.registerPlugin(ScrollTrigger);

interface HomeExperienceProps {
  store: PortfolioStore;
}

const ARCH_LAYERS = [
  {
    index: 0,
    code: "01",
    name: "Frontend & Interaction Layer",
    stack: ["Next.js App Router", "TypeScript", "GSAP ScrollTrigger", "Three.js / WebGL"],
    detail:
      "Server-rendered semantic HTML paired with restrained scroll choreography, strict typographic rhythm, and zero layout shift.",
  },
  {
    index: 1,
    code: "02",
    name: "API, Add-ons & Workflow Layer",
    stack: ["Node.js", "Python FastAPI", "Google Apps Script", "Webhooks & REST"],
    detail:
      "Deterministic API routes, Workspace Add-on sidebars inside Docs/Sheets/Gmail, and idempotent payment and CRM pipelines.",
  },
  {
    index: 2,
    code: "03",
    name: "Database & Infrastructure Layer",
    stack: ["PostgreSQL", "Supabase / pgvector", "MongoDB", "Cloud & Docker"],
    detail:
      "Multi-tenant relational schemas, vector indexing, transactional integrity, and observable cloud deployments.",
  },
  {
    index: 3,
    code: "04",
    name: "AI Agents & Automation Layer",
    stack: ["OpenAI & Gemini", "LangGraph", "RAG Citations", "Human Approval Gates"],
    detail:
      "Autonomous agents grounded in real company records with strict schema validation, cost telemetry, and human sign-off gates.",
  },
];

export function HomeExperience({ store }: HomeExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { settings, timeline, products, projects, profiles } = store;

  const flagshipProjects = useMemo(() => {
    return projects
      .filter((p) => p.status === "published" && p.featuredOnHome)
      .sort((a, b) => a.featuredOrder - b.featuredOrder)
      .slice(0, 10);
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of projects) {
      map[p.categoryId] = (map[p.categoryId] || 0) + 1;
    }
    return map;
  }, [projects]);

  const visibleProfiles = useMemo(
    () => profiles.filter((p) => p.visible),
    [profiles]
  );

  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [archProgress, setArchProgress] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [workProgress, setWorkProgress] = useState(0);
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const [productProgress, setProductProgress] = useState(0);
  const [activeProductScreenIdx, setActiveProductScreenIdx] = useState(-1);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const journeyStRef = useRef<ScrollTrigger | null>(null);
  const archStRef = useRef<ScrollTrigger | null>(null);
  const workStRef = useRef<ScrollTrigger | null>(null);
  const productStRef = useRef<ScrollTrigger | null>(null);

  const selectedMilestone = timeline[activeTimelineIdx] || timeline[0];
  const selectedProject = flagshipProjects[activeProjectIdx] || flagshipProjects[0];
  const selectedProduct = products[activeProductIdx] || products[0];

  useEffect(() => {
    setActiveProductScreenIdx(-1);
  }, [activeProductIdx]);

  const scrollToTriggerFraction = (st: ScrollTrigger | null, fraction: number) => {
    if (!st) return;
    const targetY = st.start + (st.end - st.start) * Math.min(0.99, Math.max(0.01, fraction));
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // ================================================================
      // 1. INITIAL LOAD (0.0s Portrait -> 1.5s Full Name)
      // ================================================================
      gsap.set("[data-hero-name-intro-left]", { x: -100, opacity: 0 });
      gsap.set("[data-hero-name-intro-right]", { x: 100, opacity: 0 });
      gsap.set("[data-hero-scroll-reveal]", { x: -50, opacity: 0 });
      gsap.set("[data-hero-white-portal]", {
        clipPath: "circle(0% at 50% 42%)",
        opacity: 1,
      });

      const introTl = gsap.timeline();
      introTl.fromTo(
        "[data-hero-aperture]",
        {
          clipPath: "inset(8% 46% 8% 46%)",
          scale: 1.08,
          filter: "blur(4px)",
          opacity: 0.2,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
          duration: 1.3,
          ease: "power3.out",
        }
      );

      introTl.to(
        "[data-hero-name-intro-left]",
        { x: 0, opacity: 1, duration: 0.95, ease: "power3.out" },
        1.45
      );
      introTl.to(
        "[data-hero-name-intro-right]",
        { x: 0, opacity: 1, duration: 0.95, ease: "power3.out" },
        1.55
      );

      const mm = gsap.matchMedia();

      // ================================================================
      // SHARED CHOREOGRAPHY (Chapters 01, 02, Portal, 08, 09)
      // ================================================================
      mm.add(
        {
          isDesktop: "(min-width: 960px)",
          isMobile: "(max-width: 959px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          // CHAPTER 01 PINNED HERO
          const heroScrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#chapter-01",
              start: "top top",
              end: isDesktop ? "+=185%" : "+=125%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.85,
            },
          });

          heroScrollTl
            .to(
              "[data-hero-scroll-reveal]",
              { x: 0, opacity: 1, stagger: 0.05, ease: "power2.out", duration: 0.32 },
              0.04
            )
            .to(
              "[data-hero-scroll-reveal]",
              { x: isDesktop ? 130 : 40, opacity: 0, ease: "power1.in", duration: 0.3 },
              0.44
            )
            .fromTo(
              "[data-hero-name-scroll-left]",
              { x: 0, opacity: 1 },
              {
                x: isDesktop ? -140 : -36,
                opacity: 0,
                ease: "none",
                duration: 0.45,
                immediateRender: false,
              },
              0.38
            )
            .fromTo(
              "[data-hero-name-scroll-right]",
              { x: 0, opacity: 1 },
              {
                x: isDesktop ? 140 : 36,
                opacity: 0,
                ease: "none",
                duration: 0.45,
                immediateRender: false,
              },
              0.38
            )
            .fromTo(
              "[data-hero-aperture]",
              { scale: 1 },
              {
                scale: isDesktop ? 1.55 : 1.32,
                ease: "none",
                duration: 0.85,
                immediateRender: false,
              },
              0.12
            )
            .to(
              "[data-hero-white-portal]",
              { clipPath: "circle(150% at 50% 42%)", ease: "power2.inOut", duration: 0.45 },
              0.55
            );

          // CHAPTER 02 IDENTITY
          gsap.fromTo(
            "[data-stmt-left]",
            { xPercent: -24, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#chapter-02",
                start: "top 82%",
                end: "top 30%",
                scrub: 0.7,
              },
            }
          );

          gsap.fromTo(
            "[data-stmt-right]",
            { xPercent: 24, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#chapter-02",
                start: "top 76%",
                end: "top 25%",
                scrub: 0.7,
              },
            }
          );

          gsap.fromTo(
            "[data-bio-portrait]",
            { xPercent: -18, clipPath: "inset(0% 100% 0% 0%)", scale: 1.06 },
            {
              xPercent: 0,
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "[data-bio-portrait]",
                start: "top 88%",
                end: "top 25%",
                scrub: 0.8,
              },
            }
          );

          gsap.fromTo(
            "[data-bio-text-col]",
            { xPercent: 14, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "[data-bio-text-col]",
                start: "top 85%",
                end: "top 35%",
                scrub: 0.8,
              },
            }
          );

          // GIANT "O" ZOOM PORTAL
          const portalTl = gsap.timeline({
            scrollTrigger: {
              trigger: "[data-portal-stage]",
              start: "top top",
              end: isDesktop ? "+=150%" : "+=105%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.85,
            },
          });

          portalTl
            .to("[data-portal-side-left]", { xPercent: -125, opacity: 0, ease: "power1.in" }, 0)
            .to("[data-portal-side-right]", { xPercent: 125, opacity: 0, ease: "power1.in" }, 0)
            .to("[data-portal-caption]", { y: -30, opacity: 0, ease: "none" }, 0)
            .to("[data-portal-o-ring]", { scale: isDesktop ? 44 : 26, ease: "power2.in" }, 0.08)
            .fromTo(
              "[data-portal-inner-reveal]",
              { opacity: 0, scale: 0.86 },
              { opacity: 1, scale: 1, ease: "power2.out" },
              0.42
            );

          // CHAPTER 08 PROFILES MOTION
          const profileRows = gsap.utils.toArray<HTMLElement>("[data-profile-row]");
          profileRows.forEach((row, i) => {
            const fromLeft = i % 2 === 0;
            gsap.fromTo(
              row,
              {
                x: fromLeft ? -28 : 28,
                opacity: 0.15,
                clipPath: fromLeft ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)",
              },
              {
                x: 0,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "power2.out",
                scrollTrigger: {
                  trigger: row,
                  start: "top 92%",
                  end: "top 62%",
                  scrub: 0.6,
                },
              }
            );
          });

          // CHAPTER 09 CORRIDOR FINALE
          gsap.fromTo(
            "[data-corridor-box]",
            { scale: 0.74, opacity: 0.2 },
            {
              scale: 1.04,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#chapter-09",
                start: "top 85%",
                end: "center center",
                scrub: 0.8,
              },
            }
          );

          // ==============================================================
          // DESKTOP-ONLY PINNED CHAPTERS 03-07 (UNCHANGED!)
          // ==============================================================
          if (isDesktop) {
            const totalMilestones = timeline.length;
            journeyStRef.current = ScrollTrigger.create({
              trigger: "#chapter-03",
              start: "top top",
              end: "+=320%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.7,
              onUpdate: (self) => {
                const p = self.progress;
                setTimelineProgress(p);
                const idx = Math.min(
                  totalMilestones - 1,
                  Math.floor(p * totalMilestones * 0.999)
                );
                setActiveTimelineIdx(idx);
              },
            });

            archStRef.current = ScrollTrigger.create({
              trigger: "#chapter-04",
              start: "top top",
              end: "+=290%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.7,
              onUpdate: (self) => {
                const p = self.progress;
                setArchProgress(p);
                if (p < 0.22) setActiveLayer(0);
                else if (p < 0.46) setActiveLayer(1);
                else if (p < 0.7) setActiveLayer(2);
                else if (p < 0.89) setActiveLayer(3);
                else setActiveLayer(-1);
              },
            });

            const totalWork = Math.max(1, flagshipProjects.length);
            workStRef.current = ScrollTrigger.create({
              trigger: "#chapter-05",
              start: "top top",
              end: "+=400%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.7,
              onUpdate: (self) => {
                const p = self.progress;
                setWorkProgress(p);
                const idx = Math.min(totalWork - 1, Math.floor(p * totalWork * 0.999));
                setActiveProjectIdx(idx);
              },
            });

            const totalProducts = Math.max(1, products.length);
            productStRef.current = ScrollTrigger.create({
              trigger: "#chapter-06",
              start: "top top",
              end: "+=340%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.7,
              onUpdate: (self) => {
                const p = self.progress;
                setProductProgress(p);
                const idx = Math.min(totalProducts - 1, Math.floor(p * totalProducts * 0.999));
                setActiveProductIdx(idx);
              },
            });

            const brivyaTl = gsap.timeline({
              scrollTrigger: {
                trigger: "#chapter-07",
                start: "top top",
                end: "+=185%",
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
                scrub: 0.8,
              },
            });

            brivyaTl
              .fromTo(
                "[data-brivya-left]",
                { xPercent: -45, opacity: 0.1 },
                { xPercent: 0, opacity: 1, ease: "power2.out", duration: 0.35 },
                0
              )
              .fromTo(
                "[data-brivya-right]",
                { xPercent: 45, opacity: 0.1 },
                { xPercent: 0, opacity: 1, ease: "power2.out", duration: 0.35 },
                0
              )
              .fromTo(
                "[data-brivya-sub]",
                { yPercent: 100, opacity: 0 },
                { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.25 },
                0.2
              )
              .fromTo(
                "[data-entity-card-a]",
                { x: -40, opacity: 0 },
                { x: 0, opacity: 1, ease: "power2.out", duration: 0.25 },
                0.32
              )
              .fromTo(
                "[data-entity-card-b]",
                { x: 40, opacity: 0 },
                { x: 0, opacity: 1, ease: "power2.out", duration: 0.25 },
                0.38
              )
              .fromTo(
                "[data-brivya-circuit-path]",
                { strokeDashoffset: 600 },
                { strokeDashoffset: 0, ease: "none", duration: 0.4 },
                0.42
              )
              .fromTo(
                "[data-brivya-cta]",
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, ease: "power2.out", duration: 0.25 },
                0.72
              );
          }

          // ==============================================================
          // MOBILE-ONLY (<960px) NATURAL SCROLL-DRIVEN STORYTELLING
          // Zero trapped tall pins, full cards/images visible & scroll-animated!
          // ==============================================================
          if (!isDesktop) {
            const mobileReveals = gsap.utils.toArray<HTMLElement>("[data-mobile-reveal]");
            mobileReveals.forEach((card) => {
              gsap.fromTo(
                card,
                { clipPath: "inset(8% 0% 8% 0%)", y: 28, opacity: 0.2 },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  y: 0,
                  opacity: 1,
                  duration: 0.75,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 88%",
                    end: "top 55%",
                    scrub: 0.6,
                  },
                }
              );
            });

            // Mobile Chapter 04: Drive the sticky 3D Architecture Canvas as user scrolls layers
            const mobileArchCards = gsap.utils.toArray<HTMLElement>("[data-mobile-arch-layer]");
            mobileArchCards.forEach((card, idx) => {
              ScrollTrigger.create({
                trigger: card,
                start: "top 68%",
                end: "bottom 42%",
                onEnter: () => {
                  setActiveLayer(idx);
                  setArchProgress((idx + 0.5) / 4);
                },
                onEnterBack: () => {
                  setActiveLayer(idx);
                  setArchProgress((idx + 0.5) / 4);
                },
              });
            });

            // Mobile Brivya unpinned circuit draw
            gsap.fromTo(
              "[data-mobile-brivya-path]",
              { strokeDashoffset: 600 },
              {
                strokeDashoffset: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: "#chapter-07",
                  start: "top 65%",
                  end: "center center",
                  scrub: 0.7,
                },
              }
            );
          }
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [timeline.length, flagshipProjects.length, products.length]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${settings.email}`;
    }
  };

  const isAddinsExpertActive = selectedMilestone?.id === "ms-2022-work";

  return (
    <div ref={rootRef} id="main-content" className={styles.pageRoot}>
      <ChapterNavigator />

      {/* ================================================================
          CHAPTER 01 · SEAMLESS BLACK PORTRAIT -> 1.5s NAME -> SCROLL REVEALS
      ================================================================ */}
      <section
        id="chapter-01"
        data-surface="dark"
        className={`${styles.chapter} ${styles.heroChapter}`}
      >
        <div className={styles.heroPortraitWrap} data-hero-aperture>
          <Image
            src={settings.portraitDark}
            alt={`${settings.fullName} monochrome studio portrait`}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 60vw"
            className={styles.heroPortraitImg}
          />
        </div>

        <div className={styles.heroWhitePortal} data-hero-white-portal aria-hidden="true" />

        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroTopMeta} data-hero-scroll-reveal>
            <span className="mono-label">{settings.location}</span>
          </div>

          <div className={styles.heroNameBlock}>
            <h1 className={styles.heroName}>
              <span data-hero-name-scroll-left className={styles.heroNameLine}>
                <span data-hero-name-intro-left className={styles.heroNameLine}>
                  Ahmed
                </span>
              </span>
              <span data-hero-name-scroll-right className={styles.heroNameLine}>
                <span data-hero-name-intro-right className={styles.heroNameLine}>
                  Touqeer{" "}
                  <em className={`editorial-serif ${styles.heroNameSerif}`}>Raan</em>
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.heroBottomBar} data-hero-scroll-reveal>
            <div className={styles.heroRoleCol}>
              <p className={styles.heroRole}>{settings.headline}</p>
              <p className={styles.heroSubRole}>{settings.subHeadline}</p>
            </div>
            <div className={styles.heroCtaCol}>
              <Link href="/work" className={styles.heroPrimaryLink}>
                <span>
                  Explore {projects.filter((p) => p.status === "published").length} Builds
                </span>
                <ArrowRight size={15} />
              </Link>
              <a href="#chapter-02" className={styles.scrollCue}>
                <span className="mono-label">Keep Scrolling</span>
                <span className={styles.scrollCueLine} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 02 · IDENTITY ON WARM IVORY
      ================================================================ */}
      <section
        id="chapter-02"
        data-surface="ivory"
        className={`${styles.chapter} ${styles.bioChapter}`}
      >
        <div className="container">
          <div className={styles.chapterCleanHeader}>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              IDENTITY &amp; BACKGROUND
            </span>
          </div>

          <div className={styles.bioStatements}>
            <p className={styles.statementLeft} data-stmt-left>
              Full-stack precision.
            </p>
            <p className={`editorial-serif ${styles.statementRight}`} data-stmt-right>
              Systems by design.
            </p>
          </div>

          <div className={styles.bioGrid}>
            <div className={styles.bioPortraitColumn}>
              <div className={styles.bioPortraitFrame} data-bio-portrait>
                <Image
                  src={settings.portraitLight}
                  alt={`${settings.fullName} editorial portrait`}
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  className={styles.bioPortraitImg}
                />
              </div>
              <div className={styles.bioPortraitCaption}>
                <span className="mono-label">{settings.fullName}</span>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {settings.location}
                </span>
              </div>
            </div>

            <div className={styles.bioTextColumn} data-bio-text-col>
              <h2 className={styles.sectionHeading}>
                Building connected software, AI workflows, and digital products from Pakistan for
                global teams.
              </h2>
              <div className={styles.bioParagraphs}>
                {settings.bioLong.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className={styles.bioFactsTable}>
                <div className={styles.bioFactRow}>
                  <span className="mono-label">Founder &amp; CEO</span>
                  <span>
                    <a
                      href={settings.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="arch-link"
                    >
                      {settings.companyName} (Est. 2026)
                    </a>
                  </span>
                </div>
                <div className={styles.bioFactRow}>
                  <span className="mono-label">Full-Stack Role</span>
                  <span>
                    <a
                      href={settings.employerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="arch-link"
                    >
                      {settings.employerName} (2022–Present)
                    </a>
                  </span>
                </div>
                <div className={styles.bioFactRow}>
                  <span className="mono-label">Education</span>
                  <span>ADP IT · Riphah International University (2024–2026)</span>
                </div>
              </div>

              <div className={styles.bioActions}>
                <Link href="/about" className="arch-link">
                  <span>Full Biography</span>
                  <ArrowRight size={15} className="arrow-glyph" />
                </Link>
                <Link href="/resume" className="arch-link">
                  <span>Executive Printable Résumé</span>
                  <ArrowRight size={15} className="arrow-glyph" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MONUMENTAL "O" ZOOM PORTAL */}
      <div
        data-portal-stage
        data-surface="ivory"
        className={styles.portalStage}
        aria-label="Scroll transition portal into engineering journey"
      >
        <div className={styles.portalInnerReveal} data-portal-inner-reveal>
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            THE CHRONOLOGY
          </span>
          <p className={`editorial-serif ${styles.portalPreviewTitle}`}>
            2020 → 2022 → 2024 → 2026
          </p>
        </div>

        <div className={styles.portalWordLockup}>
          <span className={styles.portalSideWord} data-portal-side-left>
            EV
          </span>
          <span className={styles.portalORing} data-portal-o-ring aria-hidden="true">
            O
          </span>
          <span className={styles.portalSideWord} data-portal-side-right>
            LVE
          </span>
        </div>

        <p className={`mono-label ${styles.portalCaption}`} data-portal-caption>
          KEEP SCROLLING TO STEP THROUGH
        </p>
      </div>

      {/* ================================================================
          CHAPTER 03 · CAREER & ACADEMIC JOURNEY
          - Desktop: Pinned Scrubbed Interactive Stage
          - Mobile: Scroll-Triggered Full Story Cards (Zero Cut-off!)
      ================================================================ */}
      <section
        id="chapter-03"
        data-surface="ivory"
        className={`${styles.chapter} ${styles.desktopPinned} ${styles.journeyChapter}`}
      >
        <div className="container">
          <div className={styles.chapterCleanHeader}>
            <h2 className={styles.cleanSectionLabel}>Career &amp; Academic Journey</h2>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              {selectedMilestone?.period}
            </span>
          </div>

          {/* DESKTOP STAGE */}
          <div className={styles.desktopOnly}>
            <div className={styles.scrubProgressTrack}>
              <div
                className={styles.scrubProgressFill}
                style={{ transform: `scaleX(${timelineProgress})` }}
              />
            </div>

            <div className={styles.timelineRail} role="tablist" aria-label="Career milestones">
              {timeline.map((item, idx) => {
                const active = idx === activeTimelineIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() =>
                      scrollToTriggerFraction(
                        journeyStRef.current,
                        (idx + 0.15) / timeline.length
                      )
                    }
                    className={`${styles.timelineStep} ${active ? styles.timelineStepActive : ""}`}
                  >
                    <span className="mono-label">{item.period}</span>
                    <span className={styles.timelineStepOrg}>{item.organization}</span>
                  </button>
                );
              })}
            </div>

            {selectedMilestone && (
              <div className={styles.timelineDetailGrid}>
                <div className={styles.timelineDetailCopy}>
                  <p className="mono-label" style={{ color: "var(--muted-steel)" }}>
                    {selectedMilestone.period} · {selectedMilestone.location}
                  </p>
                  <h3 className={styles.timelineDetailTitle}>{selectedMilestone.title}</h3>
                  <p className={styles.timelineDetailOrg}>
                    {selectedMilestone.organizationUrl ? (
                      <a
                        href={selectedMilestone.organizationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="arch-link"
                      >
                        <span>{selectedMilestone.organization}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      selectedMilestone.organization
                    )}
                  </p>
                  <p className={styles.timelineSummary}>{selectedMilestone.summary}</p>
                  <ul className={styles.timelineHighlights}>
                    {selectedMilestone.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 20 }}>
                    <Link href="/experience" className="arch-link">
                      <span>Full Experience &amp; Education</span>
                      <ArrowRight size={15} className="arrow-glyph" />
                    </Link>
                  </div>
                </div>

                <div className={styles.timelineFrame}>
                  {timeline.map((m, idx) => {
                    const isActive = idx === activeTimelineIdx;
                    const isAddon = m.id === "ms-2022-work";
                    return (
                      <div
                        key={m.id}
                        className={`${styles.stackLayer} ${
                          isActive ? styles.stackLayerActive : styles.stackLayerInactive
                        }`}
                      >
                        <Image
                          src={m.image}
                          alt={`${m.organization} visual frame`}
                          fill
                          sizes="48vw"
                          className={
                            isAddon ? styles.timelineFrameImgContain : styles.timelineFrameImg
                          }
                        />
                      </div>
                    );
                  })}

                  <div
                    className={`${styles.addinCodeOverlay} ${
                      isAddinsExpertActive ? styles.overlayVisible : styles.overlayHidden
                    }`}
                    aria-hidden={!isAddinsExpertActive}
                  >
                    <div className={styles.addinCodeHeader}>
                      <span className="mono-label">ADDINS EXPERT · LIVE STACK</span>
                      <span className={styles.pulseDot} />
                    </div>
                    <pre className={styles.addinCodePre}>
{`WorkspaceApp.run({
  host: ["Docs", "Sheets", "Gmail"],
  runtime: "Full-Stack TypeScript + Apps Script",
  aiEngine: "Structured JSON + Guardrails"
});`}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* MOBILE STORY CARDS */}
          <div className={styles.mobileOnly}>
            <div className={styles.mobileStoryList}>
              {timeline.map((m) => {
                const isAddon = m.id === "ms-2022-work";
                return (
                  <article key={m.id} data-mobile-reveal className={styles.mobileStoryCard}>
                    <div className={styles.mobileFrame}>
                      <Image
                        src={m.image}
                        alt={`${m.organization} visual frame`}
                        fill
                        sizes="94vw"
                        className={
                          isAddon ? styles.timelineFrameImgContain : styles.timelineFrameImg
                        }
                      />
                    </div>
                    {isAddon && (
                      <div className={styles.mobileAddinBar}>
                        <span className="mono-label">ADDINS EXPERT · LIVE WORKSPACE STACK</span>
                        <span className={styles.pulseDot} />
                      </div>
                    )}
                    <div className={styles.mobileCardBody}>
                      <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                        {m.period} · {m.location}
                      </span>
                      <h3 className={styles.mobileCardTitle}>{m.title}</h3>
                      <p className={styles.mobileCardSub}>
                        {m.organizationUrl ? (
                          <a
                            href={m.organizationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="arch-link"
                          >
                            <span>{m.organization}</span>
                            <ArrowUpRight size={13} />
                          </a>
                        ) : (
                          m.organization
                        )}
                      </p>
                      <p className={styles.mobileCardDesc}>{m.summary}</p>
                    </div>
                  </article>
                );
              })}
              <Link href="/experience" className="arch-link" style={{ alignSelf: "flex-start" }}>
                <span>Full Experience &amp; Education</span>
                <ArrowRight size={15} className="arrow-glyph" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 04 · 3D ENGINEERING ARCHITECTURE
          - Desktop: Pinned Scroll-Scrubbed 3D Layers
          - Mobile: Sticky 3D WebGL Stage + Scroll-Triggered Layer Cards
      ================================================================ */}
      <section
        id="chapter-04"
        data-surface="ivory"
        className={`${styles.chapter} ${styles.desktopPinned} ${styles.archChapter}`}
      >
        <div className="container">
          <div className={styles.chapterCleanHeader}>
            <h2 className={styles.cleanSectionLabel}>Engineering Architecture</h2>
            <span className="mono-label" style={{ color: "var(--graphite)" }}>
              {activeLayer === -1
                ? "Unified System Reconstructed"
                : ARCH_LAYERS[activeLayer]?.name}
            </span>
          </div>

          {/* DESKTOP STAGE */}
          <div className={styles.desktopOnly}>
            <div className={styles.archGrid}>
              <div className={styles.archCanvasBox}>
                <ArchitectureCanvas activeLayer={activeLayer} scrollProgress={archProgress} />
              </div>

              <div className={styles.archLayersList}>
                {ARCH_LAYERS.map((layer) => {
                  const isActive = activeLayer === layer.index || activeLayer === -1;
                  return (
                    <button
                      key={layer.code}
                      type="button"
                      onClick={() =>
                        scrollToTriggerFraction(archStRef.current, layer.index * 0.23 + 0.05)
                      }
                      className={`${styles.archLayerItem} ${
                        activeLayer === layer.index ? styles.archLayerItemActive : ""
                      } ${!isActive ? styles.archLayerItemDim : ""}`}
                    >
                      <div className={styles.archLayerHead}>
                        <span className="mono-label">{layer.code}</span>
                        <span className={styles.archLayerTitle}>{layer.name}</span>
                      </div>
                      <p className={styles.archLayerDetail}>{layer.detail}</p>
                      <div className={styles.archStackRow}>
                        {layer.stack.map((tech) => (
                          <span key={tech} className={styles.techChip}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MOBILE STICKY 3D STAGE + SCROLL CARDS */}
          <div className={styles.mobileOnly}>
            <div className={styles.mobileStickyCanvas}>
              <ArchitectureCanvas activeLayer={activeLayer} scrollProgress={archProgress} />
            </div>
            <div className={styles.mobileArchList}>
              {ARCH_LAYERS.map((layer) => (
                <div
                  key={layer.code}
                  data-mobile-arch-layer
                  data-mobile-reveal
                  onClick={() => {
                    setActiveLayer(layer.index);
                    setArchProgress((layer.index + 0.5) / 4);
                  }}
                  className={`${styles.mobileArchCard} ${
                    activeLayer === layer.index ? styles.mobileArchCardActive : ""
                  }`}
                >
                  <div className={styles.archLayerHead}>
                    <span className="mono-label">{layer.code}</span>
                    <span className={styles.archLayerTitle}>{layer.name}</span>
                  </div>
                  <p className={styles.archLayerDetail}>{layer.detail}</p>
                  <div className={styles.archStackRow}>
                    {layer.stack.map((tech) => (
                      <span key={tech} className={styles.techChip}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 05 · SELECTED FLAGSHIP BUILDS
          - Desktop: Pinned 3D Depth Stack
          - Mobile: Uncropped Scroll-Animated Cards + Discipline Grid
      ================================================================ */}
      <section
        id="chapter-05"
        data-surface="dark"
        className={`${styles.chapter} ${styles.desktopPinned} ${styles.workChapter}`}
      >
        <div className="container">
          <div className={styles.chapterCleanHeader}>
            <h2 className={styles.cleanSectionLabelLight}>Selected Flagship Builds</h2>
            <Link href="/work" className="mono-label arch-link">
              All {projects.filter((p) => p.status === "published").length} Archive Builds
            </Link>
          </div>

          {/* DESKTOP STAGE */}
          <div className={styles.desktopOnly}>
            <div className={styles.scrubProgressTrackDark}>
              <div
                className={styles.scrubProgressFillDark}
                style={{ transform: `scaleX(${workProgress})` }}
              />
            </div>

            <div className={styles.workLayout}>
              <div className={styles.workSidebar}>
                <div className={styles.workIndexList}>
                  {flagshipProjects.map((proj, idx) => {
                    const active = idx === activeProjectIdx;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() =>
                          scrollToTriggerFraction(
                            workStRef.current,
                            (idx + 0.15) / flagshipProjects.length
                          )
                        }
                        className={`${styles.workIndexBtn} ${
                          active ? styles.workIndexBtnActive : ""
                        }`}
                      >
                        <span className="mono-label">{String(idx + 1).padStart(2, "0")}</span>
                        <span className={styles.workIndexMeta}>
                          <span className={styles.workIndexTitle}>{proj.title}</span>
                          <span className={styles.workIndexCat}>{proj.categoryLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedProject && (
                <div className={styles.workStageColumn}>
                  <div className={styles.workStageFrame}>
                    {flagshipProjects.map((proj, idx) => {
                      const isActive = idx === activeProjectIdx;
                      const isUiScreenshot =
                        proj.categoryId === "google-addons-development" ||
                        proj.categoryId === "ai-business-automation" ||
                        proj.categoryId === "cloud-technology-solutions";
                      return (
                        <div
                          key={proj.id}
                          className={`${styles.depthStackLayer} ${
                            isActive
                              ? styles.depthStackLayerActive
                              : idx < activeProjectIdx
                                ? styles.depthStackLayerPassed
                                : styles.depthStackLayerUpcoming
                          }`}
                        >
                          <Image
                            src={proj.coverImage}
                            alt={`${proj.title} interface preview`}
                            fill
                            sizes="58vw"
                            className={
                              isUiScreenshot ? styles.workStageImgContain : styles.workStageImg
                            }
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className={styles.workStageInfo}>
                    <div>
                      <p className="mono-label" style={{ color: "var(--muted-steel)" }}>
                        {selectedProject.categoryLabel} · {selectedProject.year}
                      </p>
                      <h3 className={styles.workStageTitle}>{selectedProject.title}</h3>
                      <p className={styles.workStageSummary}>{selectedProject.summary}</p>
                    </div>
                    <div className={styles.workStageActions}>
                      <Link
                        href={`/work/${selectedProject.slug}`}
                        className={styles.solidLightBtn}
                      >
                        <span>Open Case Study</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE SCROLL-ANIMATED FLAGSHIP BUILDS */}
          <div className={styles.mobileOnly}>
            <div className={styles.mobileStoryList}>
              {flagshipProjects.slice(0, 6).map((proj, idx) => (
                <article
                  key={proj.id}
                  data-mobile-reveal
                  className={styles.mobileDarkCard}
                >
                  <div className={styles.mobileFrameDark}>
                    <Image
                      src={proj.coverImage}
                      alt={`${proj.title} interface preview`}
                      fill
                      sizes="94vw"
                      className={styles.workStageImgContain}
                    />
                  </div>
                  <div className={styles.mobileCardBody}>
                    <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                      {String(idx + 1).padStart(2, "0")} · {proj.categoryLabel}
                    </span>
                    <h3 className={styles.mobileCardTitleLight}>{proj.title}</h3>
                    <p className={styles.mobileCardDescLight}>{proj.summary}</p>
                    <Link href={`/work/${proj.slug}`} className={styles.solidLightBtn}>
                      <span>Open Case Study</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.disciplineStrip}>
            {CATEGORY_DEFINITIONS.map((cat) => (
              <Link
                key={cat.id}
                href={`/work?category=${cat.id}`}
                className={styles.disciplineItem}
              >
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {cat.comingSoon
                    ? "COMING SOON"
                    : `${String(categoryCounts[cat.id] || 0).padStart(2, "0")} ENTRIES`}
                </span>
                <span className={styles.disciplineName}>{cat.shortLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 06 · PRODUCTS I HAVE BUILT
          - Desktop: Pinned 01->06 Horizontal Reel
          - Mobile: Complete Scroll-Animated Product Chapters (Full Details!)
      ================================================================ */}
      <section
        id="chapter-06"
        data-surface="ivory"
        className={`${styles.chapter} ${styles.desktopPinned} ${styles.productsChapter}`}
      >
        <div className="container">
          <div className={styles.chapterCleanHeader}>
            <h2 className={styles.cleanSectionLabel}>Products I Have Built</h2>
            <Link href="/products" className="mono-label arch-link">
              All 06 Digital Products
            </Link>
          </div>

          {/* DESKTOP STAGE */}
          <div className={styles.desktopOnly}>
            <div className={styles.scrubProgressTrack}>
              <div
                className={styles.scrubProgressFill}
                style={{ transform: `scaleX(${productProgress})` }}
              />
            </div>

            <div className={styles.productsGrid}>
              <div className={styles.productIndexCol}>
                <div className={styles.productList}>
                  {products.map((prod, idx) => {
                    const active = idx === activeProductIdx;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() =>
                          scrollToTriggerFraction(
                            productStRef.current,
                            (idx + 0.15) / products.length
                          )
                        }
                        className={`${styles.productRow} ${
                          active ? styles.productRowActive : ""
                        }`}
                      >
                        <span className="mono-label">{prod.index}</span>
                        <span className={styles.productRowBody}>
                          <span className={styles.productRowTitle}>{prod.title}</span>
                          <span className={styles.productRowTag}>{prod.eyebrow}</span>
                        </span>
                        <ArrowRight size={15} className={styles.productRowArrow} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedProduct && (
                <div className={styles.productStageCol}>
                  <div className={styles.productImageFrame}>
                    {products.map((prod, idx) => {
                      const isActive = idx === activeProductIdx;
                      const src =
                        isActive &&
                        activeProductScreenIdx >= 0 &&
                        prod.screens[activeProductScreenIdx]
                          ? prod.screens[activeProductScreenIdx].src
                          : prod.showcaseImage;
                      return (
                        <div
                          key={prod.id}
                          className={`${styles.reelLayer} ${
                            isActive
                              ? styles.reelLayerActive
                              : idx < activeProductIdx
                                ? styles.reelLayerLeft
                                : styles.reelLayerRight
                          }`}
                        >
                          <Image
                            src={src}
                            alt={`${prod.title} product screen`}
                            fill
                            sizes="56vw"
                            className={
                              isActive && activeProductScreenIdx >= 0
                                ? styles.productImageContain
                                : styles.productImage
                            }
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className={styles.productScreenBar}>
                    <button
                      type="button"
                      onClick={() => setActiveProductScreenIdx(-1)}
                      className={`${styles.screenTab} ${
                        activeProductScreenIdx === -1 ? styles.screenTabActive : ""
                      }`}
                    >
                      Studio Mockup
                    </button>
                    {selectedProduct.screens.slice(0, 5).map((scr, idx) => (
                      <button
                        key={scr.src}
                        type="button"
                        onClick={() => setActiveProductScreenIdx(idx)}
                        className={`${styles.screenTab} ${
                          activeProductScreenIdx === idx ? styles.screenTabActive : ""
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")} ·{" "}
                        {scr.title.split(" ").slice(0, 2).join(" ")}
                      </button>
                    ))}
                  </div>

                  <div className={styles.productStageCopy}>
                    <div className={styles.productStageMeta}>
                      <span className="mono-label">{selectedProduct.eyebrow}</span>
                      <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                        {selectedProduct.pricing}
                      </span>
                    </div>
                    <h3 className={styles.productStageTitle}>{selectedProduct.title}</h3>
                    <p className={styles.productStageDesc}>{selectedProduct.description}</p>
                    <div className={styles.productStageActions}>
                      <Link
                        href={`/products/${selectedProduct.slug}`}
                        className={styles.solidDarkBtn}
                      >
                        <span>Explore Product Architecture</span>
                        <ArrowRight size={15} />
                      </Link>
                      <a
                        href={selectedProduct.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="arch-link"
                      >
                        <span>Brivya Catalogue</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE COMPLETE PRODUCT CARDS */}
          <div className={styles.mobileOnly}>
            <div className={styles.mobileStoryList}>
              {products.map((prod) => (
                <article
                  key={prod.id}
                  data-mobile-reveal
                  className={styles.mobileStoryCard}
                >
                  <div className={styles.mobileFrame}>
                    <Image
                      src={prod.showcaseImage}
                      alt={`${prod.title} studio showcase`}
                      fill
                      sizes="94vw"
                      className={styles.productImage}
                    />
                  </div>
                  <div className={styles.mobileCardBody}>
                    <div className={styles.mobileMetaRow}>
                      <span className="mono-label">
                        {prod.index} · {prod.eyebrow}
                      </span>
                      <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                        {prod.pricing}
                      </span>
                    </div>
                    <h3 className={styles.mobileCardTitle}>{prod.title}</h3>
                    <p className={styles.mobileCardDesc}>{prod.description}</p>
                    <ul className={styles.mobileCapList}>
                      {prod.capabilities.slice(0, 3).map((cap, i) => (
                        <li key={i}>{cap}</li>
                      ))}
                    </ul>
                    <div className={styles.mobileCardActions}>
                      <Link href={`/products/${prod.slug}`} className={styles.solidDarkBtn}>
                        <span>Explore Product</span>
                        <ArrowRight size={14} />
                      </Link>
                      <a
                        href={prod.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="arch-link"
                      >
                        <span>Brivya Catalogue</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 07 · BUILDING BRIVYA (SPLIT MASK + LIVE SVG CIRCUIT)
      ================================================================ */}
      <section
        id="chapter-07"
        data-surface="dark"
        className={`${styles.chapter} ${styles.desktopPinned} ${styles.brivyaChapter}`}
      >
        <div className="container">
          <div className={styles.chapterCleanHeader}>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              FOUNDER &amp; COMPANY
            </span>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              ESTABLISHED 2026
            </span>
          </div>

          <div className={styles.brivyaWordmarkWrap}>
            <h2 className={styles.brivyaWordmark}>
              <span data-brivya-left className={styles.brivyaWordPart}>
                BRI
              </span>
              <span data-brivya-right className={styles.brivyaWordPart}>
                VYA
              </span>
            </h2>
            <p className={`mono-label ${styles.brivyaSubLabel}`} data-brivya-sub>
              SOLUTIONS · ENGINEERING &amp; DIGITAL PRODUCTS
            </p>
          </div>

          <div className={styles.entityCircuitGrid}>
            <div className={styles.entityCard} data-entity-card-a>
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                FOUNDER &amp; CEO
              </span>
              <h3 className={styles.entityTitle}>{settings.fullName}</h3>
              <p className={styles.entitySub}>
                Full-Stack &amp; AI Systems Engineer · Sargodha, Pakistan
              </p>
              <span
                className="mono-label"
                style={{ color: "var(--stone)", marginTop: 10, display: "block" }}
              >
                ahmedtouqeerraan.website
              </span>
            </div>

            <div className={styles.circuitSvgBox} aria-hidden="true">
              <svg viewBox="0 0 260 90" className={styles.circuitSvg}>
                <path
                  d="M 8 45 L 70 45 L 95 20 L 165 20 L 190 45 L 252 45"
                  fill="none"
                  stroke="rgba(241,239,233,0.18)"
                  strokeWidth="1.5"
                />
                <path
                  data-brivya-circuit-path
                  data-mobile-brivya-path
                  d="M 8 45 L 70 45 L 95 20 L 165 20 L 190 45 L 252 45"
                  fill="none"
                  stroke="#F1EFE9"
                  strokeWidth="2"
                  strokeDasharray="600"
                  strokeDashoffset="600"
                />
                <circle cx="8" cy="45" r="4" fill="#F1EFE9" />
                <circle cx="252" cy="45" r="4" fill="#F1EFE9" />
              </svg>
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                CONNECTED IDENTITY
              </span>
            </div>

            <a
              href={settings.companyUrl}
              target="_blank"
              rel="noreferrer"
              className={`${styles.entityCard} ${styles.entityCardInteractive}`}
              data-entity-card-b
            >
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                OFFICIAL COMPANY
              </span>
              <h3 className={styles.entityTitle}>
                {settings.companyName}{" "}
                <ArrowUpRight size={20} style={{ verticalAlign: "middle" }} />
              </h3>
              <p className={styles.entitySub}>
                Custom Software, 6 SaaS Products, AI Automation, Cloud &amp; Growth Engineering
              </p>
              <span
                className="mono-label"
                style={{ color: "var(--stone)", marginTop: 10, display: "block" }}
              >
                brivyasols.live
              </span>
            </a>
          </div>

          <div className={styles.brivyaFooterRow} data-brivya-cta>
            <p className={styles.brivyaDescription}>
              Brivya Solutions unites engineering depth with performance marketing—treating web
              platforms, AI workflows, cloud backends, and customer acquisition as one cohesive
              system.
            </p>
            <div className={styles.brivyaLinks}>
              <Link href="/company/brivya-solutions" className={styles.solidLightBtn}>
                <span>Founder &amp; Company Story</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={settings.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="arch-link"
              >
                <span>Visit brivyasols.live</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href="https://www.brivyasols.live/leadership/ahmed-touqeer-raan"
                target="_blank"
                rel="noreferrer"
                className="arch-link"
              >
                <span>CEO Leadership Profile</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 08 · KINETIC SCROLL SOCIAL IDENTITY
      ================================================================ */}
      <section
        id="chapter-08"
        data-surface="dark"
        className={`${styles.chapter} ${styles.profilesChapter}`}
      >
        <div className="container">
          <div className={styles.chapterCleanHeader}>
            <h2 className={styles.cleanSectionLabelLight}>Official Profiles</h2>
            <Link href="/profiles" className="mono-label arch-link">
              Directory View
            </Link>
          </div>

          <div className={styles.profilesDirectory}>
            {visibleProfiles.map((profile, idx) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noreferrer me"
                data-profile-row
                className={styles.profileRow}
              >
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className={styles.profilePlatform}>{profile.platform}</span>
                <span className={`mono-label ${styles.profileHandle}`}>{profile.handle}</span>
                <span className={styles.profileDesc}>{profile.description}</span>
                <ArrowUpRight size={16} className={styles.profileArrow} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 09 · FINAL SCENE (CLEAN CORRIDOR ARCHITECTURE)
      ================================================================ */}
      <section
        id="chapter-09"
        data-surface="dark"
        className={`${styles.chapter} ${styles.finaleChapter}`}
      >
        <div className={styles.corridorGeometry} data-corridor-box aria-hidden="true">
          <div className={styles.corridorWallLeft} />
          <div className={styles.corridorWallRight} />
          <div className={styles.corridorExitGlow} />
        </div>

        <div className={`container ${styles.finaleInner}`}>
          <p className={styles.finaleName}>{settings.fullName}</p>
          <h2 className={styles.finaleTitle}>
            Let&apos;s build something <em className="editorial-serif">meaningful.</em>
          </h2>
          <p className={styles.finaleSub}>{settings.availabilityText}</p>

          <div className={styles.finaleActions}>
            <Link href="/contact" className={styles.solidLightBtn}>
              <span>Start a Conversation</span>
              <ArrowRight size={15} />
            </Link>
            <button type="button" onClick={handleCopyEmail} className={styles.copyEmailBtn}>
              {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedEmail ? "Copied Email" : settings.email}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
