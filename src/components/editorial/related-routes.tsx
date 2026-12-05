import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import type { EditorialRelatedRoute } from "@/lib/page-model";

export interface RelatedRoutesProps {
  routes: readonly EditorialRelatedRoute[];
  currentHref?: string;
  kicker: string;
  title: string;
  sectionNumber?: string;
  id?: string;
  showSectionNumber?: boolean;
}

export function RelatedRoutes({
  routes,
  currentHref,
  kicker,
  title,
  sectionNumber = "05",
  id = "editorial-related-routes",
  showSectionNumber = true,
}: RelatedRoutesProps) {
  return (
    <section
      className="editorial-related-routes section-shell"
      aria-labelledby={`${id}-title`}
    >
      <header
        className={`editorial-section-heading${
          showSectionNumber ? "" : " editorial-section-heading--without-number"
        }`}
        data-editorial-reveal
      >
        {showSectionNumber ? <span>{sectionNumber}</span> : null}
        <div>
          <p className="section-kicker">{kicker}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
      </header>

      <nav className="editorial-related-routes__grid" aria-label={title}>
        {routes.map((route, index) => (
          <Link
            href={route.href}
            aria-current={route.href === currentHref ? "page" : undefined}
            data-editorial-reveal
            key={route.href}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{route.label}</strong>
            <ArrowUpRightIcon />
          </Link>
        ))}
      </nav>
    </section>
  );
}
