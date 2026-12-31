import Link from "next/link";
import { Icon } from "./Icon";
import { productMeta, statusLabel, type ProductSlug } from "@/lib/products";

export function ProductCard({
  slug,
  index,
  priority = false,
}: {
  slug: ProductSlug;
  index: number;
  priority?: boolean;
}) {
  const meta = productMeta[slug];
  return (
    <Link className="theme-pick" href={`/products/${slug}`}>
      <div className="theme-pick-art">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/products/${meta.slug === "rob-run-external-cheat" ? "rob-run-external" : slug}.jpg`}
          alt={meta.title}
          loading={priority ? "eager" : "lazy"}
          width={960}
          height={1200}
        />
      </div>
      <span className="theme-pick-tag is-star">
        <Icon name="star" />
        <b>{meta.rating}</b>
        <small>{meta.reviews} Reviews</small>
      </span>
      <span className="theme-pick-index geist-mono">{String(index + 1).padStart(2, "0")}</span>
      <div className="theme-pick-body">
        <span className={`theme-pill is-status tone-st-${meta.status}`}>
          <Icon name="check" />
          {statusLabel(meta.status)}
        </span>
        <h3>{meta.title}</h3>
        <div className="theme-pick-row">
          <span className="theme-pick-label">From</span>
          <span className="theme-pick-price">{meta.from}</span>
        </div>
        <span className="theme-pick-button">
          <span>Explore product</span>
          <i>
            <Icon name="arrow-right" />
          </i>
        </span>
      </div>
    </Link>
  );
}

/** Info-only card for upcoming products. It is not a link and cannot be clicked. */
export function ComingSoonCard() {
  return (
    <article className="theme-pick theme-pick-soon" aria-label="More products coming soon">
      <div className="theme-pick-art" aria-hidden="true">
        <span className="theme-pick-soon-mark">...</span>
      </div>
      <div className="theme-pick-body">
        <span className="theme-pill is-status is-soon">Coming soon</span>
        <h3>More soon...</h3>
        <p className="theme-pick-soon-text">
          New products are in the works. Check back later for updates.
        </p>
      </div>
    </article>
  );
}
