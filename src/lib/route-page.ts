import {
  getRouteById,
  resolveRoute,
  siteRoutes,
  type SiteLocale,
  type SiteRoute,
} from "../content/routes.ts";
import { getDictionary } from "../i18n/dictionaries/index.ts";
import { resolveSeo } from "../content/seo.ts";

export interface RoutePageModel {
  route: SiteRoute;
  parent: SiteRoute | null;
  siblings: SiteRoute[];
  locale: SiteLocale;
}

export function getAboutSections(locale: SiteLocale) {
  return getDictionary(locale).aboutSections;
}

export function getRoutePageModel(
  segments: readonly string[],
  locale: SiteLocale,
): RoutePageModel | null {
  const route = resolveRoute(segments);
  if (!route || route.id === "home") return null;

  const parent = route.parentId ? getRouteById(route.parentId) : null;
  const siblingParentId = parent ? parent.id : route.id;
  const siblings = siteRoutes.filter((candidate) => candidate.parentId === siblingParentId);

  return { route, parent, siblings, locale };
}

export function getRouteMetadata(segments: readonly string[], locale: SiteLocale) {
  const route = resolveRoute(segments);
  if (!route) return null;
  const seo = resolveSeo(route.id, locale);
  return {
    title: seo.title,
    description: seo.description,
    keywords: [...seo.keywords],
    alternates: {
      canonical: seo.canonical,
      languages: seo.hreflang,
    },
    openGraph: {
      title: seo.openGraph.title,
      description: seo.openGraph.description,
      url: seo.openGraph.url,
      type: "website" as const,
      images: [seo.openGraph.image],
    },
    twitter: {
      card: "summary_large_image" as const,
      images: [seo.openGraph.image],
    },
  };
}

export function getStaticRouteParams() {
  return siteRoutes
    .filter((route) => route.id !== "home")
    .map((route) => ({ segments: [...route.segments] }));
}
