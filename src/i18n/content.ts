import {
  defaultLocale,
  isSiteLocale,
  localeRegistry,
  normalizeLocale,
  supportedLocales,
  type SiteLocale,
} from "./locales.ts";

export type LanguageCode = SiteLocale;

export interface LocalizedContent {
  meta: { description: string };
  common: {
    homeLabel: string;
    primaryNavigationLabel: string;
    footerNavigationLabel: string;
    openNavigation: string;
    closeNavigation: string;
    explore: string;
    language: string;
    selectLanguage: string;
  };
  hero: {
    titleLines: readonly [string, string];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollPrompt: string;
  };
  editorial: { kicker: string; title: string; body: string; cta: string };
  projects: {
    title: string;
    cards: readonly {
      title: string;
      location: string;
      category: string;
      alt: string;
    }[];
  };
  capabilities: {
    title: string;
    stageLabel: string;
    items: readonly {
      title: string;
      body: string;
      imageAlt: string;
    }[];
  };
  contact: {
    formTitle: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    location: string;
    service: string;
    servicePlaceholder: string;
    services: readonly { value: string; label: string }[];
    message: string;
    messagePlaceholder: string;
    attachment: string;
    attachmentHint: string;
    attachmentFormatError: string;
    attachmentSizeError: string;
    removeAttachment: string;
    requiredField: string;
    optional: string;
    website: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    turnstileRequired: string;
    detailsTitle: string;
    detailsBody: string;
  };
  footer: {
    companyName: string;
    socialLabel: string;
    socialLinks: readonly { platform: string; label: string; href: string }[];
    contactButtonLabel: string;
    copyrightLabel: string;
  };
}

export const languageOptions = supportedLocales.map((code) => ({
  code,
  label: localeRegistry[code].label,
}));

export const defaultLanguage: LanguageCode = defaultLocale;

const en: LocalizedContent = {
  meta: {
    description:
      "DRAUMIA provides complete whole-home interior services, from interior design and furnishing to fit-out, delivery and installation.",
  },
  common: {
    homeLabel: "Go to DRAUMIA homepage",
    primaryNavigationLabel: "Primary navigation",
    footerNavigationLabel: "Footer navigation",
    openNavigation: "Open menu",
    closeNavigation: "Close menu",
    explore: "Explore",
    language: "Language",
    selectLanguage: "Select language",
  },
  hero: {
    titleLines: ["One Home", "One Vision"],
    description: "Turnkey whole-home interiors, uniting design, furnishings, custom cabinetry and architectural finishes through one coordinated process—from first concept through delivery and installation.",
    primaryCta: "Start a Conversation",
    secondaryCta: "Explore Our Work",
    scrollPrompt: "Scroll to Explore",
  },
  editorial: {
    kicker: "Our Whole-Home Approach",
    title: "One vision, coordinated across every part of the home.",
    body: "We coordinate the people, products and decisions behind your project from the outset, keeping every stage aligned from design through delivery and installation.",
    cta: "Explore Our Approach",
  },
  projects: {
    title: "Homes designed around the way you live.",
    cards: [
      {
        title: "SOFT FORMS QUIET LIVING",
        location: "FURNISHINGS",
        category: "UPHOLSTERED FORMS, STONE & DARK WOOD",
        alt: "Warm walnut living room with low modular seating",
      },
      {
        title: "WARMTH BUILT IN",
        location: "CUSTOM INTERIORS",
        category: "WALNUT MILLWORK, BUILT-INS & INTEGRATED LIGHTING",
        alt: "Contemporary penthouse living space with stone and soft evening light",
      },
      {
        title: "CONTRAST IN BALANCE",
        location: "KITCHENS & CABINETRY",
        category: "CUSTOM CABINETRY, STONE & GLAZED TILE",
        alt: "Garden-facing villa interior with neutral furniture and architectural glazing",
      },
    ],
  },
  capabilities: {
    title: "The Whole Home, Considered",
    stageLabel: "DRAUMIA",
    items: [
      {
        title: "FURNISHINGS",
        body: "Furniture, lighting, rugs and decorative pieces selected or custom-made to bring comfort, proportion and character to each room.",
        imageAlt: "Low-profile seating and walnut cabinetry in a contemporary living room",
      },
      {
        title: "CUSTOM",
        body: "Cabinetry, kitchens, wardrobes, vanities, doors, stone and architectural finishes made specifically for each space.",
        imageAlt: "Integrated wall systems and custom cabinetry in a stone-lined penthouse",
      },
      {
        title: "INTERIOR",
        body: "Space planning, materials and details developed together to create a clear direction for the entire home.",
        imageAlt: "Custom-made furniture in a garden villa",
      },
      {
        title: "COMPLETION",
        body: "Production, logistics, delivery and installation coordinated to carry the design through to the finished home.",
        imageAlt: "Furniture and architectural systems integrated within a contemporary interior",
      },
    ],
  },
  contact: {
    formTitle: "Request a Private Consultation",
    name: "Name",
    email: "Email Address",
    phone: "Phone or WhatsApp (optional)",
    company: "Company (optional)",
    location: "Project Location",
    service: "Services of Interest",
    servicePlaceholder: "Choose a Service",
    services: [
      { value: "whole-home-interior", label: "Turnkey Whole-Home Interior" },
      { value: "custom-cabinetry", label: "Custom Cabinetry" },
      { value: "furniture", label: "Furniture & Furnishing" },
      { value: "renovation-coordination", label: "Fit-Out & Project Coordination" },
      { value: "other", label: "Other" },
    ],
    message: "Tell Us About Your Project",
    messagePlaceholder: "Share the project location, scope, target timing and priorities.",
    attachment: "Reference file (optional, PDF, JPG, JPEG or PNG, up to 3MB)",
    attachmentHint: "",
    attachmentFormatError: "Unsupported file format. Please upload a PDF, JPG, JPEG or PNG file.",
    attachmentSizeError: "File is too large. Maximum file size is 3MB.",
    removeAttachment: "Remove file",
    requiredField: "This field is required.",
    optional: "Optional",
    website: "Website",
    submit: "Send Project Enquiry",
    submitting: "Submitting…",
    success: "Thank you—your enquiry has been sent to DRAUMIA.",
    error: "Your enquiry could not be sent. Please try again or email us directly.",
    turnstileRequired: "Please complete the security check.",
    detailsTitle: "Contact DRAUMIA",
    detailsBody: "For direct enquiries, contact our studio by email or WhatsApp.",
  },
  footer: {
    companyName: "FOSHAN DRAUMIA INTERIOR CO., LTD",
    socialLabel: "Social media",
    socialLinks: [
      { platform: "facebook", label: "Facebook", href: "#" },
      { platform: "youtube", label: "YouTube", href: "#" },
      { platform: "x", label: "X", href: "#" },
      { platform: "threads", label: "Threads", href: "#" },
      { platform: "instagram", label: "Instagram", href: "#" },
      { platform: "tiktok", label: "TikTok", href: "#" },
    ],
    contactButtonLabel: "CONTACT",
    copyrightLabel: "©",
  },
};

