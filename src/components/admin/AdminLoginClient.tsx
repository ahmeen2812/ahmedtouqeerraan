"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import styles from "./AdminPanel.module.css";

interface AdminLoginClientProps {
  secret: string;
}

export function AdminLoginClient({ secret }: AdminLoginClientProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret, password }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Authentication failed.");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid passcode.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.shell}>
      <div className={styles.loginWrap}>
        <div className={styles.loginCard}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Lock size={16} />
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              PRIVATE STUDIO CONSOLE
            </span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 32,
              fontWeight: 400,
              margin: "0 0 10px",
            }}
          >
            Owner Verification
          </h1>
          <p style={{ margin: "0 0 24px", color: "var(--stone)", fontSize: 14 }}>
            Enter your admin passcode to manage articles, projects, products, and site settings.
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className={styles.field}>
              <label htmlFor="admin-pass" className="mono-label">
                Passcode
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                placeholder="Enter ADMIN_PASSWORD"
              />
            </div>

            {error && (
              <p style={{ margin: 0, color: "#fca5a5", fontSize: 13 }}>{error}</p>
            )}

            <button type="submit" disabled={loading} className={styles.btnPrimary}>
              {loading ? "Verifying..." : "Unlock Admin Studio"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
