"use client";

import { ResponsivePicture } from "@/components/responsive-picture";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import { homeCapabilities } from "@/content/home-content";
import { useLanguage } from "@/i18n/language-context";

export function Capabilities() {
  const { content } = useLanguage();

  return (
    <section className="capabilities" id="custom" aria-labelledby="capabilities-title" data-capability-section>
      <div className="section-shell">
        <div className="capabilities__header reveal-item">
          <div className="section-kicker section-kicker--light" aria-hidden="true">&nbsp;</div>
          <h2 id="capabilities-title">{content.capabilities.title}</h2>
        </div>
        <div className="capabilities__experience">
          <div className="capabilities__stage" data-capability-stage aria-live="polite">
            <div className="capabilities__stage-media">
            {homeCapabilities.map((capability, index) => (
              <ResponsivePicture
                className={index === 0 ? "is-active" : ""}
                data-capability-image
                sources={capability.image}
                alt={content.capabilities.items[index].imageAlt}
                fill
                sizes="(max-width: 899px) 100vw, 42vw"
                key={capability.number}
              />
            ))}
            <span>{content.capabilities.stageLabel}</span>
            </div>
          </div>
          <div className="capabilities__list">
          {homeCapabilities.map((capability, index) => (
            <article
              className="capability-row reveal-item"
              data-capability-row
              data-index={index}
              tabIndex={0}
              key={capability.number}
            >
              <span className="capability-row__number">{capability.number}</span>
              <h3>{content.capabilities.items[index].title}</h3>
              <p>{content.capabilities.items[index].body}</p>
              <ArrowUpRightIcon className="capability-row__arrow" />
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
