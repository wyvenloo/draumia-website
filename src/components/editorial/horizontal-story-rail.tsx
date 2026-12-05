import { ResponsivePicture } from "@/components/responsive-picture";
import type { CategoryDetailPageContent } from "@/i18n/dictionaries/page-content/en";
import type { ResolvedPageStudy } from "@/lib/page-model";

export interface HorizontalStoryRailProps {
  copy: CategoryDetailPageContent["introduction"];
  studies: readonly ResolvedPageStudy[];
  sectionNumber?: string;
  id?: string;
}

export function HorizontalStoryRail({
  copy,
  studies,
  sectionNumber = "02",
  id = "editorial-story-rail",
}: HorizontalStoryRailProps) {
  return (
    <section
      className="editorial-story-rail"
      aria-labelledby={`${id}-title`}
      data-editorial-rail
    >
      <header className="editorial-section-heading section-shell" data-editorial-reveal>
        <span>{sectionNumber}</span>
        <div>
          <p className="section-kicker">{copy.kicker}</p>
          <h2 id={`${id}-title`}>{copy.title}</h2>
        </div>
        <p>{copy.body}</p>
      </header>

      <div className="editorial-story-rail__track" data-editorial-track>
        {studies.map((study, index) => (
          <article
            className="editorial-story-card"
            data-editorial-card
            key={study.media.id}
          >
            <div
              className={`editorial-media-mask ${
                index % 2 === 0
                  ? "editorial-media-mask--landscape"
                  : "editorial-media-mask--portrait"
              }`}
            >
              <ResponsivePicture
                sources={{
                  desktop: study.media.desktop,
                  mobile: study.media.mobile,
                }}
                alt={study.imageAlt}
                fill
                sizes="(min-width: 900px) 54vw, 82vw"
              />
            </div>
            <div className="editorial-story-card__copy">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{study.title}</h3>
                <p>{study.description}</p>
              </div>
              <ul aria-label={study.title}>
                {study.meta.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
