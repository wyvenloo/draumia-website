"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { ReactNode } from "react";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-item").forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 88%",
          once: true,
          onEnter: () => gsap.fromTo(item, { y: 38, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 1.08,
            ease: "power4.out",
          }),
        });
      });
    });

    const nativeScrollPreferred = window.matchMedia("(max-width: 899px), (pointer: coarse)").matches;
    if (nativeScrollPreferred) {
      return () => context.revert();
    }

    const lenis = new Lenis({
      duration: 1.16,
      smoothWheel: true,
      wheelMultiplier: 0.84,
      touchMultiplier: 1,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      context.revert();
    };
  }, []);

  return children;
}
