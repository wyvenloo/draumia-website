import type { SiteLocale } from "../i18n/locales.ts";

export interface SiteConfig {
  readonly name: string;
  readonly legalName: string;
  readonly description: string;
  readonly email: string;
  readonly whatsApp: string;
  readonly siteUrl: string;
  readonly defaultLocale: "en";
  readonly supportedLocales: readonly ["en", "cn"];
}

export const siteConfig: SiteConfig = {
  name: "Draumia",
  legalName: "Draumia Interiors",
  description: "Furniture, architectural systems and custom interiors composed into one complete living experience.",
  email: "emailexample@gmail.com",
  whatsApp: "+1 (213) 555-0199",
  siteUrl: "https://wyvenloo.github.io/draumia-website/",
  defaultLocale: "en",
  supportedLocales: ["en", "cn"],
};

export function publicPath(pathname: string): string {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + pathname;
}

export function absoluteUrl(pathname: string): string {
  return new URL(pathname.replace(/^\//, ""), siteConfig.siteUrl).toString();
}

export function localeHref(pathname: string, locale: SiteLocale): string {
  return absoluteUrl(locale === "cn" ? `/cn${pathname === "/" ? "" : pathname}` : pathname);
}
