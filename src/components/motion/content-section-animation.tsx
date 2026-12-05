"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function ContentSectionAnimation({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const context = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(
        "[data-content-reveal], [data-editorial-reveal], .reveal-item",
        element,
      );
      if (!targets.length) return;

      ScrollTrigger.create({
        trigger: element,
        start: "top 82%",
        once: true,
        onEnter: () => gsap.fromTo(
          targets,
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.72, ease: "power3.out" },
        ),
      });
    }, element);

    return () => context.revert();
  }, []);

  return <div ref={root} data-content-section-animation>{children}</div>;
}
