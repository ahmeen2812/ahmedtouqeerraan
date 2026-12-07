"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import styles from "./SiteChrome.module.css";

interface SiteHeaderProps {
  surface?: "dark" | "ivory" | "auto";
  fullName: string;
  revealOnScroll?: boolean;
}

const NAV_ITEMS = [
  { href: "/work", label: "Work" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  surface = "auto",
  fullName,
  revealOnScroll = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [revealed, setRevealed] = useState(!revealOnScroll);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTone, setActiveTone] = useState<"dark" | "ivory">(
    surface === "ivory" ? "ivory" : "dark"
  );

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      if (revealOnScroll) {
        setRevealed(y > 48);
      } else {
        setRevealed(true);
      }

      if (surface !== "auto") {
        setActiveTone(surface);
        return;
      }

      // Detect whichever section sits beneath the header on homepage
      const probe = document.elementsFromPoint(window.innerWidth / 2, 40);
      const ivorySection = probe.find((el) => el.getAttribute("data-surface") === "ivory");
      const darkSection = probe.find((el) => el.getAttribute("data-surface") === "dark");
      if (ivorySection) {
        setActiveTone("ivory");
      } else if (darkSection) {
        setActiveTone("dark");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [surface, revealOnScroll]);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ""} ${
          !revealed ? styles.headerHidden : ""
        } ${activeTone === "ivory" ? styles.headerIvory : styles.headerDark}`}
      >
        <div className={`container ${styles.headerInner}`}>
          <Link href="/" className={styles.brand} aria-label={`${fullName} Home`}>
            <Image
              src="/images/portrait/small-photo.webp"
              alt={fullName}
              width={28}
              height={28}
              className={styles.brandAvatar}
            />
            <span className={styles.brandText}>{fullName}</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.headerActions}>
            <Link href="/company/brivya-solutions" className={styles.brivyaPill}>
              <span>Brivya</span>
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </Link>
            <button
              type="button"
              className={styles.mobileToggle}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-label="Mobile navigation">
          <div className={`container ${styles.mobileDrawerInner}`}>
            <div className={styles.mobileLinks}>
              <Link href="/" className={styles.mobileLink}>
                <span className="mono-label">00</span>
                <span>Home</span>
              </Link>
              {NAV_ITEMS.map((item, idx) => (
                <Link key={item.href} href={item.href} className={styles.mobileLink}>
                  <span className="mono-label">{String(idx + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link href="/experience" className={styles.mobileLink}>
                <span className="mono-label">07</span>
                <span>Experience</span>
              </Link>
              <Link href="/education" className={styles.mobileLink}>
                <span className="mono-label">08</span>
                <span>Education</span>
              </Link>
              <Link href="/company/brivya-solutions" className={styles.mobileLink}>
                <span className="mono-label">09</span>
                <span>Brivya Solutions</span>
              </Link>
              <Link href="/profiles" className={styles.mobileLink}>
                <span className="mono-label">10</span>
                <span>Profiles</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="scroll-rail" aria-hidden="true">
      <div
        className="scroll-rail-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

interface SiteFooterProps {
  fullName: string;
  email: string;
  location: string;
  companyName: string;
  companyUrl: string;
}

export function SiteFooter({
  fullName,
  email,
  location,
  companyName,
  companyUrl,
}: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerBrandCol}>
          <p className="mono-label" style={{ color: "var(--muted-steel)" }}>
            THE ARCHITECTURE OF AN ENGINEER
          </p>
          <h2 className={styles.footerName}>{fullName}</h2>
          <p className={styles.footerMeta}>
            Founder &amp; CEO at{" "}
            <a href={companyUrl} target="_blank" rel="noreferrer" className="arch-link">
              {companyName}
            </a>{" "}
            · {location}
          </p>
        </div>

        <div className={styles.footerLinksCol}>
          <div>
            <p className={`mono-label ${styles.footerHeading}`}>Architecture</p>
            <ul className={styles.footerList}>
              <li><Link href="/work">Work Archive</Link></li>
              <li><Link href="/products">Digital Products</Link></li>
              <li><Link href="/expertise">Technical Expertise</Link></li>
              <li><Link href="/writing">Technical Writing</Link></li>
            </ul>
          </div>
          <div>
            <p className={`mono-label ${styles.footerHeading}`}>Identity</p>
            <ul className={styles.footerList}>
              <li><Link href="/about">Biography</Link></li>
              <li><Link href="/experience">Experience</Link></li>
              <li><Link href="/education">Education</Link></li>
              <li><Link href="/company/brivya-solutions">Brivya Solutions</Link></li>
            </ul>
          </div>
          <div>
            <p className={`mono-label ${styles.footerHeading}`}>Connect</p>
            <ul className={styles.footerList}>
              <li><Link href="/profiles">Official Profiles</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href={`mailto:${email}`}>{email}</a></li>
              <li><Link href="/resume">Printable Résumé</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className={`container ${styles.footerBottom}`}>
        <span className="mono-label">
          © {new Date().getFullYear()} {fullName}. All rights reserved.
        </span>
        <span className="mono-label" style={{ color: "var(--muted-steel)", display: "flex", gap: 16, flexWrap: "wrap" }}>
          <Link href="/llms.txt">LLMs.txt</Link>
          <Link href="/sitemap.xml">Sitemap</Link>
          <span>ahmedtouqeerraan.website</span>
        </span>
      </div>
    </footer>
  );
}
