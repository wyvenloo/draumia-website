"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const categoryDetailScrollTargetKey = "category-detail-scroll-target";

export function ImmersiveDetailHeroMotion({
  children,
  routeKey,
}: {
  children: ReactNode;
  routeKey: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    if (window.sessionStorage.getItem(categoryDetailScrollTargetKey) === window.location.pathname.slice((process.env.NEXT_PUBLIC_BASE_PATH || "").length).replace(/\/$/, "")) {
      window.sessionStorage.removeItem(categoryDetailScrollTargetKey);
      window.scrollTo(0, 0);
    }

    const mediaQueries = gsap.matchMedia();
    const context = gsap.context(() => {
      const hero = rootElement.querySelector<HTMLElement>("[data-detail-hero]");
      const frame = rootElement.querySelector<HTMLElement>("[data-detail-hero-frame]");
      const media = rootElement.querySelector<HTMLElement>("[data-detail-hero-media]");
      const veil = rootElement.querySelector<HTMLElement>("[data-detail-hero-veil]");
      const titleLines = gsap.utils.toArray<HTMLElement>(
        "[data-detail-title-line]",
        rootElement,
      );
      const secondary = gsap.utils.toArray<HTMLElement>(
        "[data-detail-secondary]",
        rootElement,
      );
      const body = rootElement.querySelector<HTMLElement>("[data-detail-body]");
      if (!hero || !frame || !media || !veil || !body) return;

      const applyRestingState = () => {
        gsap.set(frame, { clipPath: "inset(0 0 0% 0%)", yPercent: 0, scale: 1 });
        gsap.set(media, { yPercent: 0, scale: 1.04 });
        gsap.set(veil, { autoAlpha: 0 });
        gsap.set(titleLines, { xPercent: 0, yPercent: 0, autoAlpha: 1 });
        gsap.set(secondary, { y: 0, yPercent: 0, autoAlpha: 1 });
        gsap.set(body, { y: 0 });
      };

      let scrollTimelinesCreated = false;

      const addScrollTimeline = (
        inset: string,
        frameY: number,
        mediaY: number,
        bodyY: number,
      ) => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.85,
            invalidateOnRefresh: true,
            onLeaveBack: applyRestingState,
          },
        });
        timeline
          .to(frame, { clipPath: inset, yPercent: frameY, scale: 0.96 }, 0)
          .to(media, { yPercent: mediaY, scale: 1.09 }, 0)
          .to(veil, { autoAlpha: 0.62 }, 0)
          .fromTo(
            titleLines[0],
            { xPercent: 0, yPercent: 0, autoAlpha: 1 },
            {
              xPercent: -28,
              yPercent: -18,
              autoAlpha: 0,
              immediateRender: false,
            },
            0,
          )
          .fromTo(
            titleLines[1],
            { xPercent: 0, yPercent: 0, autoAlpha: 1 },
            {
              xPercent: 30,
              yPercent: -22,
              autoAlpha: 0,
              immediateRender: false,
            },
            0,
          )
          .fromTo(
            secondary,
            { yPercent: 0, autoAlpha: 1 },
            {
              yPercent: -42,
              autoAlpha: 0,
              immediateRender: false,
            },
            0,
          )
          .fromTo(body, { y: bodyY }, { y: 0 }, 0);
        return () => timeline.kill();
      };

      const createScrollTimelines = () => {
        if (scrollTimelinesCreated) return;
        scrollTimelinesCreated = true;
        mediaQueries.add("(min-width: 900px)", () =>
          addScrollTimeline("inset(6% 4.5% 10% 4.5%)", 4, 7, 150)
        );
        mediaQueries.add("(max-width: 899px)", () =>
          addScrollTimeline("inset(3% 2% 7% 2%)", 2.5, 4, 70)
        );
        ScrollTrigger.refresh();
      };

      if (window.scrollY > 0) {
        applyRestingState();
        createScrollTimelines();
      } else {
        gsap.timeline({
          defaults: { ease: "power4.out" },
          onComplete: createScrollTimelines,
        })
          .fromTo(
            frame,
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 1.08, ease: "power4.inOut" },
            0.15,
          )
          .fromTo(media, { scale: 1.12 }, { scale: 1.04, duration: 1.45 }, 0.15)
          .fromTo(
            titleLines,
            { yPercent: 118, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.09 },
            0.48,
          )
          .fromTo(
            secondary,
            { y: 20, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.06 },
            0.72,
          );
      }
    }, rootElement);

    return () => {
      mediaQueries.revert();
      context.revert();
    };
  }, [routeKey]);

  return <div className="immersive-detail-motion" ref={root}>{children}</div>;
}
