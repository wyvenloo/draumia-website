import {
  applyLocalePrefix,
  defaultLocale,
  getLocaleFromPathname,
  localeRegistry,
  normalizeLocale,
  type SiteLocale,
} from "./locales.ts";

export const LANGUAGE_COOKIE_NAME = "draumia-language";
export const LANGUAGE_STORAGE_KEY = "draumia-language";
export const LANGUAGE_COOKIE_MAX_AGE = 31_536_000;

export function normalizeStoredLocale(value: string | null | undefined): SiteLocale | null {
  return normalizeLocale(value);
}

export function serializeLanguageCookie(locale: SiteLocale): string {
  return `${LANGUAGE_COOKIE_NAME}=${locale}; Path=/; Max-Age=${LANGUAGE_COOKIE_MAX_AGE}; SameSite=Lax`;
}

function isLocaleRedirectExcluded(pathname: string): boolean {
  return (
    localeRegistry[getLocaleFromPathname(pathname)].prefix !== ""
    || pathname.startsWith("/_next/")
    || pathname.startsWith("/images/")
    || pathname.startsWith("/api/")
    || pathname === "/favicon.ico"
    || /\.[^/]+$/.test(pathname)
  );
}

export function getPreferredLocaleRedirect(
  pathname: string,
  preferredLocale: string | null | undefined,
): string | null {
  const locale = normalizeStoredLocale(preferredLocale);
  if (!locale || locale === defaultLocale) return null;
  if (isLocaleRedirectExcluded(pathname)) return null;
  return applyLocalePrefix(pathname, locale);
}
