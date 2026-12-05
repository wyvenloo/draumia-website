"use client";

import { publicPath } from "@/content/site-config";
import { gsap } from "gsap";
import { ChevronDown, Globe2, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import { ResponsivePicture } from "@/components/responsive-picture";
import {
  getLocalizedPath,
  getContactNavigationGroup,
  getNavigationGroups,
  switchLocalePath,
} from "@/content/routes";
import { useLanguage } from "@/i18n/language-context";
import { initialMenuState, reduceMenuState, type MenuId } from "@/lib/menu-state";

const CLOSE_DELAY = 250;

export function SiteHeader({
  variant = "default",
  forceScrolled = false,
}: {
  variant?: "default" | "immersive";
  forceScrolled?: boolean;
}) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const mobileLanguageMenuRef = useRef<HTMLDivElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const focusBeforeMobileOpen = useRef<HTMLElement | null>(null);
  const inertPageElements = useRef<HTMLElement[]>([]);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [state, dispatch] = useReducer(reduceMenuState, initialMenuState);
  const [isScrolled, setIsScrolled] = useState(false);
  const [adaptiveTone, setAdaptiveTone] = useState<{
    logo: "light" | "dark";
    navigation: "light" | "dark";
  } | null>(null);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [locationSuffix, setLocationSuffix] = useState("");
  const { language, languages, content, setLanguage } = useLanguage();
  const navigationGroups = useMemo(() => getNavigationGroups(language), [language]);
  const headerNavigationGroups = useMemo(
    () => [...navigationGroups, getContactNavigationGroup(language)],
    [language, navigationGroups],
  );
  const activeItem = headerNavigationGroups.find((item) => item.id === state.activeId) ?? headerNavigationGroups[0];

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 32);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const sampleNavigationTone = () => {
      const image = document.querySelector<HTMLImageElement>(
        ".hero__media img, .detail-hero__media img, .editorial-page-hero__media img",
      );
      const header = document.querySelector<HTMLElement>(".site-header");
      if (!image || !header || !image.complete || !image.naturalWidth) return;

      const veil = document.querySelector<HTMLElement>(
        "[data-hero-veil], .detail-hero__veil, .editorial-page-hero__shade",
      );
      const dimming = Number.parseFloat(
        veil ? getComputedStyle(veil).getPropertyValue("--header-tone-dimming") : "0",
      ) || 0;

      const imageBox = image.getBoundingClientRect();
      const headerBox = header.getBoundingClientRect();
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context || imageBox.width <= 0 || imageBox.height <= 0) return;

      canvas.width = 96;
      canvas.height = 24;
      const coverScale = Math.max(
        imageBox.width / image.naturalWidth,
        imageBox.height / image.naturalHeight,
      );
      const sourceWidth = imageBox.width / coverScale;
      const sourceHeight = imageBox.height / coverScale;
      const sourceX = (image.naturalWidth - sourceWidth) / 2;
      const sourceY = (image.naturalHeight - sourceHeight) / 2;
      context.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        canvas.width,
        canvas.height,
      );
      const sampleHeight = Math.max(1, Math.round((headerBox.height / imageBox.height) * canvas.height));
      const pixels = context.getImageData(
        0,
        0,
        canvas.width,
        sampleHeight,
      ).data;
      const toneForRange = (start: number, end: number) => {
        let brightness = 0;
        let samples = 0;
        for (let y = 0; y < sampleHeight; y += 1) {
          for (let x = Math.floor(start * canvas.width); x < Math.ceil(end * canvas.width); x += 1) {
            const index = (y * canvas.width + x) * 4;
            brightness += 0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2];
            samples += 1;
          }
        }
        return (brightness / samples) * (1 - dimming) > 180 ? "dark" : "light";
      };
      setAdaptiveTone({
        logo: toneForRange(0, 0.2),
        navigation: toneForRange(0.25, 0.8),
      });
    };

    const image = document.querySelector<HTMLImageElement>(
      ".hero__media img, .detail-hero__media img, .editorial-page-hero__media img",
    );
    image?.addEventListener("load", sampleNavigationTone);
    sampleNavigationTone();
    window.addEventListener("resize", sampleNavigationTone);
    return () => {
      image?.removeEventListener("load", sampleNavigationTone);
      window.removeEventListener("resize", sampleNavigationTone);
    };
  }, [pathname]);

  useEffect(() => {
    const updateLocationSuffix = () => {
      setLocationSuffix(`${window.location.search}${window.location.hash}`);
    };
    updateLocationSuffix();
    window.addEventListener("popstate", updateLocationSuffix);
    window.addEventListener("hashchange", updateLocationSuffix);
    return () => {
      window.removeEventListener("popstate", updateLocationSuffix);
      window.removeEventListener("hashchange", updateLocationSuffix);
    };
  }, [pathname]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 900px)");
    const closeAtDesktop = () => {
      if (!mediaQuery.matches) return;
      dispatch({ type: "close" });
      setLanguageMenuOpen(false);
    };
    closeAtDesktop();
    mediaQuery.addEventListener("change", closeAtDesktop);
    return () => mediaQuery.removeEventListener("change", closeAtDesktop);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dispatch({ type: "close" });
        setLanguageMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (!state.mobileOpen) return;
    const menuButton = menuButtonRef.current;
    focusBeforeMobileOpen.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    inertPageElements.current = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    inertPageElements.current.forEach((element) => { element.inert = true; });
    document.body.classList.add("mobile-menu-open");
    mobileNavigationRef.current?.querySelector<HTMLButtonElement>(".mobile-navigation__accordion button")?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = Array.from(mobileNavigationRef.current?.querySelectorAll<HTMLElement>(
        'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])',
      ) ?? []);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", trapFocus);
    return () => {
      window.removeEventListener("keydown", trapFocus);
      document.body.classList.remove("mobile-menu-open");
      inertPageElements.current.forEach((element) => { element.inert = false; });
      inertPageElements.current = [];
      if (!window.matchMedia("(min-width: 900px)").matches) (menuButton ?? focusBeforeMobileOpen.current)?.focus();
      focusBeforeMobileOpen.current = null;
    };
  }, [state.mobileOpen]);

  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !languageMenuRef.current?.contains(target)
        && !mobileLanguageMenuRef.current?.contains(target)
      ) {
        setLanguageMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, []);

  useLayoutEffect(() => {
    if (!panelRef.current || !state.desktopOpen) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-menu-copy]",
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.045, ease: "power3.out", overwrite: true },
      );
      gsap.fromTo(
        "[data-menu-image]",
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.78, ease: "power4.inOut", overwrite: true },
      );
    }, panelRef);
    return () => context.revert();
  }, [activeItem.id, state.desktopOpen]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const openDesktop = (id: MenuId) => {
    cancelClose();
    setLanguageMenuOpen(false);
    dispatch({ type: "open", id });
  };

  const scheduleClose = () => {
    if (state.mobileOpen) return;
    cancelClose();
    closeTimer.current = setTimeout(() => dispatch({ type: "close" }), CLOSE_DELAY);
  };

  const closeMenu = () => {
    cancelClose();
    setLanguageMenuOpen(false);
    dispatch({ type: "close" });
  };

  const toggleMobile = () => {
    cancelClose();
    setLanguageMenuOpen(false);
    dispatch({ type: "toggle-mobile" });
  };

  const toggleLanguageMenu = () => {
    cancelClose();
    dispatch({ type: "close" });
    setLanguageMenuOpen((open) => !open);
  };

  const chooseLanguage = (option: (typeof languages)[number]) => {
    setLanguage(option.code);
    setLanguageMenuOpen(false);
  };

  return (
    <header
      className={`site-header ${variant === "immersive" ? "site-header--immersive" : ""} ${adaptiveTone ? `site-header--adaptive-logo-${adaptiveTone.logo} site-header--adaptive-navigation-${adaptiveTone.navigation}` : ""} ${forceScrolled || isScrolled || state.desktopOpen || state.mobileOpen || languageMenuOpen ? "site-header--scrolled" : ""} ${state.desktopOpen ? "site-header--menu-open" : ""} ${state.mobileOpen ? "site-header--mobile-open" : ""} ${languageMenuOpen ? "site-header--language-open" : ""}`}
      data-hero-nav
      onPointerEnter={cancelClose}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") scheduleClose();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) scheduleClose();
      }}
    >
      <div className="site-header__inner">
        <Link
          className="wordmark"
          href={getLocalizedPath("home", language)}
          aria-label={content.common.homeLabel}
          onClick={closeMenu}
        >
          <Image
            className="wordmark__logo"
            src={publicPath("/logo/logo.svg")}
            alt="DRAUMIA"
            width={128}
            height={40}
            unoptimized
          />
        </Link>

        <nav className="desktop-navigation" aria-label={content.common.primaryNavigationLabel}>
          {headerNavigationGroups.map((item) => {
            const isActive = state.desktopOpen && state.activeId === item.id;
            return (
              <Link
                className={`desktop-navigation__trigger${isActive ? " is-active" : ""}`}
                href={item.href}
                aria-expanded={isActive}
                aria-controls="desktop-mega-menu"
                aria-current={pathname === item.href ? "page" : undefined}
                onPointerEnter={() => openDesktop(item.id)}
                onFocus={() => openDesktop(item.id)}
                onClick={closeMenu}
                key={item.id}
              >
                <span>{item.label}</span>
                <ChevronDown aria-hidden="true" />
              </Link>
              );
          })}
        </nav>

        <div className="site-header__actions">
          <div className="language-menu" ref={languageMenuRef}>
            <button
              className="language-menu__trigger"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={languageMenuOpen}
              aria-controls="desktop-language-list"
              onClick={toggleLanguageMenu}
            >
              <span>{content.common.language}</span>
              <ChevronDown aria-hidden="true" />
            </button>
            <div
              className="language-menu__list"
              id="desktop-language-list"
              role="listbox"
              aria-label={content.common.selectLanguage}
              aria-hidden={!languageMenuOpen}
            >
              {languages.map((option) => (
                <a
                  className={language === option.code ? "is-selected" : ""}
                  href={publicPath(switchLocalePath(
                    `${pathname}${locationSuffix}`,
                    option.code,
                  ))}
                  role="option"
                  aria-selected={language === option.code}
                  tabIndex={languageMenuOpen ? 0 : -1}
                  onClick={() => chooseLanguage(option)}
                  key={option.code}
                >
                  <span>{option.label}</span>
                  <span aria-hidden="true">{language === option.code ? "●" : ""}</span>
                </a>
              ))}
            </div>
          </div>

          <button
            className="menu-button"
            type="button"
            ref={menuButtonRef}
            aria-label={state.mobileOpen ? content.common.closeNavigation : content.common.openNavigation}
            aria-expanded={state.mobileOpen}
            aria-controls="mobile-navigation"
            onClick={toggleMobile}
          >
            {state.mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <div className="mobile-language-menu" ref={mobileLanguageMenuRef}>
            <button
              className="mobile-language-menu__trigger"
              type="button"
              aria-label={content.common.selectLanguage}
              aria-haspopup="listbox"
              aria-expanded={languageMenuOpen}
              aria-controls="mobile-language-list"
              onClick={toggleLanguageMenu}
            >
              <Globe2 aria-hidden="true" />
            </button>
            <div
              className="mobile-language-menu__list"
              id="mobile-language-list"
              role="listbox"
              aria-label={content.common.selectLanguage}
              aria-hidden={!languageMenuOpen}
            >
              {languages.map((option) => (
                <a
                  className={language === option.code ? "is-selected" : ""}
                  href={publicPath(switchLocalePath(`${pathname}${locationSuffix}`, option.code))}
                  role="option"
                  aria-selected={language === option.code}
                  tabIndex={languageMenuOpen ? 0 : -1}
                  onClick={() => chooseLanguage(option)}
                  key={option.code}
                >
                  <span>{option.label}</span>
                  <span aria-hidden="true">{language === option.code ? "●" : ""}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="mega-menu"
        id="desktop-mega-menu"
        data-mega-menu
        aria-hidden={!state.desktopOpen}
      >
        <div className="mega-menu__panel" ref={panelRef} data-menu-panel key={activeItem.id}>
          <div className="mega-menu__intro">
            <span className="mega-menu__eyebrow" data-menu-copy>{activeItem.eyebrow}</span>
            <h2 data-menu-copy>{activeItem.label}</h2>
            <p data-menu-copy>{activeItem.description}</p>
          </div>

          <div className="mega-menu__destinations">
            <span className="mega-menu__label" data-menu-copy>{content.common.explore}</span>
            <div className="mega-menu__links">
              {activeItem.children.map((link, index) => (
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={closeMenu}
                  data-menu-copy
                  key={link.id}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{link.label}</strong>
                  <ArrowUpRightIcon />
                </Link>
              ))}
            </div>
            <Link
              className="mega-menu__cta"
              href={activeItem.href}
              aria-current={pathname === activeItem.href ? "page" : undefined}
              onClick={closeMenu}
              data-menu-copy
            >
              {activeItem.cta}<ArrowUpRightIcon />
            </Link>
          </div>

          <div className="mega-menu__media" data-menu-image>
            <ResponsivePicture sources={activeItem.image} alt={activeItem.imageAlt} fill sizes="38vw" />
            <span>{activeItem.label} · Draumia</span>
          </div>
        </div>
      </div>

      <div className="mobile-navigation" id="mobile-navigation" aria-hidden={!state.mobileOpen} ref={mobileNavigationRef}>
        <div className="mobile-navigation__accordion">
          {headerNavigationGroups.map((item, index) => {
            const isExpanded = state.mobileSection === item.id;
            return (
              <section className={isExpanded ? "is-expanded" : ""} key={item.id}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`mobile-section-${item.id}`}
                  onClick={() => dispatch({ type: "toggle-section", id: item.id })}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.label}</strong>
                  <ChevronDown aria-hidden="true" />
                </button>
                <div
                  className="mobile-navigation__section"
                  id={`mobile-section-${item.id}`}
                  aria-hidden={!isExpanded}
                >
                  {isExpanded ? (
                    <Link
                      className="mobile-navigation__image"
                      href={item.href}
                      aria-label={item.label}
                      onClick={closeMenu}
                    >
                      <ResponsivePicture sources={item.image} alt={item.imageAlt} fill sizes="100vw" />
                    </Link>
                  ) : null}
                  <p>{item.description}</p>
                  {item.children.map((link) => (
                    <Link
                      href={link.href}
                      aria-current={pathname === link.href ? "page" : undefined}
                      onClick={closeMenu}
                      tabIndex={isExpanded ? 0 : -1}
                      key={link.id}
                    >
                      {link.label}<ArrowUpRightIcon />
                    </Link>
                  ))}
                  <Link
                    className="mobile-navigation__cta"
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={closeMenu}
                    tabIndex={isExpanded ? 0 : -1}
                  >
                    {item.cta}<ArrowUpRightIcon />
                  </Link>
                </div>
              </section>
              );
          })}
        </div>
        <div className="mobile-navigation__footer">
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </header>
  );
}
