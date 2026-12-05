import { siteRoutes, type SiteRouteId } from "./routes.ts";

export type PageFamily = "home" | "collection" | "service" | "project" | "brand";
export type PageLayoutVariant =
  | "home"
  | "editorial-offset"
  | "material-study"
  | "process-led"
  | "cinematic-rail"
  | "brand-sections"
  | "contact";

export interface PageDefinition {
  routeId: SiteRouteId;
  family: PageFamily;
  mediaSet: string;
  layoutVariant: PageLayoutVariant;
  relatedRouteIds: readonly SiteRouteId[];
}

const furnitureRouteIds = [
  "furniture-organic-modern",
  "furniture-modern-minimalism",
  "furniture-refined-contemporary",
  "furniture-mid-century-modern",
  "furniture-italian-modern",
  "furniture-bauhaus",
] as const satisfies readonly SiteRouteId[];

const bespokeRouteIds = [
  "bespoke-interior-design",
  "bespoke-custom-cabinetry",
  "bespoke-kitchens-and-bathrooms",
  "bespoke-architectural-finishes",
  "bespoke-door-and-wall-systems",
  "bespoke-project-coordination",
] as const satisfies readonly SiteRouteId[];

const projectRouteIds = [
  "projects-villas-and-estates",
  "projects-urban-residences",
  "projects-commercial-interiors",
] as const satisfies readonly SiteRouteId[];

const materialRouteIds = [
  "materials-wood-and-veneer",
  "materials-stone-and-sintered-surfaces",
  "materials-metal",
  "materials-leather-and-textiles",
  "materials-glass",
  "materials-innovative-materials",
] as const satisfies readonly SiteRouteId[];

const relatedGroupRoutes = (parentId: SiteRouteId, routeIds: readonly SiteRouteId[], routeId: SiteRouteId) => [
  parentId,
  ...routeIds.filter((candidate) => candidate !== routeId),
] as const;

