import { CategoryNarrative } from "@/components/category";
import { Hero } from "@/components/hero";
import { ContentSectionAnimation } from "@/components/motion/content-section-animation";
import { EditorialPageMotion } from "@/components/motion/editorial-page-motion";
import { PageBrandEntrance } from "@/components/motion/page-brand-entrance";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/i18n/dictionaries";
import type { AboutPageModel } from "@/lib/page-model";

export function BrandTemplate({ model }: { model: AboutPageModel }) {
  const dictionary = getDictionary(model.locale);
  return (
    <EditorialPageMotion key={model.route.id}>
      <PageBrandEntrance pageKey={model.route.id} />
      <SiteHeader />
      <main className="page-family page-family--brand" id="top">
        <ContentSectionAnimation>
          <Hero copy={model.content.hero} media={model.heroMedia} imageAlt={model.heroImageAlt} />
          <section className="brand-page__anchor-sections brand-page__anchor-sections--without-number section-shell" aria-labelledby={`${model.route.id}-principles-title`}>
            <header className="editorial-section-heading" data-editorial-reveal><div><p className="section-kicker">{model.content.introduction.kicker}</p><h2 id={`${model.route.id}-principles-title`}>{model.content.introduction.title}</h2></div><p>{model.content.introduction.body}</p></header>
            <div className="brand-page__anchor-list">{dictionary.aboutSections.map((section, index) => <article id={section.id} data-editorial-reveal key={section.id}><span>{String(index + 1).padStart(2, "0")}</span><h3>{section.title}</h3><p>{section.body}</p></article>)}</div>
          </section>
          <CategoryNarrative chapters={model.studies} />
        </ContentSectionAnimation>
      </main>
      <SiteFooter />
    </EditorialPageMotion>
  );
}
