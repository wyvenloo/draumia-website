import type { PageStep } from "@/i18n/dictionaries";
import type { CategoryDetailPageContent } from "@/i18n/dictionaries/page-content/en";

export interface NumberedSectionProps {
  copy: CategoryDetailPageContent["introduction"];
  items: readonly PageStep[];
  sectionNumber?: string;
  id?: string;
  dark?: boolean;
  showSectionNumber?: boolean;
}

export function NumberedSection({
  copy,
  items,
  sectionNumber = "02",
  id = "editorial-numbered-section",
  dark = false,
  showSectionNumber = true,
}: NumberedSectionProps) {
  return (
    <section
      className={`editorial-numbered-section section-shell${
        dark ? " editorial-numbered-section--dark" : ""
      }`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <header
        className={`editorial-section-heading${
          showSectionNumber ? "" : " editorial-section-heading--without-number"
        }`}
        data-editorial-reveal
      >
        {showSectionNumber ? <span>{sectionNumber}</span> : null}
        <div>
          <p className={`section-kicker${dark ? " section-kicker--light" : ""}`}>
            {copy.kicker}
          </p>
          <h2 id={`${id}-title`}>{copy.title}</h2>
        </div>
        <p>{copy.body}</p>
      </header>

      <div className="editorial-numbered-section__list">
        {items.map((item) => (
          <article data-editorial-reveal key={`${item.number}-${item.title}`}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
