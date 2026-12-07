import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isAdminAuthenticated, isValidSecretPath } from "@/lib/auth";
import { detectStorageBackend, readStore } from "@/lib/storage";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private Studio Console",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function SecretPortalPage({
  params,
}: {
  params: Promise<{ secret: string }>;
}) {
  const { secret } = await params;

  if (!isValidSecretPath(secret)) {
    notFound();
  }

  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLoginClient secret={secret} />;
  }

  const store = await readStore();
  const backend = detectStorageBackend();

  return <AdminDashboardClient initialStore={store} storageBackend={backend} />;
}
