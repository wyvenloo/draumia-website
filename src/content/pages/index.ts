import { enPageContent } from "../../i18n/dictionaries/page-content/en.ts";
import { zhCnPageContent } from "../../i18n/dictionaries/page-content/cn.ts";

export const pageContentByRoute = {
  ...Object.fromEntries((Object.keys(enPageContent) as Array<keyof typeof enPageContent>).map((routeId) => [routeId, {
    en: enPageContent[routeId],
    cn: zhCnPageContent[routeId],
  }])),
} as const;
