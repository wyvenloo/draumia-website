import type { SiteRouteId } from "./routes.ts";
import type { PageMediaSet } from "./page-media.ts";
import type { PageContent } from "../i18n/dictionaries/page-content/en.ts";

export type TemplateKind =
  | "home"
  | "category-landing"
  | "furniture-detail"
  | "service-detail"
  | "project-detail"
  | "material-detail"
  | "about"
  | "contact";

export type LocalizedPageContent = Readonly<{
  en: PageContent;
  cn: PageContent;
}>;

export interface PageRegistryEntry<TTemplate extends TemplateKind = TemplateKind> {
  readonly routeId: SiteRouteId;
  readonly template: TTemplate;
  readonly contentEntry: LocalizedPageContent;
  readonly mediaEntry: PageMediaSet;
}

export type TemplateContentMap = {
  home: LocalizedPageContent;
  "category-landing": LocalizedPageContent;
  "furniture-detail": LocalizedPageContent;
  "service-detail": LocalizedPageContent;
  "project-detail": LocalizedPageContent;
  "material-detail": LocalizedPageContent;
  about: LocalizedPageContent;
  contact: LocalizedPageContent;
};

export type TemplateMediaMap = {
  [TTemplate in TemplateKind]: PageMediaSet;
};

export function definePage<TTemplate extends TemplateKind>(
  entry: PageRegistryEntry<TTemplate>,
): PageRegistryEntry<TTemplate> {
  return entry;
}
