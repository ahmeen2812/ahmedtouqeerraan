"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Download,
  ExternalLink,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  BlogArticle,
  CategoryId,
  DigitalProduct,
  PortfolioStore,
  ProjectItem,
} from "@/types/portfolio";
import { CATEGORY_DEFINITIONS } from "@/lib/site-config";
import type { StorageBackend } from "@/lib/storage";
import styles from "./AdminPanel.module.css";

interface AdminDashboardClientProps {
  initialStore: PortfolioStore;
  storageBackend: StorageBackend;
}

type TabKey = "articles" | "projects" | "products" | "settings";

function makeSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminDashboardClient({
  initialStore,
  storageBackend,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [store, setStore] = useState<PortfolioStore>(initialStore);
  const [tab, setTab] = useState<TabKey>("articles");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    initialStore.articles[0]?.id || ""
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialStore.projects[0]?.id || ""
  );
  const [projectSearch, setProjectSearch] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialStore.products[0]?.id || ""
  );

  const activeArticle =
    store.articles.find((a) => a.id === selectedArticleId) || store.articles[0];
  const filteredProjects = store.projects.filter((p) =>
    `${p.title} ${p.categoryLabel} ${p.slug}`
      .toLowerCase()
      .includes(projectSearch.trim().toLowerCase())
  );
  const activeProject =
    store.projects.find((p) => p.id === selectedProjectId) || filteredProjects[0];
  const activeProduct =
    store.products.find((p) => p.id === selectedProductId) || store.products[0];

  const persistStore = async (nextStore: PortfolioStore = store) => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/store", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextStore),
      });
      const data = (await res.json()) as {
        error?: string;
        backend?: string;
        updatedAt?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Failed to save changes.");
      }
      setNotice({
        type: "ok",
        text: `Saved via ${data.backend} at ${new Date(
          data.updatedAt || Date.now()
        ).toLocaleTimeString()}`,
      });
      router.refresh();
    } catch (err) {
      setNotice({
        type: "err",
        text: err instanceof Error ? err.message : "Save failed.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  };

  const handleImageUpload = async (
    file: File,
    onSuccess: (url: string) => void
  ) => {
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Upload failed");
      }
      onSuccess(data.url);
      setNotice({ type: "ok", text: `Uploaded asset: ${data.url}` });
    } catch (err) {
      setNotice({
        type: "err",
        text: err instanceof Error ? err.message : "Upload error",
      });
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioStore;
      if (!parsed.settings || !Array.isArray(parsed.projects)) {
        throw new Error("Invalid portfolio backup JSON.");
      }
      setStore(parsed);
      await persistStore(parsed);
    } catch (err) {
      setNotice({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to import JSON.",
      });
    }
  };

  // Article helpers
  const updateArticle = (patch: Partial<BlogArticle>) => {
    if (!activeArticle) return;
    setStore((prev) => ({
      ...prev,
      articles: prev.articles.map((a) =>
        a.id === activeArticle.id
          ? { ...a, ...patch, updatedAt: new Date().toISOString().slice(0, 10) }
          : a
      ),
    }));
  };

  const createNewArticle = () => {
    const id = `art-${Date.now()}`;
    const today = new Date().toISOString().slice(0, 10);
    const next: BlogArticle = {
      id,
      slug: `new-engineering-note-${Date.now().toString().slice(-4)}`,
      title: "Untitled Engineering Article",
      subtitle: "Concise editorial subtitle",
      excerpt: "Brief summary for article index and SEO meta description.",
      publishedAt: today,
      updatedAt: today,
      readTime: "5 min read",
      tags: ["Engineering", "Architecture"],
      coverImage: "",
      status: "draft",
      sections: [
        {
          heading: "1. Introduction",
          body: ["Write your technical perspective here."],
        },
      ],
    };
    setStore((prev) => ({ ...prev, articles: [next, ...prev.articles] }));
    setSelectedArticleId(id);
  };

  const deleteActiveArticle = () => {
    if (!activeArticle) return;
    const remaining = store.articles.filter((a) => a.id !== activeArticle.id);
    setStore((prev) => ({ ...prev, articles: remaining }));
    setSelectedArticleId(remaining[0]?.id || "");
  };

  // Project helpers
  const updateProject = (patch: Partial<ProjectItem>) => {
    if (!activeProject) return;
    setStore((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === activeProject.id ? { ...p, ...patch } : p
      ),
    }));
  };

  const createNewProject = () => {
    const id = `proj-${Date.now()}`;
    const next: ProjectItem = {
      id,
      slug: `custom-build-${Date.now().toString().slice(-4)}`,
      title: "New Engineering Project",
      subtitle: "Custom Full-Stack / AI Build",
      categoryId: "web-development",
      categoryLabel: "Web Development & Custom Software",
      year: "2026",
      role: "Full-Stack Software Engineer",
      clientOrContext: "Brivya Solutions",
      summary: "Concise description of what was engineered.",
      problem: "Core business or technical problem.",
      solution: "How the system solved it.",
      architectureNotes: ["Modular Next.js + TypeScript architecture"],
      stack: ["Next.js", "TypeScript", "PostgreSQL"],
      metrics: [{ label: "Status", value: "Live" }],
      coverImage: "/images/hero/hero-main-web-big.webp",
      gallery: [
        { src: "/images/hero/hero-main-web-big.webp", label: "Overview" },
      ],
      featuredOnHome: false,
      featuredOrder: 99,
      status: "draft",
      kind: "client",
    };
    setStore((prev) => ({ ...prev, projects: [next, ...prev.projects] }));
    setSelectedProjectId(id);
  };

  const deleteActiveProject = () => {
    if (!activeProject) return;
    const remaining = store.projects.filter((p) => p.id !== activeProject.id);
    setStore((prev) => ({ ...prev, projects: remaining }));
    setSelectedProjectId(remaining[0]?.id || "");
  };

  // Product helper
  const updateProduct = (patch: Partial<DigitalProduct>) => {
    if (!activeProduct) return;
    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === activeProduct.id ? { ...p, ...patch } : p
      ),
    }));
  };

  return (
    <div className={styles.shell}>
      <header className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              PRIVATE PORTFOLIO CMS · STORAGE: {storageBackend.toUpperCase()}
            </span>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 26,
                fontWeight: 400,
                margin: "2px 0 0",
              }}
            >
              {store.settings.fullName} — Studio Control
            </h1>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/" target="_blank" className={styles.btnGhost}>
              <span>View Live Site</span>
              <ExternalLink size={13} />
            </Link>
            <button
              type="button"
              disabled={saving}
              onClick={() => persistStore()}
              className={styles.btnPrimary}
            >
              <Save size={14} />
              <span>{saving ? "Saving..." : "Publish Changes"}</span>
            </button>
            <button type="button" onClick={handleLogout} className={styles.btnGhost}>
              <LogOut size={14} />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        {notice && (
          <div
            className={styles.statusBanner}
            style={{
              marginTop: 18,
              color: notice.type === "ok" ? "#a7f3d0" : "#fca5a5",
            }}
          >
            {notice.text}
          </div>
        )}

        <div className={styles.tabBar}>
          <button
            type="button"
            onClick={() => setTab("articles")}
            className={`${styles.tabBtn} ${tab === "articles" ? styles.tabBtnActive : ""}`}
          >
            Blog &amp; Writing ({store.articles.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("projects")}
            className={`${styles.tabBtn} ${tab === "projects" ? styles.tabBtnActive : ""}`}
          >
            Projects Archive ({store.projects.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("products")}
            className={`${styles.tabBtn} ${tab === "products" ? styles.tabBtnActive : ""}`}
          >
            Digital Products ({store.products.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("settings")}
            className={`${styles.tabBtn} ${tab === "settings" ? styles.tabBtnActive : ""}`}
          >
            Identity, Links &amp; Persistence
          </button>
        </div>

        {/* TAB 1: ARTICLES / BLOG CMS */}
        {tab === "articles" && (
          <div className={styles.workspaceGrid}>
            <div className={styles.listPanel}>
              <div style={{ padding: 14, borderBottom: "1px solid var(--hairline-dark)" }}>
                <button
                  type="button"
                  onClick={createNewArticle}
                  className={styles.btnPrimary}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <Plus size={14} />
                  <span>New Blog Article</span>
                </button>
              </div>
              {store.articles.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setSelectedArticleId(art.id)}
                  className={`${styles.listItem} ${
                    activeArticle?.id === art.id ? styles.listItemActive : ""
                  }`}
                >
                  <span className="mono-label" style={{ opacity: 0.7 }}>
                    {art.status.toUpperCase()} · {art.publishedAt}
                  </span>
                  <span style={{ fontWeight: 500, fontSize: 14 }}>{art.title}</span>
                </button>
              ))}
            </div>

            {activeArticle && (
              <div className={styles.editorPanel}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                    EDITING ARTICLE · /writing/{activeArticle.slug}
                  </span>
                  <div style={{ display: "flex", gap: 10 }}>
                    <Link
                      href={`/writing/${activeArticle.slug}`}
                      target="_blank"
                      className={styles.btnGhost}
                    >
                      <span>Preview</span>
                      <ExternalLink size={13} />
                    </Link>
                    <button
                      type="button"
                      onClick={deleteActiveArticle}
                      className={styles.btnDanger}
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Title</label>
                    <input
                      className={styles.input}
                      value={activeArticle.title}
                      onChange={(e) =>
                        updateArticle({
                          title: e.target.value,
                          slug:
                            activeArticle.title === "Untitled Engineering Article"
                              ? makeSlug(e.target.value)
                              : activeArticle.slug,
                        })
                      }
                    />
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Slug</label>
                    <input
                      className={styles.input}
                      value={activeArticle.slug}
                      onChange={(e) => updateArticle({ slug: makeSlug(e.target.value) })}
                    />
                  </div>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Status</label>
                    <select
                      className={styles.select}
                      value={activeArticle.status}
                      onChange={(e) =>
                        updateArticle({ status: e.target.value as "published" | "draft" })
                      }
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft (Hidden)</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Read Time</label>
                    <input
                      className={styles.input}
                      value={activeArticle.readTime}
                      onChange={(e) => updateArticle({ readTime: e.target.value })}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className="mono-label">Subtitle</label>
                  <input
                    className={styles.input}
                    value={activeArticle.subtitle}
                    onChange={(e) => updateArticle({ subtitle: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className="mono-label">SEO Excerpt</label>
                  <textarea
                    rows={2}
                    className={styles.textarea}
                    value={activeArticle.excerpt}
                    onChange={(e) => updateArticle({ excerpt: e.target.value })}
                  />
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Tags (comma-separated)</label>
                    <input
                      className={styles.input}
                      value={activeArticle.tags.join(", ")}
                      onChange={(e) =>
                        updateArticle({
                          tags: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Cover Image URL</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        className={styles.input}
                        value={activeArticle.coverImage || ""}
                        onChange={(e) => updateArticle({ coverImage: e.target.value })}
                      />
                      <label className={styles.btnGhost} style={{ cursor: "pointer" }}>
                        <Upload size={13} />
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleImageUpload(f, (url) => updateArticle({ coverImage: url }));
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: "1px solid var(--hairline-dark)",
                    paddingTop: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="mono-label">ARTICLE SECTIONS</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateArticle({
                          sections: [
                            ...activeArticle.sections,
                            {
                              heading: `${activeArticle.sections.length + 1}. New Section`,
                              body: [""],
                            },
                          ],
                        })
                      }
                      className={styles.btnGhost}
                    >
                      <Plus size={13} />
                      <span>Add Section</span>
                    </button>
                  </div>

                  {activeArticle.sections.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      style={{
                        border: "1px solid var(--hairline-dark)",
                        padding: 16,
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                      }}
                    >
                      <div style={{ display: "flex", gap: 10 }}>
                        <input
                          className={styles.input}
                          value={sec.heading}
                          placeholder="Section Heading"
                          onChange={(e) => {
                            const next = [...activeArticle.sections];
                            next[sIdx] = { ...sec, heading: e.target.value };
                            updateArticle({ sections: next });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = activeArticle.sections.filter((_, i) => i !== sIdx);
                            updateArticle({ sections: next });
                          }}
                          className={styles.btnDanger}
                        >
                          Remove
                        </button>
                      </div>
                      <textarea
                        rows={5}
                        className={styles.textarea}
                        placeholder="Paragraphs separated by blank lines"
                        value={sec.body.join("\n\n")}
                        onChange={(e) => {
                          const next = [...activeArticle.sections];
                          next[sIdx] = {
                            ...sec,
                            body: e.target.value.split(/\n\n+/).map((p) => p.trim()),
                          };
                          updateArticle({ sections: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROJECTS ARCHIVE */}
        {tab === "projects" && (
          <div className={styles.workspaceGrid}>
            <div className={styles.listPanel}>
              <div
                style={{
                  padding: 14,
                  borderBottom: "1px solid var(--hairline-dark)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <button
                  type="button"
                  onClick={createNewProject}
                  className={styles.btnPrimary}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <Plus size={14} />
                  <span>New Project Entry</span>
                </button>
                <input
                  className={styles.input}
                  placeholder="Filter projects..."
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                />
              </div>

              {filteredProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`${styles.listItem} ${
                    activeProject?.id === proj.id ? styles.listItemActive : ""
                  }`}
                >
                  <span className="mono-label" style={{ opacity: 0.7 }}>
                    {proj.featuredOnHome ? "★ FEATURED · " : ""}
                    {proj.categoryLabel}
                  </span>
                  <span style={{ fontWeight: 500, fontSize: 14 }}>{proj.title}</span>
                </button>
              ))}
            </div>

            {activeProject && (
              <div className={styles.editorPanel}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                    PROJECT · /work/{activeProject.slug}
                  </span>
                  <div style={{ display: "flex", gap: 10 }}>
                    <Link
                      href={`/work/${activeProject.slug}`}
                      target="_blank"
                      className={styles.btnGhost}
                    >
                      <span>View Case Study</span>
                      <ExternalLink size={13} />
                    </Link>
                    <button
                      type="button"
                      onClick={deleteActiveProject}
                      className={styles.btnDanger}
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Title</label>
                    <input
                      className={styles.input}
                      value={activeProject.title}
                      onChange={(e) => updateProject({ title: e.target.value })}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Slug</label>
                    <input
                      className={styles.input}
                      value={activeProject.slug}
                      onChange={(e) => updateProject({ slug: makeSlug(e.target.value) })}
                    />
                  </div>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Category</label>
                    <select
                      className={styles.select}
                      value={activeProject.categoryId}
                      onChange={(e) => {
                        const catId = e.target.value as CategoryId;
                        const meta = CATEGORY_DEFINITIONS.find((c) => c.id === catId);
                        updateProject({
                          categoryId: catId,
                          categoryLabel: meta?.label || activeProject.categoryLabel,
                        });
                      }}
                    >
                      {CATEGORY_DEFINITIONS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Status</label>
                    <select
                      className={styles.select}
                      value={activeProject.status}
                      onChange={(e) =>
                        updateProject({
                          status: e.target.value as ProjectItem["status"],
                        })
                      }
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="coming-soon">Coming Soon</option>
                    </select>
                  </div>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Role</label>
                    <input
                      className={styles.input}
                      value={activeProject.role}
                      onChange={(e) => updateProject({ role: e.target.value })}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Live Project URL (Optional)</label>
                    <input
                      className={styles.input}
                      value={activeProject.liveUrl || ""}
                      placeholder="https://..."
                      onChange={(e) => updateProject({ liveUrl: e.target.value })}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className="mono-label">Summary</label>
                  <textarea
                    rows={3}
                    className={styles.textarea}
                    value={activeProject.summary}
                    onChange={(e) => updateProject({ summary: e.target.value })}
                  />
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Stack (comma-separated)</label>
                    <input
                      className={styles.input}
                      value={activeProject.stack.join(", ")}
                      onChange={(e) =>
                        updateProject({
                          stack: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Cover Image Path / URL</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        className={styles.input}
                        value={activeProject.coverImage}
                        onChange={(e) => updateProject({ coverImage: e.target.value })}
                      />
                      <label className={styles.btnGhost} style={{ cursor: "pointer" }}>
                        <Upload size={13} />
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f)
                              handleImageUpload(f, (url) =>
                                updateProject({
                                  coverImage: url,
                                  gallery: [{ src: url, label: "Cover" }, ...activeProject.gallery],
                                })
                              );
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className={styles.row2}>
                  <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={activeProject.featuredOnHome}
                      onChange={(e) => updateProject({ featuredOnHome: e.target.checked })}
                    />
                    <span className="mono-label">Feature on Homepage Chapter 05</span>
                  </label>
                  <div className={styles.field}>
                    <label className="mono-label">Homepage Sort Order</label>
                    <input
                      type="number"
                      className={styles.input}
                      value={activeProject.featuredOrder}
                      onChange={(e) =>
                        updateProject({ featuredOrder: Number(e.target.value) || 99 })
                      }
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: DIGITAL PRODUCTS */}
        {tab === "products" && (
          <div className={styles.workspaceGrid}>
            <div className={styles.listPanel}>
              {store.products.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => setSelectedProductId(prod.id)}
                  className={`${styles.listItem} ${
                    activeProduct?.id === prod.id ? styles.listItemActive : ""
                  }`}
                >
                  <span className="mono-label" style={{ opacity: 0.7 }}>
                    {prod.index} · {prod.eyebrow}
                  </span>
                  <span style={{ fontWeight: 500, fontSize: 15 }}>{prod.title}</span>
                </button>
              ))}
            </div>

            {activeProduct && (
              <div className={styles.editorPanel}>
                <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                  PRODUCT {activeProduct.index} · /products/{activeProduct.slug}
                </span>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Title</label>
                    <input
                      className={styles.input}
                      value={activeProduct.title}
                      onChange={(e) => updateProduct({ title: e.target.value })}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Pricing</label>
                    <input
                      className={styles.input}
                      value={activeProduct.pricing}
                      onChange={(e) => updateProduct({ pricing: e.target.value })}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className="mono-label">Card Description</label>
                  <textarea
                    rows={2}
                    className={styles.textarea}
                    value={activeProduct.description}
                    onChange={(e) => updateProduct({ description: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className="mono-label">Market Pain Point Solved</label>
                  <textarea
                    rows={3}
                    className={styles.textarea}
                    value={activeProduct.painPoint}
                    onChange={(e) => updateProduct({ painPoint: e.target.value })}
                  />
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className="mono-label">Live Product URL</label>
                    <input
                      className={styles.input}
                      value={activeProduct.liveUrl}
                      onChange={(e) => updateProduct({ liveUrl: e.target.value })}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className="mono-label">Showcase Image</label>
                    <input
                      className={styles.input}
                      value={activeProduct.showcaseImage}
                      onChange={(e) => updateProduct({ showcaseImage: e.target.value })}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className="mono-label">Core Capabilities (one per line)</label>
                  <textarea
                    rows={5}
                    className={styles.textarea}
                    value={activeProduct.capabilities.join("\n")}
                    onChange={(e) =>
                      updateProduct({
                        capabilities: e.target.value
                          .split("\n")
                          .map((l) => l.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: IDENTITY, LINKS & PERSISTENCE */}
        {tab === "settings" && (
          <div className={styles.editorPanel} style={{ marginBottom: 64 }}>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              SITE SETTINGS &amp; IDENTITY
            </span>

            <div className={styles.row2}>
              <div className={styles.field}>
                <label className="mono-label">Full Name</label>
                <input
                  className={styles.input}
                  value={store.settings.fullName}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, fullName: e.target.value },
                    }))
                  }
                />
              </div>
              <div className={styles.field}>
                <label className="mono-label">Location</label>
                <input
                  className={styles.input}
                  value={store.settings.location}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, location: e.target.value },
                    }))
                  }
                />
              </div>
            </div>

            <div className={styles.row2}>
              <div className={styles.field}>
                <label className="mono-label">Contact Email</label>
                <input
                  className={styles.input}
                  value={store.settings.email}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, email: e.target.value },
                    }))
                  }
                />
              </div>
              <div className={styles.field}>
                <label className="mono-label">Formspree Endpoint</label>
                <input
                  className={styles.input}
                  value={store.settings.formspreeEndpoint}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, formspreeEndpoint: e.target.value },
                    }))
                  }
                />
              </div>
            </div>

            <div className={styles.row2}>
              <div className={styles.field}>
                <label className="mono-label">YouTube Channel URL (Optional)</label>
                <input
                  className={styles.input}
                  placeholder="https://youtube.com/@..."
                  value={store.settings.youtubeUrl}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, youtubeUrl: e.target.value },
                    }))
                  }
                />
              </div>
              <div className={styles.field}>
                <label className="mono-label">Availability Line</label>
                <input
                  className={styles.input}
                  value={store.settings.availabilityText}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, availabilityText: e.target.value },
                    }))
                  }
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className="mono-label">Short Biography (SEO &amp; Schema)</label>
              <textarea
                rows={3}
                className={styles.textarea}
                value={store.settings.bioShort}
                onChange={(e) =>
                  setStore((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, bioShort: e.target.value },
                  }))
                }
              />
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={store.settings.allowSearchIndexing}
                onChange={(e) =>
                  setStore((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, allowSearchIndexing: e.target.checked },
                  }))
                }
              />
              <span className="mono-label">
                Allow Search Indexing (Googlebot, Bingbot, OAI-SearchBot)
              </span>
            </label>

            <div
              style={{
                borderTop: "1px solid var(--hairline-dark)",
                paddingTop: 18,
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                alignItems: "center",
              }}
            >
              <button type="button" onClick={handleExportJson} className={styles.btnGhost}>
                <Download size={14} />
                <span>Export JSON Backup</span>
              </button>
              <label className={styles.btnGhost} style={{ cursor: "pointer" }}>
                <Upload size={14} />
                <span>Import JSON Backup</span>
                <input
                  type="file"
                  accept="application/json"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImportJson(f);
                  }}
                />
              </label>
              <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
                <Check size={12} style={{ verticalAlign: "middle" }} /> Active backend:{" "}
                {storageBackend}
              </span>
            </div>

            <div
              style={{
                border: "1px solid var(--hairline-dark)",
                background: "var(--ink-black)",
                padding: 16,
              }}
            >
              <p className="mono-label" style={{ color: "var(--muted-steel)", margin: "0 0 8px" }}>
                VERCEL PRODUCTION PERSISTENCE (SUPABASE TABLE SQL)
              </p>
              <p style={{ margin: "0 0 10px", fontSize: 13, color: "var(--stone)" }}>
                Locally, edits save straight to <code>data/cms-store.local.json</code>. When you
                deploy to Vercel, set <code>SUPABASE_URL</code> and{" "}
                <code>SUPABASE_SERVICE_ROLE_KEY</code> (or <code>GITHUB_TOKEN</code> +{" "}
                <code>GITHUB_REPO</code>) in Vercel Environment Variables and run this one-time SQL
                in Supabase:
              </p>
              <pre
                style={{
                  margin: 0,
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                  color: "var(--warm-ivory)",
                  overflowX: "auto",
                }}
              >{`create table if not exists portfolio_store (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz default now()
);`}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
