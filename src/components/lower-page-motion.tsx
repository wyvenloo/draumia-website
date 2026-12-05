"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useLayoutEffect } from "react";
import { activeFocusIndex } from "@/lib/motion-math";

gsap.registerPlugin(ScrollTrigger);

export function LowerPageMotion({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const capabilitySection = document.querySelector<HTMLElement>("[data-capability-section]");
      const images = gsap.utils.toArray<HTMLElement>("[data-capability-image]");
      const rows = gsap.utils.toArray<HTMLElement>("[data-capability-row]");
      const cleanup: Array<() => void> = [];
      let activeCapability = -1;

      const setActiveCapability = (index: number) => {
        if (index < 0 || index === activeCapability) return;
        activeCapability = index;

        images.forEach((image, imageIndex) => {
          gsap.to(image, {
            autoAlpha: imageIndex === index ? 1 : 0,
            scale: 1.025,
            clipPath: imageIndex === index ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
            duration: 0.72,
            ease: "power4.inOut",
            overwrite: "auto",
          });
        });
        rows.forEach((row, rowIndex) => {
          gsap.to(row, { opacity: rowIndex === index ? 1 : 0.38, duration: 0.3, overwrite: "auto" });
        });
      };

      if (images.length && rows.length) {
        setActiveCapability(0);
        rows.forEach((row, index) => {
          const show = () => setActiveCapability(index);
          row.addEventListener("pointerenter", show);
          row.addEventListener("focus", show);
          cleanup.push(() => {
            row.removeEventListener("pointerenter", show);
            row.removeEventListener("focus", show);
          });
        });
        const reset = () => setActiveCapability(0);
        capabilitySection?.addEventListener("pointerleave", reset);
        cleanup.push(() => capabilitySection?.removeEventListener("pointerleave", reset));

        media.add("(max-width: 899px)", () => {
          const syncCapabilityToScroll = () => {
            const centers = rows.map((row) => {
              const bounds = row.getBoundingClientRect();
              return bounds.top + bounds.height / 2;
            });
            const index = activeFocusIndex(centers, window.innerHeight, 0.58);
            setActiveCapability(index);
          };

          const capabilityTrigger = capabilitySection
            ? ScrollTrigger.create({
                trigger: capabilitySection,
                start: "top bottom",
                end: "bottom top",
                onUpdate: syncCapabilityToScroll,
                onRefresh: syncCapabilityToScroll,
              })
            : null;

          return () => capabilityTrigger?.kill();
        });
      }

      const footer = document.querySelector<HTMLElement>("[data-site-footer]");
      const mobileViewport = window.matchMedia("(max-width: 899px)").matches;
      if (footer) {
        gsap.fromTo(footer, { y: mobileViewport ? 49.5 : 90, borderRadius: "2rem 2rem 0 0" }, {
          y: 0,
          borderRadius: "0rem 0rem 0 0",
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "top 82%",
            scrub: 1,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((target) => {
        const xTo = gsap.quickTo(target, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(target, "y", { duration: 0.5, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const bounds = target.getBoundingClientRect();
          xTo((event.clientX - bounds.left - bounds.width / 2) * 0.16);
          yTo((event.clientY - bounds.top - bounds.height / 2) * 0.16);
        };
        const reset = () => {
          xTo(0);
          yTo(0);
        };
        target.addEventListener("pointermove", move);
        target.addEventListener("pointerleave", reset);
        cleanup.push(() => {
          target.removeEventListener("pointermove", move);
          target.removeEventListener("pointerleave", reset);
        });
      });

      media.add("(pointer: coarse)", () => {
        const touchCleanups: Array<() => void> = [];

        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((target) => {
          const press = () => gsap.to(target, {
            scale: 0.98,
            duration: 0.16,
            ease: "power2.out",
            overwrite: true,
          });
          const release = () => gsap.to(target, {
            scale: 1,
            duration: 0.32,
            ease: "back.out(2)",
            overwrite: true,
          });

          target.addEventListener("pointerdown", press);
          target.addEventListener("pointerup", release);
          target.addEventListener("pointercancel", release);
          target.addEventListener("lostpointercapture", release);
          touchCleanups.push(() => {
            target.removeEventListener("pointerdown", press);
            target.removeEventListener("pointerup", release);
            target.removeEventListener("pointercancel", release);
            target.removeEventListener("lostpointercapture", release);
          });
        });

        return () => touchCleanups.forEach((remove) => remove());
      });

      return () => cleanup.forEach((remove) => remove());
    });

    ScrollTrigger.refresh();
    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return <>{children}</>;
}
