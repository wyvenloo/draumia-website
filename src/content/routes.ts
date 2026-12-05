import {
  applyLocalePrefix,
  getLocaleFromPathname,
  stripLocalePrefix as stripRegisteredLocalePrefix,
  type SiteLocale,
} from "../i18n/locales.ts";
import { getDictionary } from "../i18n/dictionaries/index.ts";

export type { SiteLocale } from "@/i18n/locales";
export type NavigationId = "furniture" | "bespoke" | "projects" | "materials" | "about" | "contact";

export interface SiteRouteDefinition {
  id: string;
  segments: readonly string[];
  parentId: string | null;
  navigationId: NavigationId | null;
}

export const siteRoutes = [
  {
    "id": "home",
    "segments": [],
    "parentId": null,
    "navigationId": null
  },
  {
    "id": "furniture",
    "segments": [
      "furniture"
    ],
    "parentId": null,
    "navigationId": "furniture"
  },
  {
    "id": "furniture-organic-modern",
    "segments": [
      "furniture",
      "organic-modern"
    ],
    "parentId": "furniture",
    "navigationId": "furniture"
  },
  {
    "id": "furniture-modern-minimalism",
    "segments": [
      "furniture",
      "modern-minimalism"
    ],
    "parentId": "furniture",
    "navigationId": "furniture"
  },
  {
    "id": "furniture-refined-contemporary",
    "segments": [
      "furniture",
      "refined-contemporary"
    ],
    "parentId": "furniture",
    "navigationId": "furniture"
  },
  {
    "id": "furniture-mid-century-modern",
    "segments": [
      "furniture",
      "mid-century-modern"
    ],
    "parentId": "furniture",
    "navigationId": "furniture"
  },
  {
    "id": "furniture-italian-modern",
    "segments": [
      "furniture",
      "italian-modern"
    ],
    "parentId": "furniture",
    "navigationId": "furniture"
  },
  {
    "id": "furniture-bauhaus",
    "segments": [
      "furniture",
      "bauhaus"
    ],
    "parentId": "furniture",
    "navigationId": "furniture"
  },
  {
    "id": "bespoke",
    "segments": [
      "bespoke"
    ],
    "parentId": null,
    "navigationId": "bespoke"
  },
  {
    "id": "bespoke-interior-design",
    "segments": [
      "bespoke",
      "interior-design"
    ],
    "parentId": "bespoke",
    "navigationId": "bespoke"
  },
  {
    "id": "bespoke-custom-cabinetry",
    "segments": [
      "bespoke",
      "custom-cabinetry"
    ],
    "parentId": "bespoke",
    "navigationId": "bespoke"
  },
  {
    "id": "bespoke-kitchens-and-bathrooms",
    "segments": [
      "bespoke",
      "kitchens-and-bathrooms"
    ],
    "parentId": "bespoke",
    "navigationId": "bespoke"
  },
  {
    "id": "bespoke-architectural-finishes",
    "segments": [
      "bespoke",
      "architectural-finishes"
    ],
    "parentId": "bespoke",
    "navigationId": "bespoke"
  },
  {
    "id": "bespoke-door-and-wall-systems",
    "segments": [
      "bespoke",
      "door-and-wall-systems"
    ],
    "parentId": "bespoke",
    "navigationId": "bespoke"
  },
  {
    "id": "bespoke-project-coordination",
    "segments": [
      "bespoke",
      "project-coordination"
    ],
    "parentId": "bespoke",
    "navigationId": "bespoke"
  },
  {
    "id": "projects",
    "segments": [
      "projects"
    ],
    "parentId": null,
    "navigationId": "projects"
  },
  {
    "id": "projects-villas-and-estates",
    "segments": [
      "projects",
      "villas-and-estates"
    ],
    "parentId": "projects",
    "navigationId": "projects"
  },
  {
    "id": "projects-urban-residences",
    "segments": [
      "projects",
      "urban-residences"
    ],
    "parentId": "projects",
    "navigationId": "projects"
  },
  {
    "id": "projects-commercial-interiors",
    "segments": [
      "projects",
      "commercial-interiors"
    ],
    "parentId": "projects",
    "navigationId": "projects"
  },
  {
    "id": "materials",
    "segments": [
      "materials"
    ],
    "parentId": null,
    "navigationId": "materials"
  },
  {
    "id": "materials-wood-and-veneer",
    "segments": [
      "materials",
      "wood-and-veneer"
    ],
    "parentId": "materials",
    "navigationId": "materials"
  },
  {
    "id": "materials-stone-and-sintered-surfaces",
    "segments": [
      "materials",
      "stone-and-sintered-surfaces"
    ],
    "parentId": "materials",
    "navigationId": "materials"
  },
  {
    "id": "materials-metal",
    "segments": [
      "materials",
      "metal"
    ],
    "parentId": "materials",
    "navigationId": "materials"
  },
  {
    "id": "materials-leather-and-textiles",
    "segments": [
      "materials",
      "leather-and-textiles"
    ],
    "parentId": "materials",
    "navigationId": "materials"
  },
  {
    "id": "materials-glass",
    "segments": [
      "materials",
      "glass"
    ],
    "parentId": "materials",
    "navigationId": "materials"
  },
  {
    "id": "materials-innovative-materials",
    "segments": [
      "materials",
      "innovative-materials"
    ],
    "parentId": "materials",
    "navigationId": "materials"
  },
  {
    "id": "about",
    "segments": [
      "about"
    ],
    "parentId": null,
    "navigationId": "about"
  },
  {
    "id": "contact",
    "segments": [
      "contact"
    ],
    "parentId": null,
    "navigationId": "about"
  }
] as const satisfies readonly SiteRouteDefinition[];

