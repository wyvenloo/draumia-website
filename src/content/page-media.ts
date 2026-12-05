import { siteRoutes, type SiteRouteId } from "./routes.ts";

export interface ResponsiveMediaPair {
  id:
    | "hero"
    | `editorial-${number}`
    | `gallery-${number}`
    | `preview-${string}`;
  desktop: string;
  mobile: string;
  desktopSize: readonly [number, number];
  mobileSize: readonly [number, number];
  alt: string;
  placeholder: boolean;
}

export interface PageMediaSet {
  routeId: SiteRouteId;
  directory: string;
  items: readonly ResponsiveMediaPair[];
}

type MediaOrientation = "landscape" | "portrait";
type MediaItem = readonly [
  ResponsiveMediaPair["id"],
  MediaOrientation,
];

const sizes = {
  landscape: {
    desktop: [2400, 1600] as const,
    mobile: [1500, 1000] as const,
  },
  portrait: {
    desktop: [1600, 2400] as const,
    mobile: [1000, 1500] as const,
  },
} as const;

const placeholderPair = (
  directory: string,
  id: ResponsiveMediaPair["id"],
  orientation: MediaOrientation,
): ResponsiveMediaPair => {
  const size = sizes[orientation];
  const mobileSize = id === "hero" ? sizes.portrait.mobile : size.mobile;
  const aspect = orientation === "landscape" ? "3-2" : "2-3";
  const mobileAspect = id === "hero" ? "2-3" : aspect;
  return {
    id,
    desktop: `${directory}/${id}-desktop-${aspect}-q82.webp`,
    mobile: `${directory}/${id}-mobile-${mobileAspect}-q82.webp`,
    desktopSize: size.desktop,
    mobileSize,
    alt: `${routeLabel(directory)} ${mediaLabel(id)}`,
    placeholder: true,
  };
};

const routeLabel = (directory: string): string => directory
  .split("/")
  .filter(Boolean)
  .filter((segment) => segment !== "index")
  .join(" ")
  .replace(/\b\w/g, (letter) => letter.toUpperCase()) || "DRAUMIA";

const mediaLabel = (id: ResponsiveMediaPair["id"]): string => id
  .replace(/-/g, " ")
  .replace(/\b\w/g, (letter) => letter.toUpperCase());

const directoryForRoute = (routeId: SiteRouteId) => {
  const route = siteRoutes.find(({ id }) => id === routeId);
  if (!route) throw new Error(`Unknown page media route: ${routeId}`);
  const directorySegments = siteRoutes.some(({ parentId }) => parentId === route.id)
    ? [...route.segments, "index"]
    : route.segments;
  if (!directorySegments.length) throw new Error(`Page media requires route segments: ${routeId}`);
  return `/images/${directorySegments.join("/")}`;
};

const createMediaSet = (
  routeId: SiteRouteId,
  items: readonly MediaItem[],
): PageMediaSet => {
  const directory = directoryForRoute(routeId);
  return {
    routeId,
    directory,
    items: items.map(([id, orientation]) => placeholderPair(directory, id, orientation)),
  };
};

const standardItems = [
  ["hero", "landscape"],
  ["gallery-01", "landscape"],
  ["gallery-02", "landscape"],
  ["gallery-03", "landscape"],
] as const satisfies readonly MediaItem[];

const projectItems = [
  ...standardItems,
  ["gallery-04", "landscape"],
] as const satisfies readonly MediaItem[];

const heroItems = [["hero", "landscape"]] as const satisfies readonly MediaItem[];

const landingItems = (
  routeId: SiteRouteId,
  baseItems: readonly MediaItem[] = [["hero", "landscape"]],
) => [
  ...baseItems,
  ...siteRoutes
    .filter(({ parentId }) => parentId === routeId)
    .map((route): MediaItem => {
      const slug = route.segments.at(-1);
      if (!slug) {
        throw new Error(`Child preview requires a route slug: ${route.id}`);
      }
      return [`preview-${slug}`, "landscape"];
    }),
] satisfies readonly MediaItem[];

const homeMedia: PageMediaSet = {
  routeId: "home",
  directory: "/images",
  items: [
    {
      id: "hero",
      desktop: "/images/home/hero-main-desktop-3-2-q95.webp",
      mobile: "/images/home/hero-main-mobile-2-3-q95.webp",
      desktopSize: [2400, 1600],
      mobileSize: [1000, 1500],
      alt: "DRAUMIA whole-home interior composition",
      placeholder: false,
    },
  ],
};

export const pageMedia: Readonly<Record<SiteRouteId, PageMediaSet>> = {
  home: homeMedia,
  furniture: createMediaSet("furniture", landingItems("furniture")),
  "furniture-organic-modern": createMediaSet("furniture-organic-modern", standardItems),
  "furniture-modern-minimalism": createMediaSet("furniture-modern-minimalism", standardItems),
  "furniture-refined-contemporary": createMediaSet("furniture-refined-contemporary", standardItems),
  "furniture-mid-century-modern": createMediaSet("furniture-mid-century-modern", standardItems),
  "furniture-italian-modern": createMediaSet("furniture-italian-modern", standardItems),
  "furniture-bauhaus": createMediaSet("furniture-bauhaus", standardItems),
  bespoke: createMediaSet("bespoke", landingItems("bespoke")),
  "bespoke-interior-design": createMediaSet("bespoke-interior-design", standardItems),
  "bespoke-custom-cabinetry": createMediaSet("bespoke-custom-cabinetry", standardItems),
  "bespoke-kitchens-and-bathrooms": createMediaSet("bespoke-kitchens-and-bathrooms", standardItems),
  "bespoke-architectural-finishes": createMediaSet("bespoke-architectural-finishes", standardItems),
  "bespoke-door-and-wall-systems": createMediaSet("bespoke-door-and-wall-systems", standardItems),
  "bespoke-project-coordination": createMediaSet("bespoke-project-coordination", standardItems),
  projects: createMediaSet("projects", landingItems("projects")),
  "projects-villas-and-estates": createMediaSet("projects-villas-and-estates", projectItems),
  "projects-urban-residences": createMediaSet("projects-urban-residences", projectItems),
  "projects-commercial-interiors": createMediaSet("projects-commercial-interiors", projectItems),
  materials: createMediaSet("materials", landingItems("materials")),
  "materials-wood-and-veneer": createMediaSet("materials-wood-and-veneer", standardItems),
  "materials-stone-and-sintered-surfaces": createMediaSet("materials-stone-and-sintered-surfaces", standardItems),
  "materials-metal": createMediaSet("materials-metal", standardItems),
  "materials-leather-and-textiles": createMediaSet("materials-leather-and-textiles", standardItems),
  "materials-glass": createMediaSet("materials-glass", standardItems),
  "materials-innovative-materials": createMediaSet("materials-innovative-materials", standardItems),
  about: createMediaSet("about", standardItems),
  contact: createMediaSet("contact", heroItems),
};

const registeredRouteIds = new Set(siteRoutes.map(({ id }) => id));

export const getPageMedia = (routeId: SiteRouteId): PageMediaSet => {
  if (!registeredRouteIds.has(routeId)) throw new Error(`Unknown page media: ${routeId}`);
  const mediaSet = pageMedia[routeId];
  if (!mediaSet) throw new Error(`Unknown page media: ${routeId}`);
  return mediaSet;
};
