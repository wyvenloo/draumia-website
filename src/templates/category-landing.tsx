import { CategoryIndex } from "@/components/category";
import { Hero } from "@/components/hero";
import { ContentSectionAnimation } from "@/components/motion/content-section-animation";
import { ImmersiveDetailHeroMotion } from "@/components/motion/immersive-detail-hero-motion";
import { PageBrandEntrance } from "@/components/motion/page-brand-entrance";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { CategoryLandingPageModel } from "@/lib/page-model";
import { getPagePresentation } from "@/lib/page-presentation";

export function CategoryLandingTemplate({ model }: { model: CategoryLandingPageModel }) {
  const presentation = getPagePresentation(model);
  return (
    <ImmersiveDetailHeroMotion routeKey={model.route.id}>
      <PageBrandEntrance pageKey={model.route.id} />
      <SiteHeader variant="immersive" />
      <main className="category-landing" id="top">
        <Hero copy={model.content.hero} media={model.heroMedia} imageAlt={model.heroImageAlt} />
        <ContentSectionAnimation>
          <div className="category-landing__body" data-detail-body>
            <CategoryIndex currentHref={presentation.currentHref} items={model.children} title={model.content.categoryIndexTitle} />
            <section className="category-landing__conclusion section-shell">
              <h2 data-category-reveal>{model.content.introduction.title}</h2>
              <p data-category-reveal>{model.content.summary.body}</p>
            </section>
          </div>
        </ContentSectionAnimation>
      </main>
      <SiteFooter withoutTransition />
    </ImmersiveDetailHeroMotion>
  );
}
