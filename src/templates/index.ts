import { pageRegistry } from "@/content/registry";
import type { SiteRouteId } from "@/content/routes";
import type { TemplateKind } from "@/content/template-contracts";

export { HomeTemplate } from "./home";
export { CategoryLandingTemplate } from "./category-landing";
export { FurnitureDetailTemplate } from "./furniture-detail";
export { ServiceDetailTemplate } from "./service-detail";
export { ProjectDetailTemplate } from "./project-detail";
export { MaterialDetailTemplate } from "./material-detail";
export { AboutTemplate } from "./about";
export { ContactTemplate } from "./contact";

export function getTemplateForRoute(routeId: SiteRouteId): TemplateKind {
  return pageRegistry[routeId].template;
}