export type SiteRoute = (typeof siteRoutes)[number];
export type SiteRouteId = SiteRoute["id"];

export const navigationImages: Record<NavigationId, { desktop: string; mobile: string }> = {
  furniture: {
    desktop: "/images/shared/navigation/menu-collections-desktop-3-2-q80.webp",
    mobile: "/images/shared/navigation/menu-collections-mobile-3-2-q80.webp",
  },
  bespoke: {
    desktop: "/images/shared/navigation/menu-custom-desktop-3-2-q80.webp",
    mobile: "/images/shared/navigation/menu-custom-mobile-3-2-q80.webp",
  },
  projects: {
    desktop: "/images/shared/navigation/menu-interiors-desktop-3-2-q80.webp",
    mobile: "/images/shared/navigation/menu-interiors-mobile-3-2-q80.webp",
  },
  materials: {
    desktop: "/images/shared/navigation/menu-materials-desktop-3-2-q80.webp",
    mobile: "/images/shared/navigation/menu-materials-mobile-3-2-q80.webp",
  },
  about: {
    desktop: "/images/shared/navigation/menu-about-desktop-3-2-q80.webp",
    mobile: "/images/shared/navigation/menu-about-mobile-3-2-q80.webp",
  },
  contact: {
    desktop: "/images/shared/navigation/menu-contact-desktop-3-2-q80.webp",
    mobile: "/images/shared/navigation/menu-contact-mobile-3-2-q80.webp",
  },
};

const navigationOrder: readonly NavigationId[] = [
  "furniture",
  "bespoke",
  "projects",
  "materials",
  "about",
];

export function resolveRoute(segments: readonly string[]): SiteRoute | undefined {
  const routePath = segments.join("/");
  return siteRoutes.find((route) => route.segments.join("/") === routePath);
}

export function getRouteById(id: SiteRouteId): SiteRoute {
  const route = siteRoutes.find((candidate) => candidate.id === id);
  if (!route) throw new Error(`Unknown site route: ${id}`);
  return route;
}

export function getLocalizedPath(id: SiteRouteId, locale: SiteLocale): string {
  const route = getRouteById(id);
  const pathname = route.segments.length ? `/${route.segments.join("/")}` : "/";
  return applyLocalePrefix(pathname, locale);
}

export { getLocaleFromPathname };

export function stripLocalePrefix(pathname: string): string {
  return stripRegisteredLocalePrefix(pathname).pathname;
}

export function switchLocalePath(path: string, locale: SiteLocale): string {
  const url = new URL(path, "https://draumia.local");
  return `${applyLocalePrefix(url.pathname, locale)}${url.search}${url.hash}`;
}

export interface NavigationLink {
  id: string;
  label: string;
  href: string;
  routeId?: SiteRouteId;
}

export interface NavigationGroup {
  id: NavigationId;
  label: string;
  eyebrow: string;
  description: string;
  imageAlt: string;
  image: { desktop: string; mobile: string };
  href: string;
  cta: string;
  children: readonly NavigationLink[];
}

export function getNavigationGroups(locale: SiteLocale): NavigationGroup[] {
  const dictionary = getDictionary(locale);
  return navigationOrder.map((id) => {
    const route = getRouteById(id);
    const routeCopy = dictionary.routes[id];
    const children = id === "about"
      ? dictionary.aboutNavigation.map((anchor) => ({
          id: anchor.id,
          label: anchor.label,
          href: getLocalizedPath("about", locale) + "#" + anchor.hash,
        }))
      : siteRoutes
          .filter((candidate) => candidate.parentId === id)
          .map((child) => ({
            id: child.id,
            label: dictionary.routes[child.id].title,
            href: getLocalizedPath(child.id, locale),
            routeId: child.id,
          }));

    return {
      id,
      label: routeCopy.title,
      eyebrow: routeCopy.eyebrow,
      description: routeCopy.description,
      imageAlt: dictionary.routePage.navigationImageAlt(routeCopy.title),
      image: navigationImages[id],
      href: getLocalizedPath(route.id, locale),
      cta: dictionary.routePage.viewAll(routeCopy.title),
      children,
    };
  });
}

export function getContactNavigationGroup(locale: SiteLocale): NavigationGroup {
  const dictionary = getDictionary(locale);
  const href = getLocalizedPath("contact", locale);
  const children = [
    {
      id: "contact-free-quote",
      label: dictionary.routePage.freeQuote,
      href: href + "#project-enquiry",
    },
  ];

  return {
    id: "contact",
    label: dictionary.routes.contact.title,
    eyebrow: dictionary.routes.contact.eyebrow,
    description: dictionary.routes.contact.description,
    imageAlt: dictionary.routePage.navigationImageAlt(dictionary.routes.contact.title),
    image: navigationImages.contact,
    href,
    cta: dictionary.routePage.viewAll(dictionary.routes.contact.title),
    children,
  };
}

export function getFooterNavigationGroups(locale: SiteLocale): NavigationGroup[] {
  return [
    ...getNavigationGroups(locale),
    getContactNavigationGroup(locale),
  ];
}
