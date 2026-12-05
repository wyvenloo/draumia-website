import {
  pageDefinitions,
  type PageDefinition,
  type PageFamily,
  type PageLayoutVariant,
} from "../content/page-definitions.ts";
import {
  pageMedia,
  type PageMediaSet,
  type ResponsiveMediaPair,
} from "../content/page-media.ts";
import {
  getLocalizedPath,
  siteRoutes,
  type SiteRoute,
  type SiteRouteId,
} from "../content/routes.ts";
import { getDictionary } from "../i18n/dictionaries/index.ts";
import type {
  AboutPageContent,
  CategoryDetailPageContent,
  CategoryLandingPageContent,
  ContactPageContent,
  PageContent,
  PageStep,
  PageStudy,
} from "../i18n/dictionaries/page-content/en.ts";
import type { SiteLocale } from "../i18n/locales.ts";
import {
  getInternalPageKind,
  type InternalPageKind,
} from "./page-kind.ts";

export interface ResolvedPageStudy extends PageStudy {
  media: ResponsiveMediaPair;
}

export interface ResolvedPageStep extends PageStep {
  media: ResponsiveMediaPair | undefined;
}

export interface EditorialRelatedRoute {
  routeId: SiteRouteId;
  route: SiteRoute;
  label: string;
  description: string;
  href: string;
}

export interface CategoryIndexRoute extends EditorialRelatedRoute {
  preview: ResponsiveMediaPair;
}

export interface EditorialPageModelBase<TContent extends PageContent> {
  route: SiteRoute;
  locale: SiteLocale;
  definition: PageDefinition;
  pageKind: InternalPageKind;
  family: Exclude<PageFamily, "home">;
  layoutVariant: Exclude<PageLayoutVariant, "home">;
  content: TContent;
  media: PageMediaSet;
  heroMedia: ResponsiveMediaPair;
  heroImageAlt: string;
  studies: readonly ResolvedPageStudy[];
  steps: readonly ResolvedPageStep[];
  relatedRoutes: readonly EditorialRelatedRoute[];
}

export interface CategoryLandingPageModel extends EditorialPageModelBase<CategoryLandingPageContent> {
  pageKind: "landing";
  children: readonly CategoryIndexRoute[];
}

export interface CategoryDetailPageModel extends EditorialPageModelBase<CategoryDetailPageContent> {
  pageKind: "detail";
  parent: EditorialRelatedRoute;
  siblings: readonly EditorialRelatedRoute[];
}

export interface AboutPageModel extends EditorialPageModelBase<AboutPageContent> {
  pageKind: "about";
}

export interface ContactPageModel extends EditorialPageModelBase<ContactPageContent> {
  pageKind: "contact";
}

export type EditorialPageModel =
  | CategoryLandingPageModel
  | CategoryDetailPageModel
  | AboutPageModel
  | ContactPageModel;

function requireReferencedMedia(
  routeId: SiteRouteId,
  mediaSet: PageMediaSet,
  mediaId: string,
  usage: string,
): ResponsiveMediaPair {
  const media = mediaSet.items.find(({ id }) => id === mediaId);
  if (!media) {
    throw new Error(
      `Missing referenced media for ${routeId}: ${mediaId} (${usage})`,
    );
  }
  return media;
}

export function getEditorialPageModel(
  routeId: SiteRouteId | string,
  locale: SiteLocale,
): EditorialPageModel | null {
  const route = siteRoutes.find((candidate) => candidate.id === routeId);
  if (!route || route.id === "home") return null;

  const definition = pageDefinitions[route.id];
  if (!definition) {
    throw new Error(`Missing page definition for ${route.id}`);
  }
  if (definition.family === "home" || definition.layoutVariant === "home") {
    throw new Error(`Invalid Home page definition for internal route ${route.id}`);
  }

  const dictionary = getDictionary(locale);
  const content = dictionary.pageContent[route.id];
  if (!content) {
    throw new Error(`Missing page content for ${route.id} in locale ${locale}`);
  }

  const mediaSet = pageMedia[definition.mediaSet as SiteRouteId];
  if (!mediaSet) {
    throw new Error(
      `Missing page media for ${route.id} (media set ${definition.mediaSet})`,
    );
  }
  if (mediaSet.routeId !== route.id) {
    throw new Error(
      `Page media mismatch for ${route.id}: received ${mediaSet.routeId}`,
    );
  }

  const heroMedia = requireReferencedMedia(route.id, mediaSet, "hero", "hero");
  const studies = ("studies" in content ? content.studies : []).map((study, index): ResolvedPageStudy => ({
    ...study,
    media: requireReferencedMedia(
      route.id,
      mediaSet,
      study.mediaId,
      `study ${index + 1}`,
    ),
  }));
  const steps = ("steps" in content ? content.steps : []).map((step, index): ResolvedPageStep => ({
    ...step,
    media: step.mediaId
      ? requireReferencedMedia(
          route.id,
          mediaSet,
          step.mediaId,
          `step ${index + 1}`,
        )
      : undefined,
  }));

  const localizedRouteCopy = dictionary.routes[route.id];
  if (!localizedRouteCopy) {
    throw new Error(`Missing localized route copy for ${route.id} in locale ${locale}`);
  }

  const relatedRoutes = definition.relatedRouteIds.map(
    (relatedRouteId): EditorialRelatedRoute => {
      const relatedRoute = siteRoutes.find(({ id }) => id === relatedRouteId);
      if (!relatedRoute) {
        throw new Error(
          `Missing related route ${relatedRouteId} referenced by ${route.id}`,
        );
      }
      const relatedCopy = dictionary.routes[relatedRouteId];
      if (!relatedCopy) {
        throw new Error(
          `Missing localized related-route copy for ${relatedRouteId} in locale ${locale}`,
        );
      }
      return {
        routeId: relatedRouteId,
        route: relatedRoute,
        label: relatedCopy.title,
        description: dictionary.pageContent[relatedRouteId].hero.description,
        href: getLocalizedPath(relatedRouteId, locale),
      };
    },
  );

  const pageKind = getInternalPageKind(route);
  const base = {
    route,
    locale,
    definition,
    pageKind,
    family: definition.family,
    layoutVariant: definition.layoutVariant,
    content,
    media: mediaSet,
    heroMedia,
    heroImageAlt: dictionary.routePage.imageAlt(localizedRouteCopy.title),
    studies,
    steps,
    relatedRoutes,
  };

  if (pageKind === "landing") {
    const children = relatedRoutes.map((relatedRoute) => {
      const slug = relatedRoute.route.segments.at(-1);
      const preview = mediaSet.items.find(({ id }) => id === `preview-${slug}`);
      if (!preview) {
        throw new Error(
          `Missing landing preview for ${route.id}: ${relatedRoute.routeId}`,
        );
      }
      return {
        ...relatedRoute,
        preview,
      };
    });
    return {
      ...base,
      content: content as CategoryLandingPageContent,
      pageKind,
      children,
    };
  }

  if (pageKind === "detail") {
    const parent = relatedRoutes.find(({ routeId }) => routeId === route.parentId);
    if (!parent) {
      throw new Error(`Missing parent route model for ${route.id}`);
    }
    return {
      ...base,
      content: content as CategoryDetailPageContent,
      pageKind,
      parent,
      siblings: relatedRoutes.filter(({ routeId }) => routeId !== route.parentId),
    };
  }

  if (pageKind === "about") {
    return {
      ...base,
      content: content as AboutPageContent,
      pageKind,
    };
  }

  return {
    ...base,
    content: content as ContactPageContent,
    pageKind,
  };
}
