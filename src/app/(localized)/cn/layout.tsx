import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../../globals.css";
import { SiteShell } from "@/components/site-shell";
import { publicPath, absoluteUrl, siteConfig } from "@/content/site-config";
import { getDictionary } from "@/i18n/dictionaries";
import { localeRegistry } from "@/i18n/locales";

const locale = "cn" as const;

export function generateMetadata(): Metadata {
  const dictionary = getDictionary(locale);
  const description = dictionary.site.meta.description;
  const homeTitle = dictionary.routes.home.title;
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    icons: {
      icon: [{ url: publicPath("/favicon.svg"), type: "image/svg+xml" }, { url: publicPath("/favicon.ico") }],
      apple: publicPath("/apple-touch-icon.png"),
    },
    title: { default: `${siteConfig.name} — ${homeTitle}`, template: `%s — ${siteConfig.name}` },
    description,
    openGraph: { title: `${siteConfig.name} — ${homeTitle}`, description, type: "website", images: [absoluteUrl("/images/shared/social/social-share-responsive-1200-630-q92.webp")] },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1b1916" };

export default function ChineseRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang={localeRegistry[locale].htmlLang}><body><SiteShell>{children}</SiteShell></body></html>;
}
