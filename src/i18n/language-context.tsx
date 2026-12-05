"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { publicPath } from "@/content/site-config";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, switchLocalePath } from "@/content/routes";
import {
  languageOptions,
  localizedContent,
  readStoredLanguage,
  type LanguageCode,
  type LocalizedContent,
  writeStoredLanguage,
} from "@/i18n/content";
import {
  LANGUAGE_COOKIE_NAME,
  serializeLanguageCookie,
} from "@/i18n/locale-routing";
import { defaultLocale, localeRegistry } from "@/i18n/locales";

interface LanguageContextValue {
  language: LanguageCode;
  languages: typeof languageOptions;
  content: LocalizedContent;
  setLanguage: (language: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const language = getLocaleFromPathname(pathname) as LanguageCode;

  useEffect(() => {
    const routeLanguage = getLocaleFromPathname(pathname);
    const hasLanguageCookie = document.cookie
      .split(";")
      .some((cookie) => cookie.trim().startsWith(`${LANGUAGE_COOKIE_NAME}=`));
    const storedLanguage = readStoredLanguage(window.localStorage);

    if (!hasLanguageCookie && storedLanguage !== defaultLocale && routeLanguage === defaultLocale) {
      document.cookie = serializeLanguageCookie(storedLanguage);
      window.location.replace(publicPath(switchLocalePath(pathname + window.location.search + window.location.hash, storedLanguage)));
      return;
    }

    document.cookie = serializeLanguageCookie(routeLanguage);
    writeStoredLanguage(window.localStorage, routeLanguage);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = localeRegistry[language].htmlLang;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: LanguageCode) => {
    document.cookie = serializeLanguageCookie(nextLanguage);
    writeStoredLanguage(window.localStorage, nextLanguage);
  }, []);

  const value = useMemo(
    () => ({
      language,
      languages: languageOptions,
      content: localizedContent[language],
      setLanguage,
    }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