export const pageDefinitions: Readonly<Record<SiteRouteId, PageDefinition>> = {
  home: {
    routeId: "home",
    family: "home",
    mediaSet: "home",
    layoutVariant: "home",
    relatedRouteIds: ["furniture", "bespoke", "projects", "materials", "about"],
  },
  furniture: {
    routeId: "furniture",
    family: "collection",
    mediaSet: "furniture",
    layoutVariant: "editorial-offset",
    relatedRouteIds: furnitureRouteIds,
  },
  "furniture-organic-modern": {
    routeId: "furniture-organic-modern",
    family: "collection",
    mediaSet: "furniture-organic-modern",
    layoutVariant: "editorial-offset",
    relatedRouteIds: relatedGroupRoutes("furniture", furnitureRouteIds, "furniture-organic-modern"),
  },
  "furniture-modern-minimalism": {
    routeId: "furniture-modern-minimalism",
    family: "collection",
    mediaSet: "furniture-modern-minimalism",
    layoutVariant: "editorial-offset",
    relatedRouteIds: relatedGroupRoutes("furniture", furnitureRouteIds, "furniture-modern-minimalism"),
  },
  "furniture-refined-contemporary": {
    routeId: "furniture-refined-contemporary",
    family: "collection",
    mediaSet: "furniture-refined-contemporary",
    layoutVariant: "editorial-offset",
    relatedRouteIds: relatedGroupRoutes("furniture", furnitureRouteIds, "furniture-refined-contemporary"),
  },
  "furniture-mid-century-modern": {
    routeId: "furniture-mid-century-modern",
    family: "collection",
    mediaSet: "furniture-mid-century-modern",
    layoutVariant: "editorial-offset",
    relatedRouteIds: relatedGroupRoutes("furniture", furnitureRouteIds, "furniture-mid-century-modern"),
  },
  "furniture-italian-modern": {
    routeId: "furniture-italian-modern",
    family: "collection",
    mediaSet: "furniture-italian-modern",
    layoutVariant: "editorial-offset",
    relatedRouteIds: relatedGroupRoutes("furniture", furnitureRouteIds, "furniture-italian-modern"),
  },
  "furniture-bauhaus": {
    routeId: "furniture-bauhaus",
    family: "collection",
    mediaSet: "furniture-bauhaus",
    layoutVariant: "editorial-offset",
    relatedRouteIds: relatedGroupRoutes("furniture", furnitureRouteIds, "furniture-bauhaus"),
  },
  bespoke: {
    routeId: "bespoke",
    family: "service",
    mediaSet: "bespoke",
    layoutVariant: "process-led",
    relatedRouteIds: bespokeRouteIds,
  },
  "bespoke-interior-design": {
    routeId: "bespoke-interior-design",
    family: "service",
    mediaSet: "bespoke-interior-design",
    layoutVariant: "process-led",
    relatedRouteIds: relatedGroupRoutes("bespoke", bespokeRouteIds, "bespoke-interior-design"),
  },
  "bespoke-custom-cabinetry": {
    routeId: "bespoke-custom-cabinetry",
    family: "service",
    mediaSet: "bespoke-custom-cabinetry",
    layoutVariant: "process-led",
    relatedRouteIds: relatedGroupRoutes("bespoke", bespokeRouteIds, "bespoke-custom-cabinetry"),
  },
  "bespoke-kitchens-and-bathrooms": {
    routeId: "bespoke-kitchens-and-bathrooms",
    family: "service",
    mediaSet: "bespoke-kitchens-and-bathrooms",
    layoutVariant: "process-led",
    relatedRouteIds: relatedGroupRoutes("bespoke", bespokeRouteIds, "bespoke-kitchens-and-bathrooms"),
  },
  "bespoke-architectural-finishes": {
    routeId: "bespoke-architectural-finishes",
    family: "service",
    mediaSet: "bespoke-architectural-finishes",
    layoutVariant: "process-led",
    relatedRouteIds: relatedGroupRoutes("bespoke", bespokeRouteIds, "bespoke-architectural-finishes"),
  },
  "bespoke-door-and-wall-systems": {
    routeId: "bespoke-door-and-wall-systems",
    family: "service",
    mediaSet: "bespoke-door-and-wall-systems",
    layoutVariant: "process-led",
    relatedRouteIds: relatedGroupRoutes("bespoke", bespokeRouteIds, "bespoke-door-and-wall-systems"),
  },
  "bespoke-project-coordination": {
    routeId: "bespoke-project-coordination",
    family: "service",
    mediaSet: "bespoke-project-coordination",
    layoutVariant: "process-led",
    relatedRouteIds: relatedGroupRoutes("bespoke", bespokeRouteIds, "bespoke-project-coordination"),
  },
  projects: {
    routeId: "projects",
    family: "project",
    mediaSet: "projects",
    layoutVariant: "cinematic-rail",
    relatedRouteIds: projectRouteIds,
  },
  "projects-villas-and-estates": {
    routeId: "projects-villas-and-estates",
    family: "project",
    mediaSet: "projects-villas-and-estates",
    layoutVariant: "cinematic-rail",
    relatedRouteIds: relatedGroupRoutes("projects", projectRouteIds, "projects-villas-and-estates"),
  },
  "projects-urban-residences": {
    routeId: "projects-urban-residences",
    family: "project",
    mediaSet: "projects-urban-residences",
    layoutVariant: "cinematic-rail",
    relatedRouteIds: relatedGroupRoutes("projects", projectRouteIds, "projects-urban-residences"),
  },
  "projects-commercial-interiors": {
    routeId: "projects-commercial-interiors",
    family: "project",
    mediaSet: "projects-commercial-interiors",
    layoutVariant: "cinematic-rail",
    relatedRouteIds: relatedGroupRoutes("projects", projectRouteIds, "projects-commercial-interiors"),
  },
  materials: {
    routeId: "materials",
    family: "collection",
    mediaSet: "materials",
    layoutVariant: "material-study",
    relatedRouteIds: materialRouteIds,
  },
  "materials-wood-and-veneer": {
    routeId: "materials-wood-and-veneer",
    family: "collection",
    mediaSet: "materials-wood-and-veneer",
    layoutVariant: "material-study",
    relatedRouteIds: relatedGroupRoutes("materials", materialRouteIds, "materials-wood-and-veneer"),
  },
  "materials-stone-and-sintered-surfaces": {
    routeId: "materials-stone-and-sintered-surfaces",
    family: "collection",
    mediaSet: "materials-stone-and-sintered-surfaces",
    layoutVariant: "material-study",
    relatedRouteIds: relatedGroupRoutes("materials", materialRouteIds, "materials-stone-and-sintered-surfaces"),
  },
  "materials-metal": {
    routeId: "materials-metal",
    family: "collection",
    mediaSet: "materials-metal",
    layoutVariant: "material-study",
    relatedRouteIds: relatedGroupRoutes("materials", materialRouteIds, "materials-metal"),
  },
  "materials-leather-and-textiles": {
    routeId: "materials-leather-and-textiles",
    family: "collection",
    mediaSet: "materials-leather-and-textiles",
    layoutVariant: "material-study",
    relatedRouteIds: relatedGroupRoutes("materials", materialRouteIds, "materials-leather-and-textiles"),
  },
  "materials-glass": {
    routeId: "materials-glass",
    family: "collection",
    mediaSet: "materials-glass",
    layoutVariant: "material-study",
    relatedRouteIds: relatedGroupRoutes("materials", materialRouteIds, "materials-glass"),
  },
  "materials-innovative-materials": {
    routeId: "materials-innovative-materials",
    family: "collection",
    mediaSet: "materials-innovative-materials",
    layoutVariant: "material-study",
    relatedRouteIds: relatedGroupRoutes("materials", materialRouteIds, "materials-innovative-materials"),
  },
  about: {
    routeId: "about",
    family: "brand",
    mediaSet: "about",
    layoutVariant: "brand-sections",
    relatedRouteIds: ["contact"],
  },
  contact: {
    routeId: "contact",
    family: "brand",
    mediaSet: "contact",
    layoutVariant: "contact",
    relatedRouteIds: ["about"],
  },
};

const registeredRouteIds = new Set(siteRoutes.map(({ id }) => id));

export const getPageDefinition = (routeId: SiteRouteId): PageDefinition => {
  if (!registeredRouteIds.has(routeId)) throw new Error(`Unknown page definition: ${routeId}`);
  const definition = pageDefinitions[routeId];
  if (!definition) throw new Error(`Unknown page definition: ${routeId}`);
  return definition;
};
