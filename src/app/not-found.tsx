import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main
      className="surface-dark"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
      }}
    >
      <div style={{ maxWidth: 520, textAlign: "center" }}>
        <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
          404 · ROUTE NOT FOUND
        </span>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: 400,
            margin: "14px 0 12px",
          }}
        >
          This architectural blueprint does not exist.
        </h1>
        <p style={{ color: "var(--stone)", margin: "0 0 28px" }}>
          Return to the homepage or explore the complete engineering archive.
        </p>
        <Link href="/" className="arch-link mono-label">
          <ArrowLeft size={14} />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
