"use client";

import { ProjectMotion } from "@/components/project-motion";
import { ResponsivePicture } from "@/components/responsive-picture";
import { homeProjects } from "@/content/home-content";
import { useLanguage } from "@/i18n/language-context";

export function ProjectGrid() {
  const { content } = useLanguage();

  return (
    <ProjectMotion>
      <section className="projects" id="interiors" aria-label={content.projects.title} data-project-section>
      <div
        className="project-grid"
        data-project-track
        tabIndex={0}
        aria-label={content.projects.title}
      >
        {homeProjects.map((project, index) => {
          const copy = content.projects.cards[index];
          const titleWords = copy.title.includes(" ") ? copy.title.split(" ") : [copy.title];
          return (
          <article className={`project-card project-card--${index + 1}`} data-project-card key={project.number}>
            <div className="project-card__link">
              <div className="project-card__media-mask" data-project-media>
                <div className="project-card__media">
                  <ResponsivePicture
                    data-project-image
                    className="project-card__image"
                    sources={project.image}
                    alt={copy.alt}
                    fill
                    sizes={index === 0 ? "(max-width: 899px) 100vw, 66vw" : "(max-width: 899px) 100vw, 34vw"}
                  />
                </div>
              </div>
              <div className="project-card__meta" data-project-meta>
                <div>
                  <span>{project.number}</span>
                  <h3 aria-label={copy.title}>
                    {titleWords.map((word) => <span key={word}>{word} </span>)}
                  </h3>
                </div>
                <div className="project-card__detail">
                  <span>{copy.category}</span>
                  <span>{copy.location}</span>
                </div>
              </div>
            </div>
          </article>
          );
        })}
      </div>
      </section>
    </ProjectMotion>
  );
}
