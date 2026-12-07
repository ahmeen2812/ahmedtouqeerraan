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

  const seoDescription =
    "Ahmed Touqeer Raan is the Founder, CEO & Software Engineer at Brivya Solutions, building AI-powered software, SaaS products, full-stack applications and intelligent business automation systems.";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${store.settings.fullName} | Founder, CEO & Software Engineer`,
      template: `%s · ${store.settings.fullName}`,
    },
    description: seoDescription,
    applicationName: store.settings.fullName,
    authors: [{ name: store.settings.fullName, url: SITE_URL }],
    creator: store.settings.fullName,
    publisher: store.settings.fullName,
    category: "Technology",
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
      types: {
        "text/plain": "/llms.txt",
      },
    },
    robots: allowIndexing
      ? {
          index: true,
          follow: true,
          nocache: false,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : { index: false, follow: false },
    openGraph: {
      type: "profile",
      firstName: "Ahmed",
      lastName: "Raan",
      username: "ahmeen2812",
      locale: "en_US",
      url: SITE_URL,
      siteName: store.settings.fullName,
      title: `${store.settings.fullName} | Founder, CEO & Software Engineer`,
      description: seoDescription,
      images: [
        {
          url: "/images/portrait/portrait-wide.webp",
          width: 1600,
          height: 900,
          type: "image/webp",
          alt: `${store.settings.fullName} — Founder, CEO & Software Engineer`,
        },
        {
          url: "/images/portrait/portrait-square.webp",
          width: 1200,
          height: 1200,
          type: "image/webp",
          alt: `${store.settings.fullName} — Studio Portrait`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@ahmedtouqeerr",
      site: "@ahmedtouqeerr",
      title: `${store.settings.fullName} | Founder, CEO & Software Engineer`,
      description: seoDescription,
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
