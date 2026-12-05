"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";
import { normalizePointer, pointerLayerOffset } from "@/lib/motion-math";

gsap.registerPlugin(ScrollTrigger);

const desktopHeroScale = 1.15;
const mobileHeroScale = 1.1;

export function HeroMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    const mediaQueries = gsap.matchMedia();
    const context = gsap.context(() => {
      const select = gsap.utils.selector(root);
      const section = select<HTMLElement>(".hero")[0];
      const frame = select<HTMLElement>("[data-hero-frame]")[0];
      const media = select<HTMLElement>("[data-hero-media]")[0];
      const image = select<HTMLElement>("[data-hero-image]")[0];
      const veil = select<HTMLElement>("[data-hero-veil]")[0];
      const titleLines = select<HTMLElement>("[data-hero-title-line]");
      const secondary = select<HTMLElement>("[data-hero-secondary]");
      const meta = select<HTMLElement>("[data-hero-meta]")[0];
      const nav = document.querySelector<HTMLElement>("[data-hero-nav]");
      let mobileScrollTimeline: gsap.core.Timeline | null = null;
      const heroRestingScale = window.matchMedia("(max-width: 899px)").matches
        ? mobileHeroScale
        : desktopHeroScale;

      const revealFinalState = () => {
        gsap.set(frame, { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, scale: 1 });
        gsap.set(media, { yPercent: 0, scale: 1 });
        gsap.set(image, { scale: heroRestingScale, yPercent: 0 });
        gsap.set(veil, { autoAlpha: 0 });
        gsap.set(titleLines, { xPercent: 0, yPercent: 0, autoAlpha: 1 });
        gsap.set(secondary, { y: 0, yPercent: 0, autoAlpha: 1 });
        gsap.set(meta, { y: 0, yPercent: 0, autoAlpha: 1 });
        if (nav) gsap.set(nav, { y: 0, autoAlpha: 1 });
      };

      const shouldPlayEntrance = window.scrollY <= 40;
      let scrollTimelinesCreated = false;

      if (!shouldPlayEntrance) {
        revealFinalState();
      } else {
        gsap.set(frame, { clipPath: "inset(0% 0% 100% 0%)", scale: 1 });
        gsap.set(image, { scale: heroRestingScale + 0.075 });
        gsap.set(titleLines, { yPercent: 118 });
        gsap.set(secondary, { y: 22, autoAlpha: 0 });
        gsap.set(meta, { y: 14, autoAlpha: 0 });
        if (nav) gsap.set(nav, { y: -12, autoAlpha: 0 });

        const heroEntranceTimeline = gsap.timeline({
          defaults: { ease: "power4.out" },
          onComplete: () => {
            createScrollTimelines();
            mobileScrollTimeline?.invalidate();
            mobileScrollTimeline?.scrollTrigger?.refresh();
          },
        });

        heroEntranceTimeline
          .to(frame, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.08, ease: "power4.inOut" }, 0.58)
          .to(image, { scale: heroRestingScale, duration: 1.38, ease: "power3.out" }, 0.58);

        if (nav) {
          heroEntranceTimeline.to(nav, { y: 0, autoAlpha: 1, duration: 0.64 }, 0.88);
        }

        heroEntranceTimeline
          .to(titleLines, { yPercent: 0, duration: 1.02, stagger: 0.1 }, 0.9)
          .to(secondary, { y: 0, autoAlpha: 1, duration: 0.74, stagger: 0.06 }, 1.14)
          .to(meta, { y: 0, autoAlpha: 1, duration: 0.68 }, 1.34);
      }

      const createScrollTimelines = () => {
        if (scrollTimelinesCreated) return;
        scrollTimelinesCreated = true;
        mediaQueries.add("(min-width: 900px)", () => {
        const scrollTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
            onLeaveBack: revealFinalState,
          },
        });

        scrollTimeline
          .to(frame, { clipPath: "inset(7% 4.5% 11% 4.5%)", scale: 0.94, yPercent: 4 }, 0)
          .to(media, { yPercent: 4, scale: 1.04 }, 0)
          .to(veil, { autoAlpha: 0.58 }, 0)
          .to(titleLines[0], { xPercent: -30, yPercent: -20, autoAlpha: 0.1 }, 0)
          .to(titleLines[1], { xPercent: 34, yPercent: -24, autoAlpha: 0.1 }, 0)
          .to(secondary, { yPercent: -45, autoAlpha: 0 }, 0)
          .to(meta, { yPercent: -75, autoAlpha: 0 }, 0);

        return () => scrollTimeline.kill();
        });

        mediaQueries.add("(max-width: 899px)", () => {
        mobileScrollTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            invalidateOnRefresh: true,
            onLeaveBack: revealFinalState,
          },
        });

        mobileScrollTimeline
          .to(frame, {
            clipPath: "inset(3% 2% 6% 2%)",
            scale: 0.975,
            yPercent: 2.6,
          }, 0)
          .to(media, { yPercent: 2.6 }, 0)
          .to(veil, { autoAlpha: 0.48 }, 0)
          .to(titleLines[0], {
            xPercent: -30,
            yPercent: -8,
            autoAlpha: 0.1,
          }, 0)
          .to(titleLines[1], {
            xPercent: 34,
            yPercent: -9.5,
            autoAlpha: 0.1,
          }, 0)
          .to(secondary, { yPercent: -18, autoAlpha: 0 }, 0)
          .to(meta, { yPercent: -25, autoAlpha: 0 }, 0);

        return () => {
          mobileScrollTimeline?.kill();
          mobileScrollTimeline = null;
        };
        });
        ScrollTrigger.refresh();
      };

      if (!shouldPlayEntrance) createScrollTimelines();

      mediaQueries.add("(min-width: 900px) and (pointer: fine)", () => {
        const layers = select<HTMLElement>("[data-pointer-layer]");
        const movers = layers.map((layer) => ({
          layer,
          amplitude: Number(layer.dataset.pointerAmplitude ?? 8),
          xTo: gsap.quickTo(layer, "x", { duration: 0.72, ease: "power3.out" }),
          yTo: gsap.quickTo(layer, "y", { duration: 0.72, ease: "power3.out" }),
        }));

        const onPointerMove = (event: PointerEvent) => {
          const point = {
            x: normalizePointer(event.clientX, window.innerWidth),
            y: normalizePointer(event.clientY, window.innerHeight),
          };
          movers.forEach(({ amplitude, xTo, yTo }) => {
            const offset = pointerLayerOffset(point, amplitude);
            xTo(offset.x);
            yTo(offset.y);
          });
        };

        const resetLayers = () => movers.forEach(({ xTo, yTo }) => {
          xTo(0);
          yTo(0);
        });

        section.addEventListener("pointermove", onPointerMove);
        section.addEventListener("pointerleave", resetLayers);
        return () => {
          section.removeEventListener("pointermove", onPointerMove);
          section.removeEventListener("pointerleave", resetLayers);
        };
      });
    }, rootElement);

    return () => {
      mediaQueries.revert();
      context.revert();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
