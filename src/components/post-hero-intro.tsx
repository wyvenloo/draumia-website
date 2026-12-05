"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import { getLocalizedPath } from "@/content/routes";
import { useLanguage } from "@/i18n/language-context";

export function PostHeroIntro() {
  const { content, language } = useLanguage();
  return (
    <section className="editorial-intro section-shell" id="about" data-post-hero-intro aria-labelledby="post-hero-intro-title">
      <div className="section-kicker reveal-item">{content.editorial.kicker}</div>
      <div className="editorial-intro__grid">
        <h2 className="display-heading reveal-item" id="post-hero-intro-title">{content.editorial.title}</h2>
        <div className="editorial-intro__copy reveal-item">
          <p>{content.editorial.body}</p>
          <Link className="text-link text-link--dark" href={`${getLocalizedPath("about", language)}#philosophy`}>
            <span>{content.editorial.cta}</span>
            <ArrowUpRightIcon className="text-link__icon" />
          </Link>
        </div>
      </div>
    </section>
  );
}
