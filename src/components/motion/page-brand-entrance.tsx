"use client";

import { publicPath } from "@/content/site-config";
import { gsap } from "gsap";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

export function PageBrandEntrance({ pageKey }: { pageKey: string }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    const wordmark = rootElement.querySelector<HTMLElement>(
      "[data-page-brand-wordmark]",
    );
    if (!wordmark) return;

    const context = gsap.context(() => {
      gsap.set(rootElement, { display: "grid", autoAlpha: 1, yPercent: 0 });
      gsap.set(wordmark, { y: 18, autoAlpha: 0 });

      gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => gsap.set(rootElement, { display: "none", autoAlpha: 0 }),
      })
        .to(wordmark, { y: 0, autoAlpha: 1, duration: 0.48 }, 0.08)
        .to(rootElement, { yPercent: -100, duration: 0.76, ease: "power4.inOut" }, 0.54);
    }, rootElement);

    return () => context.revert();
  }, [pageKey]);

  return (
    <div
      aria-hidden="true"
      className="page-brand-entrance"
      data-page-brand-entrance
      ref={root}
    >
      <Image
        className="page-brand-entrance__wordmark"
        data-page-brand-wordmark
        src={publicPath("/logo/logo.svg")}
        alt="DRAUMIA"
        width={480}
        height={150}
        unoptimized
      />
    </div>
  );
}
