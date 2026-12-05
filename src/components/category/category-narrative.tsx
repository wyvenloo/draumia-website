import { ResponsivePicture } from "@/components/responsive-picture";
import type { ResolvedPageStudy } from "@/lib/page-model";

export function CategoryNarrative({
  chapters,
}: {
  chapters: readonly ResolvedPageStudy[];
}) {
  return (
    <section className="detail-narrative section-shell" aria-label="Editorial studies">
      {chapters.map((chapter, index) => (
        <article
          className="detail-narrative__chapter"
          data-detail-chapter
          key={`${chapter.mediaId}-${chapter.title}`}
        >
          <div className="detail-narrative__media">
            <ResponsivePicture
              alt={chapter.imageAlt}
              fill
              sizes="(max-width: 899px) 92vw, 64vw"
              sources={chapter.media}
            />
          </div>
          <div className="detail-narrative__copy">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{chapter.title}</h2>
            <p>{chapter.description}</p>
            <ul aria-label={`${chapter.title} details`}>
              {chapter.meta.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
