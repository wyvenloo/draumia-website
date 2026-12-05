import type {
  SiteRoute,
  SiteRouteId,
} from "../content/routes.ts";

export type InternalPageKind = "landing" | "detail" | "about" | "contact";

const landingIds = new Set<SiteRouteId>([
  "furniture",
  "bespoke",
  "projects",
  "materials",
]);

export function getInternalPageKind(route: SiteRoute): InternalPageKind {
  if (landingIds.has(route.id)) return "landing";
  if (route.id === "about") return "about";
  if (route.id === "contact") return "contact";
  if (
    route.parentId
    && landingIds.has(route.parentId as SiteRouteId)
  ) {
    return "detail";
  }
  throw new Error(`Unsupported internal route kind: ${route.id}`);
}
