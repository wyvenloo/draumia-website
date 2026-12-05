import { CategoryNarrative } from "@/components/category";
import { Hero } from "@/components/hero";
import { ContentSectionAnimation } from "@/components/motion/content-section-animation";
import { NumberedSection, RelatedRoutes } from "@/components/editorial";
import { ImmersiveDetailHeroMotion } from "@/components/motion/immersive-detail-hero-motion";
import { PageBrandEntrance } from "@/components/motion/page-brand-entrance";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { CategoryDetailPageModel } from "@/lib/page-model";
import { getPagePresentation } from "@/lib/page-presentation";

export function CategoryDetailTemplate({ model }: { model: CategoryDetailPageModel }) {
  const presentation = getPagePresentation(model);
  return (
    <ImmersiveDetailHeroMotion routeKey={model.route.id}>
      <PageBrandEntrance pageKey={model.route.id} />
      <SiteHeader variant="immersive" />
      <main className="category-detail" id="top">
        <Hero copy={model.content.hero} media={model.heroMedia} imageAlt={model.heroImageAlt} />
        <ContentSectionAnimation>
          <div className="category-detail__body" data-detail-body>
            <section className="detail-core section-shell">
              <h2 data-editorial-reveal>{model.content.introduction.title}</h2>
              <p data-editorial-reveal>{model.content.introduction.body}</p>
            </section>
            <CategoryNarrative chapters={model.studies} />
            <NumberedSection copy={model.content.introduction} dark id={`${model.route.id}-facts`} items={model.steps} showSectionNumber={false} sectionNumber="04" />
            <RelatedRoutes currentHref={presentation.currentHref} id={`${model.route.id}-siblings`} kicker={presentation.relatedKicker} routes={model.siblings} showSectionNumber={false} sectionNumber="05" title={model.parent.label} />
          </div>
        </ContentSectionAnimation>
      </main>
      <SiteFooter />
    </ImmersiveDetailHeroMotion>
  );
}
