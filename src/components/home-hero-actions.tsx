"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import { getLocalizedPath } from "@/content/routes";
import { useLanguage } from "@/i18n/language-context";

export function HomeHeroActions() {
  const { content, language } = useLanguage();

  return (
    <div className="hero__actions" data-hero-secondary>
      <Link className="button button--light" href={getLocalizedPath("contact", language)}>
        <span className="button__fill" aria-hidden="true" />
        <span className="button__label">{content.hero.primaryCta}</span>
        <ArrowUpRightIcon className="button__icon" />
      </Link>
      <Link className="text-link" href={getLocalizedPath("projects", language)}>
        <span>{content.hero.secondaryCta}</span>
        <ArrowUpRightIcon className="text-link__icon" />
      </Link>
    </div>
  );
}
