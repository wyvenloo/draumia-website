"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LanguageProvider } from "@/i18n/language-context";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <SmoothScroll>{children}</SmoothScroll>
    </LanguageProvider>
  );
}
