import React from "react";
import { readStore } from "@/lib/storage";
import { buildHomepageGraph } from "@/lib/schema";
import { JsonLd } from "@/components/chrome/JsonLd";
import {
  ScrollProgressRail,
  SiteFooter,
  SiteHeader,
} from "@/components/chrome/SiteChrome";
import { HomeExperience } from "@/components/home/HomeExperience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const store = await readStore();
  const schema = buildHomepageGraph(store);

  return (
    <>
      <JsonLd data={schema} />
      <ScrollProgressRail />
      <SiteHeader surface="auto" fullName={store.settings.fullName} revealOnScroll />
      <main>
        <HomeExperience store={store} />
      </main>
      <SiteFooter
        fullName={store.settings.fullName}
        email={store.settings.email}
        location={store.settings.location}
        companyName={store.settings.companyName}
        companyUrl={store.settings.companyUrl}
      />
    </>
  );
}
