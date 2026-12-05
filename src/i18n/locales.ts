export interface LocaleConfig {
  prefix: string;
  htmlLang: string;
  hreflang: string;
  label: string;
  legacyAliases: readonly string[];
}

export type LocaleRegistry = Readonly<Record<string, LocaleConfig>>;

export function createLocaleHelpers<const Registry extends LocaleRegistry>(registry: Registry) {
  type Locale = Extract<keyof Registry, string>;
  const supported = Object.keys(registry) as Locale[];
  const defaultCode = supported.find((locale) => registry[locale].prefix === "");

  if (!defaultCode) {
    throw new Error("The locale registry must contain one unprefixed default locale.");
  }
  const resolvedDefaultLocale: Locale = defaultCode;

  function isLocale(value: string | null | undefined): value is Locale {
    return typeof value === "string" && Object.hasOwn(registry, value);
  }

  function normalize(value: string | null | undefined): Locale | null {
    if (!value) return null;
    if (isLocale(value)) return value;
    return supported.find((locale) => registry[locale].legacyAliases.includes(value)) ?? null;
  }

  function localeFromPathname(pathname: string): Locale {
    const localized = supported.find((locale) => {
      const prefix = registry[locale].prefix;
      return prefix !== "" && (pathname === prefix || pathname.startsWith(`${prefix}/`));
    });
    return localized ?? resolvedDefaultLocale;
  }

  function stripPrefix(pathname: string): { locale: Locale; pathname: string } {
    const locale = localeFromPathname(pathname);
    const prefix = registry[locale].prefix;
    if (!prefix) return { locale, pathname };
    const stripped = pathname.slice(prefix.length);
    return { locale, pathname: stripped || "/" };
  }

  function applyPrefix(pathname: string, locale: Locale): string {
    const unprefixed = stripPrefix(pathname).pathname;
    const prefix = registry[locale].prefix;
    return unprefixed === "/" ? prefix || "/" : `${prefix}${unprefixed}`;
  }

  return {
    registry,
    defaultLocale: resolvedDefaultLocale,
    supportedLocales: supported,
    isLocale,
    normalizeLocale: normalize,
    getLocaleFromPathname: localeFromPathname,
    stripLocalePrefix: stripPrefix,
    applyLocalePrefix: applyPrefix,
  };
}

export const localeRegistry = {
  en: {
    prefix: "",
    htmlLang: "en",
    hreflang: "en",
    label: "English",
    legacyAliases: [],
  },
  cn: {
    prefix: "/cn",
    htmlLang: "zh",
    hreflang: "zh",
    label: "繁體中文",
    legacyAliases: ["zh"],
  },
} as const satisfies LocaleRegistry;

const localeHelpers = createLocaleHelpers(localeRegistry);

export type SiteLocale = keyof typeof localeRegistry;
export const defaultLocale = localeHelpers.defaultLocale;
export const supportedLocales = localeHelpers.supportedLocales;
export const isSiteLocale = localeHelpers.isLocale;
export const normalizeLocale = localeHelpers.normalizeLocale;
export const getLocaleFromPathname = localeHelpers.getLocaleFromPathname;
export const stripLocalePrefix = localeHelpers.stripLocalePrefix;
export const applyLocalePrefix = localeHelpers.applyLocalePrefix;
