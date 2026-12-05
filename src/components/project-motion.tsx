"use client";

import { gsap } from "gsap";
import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";

export function ProjectMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    const context = gsap.context(() => {
      const track = rootElement.querySelector<HTMLElement>("[data-project-track]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", rootElement);
      if (!track) return;

      let dragging = false;
      let dragMoved = false;
      let startX = 0;
      let startScrollLeft = 0;

      const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        dragging = true;
        dragMoved = false;
        startX = event.clientX;
        startScrollLeft = track.scrollLeft;
        track.setPointerCapture(event.pointerId);
        track.classList.add("project-grid--dragging");
      };

      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return;
        const distance = event.clientX - startX;
        if (Math.abs(distance) > 4) dragMoved = true;
        track.scrollLeft = startScrollLeft - distance;
      };

      const onPointerUp = (event: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
        track.classList.remove("project-grid--dragging");
      };

      const onClick = (event: MouseEvent) => {
        if (!dragMoved) return;
        event.preventDefault();
        event.stopPropagation();
        dragMoved = false;
      };

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        track.scrollBy({
          left: event.key === "ArrowRight" ? window.innerWidth * 0.72 : -window.innerWidth * 0.72,
          behavior: "smooth",
        });
      };

      track.addEventListener("pointerdown", onPointerDown);
      track.addEventListener("pointermove", onPointerMove);
      track.addEventListener("pointerup", onPointerUp);
      track.addEventListener("pointercancel", onPointerUp);
      track.addEventListener("click", onClick, true);
      track.addEventListener("keydown", onKeyDown);

      cards.forEach((card) => {
        const image = card.querySelector<HTMLElement>("[data-project-image]");
        if (!image) return;

        const imageX = gsap.quickTo(image, "x", { duration: 0.6, ease: "power3.out" });
        const imageY = gsap.quickTo(image, "y", { duration: 0.6, ease: "power3.out" });

        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const bounds = card.getBoundingClientRect();
          const localX = event.clientX - bounds.left;
          const localY = event.clientY - bounds.top;
          const maxX = Math.min(14, bounds.width * 0.0125);
          const maxY = Math.min(10, bounds.height * 0.0125);
          imageX(((localX / bounds.width) * 2 - 1) * maxX);
          imageY(((localY / bounds.height) * 2 - 1) * maxY);
        };

        const leave = () => {
          imageX(0);
          imageY(0);
        };

        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
      });

      return () => {
        track.removeEventListener("pointerdown", onPointerDown);
        track.removeEventListener("pointermove", onPointerMove);
        track.removeEventListener("pointerup", onPointerUp);
        track.removeEventListener("pointercancel", onPointerUp);
        track.removeEventListener("click", onClick, true);
        track.removeEventListener("keydown", onKeyDown);
        cards.forEach((card) => {
          const image = card.querySelector<HTMLElement>("[data-project-image]");
          if (image) gsap.killTweensOf(image);
        });
      };
    }, rootElement);

    return () => context.revert();
  }, []);

  return <div ref={root}>{children}</div>;
}
