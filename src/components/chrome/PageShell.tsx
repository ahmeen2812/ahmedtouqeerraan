import React from "react";
import type { PortfolioStore } from "@/types/portfolio";
import { ScrollProgressRail, SiteFooter, SiteHeader } from "./SiteChrome";
import { SubpageMotion } from "./SubpageMotion";

interface PageShellProps {
  store: PortfolioStore;
  surface?: "dark" | "ivory";
  children: React.ReactNode;
}

export function PageShell({ store, surface = "ivory", children }: PageShellProps) {
  return (
    <>
      <ScrollProgressRail />
      <SiteHeader surface={surface} fullName={store.settings.fullName} />
      <main
        id="main-content"
        className={surface === "dark" ? "surface-dark" : "surface-ivory"}
        style={{ paddingTop: 96, minHeight: "82vh" }}
      >
        <SubpageMotion>{children}</SubpageMotion>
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
