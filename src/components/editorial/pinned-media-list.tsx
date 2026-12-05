import { ResponsivePicture } from "@/components/responsive-picture";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import { resolvePinnedMediaTarget } from "@/components/editorial/pinned-media-state";
import type { ResolvedPageStep } from "@/lib/page-model";

export interface PinnedMediaListProps {
  steps: readonly ResolvedPageStep[];
  kicker: string;
  title: string;
  body?: string;
  imageAlts?: readonly string[];
  sectionNumber?: string;
  id?: string;
}

export function PinnedMediaList({
  steps,
  kicker,
  title,
  body,
  imageAlts,
  sectionNumber = "04",
  id = "editorial-pinned-list",
}: PinnedMediaListProps) {
  const mediaSteps = steps.filter(
    (step): step is ResolvedPageStep & { media: NonNullable<ResolvedPageStep["media"]> } =>
      Boolean(step.media),
  );
  const mediaTargets = mediaSteps.map((step) => {
    const stepIndex = steps.indexOf(step);
    return {
      stepIndex,
      id: `${id}-media-${stepIndex}`,
    };
  });
  const firstAvailableMedia = mediaTargets[0];
  const hasStageMedia = Boolean(firstAvailableMedia);

  return (
    <section
      className="editorial-pinned-list section-shell"
      aria-labelledby={`${id}-title`}
      data-editorial-pinned-list
    >
      <header className="editorial-section-heading" data-editorial-reveal>
        <span>{sectionNumber}</span>
        <div>
          <p className="section-kicker section-kicker--light">{kicker}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        {body && <p>{body}</p>}
      </header>

      <div className="editorial-pinned-list__experience">
        {hasStageMedia && (
          <div className="editorial-pinned-list__stage">
            {mediaSteps.map((step, mediaIndex) => {
              const stepIndex = steps.indexOf(step);
              const mediaTarget = mediaTargets[mediaIndex];
              return (
                <div
                  className="editorial-pinned-list__media"
                  id={mediaTarget.id}
                  aria-hidden={mediaTarget !== firstAvailableMedia}
                  data-editorial-pinned-media
                  data-editorial-index={stepIndex}
                  key={`${step.number}-${step.media.id}`}
                >
                  <ResponsivePicture
                    sources={{
                      desktop: step.media.desktop,
                      mobile: step.media.mobile,
                    }}
                    alt={imageAlts?.[stepIndex] ?? step.title}
                    fill
                    sizes="(min-width: 900px) 40vw, 100vw"
                  />
                </div>
              );
            })}
          </div>
        )}

        <div className="editorial-pinned-list__rows">
          {steps.map((step, index) => {
            const controlledMedia = resolvePinnedMediaTarget(index, mediaTargets);
            const rowContent = (
              <>
                <span>{step.number}</span>
                <span
                  className="editorial-pinned-list__row-title"
                  role="heading"
                  aria-level={3}
                >
                  {step.title}
                </span>
                <span className="editorial-pinned-list__row-description">
                  {step.description}
                </span>
                <ArrowUpRightIcon />
              </>
            );
            return (
              <article
                className="editorial-pinned-list__row"
                key={`${step.number}-${step.title}`}
              >
                {hasStageMedia && controlledMedia ? (
                  <button
                    type="button"
                    data-editorial-pinned-row
                    data-editorial-index={index}
                    aria-pressed={index === 0}
                    aria-controls={controlledMedia.id}
                  >
                    {rowContent}
                  </button>
                ) : (
                  <div className="editorial-pinned-list__row-static">
                    {rowContent}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
