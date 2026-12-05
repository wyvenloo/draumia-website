import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { SiteShell } from "@/components/site-shell";
import { publicPath, absoluteUrl, siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — Whole-home interiors`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — Designed as a Whole`,
    description: siteConfig.description,
    type: "website",
    images: [absoluteUrl("/images/shared/social/social-share-responsive-1200-630-q92.webp")],
  },
  icons: {
    icon: [{ url: publicPath("/favicon.svg"), type: "image/svg+xml" }, { url: publicPath("/favicon.ico") }],
    apple: publicPath("/apple-touch-icon.png"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b1916",
};

export default function EnglishRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
