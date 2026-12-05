"use client";

import { ArrowDown } from "lucide-react";
import { HeroMotion } from "@/components/hero-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { ResponsivePicture } from "@/components/responsive-picture";
import { useLanguage } from "@/i18n/language-context";
import type { ResponsiveMediaPair } from "@/content/page-media";

interface HeroCopy {
  titleLines: readonly [string, string];
  description: string;
}

interface HeroProps {
  copy?: HeroCopy;
  media?: ResponsiveMediaPair;
  imageAlt?: string;
  actions?: ReactNode;
}

export function Hero({ copy, media, imageAlt = "", actions }: HeroProps) {
  const { content } = useLanguage();
  const heroCopy = copy ?? content.hero;

  return (
    <HeroMotion>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__sticky">
          <div className="hero__frame" data-hero-frame aria-hidden="true">
            <div className="hero__media" data-hero-media data-pointer-layer data-pointer-amplitude="18">
              <ResponsivePicture
                data-hero-image
                sources={{
                    desktop: media?.desktop ?? "/images/home/hero-main-desktop-3-2-q95.webp",
                    mobile: media?.mobile ?? "/images/home/hero-main-mobile-2-3-q95.webp",
                }}
                alt={imageAlt}
                fill
                priority
                sizes="100vw"
              />
            </div>
            <div className="hero__overlay" aria-hidden="true" />
            <div className="hero__veil" data-hero-veil aria-hidden="true" />
          </div>

          <div className="hero__content section-shell" data-hero-content>
            <div className="hero__copy">
              <h1 id="hero-title" aria-label={heroCopy.titleLines.join(", ")}>
                <span className="hero__title-mask" data-pointer-layer data-pointer-amplitude="-10">
                  <span className="hero__title-line" data-hero-title-line>{heroCopy.titleLines[0]}</span>
                </span>
                <span className="hero__title-mask hero__title-mask--indent" data-pointer-layer data-pointer-amplitude="-14">
                  <span className="hero__title-line" data-hero-title-line>{heroCopy.titleLines[1]}</span>
                </span>
              </h1>
              <p data-hero-secondary>{heroCopy.description}</p>
              {actions}
            </div>

            <div className="hero__meta" data-hero-meta data-pointer-layer data-pointer-amplitude="-6">
              <Link href="#about" className="hero__scroll">
                {content.hero.scrollPrompt} <ArrowDown aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </HeroMotion>
  );
}
