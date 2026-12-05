import { getDictionary } from "../i18n/dictionaries/index.ts";
import { localeRegistry, type SiteLocale } from "../i18n/locales.ts";
import { getLocalizedPath, type SiteRouteId } from "./routes.ts";
import { absoluteUrl, siteConfig } from "./site-config.ts";

export interface LocalizedSeoContent {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly ogTitle: string;
  readonly ogDescription: string;
  readonly ogImageMediaId: string;
}

export interface ResolvedSeo {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly canonical: string;
  readonly hreflang: Readonly<Record<"en" | (typeof localeRegistry)["cn"]["hreflang"] | "x-default", string>>;
  readonly openGraph: {
    readonly title: string;
    readonly description: string;
    readonly url: string;
    readonly image: string;
    readonly ogImageMediaId: string;
  };
}

export const socialImagePath = "/images/shared/social/social-share-responsive-1200-630-q92.webp";

const seoCopy = (routeId: SiteRouteId, locale: SiteLocale): LocalizedSeoContent => {
  const dictionary = getDictionary(locale);
  const route = dictionary.routes[routeId];
  const content = dictionary.pageContent[routeId];
  if (!route || !content) throw new Error(`Missing SEO source content for ${routeId}/${locale}`);
  return {
    title: route.title,
    description: content.hero.description,
    keywords: [route.title, "DRAUMIA", "interior design"],
    ogTitle: route.title,
    ogDescription: content.hero.description,
    ogImageMediaId: "social-share",
  };
};

export function resolveSeo(routeId: SiteRouteId, locale: SiteLocale): ResolvedSeo {
  const copy = seoCopy(routeId, locale);
  const pathname = getLocalizedPath(routeId, locale);
  const englishPath = getLocalizedPath(routeId, "en");
  const chinesePath = getLocalizedPath(routeId, "cn");
  return {
    title: copy.title,
    description: copy.description,
    keywords: copy.keywords,
    canonical: absoluteUrl(pathname),
    hreflang: {
      en: absoluteUrl(englishPath),
      [localeRegistry.cn.hreflang]: absoluteUrl(chinesePath),
      "x-default": absoluteUrl(englishPath),
    },
    openGraph: {
      title: copy.ogTitle,
      description: copy.ogDescription,
      url: absoluteUrl(pathname),
      image: absoluteUrl(socialImagePath),
      ogImageMediaId: copy.ogImageMediaId,
    },
  };
}

export function getSitemapUrls(): readonly string[] {
  return Object.keys(getDictionary("en").routes).flatMap((routeId) => {
    const typedRouteId = routeId as SiteRouteId;
    return siteConfig.supportedLocales.map((locale) => absoluteUrl(getLocalizedPath(typedRouteId, locale)));
  });
}
