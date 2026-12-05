import type { SiteRouteId } from "./routes.ts";

export type LinkReference =
  | { readonly routeId: SiteRouteId }
  | {
      readonly href: string;
      readonly kind: "external" | "mailto" | "tel";
    };
