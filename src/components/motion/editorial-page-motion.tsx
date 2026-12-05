"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";
import { resolvePinnedMediaTarget } from "@/components/editorial/pinned-media-state";

gsap.registerPlugin(ScrollTrigger);

export interface EditorialPageMotionProps {
  children: ReactNode;
}

export function EditorialPageMotion({ children }: EditorialPageMotionProps) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    const media = gsap.matchMedia();
    const context = gsap.context((_self, contextSafe) => {
      if (!contextSafe) return;
      const cleanup: Array<() => void> = [];
      const hero = rootElement.querySelector<HTMLElement>("[data-editorial-hero]");
      const heroMedia = rootElement.querySelector<HTMLElement>(
        "[data-editorial-hero-media]",
      );
      const titleLines = gsap.utils.toArray<HTMLElement>(
        "[data-editorial-title-line]",
        rootElement,
      );

      if (hero) {
        const entrance = gsap.timeline({
          defaults: { ease: "power4.out" },
        });
        if (heroMedia) {
          entrance.fromTo(
            heroMedia,
            { clipPath: "inset(0% 0% 100% 0%)", scale: 1.06 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: 1.35,
            },
          );
        }
        entrance.fromTo(
          titleLines,
          { yPercent: 115, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 1.05,
            stagger: 0.1,
          },
          0.24,
        );

        if (heroMedia) {
          const addHeroParallax = (yPercent: number) => {
            const tween = gsap.fromTo(
              heroMedia,
              { yPercent: 0 },
              {
                yPercent,
                ease: "none",
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            );
            return () => tween.kill();
          };
          media.add("(min-width: 900px)", () => addHeroParallax(7));
          media.add("(max-width: 899px)", () => addHeroParallax(3.5));
        }
      }

      gsap.utils
        .toArray<HTMLElement>("[data-editorial-reveal]", rootElement)
        .forEach((target) => {
          gsap.fromTo(
            target,
            { y: 48, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: target,
                start: "top 88%",
                once: true,
              },
            },
          );
        });

      rootElement
        .querySelectorAll<HTMLElement>("[data-editorial-pinned-list]")
        .forEach((section) => {
          const images = Array.from(
            section.querySelectorAll<HTMLElement>(
              "[data-editorial-pinned-media]",
            ),
          );
          const rows = Array.from(
            section.querySelectorAll<HTMLElement>(
              "[data-editorial-pinned-row]",
            ),
          );
          if (!rows.length) return;

          const initialImageStyles = images.map((image) =>
            image.getAttribute("style"),
          );
          const initialRowStyles = rows.map((row) =>
            row.getAttribute("style"),
          );
          const imageTargets = images.map((image) => ({
            stepIndex: Number(image.dataset.editorialIndex ?? 0),
            id: image.id,
          }));
          let activeIndex = -1;
          const imageForRow = (rowIndex: number) => {
            const mediaTarget = resolvePinnedMediaTarget(rowIndex, imageTargets);
            return images.find((image) => image.id === mediaTarget?.id);
          };
          const setActive = (rowIndex: number) => {
            if (rowIndex === activeIndex) return;
            activeIndex = rowIndex;
            const activeImage = imageForRow(rowIndex);

            images.forEach((image) => {
              const isActive = image === activeImage;
              image.setAttribute("aria-hidden", String(!isActive));
              gsap.to(image, {
                autoAlpha: isActive ? 1 : 0,
                clipPath: isActive
                  ? "inset(0% 0% 0% 0%)"
                  : "inset(100% 0% 0% 0%)",
                scale: isActive ? 1 : 1.025,
                duration: 0.72,
                ease: "power4.inOut",
                overwrite: "auto",
              });
            });
            rows.forEach((row, index) => {
              row.classList.toggle("is-active", index === rowIndex);
              row.setAttribute("aria-pressed", String(index === rowIndex));
              gsap.to(row, {
                opacity: index === rowIndex ? 1 : 0.42,
                duration: 0.3,
                overwrite: "auto",
              });
            });
          };

          setActive(0);
          rows.forEach((row, index) => {
            const activate = () => setActive(index);
            row.addEventListener("pointerenter", activate);
            row.addEventListener("focus", activate);
            row.addEventListener("click", activate);
            cleanup.push(() => {
              row.removeEventListener("pointerenter", activate);
              row.removeEventListener("focus", activate);
              row.removeEventListener("click", activate);
            });
          });
          cleanup.push(() => {
            activeIndex = -1;
            gsap.killTweensOf([...images, ...rows]);
            rows.forEach((row, index) => {
              row.classList.remove("is-active");
              row.setAttribute("aria-pressed", String(index === 0));
              const initialStyle = initialRowStyles[index];
              if (initialStyle === null) row.removeAttribute("style");
              else row.setAttribute("style", initialStyle);
            });
            images.forEach((image, index) => {
              image.setAttribute("aria-hidden", String(index !== 0));
              const initialStyle = initialImageStyles[index];
              if (initialStyle === null) image.removeAttribute("style");
              else image.setAttribute("style", initialStyle);
            });
          });

          const addRowScrollTriggers = (focusLine: string) => {
            const triggers = rows.map((row, index) =>
              ScrollTrigger.create({
                trigger: row,
                start: `top ${focusLine}`,
                end: `bottom ${focusLine}`,
                onEnter: () => setActive(index),
                onEnterBack: () => setActive(index),
              }),
            );
            return () => triggers.forEach((trigger) => trigger.kill());
          };

          media.add("(min-width: 900px)", () =>
            addRowScrollTriggers("58%"),
          );
          media.add("(max-width: 899px)", () =>
            addRowScrollTriggers("66%"),
          );
        });

      media.add("(min-width: 900px)", () => {
        const tweens: gsap.core.Tween[] = [];

        rootElement
          .querySelectorAll<HTMLElement>("[data-editorial-rail]")
          .forEach((section) => {
            const track = section.querySelector<HTMLElement>(
              "[data-editorial-track]",
            );
            if (!track) return;

            const overflow = () =>
              Math.max(
                0,
                track.scrollWidth -
                  rootElement.clientWidth +
                  rootElement.clientWidth * 0.08,
              );
            const tween = gsap.to(track, {
              x: () => -overflow(),
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () =>
                  `+=${overflow() + rootElement.clientWidth * 0.55}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });
            tweens.push(tween);

            section
              .querySelectorAll<HTMLElement>("[data-editorial-card]")
              .forEach((card) => {
                gsap.fromTo(
                  card,
                  { scale: 0.94, autoAlpha: 0.5 },
                  {
                    scale: 1,
                    autoAlpha: 1,
                    ease: "none",
                    scrollTrigger: {
                      trigger: card,
                      containerAnimation: tween,
                      start: "left 88%",
                      end: "center center",
                      scrub: true,
                    },
                  },
                );
              });
          });

        return () => tweens.forEach((tween) => tween.kill());
      });

      media.add("(max-width: 899px)", () => {
        const tweens = gsap.utils
          .toArray<HTMLElement>("[data-editorial-card]", rootElement)
          .map((card) =>
            gsap.fromTo(
              card,
              { y: 40, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 86%",
                  once: true,
                },
              },
            ),
          );
        return () => tweens.forEach((tween) => tween.kill());
      });

      gsap.utils
        .toArray<HTMLElement>("[data-magnetic]", rootElement)
        .forEach((target) => {
          const xTo = gsap.quickTo(target, "x", {
            duration: 0.5,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(target, "y", {
            duration: 0.5,
            ease: "power3.out",
          });
          const initialStyle = target.getAttribute("style");
          const move = contextSafe((event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            const bounds = target.getBoundingClientRect();
            xTo((event.clientX - bounds.left - bounds.width / 2) * 0.16);
            yTo((event.clientY - bounds.top - bounds.height / 2) * 0.16);
          }) as (event: PointerEvent) => void;
          const reset = contextSafe(() => {
            xTo(0);
            yTo(0);
          }) as () => void;

          target.addEventListener("pointermove", move);
          target.addEventListener("pointerleave", reset);
          cleanup.push(() => {
            target.removeEventListener("pointermove", move);
            target.removeEventListener("pointerleave", reset);
            if (initialStyle === null) target.removeAttribute("style");
            else target.setAttribute("style", initialStyle);
          });
        });

      media.add("(pointer: coarse)", () => {
        const touchCleanup: Array<() => void> = [];
        gsap.utils
          .toArray<HTMLElement>("[data-magnetic]", rootElement)
          .forEach((target) => {
            const press = contextSafe(() => {
              gsap.to(target, {
                scale: 0.98,
                duration: 0.16,
                ease: "power3.out",
                overwrite: true,
              });
            }) as () => void;
            const release = contextSafe(() => {
              gsap.to(target, {
                scale: 1,
                duration: 0.32,
                ease: "power4.out",
                overwrite: true,
              });
            }) as () => void;

            target.addEventListener("pointerdown", press);
            target.addEventListener("pointerup", release);
            target.addEventListener("pointercancel", release);
            touchCleanup.push(() => {
              target.removeEventListener("pointerdown", press);
              target.removeEventListener("pointerup", release);
              target.removeEventListener("pointercancel", release);
            });
          });
        return () => touchCleanup.forEach((remove) => remove());
      });

      const footer = rootElement.querySelector<HTMLElement>(
        "[data-site-footer]",
      );
      if (footer) {
        const addFooterRise = (y: number) => {
          const tween = gsap.fromTo(
            footer,
            { y, borderRadius: "2rem 2rem 0 0" },
            {
              y: 0,
              borderRadius: "0rem 0rem 0 0",
              ease: "none",
              scrollTrigger: {
                trigger: footer,
                start: "top bottom",
                end: "top 82%",
                scrub: 1,
              },
            },
          );
          return () => tween.kill();
        };
        media.add("(min-width: 900px)", () => addFooterRise(90));
        media.add("(max-width: 899px)", () => addFooterRise(49.5));
      }

      return () => cleanup.forEach((remove) => remove());
    }, rootElement);

    ScrollTrigger.refresh();
    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <div className="editorial-page-motion" ref={root}>
      {children}
    </div>
  );
}
