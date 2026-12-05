import { resolveRoute } from "../content/routes.ts";
import type { SiteLocale } from "../i18n/locales.ts";
import {
  getEditorialPageModel,
  type EditorialPageModel,
} from "./page-model.ts";

export function resolveEditorialRoute(
  segments: readonly string[],
  locale: SiteLocale,
): EditorialPageModel | null {
  const route = resolveRoute(segments);
  if (!route || route.id === "home") return null;
  return getEditorialPageModel(route.id, locale);
}
