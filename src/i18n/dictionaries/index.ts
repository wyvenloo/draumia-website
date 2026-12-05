import { routeCopy } from "./route-copy.ts";
import { pageContentByRoute } from "../../content/pages/index.ts";
import type { SiteLocale } from "../locales.ts";
import { enDictionaryContent } from "./en.ts";
import { cnDictionaryContent } from "./cn.ts";
import type {
  PageContent,
  PageStep,
  PageStudy,
} from "./page-content/en.ts";

export type { PageContent, PageStep, PageStudy };

type PageContentDictionary = Readonly<
  Record<keyof typeof routeCopy.en, PageContent>
>;

export const pageContent: Readonly<
  Record<SiteLocale, PageContentDictionary>
> = {
  en: Object.fromEntries(
    Object.entries(pageContentByRoute).map(([routeId, content]) => [routeId, content.en]),
  ) as unknown as PageContentDictionary,
  cn: Object.fromEntries(
    Object.entries(pageContentByRoute).map(([routeId, content]) => [routeId, content.cn]),
  ) as unknown as PageContentDictionary,
};

const en = {
  ...enDictionaryContent,
  pageContent: pageContent.en,
  aboutNavigation: [
    { id: "about-integrated-design", hash: "integrated-design", label: "Integrated Design" },
    { id: "about-bespoke-production", hash: "bespoke-production", label: "Bespoke Production" },
    { id: "about-material-technical-resolution", hash: "material-technical-resolution", label: "Material & Technical Resolution" },
    { id: "about-project-delivery", hash: "project-delivery", label: "Project Delivery" },
  ],
  aboutSections: [
    {
      id: "integrated-design",
      title: "Integrated Design",
      body: "We begin with the architecture, the people who will use the space and the way the interior needs to function. Planning, proportion, circulation, furniture, cabinetry, materials and lighting are developed together, so decisions made in one part of the project continue to support the whole.",
    },
    {
      id: "bespoke-production",
      title: "Bespoke Production",
      body: "Custom cabinetry, furniture and architectural elements are developed with production in view from the beginning. Dimensions, materials, construction, hardware, finishes and junctions are resolved before fabrication, allowing design intent to move into production with greater clarity, consistency and control.",
    },
    {
      id: "material-technical-resolution",
      title: "Material & Technical Resolution",
      body: "Stone layouts, timber grain, metal finishes, upholstery, lighting, hardware, tolerances and installation conditions are considered as connected details rather than isolated specifications. Samples and technical decisions are reviewed in context so that material, construction and appearance remain aligned in the finished interior.",
    },
    {
      id: "global-service",
      title: "Project Delivery",
      body: "Drawings, approvals, samples, production schedules, site conditions, delivery and installation are coordinated as one connected process. By maintaining continuity between design and execution, we reduce the gaps that can appear between what was envisioned, what was made and what ultimately arrives on site.",
    },
  ],
  routePage: {
    continueExploring: "Continue exploring",
    contactStudio: "Contact the studio",
    startProject: "Start a project",
    freeQuote: "Request a Private Consultation",
    contactTitle: "Let us compose the whole space.",
    imageAlt: (title: string) => `${title} interior`,
    navigationImageAlt: (title: string) => `${title} interior`,
    viewAll: (title: string) => `View all ${title.toLowerCase()}`,
  },
};

type RouteDictionary = {
  [RouteId in keyof typeof routeCopy.en]: {
    title: string;
    eyebrow: string;
    description: string;
  };
};

type DictionaryShape = Omit<typeof en, "routes"> & {
  routes: RouteDictionary;
};

const zhCn = {
  ...cnDictionaryContent,
  pageContent: pageContent.cn,
  aboutNavigation: [
    { id: "about-integrated-design", hash: "integrated-design", label: "整體設計" },
    { id: "about-bespoke-production", hash: "bespoke-production", label: "訂造製作" },
    { id: "about-material-technical-resolution", hash: "material-technical-resolution", label: "物料與技術深化" },
    { id: "about-project-delivery", hash: "project-delivery", label: "項目落實" },
  ],
  aboutSections: [
    {
      id: "integrated-design",
      title: "整體設計",
      body: "我們從建築條件、使用空間的人，以及室內真正需要如何運作開始。空間規劃、比例、動線、傢俬、櫃體、物料與燈光同步發展，讓項目中每一處作出的決定，都能持續回應並支持整體。",
    },
    {
      id: "bespoke-production",
      title: "訂造製作",
      body: "訂造櫃體、傢俬與建築元素，從設計初期便同步考慮實際製作。尺寸、物料、結構、五金、飾面與接口均在生產前逐一深化，讓設計意圖能以更清晰、一致而可控的方式進入製作階段。",
    },
    {
      id: "material-technical-resolution",
      title: "物料與技術深化",
      body: "石材排版、木紋走向、金屬飾面、軟包、燈光、五金、施工公差與安裝條件，並非彼此獨立的規格，而是相互關聯的設計細節。我們將實物樣板與技術決定放回整體空間中共同審視，讓物料、構造與最終視覺效果在完成後仍然保持一致。",
    },
    {
      id: "project-delivery",
      title: "項目落實",
      body: "從圖則、方案確認、樣板、生產排程與現場條件，到交付及安裝，各個環節均作為同一個連貫流程持續統籌。透過維持設計與執行之間的連續性，我們盡量減少「原本構想」、「實際製作」與「最終現場呈現」之間可能出現的落差，讓最初確立的設計意圖真正貫徹至落成。",
    },
  ],
  routePage: {
    continueExploring: "繼續探索",
    contactStudio: "聯繫我們",
    startProject: "開啓項目",
    freeQuote: "歡迎聯繫我們",
    contactTitle: "讓我們共同構成完整空間。",
    imageAlt: (title: string) => `${title}空間`,
    navigationImageAlt: (title: string) => `${title}室內場景`,
    viewAll: (title: string) => `查看全部${title}`,
  },
} satisfies DictionaryShape;

export const dictionaries = {
  en,
  cn: zhCn,
} satisfies Record<SiteLocale, DictionaryShape>;

export type SiteDictionary = DictionaryShape;

export function getDictionary(locale: SiteLocale): SiteDictionary {
  return dictionaries[locale];
}