const zh: LocalizedContent = {
  meta: {
    description: "DRAUMIA 以室內設計、訂造木作、建築飾面與傢俬配置，統籌成一個完整而連貫的家居。",
  },
  common: {
    homeLabel: "前往 DRAUMIA 首頁", 
    primaryNavigationLabel: "主要導覽", 
    footerNavigationLabel: "頁尾導覽", 
    openNavigation: "開啟選單", 
    closeNavigation: "關閉選單", 
    explore: "探索", 
    language: "語言", 
    selectLanguage: "選擇語言", 
  },
  hero: { 
    titleLines: ["一宅一境", "一脈貫之"],
    description: "從室內設計、傢俬與軟裝、訂造櫃體以至建築飾面，DRAUMIA 將全屋各項環節納入同一套統籌流程，由最初構思一直延伸至交付與安裝，讓每一個決定彼此呼應。",
    primaryCta: "歡迎聯繫我們",
    secondaryCta: "探索我們的作品",
    scrollPrompt: "向下探索",
  },
  editorial: {
    kicker: "我們的服務理念",
    title: "同一脈絡，貫穿全屋每一處。",
    body: "我們從項目之初便統籌當中的人員、產品與關鍵決策，讓設計、製作、交付與安裝環環相扣，確保每一個階段始終沿着同一方向推進。",
    cta: "探索我們的方法",
  },
  projects: {
    title: "以生活方式為本，打造理想居所。",
    cards: [
      {
        title: "柔形靜居",
        location: "傢俬與軟裝",
        category: "柔和軟包造型、石材與深色木材",
        alt: "配有低矮模塊化座椅的溫潤胡桃木客廳",
      },
      {
        title: "暖意融於其中",
        location: "訂造內裝",
        category: "胡桃木木作、訂造固定傢俬與整合照明",
        alt: "融合石材與柔和暮色的現代頂層公寓",
      },
      {
        title: "相映成衡",
        location: "廚房與櫃體",
        category: "訂造櫃體、石材與釉面磚",
        alt: "面向花園、配有中性傢俬與建築玻璃的別墅空間",
      },
    ],
  },
  capabilities: {
    title: " 全屋皆有考量",
    stageLabel: "DRAUMIA",
    items: [
      {
        title: "傢俬軟裝",
        body:
          "傢俬、燈飾、地毯與陳設經精心挑選或按需訂造，在舒適度、尺度與氣質之間取得平衡，讓每個空間既各具性格，又彼此呼應。",
        imageAlt:
          "現代客廳內的低矮座椅與胡桃木訂造櫃體",
      },
      {
        title: "全屋訂造",
        body:
          "從櫃體、廚房、衣櫃、浴室櫃及門，到石材與建築飾面，皆因應空間尺度、功能需要與整體設計專門訂造。",
        imageAlt:
          "石材頂層住宅內的整合牆面系統與訂造櫃體",
      },
      {
        title: "室內設計",
        body:
          "從空間規劃、物料選擇到細部設計同步推進，為整個住宅建立清晰而一致的設計方向。",
        imageAlt:
          "花園別墅內的度身訂造傢俬",
      },
      {
        title: "上門交付",
        body:
          "由生產、物流、交付至安裝全程統籌，讓設計意圖從圖紙延續至現場，直至整個空間完整呈現。",
        imageAlt:
          "傢俬與建築系統融入同一個現代室內空間",
      },
    ],
  },
  contact: {
    formTitle: "歡迎聯繫我們",
    name: "姓名",
    email: "電郵地址",
    phone: "電話／WhatsApp (選填)",
    company: "公司 (選填)",
    location: "項目地點",
    service: "所需服務",
    servicePlaceholder: "請選擇服務",
    services: [
      { value: "whole-home-interior", label: "全屋室內設計" },
      { value: "custom-cabinetry", label: "訂造櫃體" },
      { value: "furniture", label: "傢俬配置" },
      { value: "renovation-coordination", label: "固裝工程及項目統籌" },
      { value: "other", label: "其他" },
    ],
    message: "項目概況",
    messagePlaceholder: "請提供項目地點、範圍、預計時間及主要要求。",
    attachment: "參考文件 (選填，PDF、JPG、JPEG 或 PNG，最大 3MB)",
    attachmentHint: "",
    attachmentFormatError: "不支援的檔案格式。請上傳 PDF、JPG、JPEG 或 PNG 檔案。",
    attachmentSizeError: "檔案過大。檔案大小上限為 3MB。",
    removeAttachment: "移除檔案",
    requiredField: "此欄必須填寫。",
    optional: "選填",
    website: "網站（選填）",
    submit: "提交項目資料",
    submitting: "正在提交…",
    success: "多謝你的查詢，我們已成功收到。",
    error: "暫時未能提交查詢，請重試或直接電郵聯絡我們。",
    turnstileRequired: "請完成安全驗證。",
    detailsTitle: "聯絡 DRAUMIA",
    detailsBody: "如需直接查詢，歡迎透過電郵或 WhatsApp 聯絡我們的工作室。",
  },
  footer: {
    companyName: "FOSHAN DRAUMIA INTERIOR CO., LTD",
    socialLabel: "社交媒體",
    socialLinks: [
      { platform: "facebook", label: "Facebook", href: "#" },
      { platform: "youtube", label: "YouTube", href: "#" },
      { platform: "x", label: "X", href: "#" },
      { platform: "threads", label: "Threads", href: "#" },
      { platform: "instagram", label: "Instagram", href: "#" },
      { platform: "tiktok", label: "TikTok", href: "#" },
    ],
    contactButtonLabel: "聯絡我們",
    copyrightLabel: "©",
  },
};

export const localizedContent: Record<LanguageCode, LocalizedContent> = {
  en,
  cn: zh,
};

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && isSiteLocale(value);
}

export const LANGUAGE_STORAGE_KEY = "draumia-language";

type ReadableStorage = Pick<Storage, "getItem">;
type WritableStorage = Pick<Storage, "setItem">;

export function readStoredLanguage(storage: ReadableStorage | null): LanguageCode {
  try {
    const stored = storage?.getItem(LANGUAGE_STORAGE_KEY);
    return normalizeLocale(stored) ?? defaultLanguage;
  } catch {
    return defaultLanguage;
  }
}

export function writeStoredLanguage(storage: WritableStorage | null, language: LanguageCode): void {
  try {
    storage?.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Language switching remains functional when persistence is unavailable.
  }
}
