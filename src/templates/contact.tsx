import { ContactForm } from "@/components/contact/contact-form";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import { Hero } from "@/components/hero";
import { ContentSectionAnimation } from "@/components/motion/content-section-animation";
import { EditorialPageMotion } from "@/components/motion/editorial-page-motion";
import { PageBrandEntrance } from "@/components/motion/page-brand-entrance";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/content/site-config";
import { localizedContent } from "@/i18n/content";
import type { ContactPageModel } from "@/lib/page-model";

export function ContactTemplate({ model }: { model: ContactPageModel }) {
  const copy = localizedContent[model.locale].contact;
  return (
    <EditorialPageMotion key={model.route.id}>
      <PageBrandEntrance pageKey={model.route.id} />
      <SiteHeader />
      <main className="page-family page-family--contact" id="top">
        <ContentSectionAnimation>
          <Hero copy={model.content.hero} media={model.heroMedia} imageAlt={model.heroImageAlt} />
          <section className="contact-enquiry section-shell" id="project-enquiry" aria-labelledby="contact-enquiry-title">
            <div className="contact-enquiry__intro contact-enquiry__intro--without-number" data-editorial-reveal>
              <div>
                <p className="section-kicker">{model.content.introduction.kicker}</p>
                <h2 id="contact-enquiry-title">{copy.formTitle}</h2>
                <p>{model.content.introduction.body}</p>
              </div>
            </div>
            <div data-editorial-reveal><ContactForm copy={copy} /></div>
          </section>
          <section className="contact-details contact-details--without-number section-shell" id="contact-details" aria-labelledby="contact-details-title" data-editorial-reveal>
            <div><p className="section-kicker">DRAUMIA</p><h2 id="contact-details-title">{copy.detailsTitle}</h2><p>{copy.detailsBody}</p></div>
            <div className="contact-details__links">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}<ArrowUpRightIcon /></a>
              <a href={`https://wa.me/${siteConfig.whatsApp.replace(/\D/g, "")}`}>WhatsApp {siteConfig.whatsApp}<ArrowUpRightIcon /></a>
            </div>
          </section>
        </ContentSectionAnimation>
      </main>
      <SiteFooter />
    </EditorialPageMotion>
  );
}
