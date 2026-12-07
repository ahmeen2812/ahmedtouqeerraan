"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import styles from "@/components/chrome/SharedPages.module.css";

interface ContactFormClientProps {
  email: string;
  endpoint: string;
}

export function ContactFormClient({ email, endpoint }: ContactFormClientProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("Custom Software & SaaS Architecture");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          subject: topic,
          message,
        }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Unable to deliver message right now.");
      }

      setStatus("sent");
      setName("");
      setSenderEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Submission failed.");
    }
  };

  return (
    <div className={styles.twoCol}>
      <div>
        <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
          DIRECT CHANNELS
        </span>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 3vw, 40px)",
            fontWeight: 400,
            margin: "12px 0 18px",
          }}
        >
          Start a technical or product conversation.
        </h2>
        <p style={{ color: "var(--graphite)", margin: "0 0 28px" }}>
          Reach out directly for custom full-stack software, SaaS product development, AI workflow
          automation, Google Workspace add-ons, or engineering leadership through Brivya Solutions.
        </p>

        <div className={styles.hairlineTable}>
          <div className={styles.hairlineRow}>
            <span className="mono-label">Email</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14 }}>{email}</span>
            <button
              type="button"
              onClick={handleCopy}
              className={styles.filterBtn}
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <div className={styles.hairlineRow}>
            <span className="mono-label">Location</span>
            <span>Mozzamabad, Sargodha, Punjab, Pakistan</span>
            <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
              PKT (UTC+5)
            </span>
          </div>
        </div>
      </div>

      <div>
        {status === "sent" ? (
          <div
            style={{
              padding: 32,
              border: "1px solid var(--ink-black)",
              backgroundColor: "var(--stone)",
            }}
          >
            <span className="mono-label">MESSAGE RECEIVED</span>
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 32,
                fontWeight: 400,
                margin: "10px 0 10px",
              }}
            >
              Thank you — your message has been delivered.
            </h3>
            <p style={{ margin: "0 0 20px", color: "var(--graphite)" }}>
              I review inquiries personally and will respond to your email shortly.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className={styles.solidBtn}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <label htmlFor="contact-name" className="mono-label">
                01 · Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ahmed / Client Name"
                style={{
                  width: "100%",
                  background: "transparent",
                  border: 0,
                  borderBottom: "1px solid var(--ink-black)",
                  padding: "12px 0",
                  fontSize: 16,
                }}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mono-label">
                02 · Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@company.com"
                style={{
                  width: "100%",
                  background: "transparent",
                  border: 0,
                  borderBottom: "1px solid var(--ink-black)",
                  padding: "12px 0",
                  fontSize: 16,
                }}
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="mono-label">
                03 · Focus Area
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                style={{
                  width: "100%",
                  background: "var(--warm-ivory)",
                  border: 0,
                  borderBottom: "1px solid var(--ink-black)",
                  padding: "12px 0",
                  fontSize: 16,
                }}
              >
                <option value="Custom Software & SaaS Architecture">
                  Custom Software &amp; SaaS Architecture
                </option>
                <option value="AI Agents & Business Automation">
                  AI Agents &amp; Business Automation
                </option>
                <option value="Google Workspace Add-on Development">
                  Google Workspace Add-on Development
                </option>
                <option value="Brivya Product Inquiry">Brivya Product Inquiry</option>
                <option value="Engineering Leadership / Advisory">
                  Engineering Leadership / Advisory
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="mono-label">
                04 · Project Context
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your goals, architecture scope, or timeline..."
                style={{
                  width: "100%",
                  background: "transparent",
                  border: 0,
                  borderBottom: "1px solid var(--ink-black)",
                  padding: "12px 0",
                  fontSize: 16,
                  resize: "vertical",
                }}
              />
            </div>

            {status === "error" && (
              <p style={{ margin: 0, color: "#991b1b", fontSize: 14 }}>
                {errorMsg} You can also email directly at {email}.
              </p>
            )}

            <div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className={styles.solidBtn}
              >
                <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
