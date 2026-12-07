import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/chrome/SmoothScrollProvider";
import { SITE_URL } from "@/lib/site-config";
import { readStore } from "@/lib/storage";

const grotesk = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const editorial = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

export async function generateMetadata(): Promise<Metadata> {
  const store = await readStore();
  const allowIndexing =
    process.env.ALLOW_SEARCH_INDEXING !== "false" &&
    store.settings.allowSearchIndexing;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${store.settings.fullName} — Founder & CEO of ${store.settings.companyName} | Software Engineer`,
      template: `%s · ${store.settings.fullName}`,
    },
    description: store.settings.bioShort,
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
      shortcut: ["/favicon.ico"],
    },
    alternates: {
      canonical: "/",
    },
    robots: allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      url: SITE_URL,
      siteName: store.settings.fullName,
      title: `${store.settings.fullName} — Architecture of an Engineer`,
      description: store.settings.bioShort,
      images: [
        {
          url: "/images/portrait/portrait-wide.webp",
          width: 1600,
          height: 900,
          alt: `${store.settings.fullName} — Studio Portrait`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@ahmedtouqeerr",
      title: `${store.settings.fullName} — Founder & CEO of ${store.settings.companyName}`,
      description: store.settings.bioShort,
      images: ["/images/portrait/portrait-wide.webp"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${editorial.variable} ${plexMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="film-grain" aria-hidden="true" />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
