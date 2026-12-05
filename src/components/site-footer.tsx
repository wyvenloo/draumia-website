"use client";

import { publicPath } from "@/content/site-config";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import {
  getFooterNavigationGroups,
  getLocalizedPath,
} from "@/content/routes";
import { siteConfig } from "@/content/site-config";
import { useLanguage } from "@/i18n/language-context";

export function SiteFooter({ withoutTransition = false }: { withoutTransition?: boolean }) {
  const { content, language } = useLanguage();
  const navigation = getFooterNavigationGroups(language);

  return (
    <footer
      className={`site-footer${withoutTransition ? " site-footer--without-transition" : ""}`}
      data-site-footer
    >
      <div className="section-shell site-footer__grid">
        <div className="site-footer__brand">
          <Link
            className="wordmark wordmark--footer"
            href={getLocalizedPath("home", language)}
            aria-label={content.common.homeLabel}
          >
            <Image
              className="wordmark__logo wordmark__logo--footer"
              src={publicPath("/logo/logo.svg")}
              alt="DRAUMIA"
              width={320}
              height={100}
              unoptimized
            />
          </Link>
          <p className="site-footer__company-name">{content.footer.companyName}</p>
          {/* Social media icons and outbound links temporarily disabled; retain for restoration.
          <div className="site-footer__socials" aria-label={content.footer.socialLabel}>
            {content.footer.socialLinks.map((social) => (
              <a href={social.href} aria-label={social.label} key={social.platform}>
                <img src={publicPath(`/logo/social-${social.platform}.svg`)} alt="" />
              </a>
            ))}
          </div>
          */}
        </div>
        <nav aria-label={content.common.footerNavigationLabel}>
          {navigation.map((group) => (
            <div className="site-footer__nav-group" key={group.id}>
              <Link className="site-footer__nav-heading" href={group.href}>
                {group.label}
              </Link>
              <div className="site-footer__nav-links">
                {group.children.map((child) => (
                  <Link className="site-footer__nav-child" href={child.href} key={child.id}>
                    {child.label}
                  </Link>
                ))}
              </div>
              {group.id === "contact" ? (
                <div className="site-footer__contact">
                  <a href={`mailto:${siteConfig.email}`}>Email: {siteConfig.email}</a>
                  <a href={`https://wa.me/${siteConfig.whatsApp.replace(/\D/g, "")}`}>
                    WhatsApp: {siteConfig.whatsApp}
                  </a>
                  <Link
                    className="button button--dark site-footer__contact-button"
                    href={`${getLocalizedPath("contact", language)}#project-enquiry`}
                  >
                    <span className="button__fill" aria-hidden="true" />
                    <span className="button__label">{content.footer.contactButtonLabel}</span>
                    <ArrowUpRightIcon className="button__icon" />
                  </Link>
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="site-footer__legal">
          <span>{content.footer.copyrightLabel} {new Date().getFullYear()} {siteConfig.legalName}</span>
        </div>
      </div>
    </footer>
  );
}
