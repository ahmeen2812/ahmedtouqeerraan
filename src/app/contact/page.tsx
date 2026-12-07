import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/storage";
import { buildWebPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import { PageShell } from "@/components/chrome/PageShell";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import styles from "@/components/chrome/SharedPages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ahmed Touqeer Raan directly for software engineering, SaaS builds, AI automation, Google Workspace add-ons, or Brivya Solutions inquiries.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const store = await readStore();

  return (
    <PageShell store={store} surface="ivory">
      <JsonLd
        data={buildWebPageSchema(store, {
          type: "ContactPage",
          path: "/contact",
          name: "Contact",
          description:
            "Contact Ahmed Touqeer Raan directly for software engineering, SaaS builds, AI automation, Google Workspace add-ons, or Brivya Solutions inquiries.",
        })}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <span className="mono-label" style={{ color: "var(--muted-steel)" }}>
            CONTACT · {store.settings.location}
          </span>
          <h1 className={styles.pageTitle}>Let&apos;s build something meaningful.</h1>
          <p className={styles.pageLead}>{store.settings.availabilityText}</p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className="container">
          <ContactFormClient
            email={store.settings.email}
            endpoint={store.settings.formspreeEndpoint}
          />
        </div>
      </section>
    </PageShell>
  );
}
