import type { LinkReference } from "./link-reference.ts";
import type { SiteRouteId } from "./routes.ts";

export interface MediaAsset {
  readonly id: string;
  readonly desktop: string;
  readonly mobile: string;
  readonly desktopSize: readonly [number, number];
  readonly mobileSize: readonly [number, number];
  readonly alt: string;
  readonly placeholder: boolean;
}

export interface HeroContent {
  readonly titleLines: readonly [string, string];
  readonly description: string;
  readonly scrollHint: string;
  readonly mediaId: string;
}

export interface PostHeroIntroContent {
  readonly kicker: string;
  readonly title: string;
  readonly body: string;
  readonly cta: { readonly label: string; readonly target: LinkReference };
}

export interface ActionContent {
  readonly label: string;
  readonly target: LinkReference;
}

export interface HomeActionsContent {
  readonly primary: ActionContent;
  readonly secondary: ActionContent;
}

export interface ProjectCardContent {
  readonly number: string;
  readonly title: string;
  readonly category: string;
  readonly location: string;
  readonly routeId: SiteRouteId;
  readonly mediaId: string;
}

export interface ProjectGridContent {
  readonly kicker: string;
  readonly title: string;
  readonly viewAllLabel: string;
  readonly items: readonly ProjectCardContent[];
}

export interface CategoryIndexItemRef {
  readonly number: string;
  readonly routeId: SiteRouteId;
}

export interface CategoryIndexContent {
  readonly title: string;
  readonly items: readonly CategoryIndexItemRef[];
}

export interface EditorialStudyItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly meta: readonly string[];
  readonly mediaId: string;
}

export interface EditorialStudiesContent {
  readonly ariaLabel: string;
  readonly items: readonly EditorialStudyItem[];
}

export interface ProcessStepItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly mediaId?: string;
}

export interface ProcessStepsContent {
  readonly sectionNumber: string;
  readonly kicker: string;
  readonly title: string;
  readonly body: string;
  readonly items: readonly ProcessStepItem[];
}

export interface BrandSectionItem {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly body: string;
}

export interface BrandSectionsContent {
  readonly sectionNumber: string;
  readonly kicker: string;
  readonly title: string;
  readonly body: string;
  readonly items: readonly BrandSectionItem[];
}

export interface ContactAction {
  readonly number: string;
  readonly label: string;
  readonly value: string;
  readonly target: LinkReference;
}

export interface ContactActionsContent {
  readonly sectionNumber: string;
  readonly kicker: string;
  readonly title: string;
  readonly body: string;
  readonly actions: readonly ContactAction[];
}

export interface RelatedRouteRef {
  readonly number: string;
  readonly routeId: SiteRouteId;
}

export interface RelatedRoutesContent {
  readonly sectionNumber: string;
  readonly kicker: string;
  readonly title: string;
  readonly items: readonly RelatedRouteRef[];
}

export interface CapabilityItem {
  readonly number: string;
  readonly title: string;
  readonly body: string;
  readonly mediaId: string;
}

export interface CapabilitiesContent {
  readonly title: string;
  readonly stageLabel: string;
  readonly items: readonly CapabilityItem[];
}

function shapeOf(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).sort(([left], [right]) => left.localeCompare(right)).map(([key, child]) => [key, shapeOf(child)]),
    );
  }
  return typeof value;
}

export function assertLocaleShape(english: unknown, chinese: unknown, label: string): void {
  const englishShape = JSON.stringify(shapeOf(english));
  const chineseShape = JSON.stringify(shapeOf(chinese));
  if (englishShape !== chineseShape) {
    throw new Error(`Locale content shape mismatch: ${label}`);
  }
}
