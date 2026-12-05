import { ResponsivePicture } from "@/components/responsive-picture";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import type { ResponsiveMediaPair } from "@/content/page-media";
import type {
  AboutPageContent,
  CategoryDetailPageContent,
  CategoryLandingPageContent,
  ContactPageContent,
} from "@/i18n/dictionaries/page-content/en";

export interface EditorialHeroProps {
  copy: (
    | CategoryLandingPageContent
    | CategoryDetailPageContent
    | AboutPageContent
    | ContactPageContent
  )["hero"];
  media: ResponsiveMediaPair;
  breadcrumb: readonly { label: string; href?: string }[];
  imageAlt: string;
  breadcrumbLabel?: string;
  priority?: boolean;
}

export function EditorialHero({
  copy,
  media,
  breadcrumb,
  imageAlt,
  breadcrumbLabel = "Breadcrumb",
  priority = true,
}: EditorialHeroProps) {
  return (
    <section
      className="editorial-page-hero"
      aria-labelledby="editorial-hero-title"
      data-editorial-hero
    >
      <div className="editorial-page-hero__media" data-editorial-hero-media>
        <ResponsivePicture
          sources={{ desktop: media.desktop, mobile: media.mobile }}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="100vw"
        />
      </div>
      <div className="editorial-page-hero__shade" aria-hidden="true" />

      <div className="editorial-page-hero__content section-shell">
        <nav
          className="editorial-page-hero__breadcrumb"
          aria-label={breadcrumbLabel}
          data-editorial-reveal
        >
          {breadcrumb.map((item, index) => (
            <span key={`${item.label}-${index}`}>
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
              {index < breadcrumb.length - 1 && (
                <span aria-hidden="true">/</span>
              )}
            </span>
          ))}
        </nav>

        <div className="editorial-page-hero__copy">
          <h1 id="editorial-hero-title">
            <span
              className="editorial-page-hero__title-mask"
              data-editorial-title-mask
            >
              <span data-editorial-title-line>{copy.titleLines[0]}</span>
            </span>
            <span
              className="editorial-page-hero__title-mask editorial-page-hero__title-mask--indent"
              data-editorial-title-mask
            >
              <span data-editorial-title-line>{copy.titleLines[1]}</span>
            </span>
          </h1>
          <p className="editorial-page-hero__description" data-editorial-reveal>
            {copy.description}
          </p>
        </div>

        <div className="editorial-page-hero__meta" data-editorial-reveal>
          <span>01</span>
          <ArrowDown aria-hidden="true" size="1em" strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}
