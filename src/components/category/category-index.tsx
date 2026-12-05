"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import { ResponsivePicture } from "@/components/responsive-picture";
import type { CategoryIndexRoute } from "@/lib/page-model";

const categoryDetailScrollTargetKey = "category-detail-scroll-target";

export function CategoryIndex({
  items,
  currentHref,
  title,
}: {
  items: readonly CategoryIndexRoute[];
  currentHref: string;
  title?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="category-index section-shell" aria-labelledby="category-index-title">
      {title ? (
        <div className="category-index__context" data-category-reveal>
          <h2 id="category-index-title">{title}</h2>
        </div>
      ) : null}

      <div className="category-index__list">
        {items.map((item, index) => (
          <Link
            aria-current={item.href === currentHref ? "page" : undefined}
            className={`category-index__row${index === activeIndex ? " is-active" : ""}`}
            data-category-row
            href={item.href}
            key={item.routeId}
            onNavigate={() => window.sessionStorage.setItem(categoryDetailScrollTargetKey, item.href)}
            onFocus={() => setActiveIndex(index)}
            onPointerEnter={() => setActiveIndex(index)}
          >
            <span className="category-index__number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="category-index__copy">
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </span>
            <ArrowUpRightIcon className="category-index__arrow" />
            <span className="category-index__mobile-media">
              <ResponsivePicture
                alt=""
                fill
                sizes="(max-width: 899px) 92vw, 1px"
                sources={item.preview}
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="category-index__preview" aria-hidden="true" data-category-reveal>
        {items.map((item, index) => (
          <div
            className={`category-index__preview-item${index === activeIndex ? " is-active" : ""}`}
            data-category-preview
            key={item.routeId}
          >
            <ResponsivePicture
              alt=""
              fill
              sizes="42vw"
              sources={item.preview}
            />
          </div>
        ))}
        <div className="category-index__preview-meta">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span>{items[activeIndex]?.label}</span>
        </div>
      </div>
    </section>
  );
}
