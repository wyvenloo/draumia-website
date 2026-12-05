import { pageContentByRoute } from "./pages/index.ts";
import { pageDefinitions } from "./page-definitions.ts";
import { pageMedia } from "./page-media.ts";
import { siteRoutes, type SiteRouteId } from "./routes.ts";
import {
  definePage,
  type PageRegistryEntry,
  type TemplateKind,
} from "./template-contracts.ts";

const templateForRoute = (routeId: SiteRouteId): TemplateKind => {
  if (routeId === "home") return "home";
  if (routeId === "about") return "about";
  if (routeId === "contact") return "contact";
  if (siteRoutes.some(({ parentId }) => parentId === routeId)) return "category-landing";

  const definition = pageDefinitions[routeId];
  if (definition.family === "project") return "project-detail";
  if (definition.family === "service") return "service-detail";
  if (definition.family === "collection") {
    return routeId.startsWith("materials-") ? "material-detail" : "furniture-detail";
  }
  throw new Error(`Cannot map route to a template: ${routeId}`);
};

const createEntry = (routeId: SiteRouteId): PageRegistryEntry => {
  const contentEntry = pageContentByRoute[routeId];
  const mediaEntry = pageMedia[routeId];
  if (!contentEntry) throw new Error(`Missing content entry for ${routeId}`);
  if (!mediaEntry) throw new Error(`Missing media entry for ${routeId}`);
  return definePage({
    routeId,
    template: templateForRoute(routeId),
    contentEntry,
    mediaEntry,
  });
};

export const pageRegistry = Object.fromEntries(
  siteRoutes.map(({ id }) => [id, createEntry(id)]),
) as Readonly<Record<SiteRouteId, PageRegistryEntry>> satisfies Readonly<
  Record<SiteRouteId, PageRegistryEntry>
>;

export function getPageRegistryEntry(routeId: SiteRouteId): PageRegistryEntry {
  const entry = pageRegistry[routeId];
  if (!entry) throw new Error(`Unknown page registry entry: ${routeId}`);
  return entry;
}
