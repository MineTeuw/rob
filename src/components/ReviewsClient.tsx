"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { avatarDataUri } from "@/data/reviews";
import {
  reviewProductOptions,
  siteReviewSummary,
  siteReviews,
  type SiteReview,
} from "@/data/siteReviews";

type SortKey = "helpful" | "newest" | "highest" | "lowest";

const PAGE_SIZE = 10;

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "helpful", label: "Most Helpful First" },
  { value: "newest", label: "Newest First" },
  { value: "highest", label: "Highest Rating First" },
  { value: "lowest", label: "Lowest Rating First" },
];

const productSlugs: { match: string; slug: string }[] = [
  { match: "ROB RUN", slug: "rob-run-external-cheat" },
];

function slugFor(product: string): string {
  return productSlugs.find((p) => product.includes(p.match))?.slug || "products";
}

function formatTitle(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}/${d.getUTCFullYear()} ${pad(
    d.getUTCHours(),
  )}:${pad(d.getUTCMinutes())}`;
}

/* Stroke icons used by the dx review UI (same paths as the reference markup). */
const StarPath =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

function DxIcon({ children, className = "dx-i" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function StarIcon() {
  return (
    <DxIcon>
      <path d={StarPath} />
    </DxIcon>
  );
}

function DxStars({ value, large = false, label }: { value: number; large?: boolean; label?: string }) {
  const fill = Math.max(0, Math.min(100, value * 20));
  return (
    <span
      className={`vrDxStars${large ? " vrDxStars--lg" : ""}`}
      style={{ ["--vr-fill" as string]: `${fill}%` }}
      role="img"
      aria-label={label || `Rated ${value.toFixed(1)} out of 5`}
    >
      <span className="vrDxStars__base">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </span>
      <span className="vrDxStars__fill">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </span>
    </span>
  );
}

function productLabelForProduct(product: string): string {
  const exact = reviewProductOptions.find((o) => o.label === product);
  if (exact) return exact.label;
  const partial = reviewProductOptions.find((o) => product.startsWith(o.label));
  return partial ? partial.label : "";
}

export default function ReviewsClient() {
  const [rating, setRating] = useState<number | null>(null);
  const [product, setProduct] = useState<string>("");
  const [sort, setSort] = useState<SortKey>("highest");
  const [page, setPage] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Read filters from the URL (?rating=5&product=..&sort=..&page=..) like the reference.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = parseInt(params.get("rating") || "", 10);
    if (r >= 1 && r <= 5) setRating(r);
    const p = params.get("product");
    if (p) {
      const idx = parseInt(p.replace(/\D/g, ""), 10);
      const opt = reviewProductOptions[idx - 1];
      if (opt) setProduct(opt.label);
    }
    const s = params.get("sort");
    if (s === "helpful" || s === "newest" || s === "highest" || s === "lowest") setSort(s);
    const pg = parseInt(params.get("page") || "1", 10);
    if (pg > 0) setPage(pg);
    setHydrated(true);
  }, []);

  // Keep the URL shareable when filters change (after the first hydration).
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (rating) params.set("rating", String(rating));
    if (product) {
      const idx = reviewProductOptions.findIndex((o) => o.label === product);
      if (idx >= 0) params.set("product", `p${idx + 1}`);
    }
    if (sort !== "highest") params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      window.location.pathname + (qs ? `?${qs}` : "") + window.location.hash,
    );
  }, [rating, product, sort, page, hydrated]);

  const filtered = useMemo(() => {
    let list: SiteReview[] = siteReviews.slice();
    if (rating) list = list.filter((r) => r.stars === rating);
    if (product) {
      const label = productLabelForProduct(product);
      list = list.filter((r) => r.product === label);
    }
    const byDate = (a: SiteReview, b: SiteReview) => b.datetime.localeCompare(a.datetime);
    switch (sort) {
      case "newest":
        list.sort(byDate);
        break;
      case "lowest":
        list.sort((a, b) => a.stars - b.stars || byDate(a, b));
        break;
      case "highest":
      case "helpful":
      default:
        // The reference dataset has no helpful counters yet, so "Most Helpful"
        // falls back to the default (highest rating) order.
        list.sort((a, b) => b.stars - a.stars || byDate(a, b));
        break;
    }
    return list;
  }, [rating, product, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const applyRating = (value: number | null) => {
    setRating(value);
    setPage(1);
  };

  const goPage = (n: number) => {
    setPage(Math.min(totalPages, Math.max(1, n)));
    if (topRef.current) {
      const y = topRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="dx vrPage theme-reviews" ref={topRef}>
      <header className="theme-reviews-head">
        <div className="page-heading">
          <div className="eyebrow">Verified reviews</div>
          <h1>Customer reviews</h1>
          <p>What customers thought of the things they bought from us.</p>
        </div>
      </header>

      <section className="theme-tile theme-reviews-summary">
        <div className="theme-reviews-score">
          <span className="theme-tile-eyebrow">Average rating</span>
          <div className="theme-reviews-avg">
            <b>{siteReviewSummary.average}</b>
            <small>out of 5</small>
          </div>
          <DxStars
            value={parseFloat(siteReviewSummary.average)}
            large
            label={`Rated ${siteReviewSummary.average} out of 5`}
          />
          <p>Based on {siteReviewSummary.total} reviews</p>
        </div>

        <div className="theme-reviews-bars">
          <span className="theme-tile-eyebrow">Rating breakdown</span>
          <div>
            {siteReviewSummary.breakdown.map((row) => (
              <button
                type="button"
                key={row.stars}
                className={`theme-reviews-bar${rating === row.stars ? " is-active" : ""}`}
                style={{ ["--vr-w" as string]: row.width }}
                aria-label={`${row.stars} star${row.stars === 1 ? "" : "s"}`}
                aria-pressed={rating === row.stars}
                onClick={() => applyRating(rating === row.stars ? null : row.stars)}
              >
                <span className="theme-reviews-bar-label">
                  {row.stars}
                  <svg className="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" />
                  </svg>
                </span>
                <span className="theme-reviews-bar-track">
                  <i />
                </span>
                <span className="theme-reviews-bar-count">{row.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="theme-reviews-trust">
          <span className="theme-tile-eyebrow">Would recommend</span>
          <div className="theme-reviews-ring" style={{ ["--vr-p" as string]: siteReviewSummary.recommend }}>
            <i aria-hidden="true" />
            <b>
              {siteReviewSummary.recommend}
              <small>%</small>
            </b>
          </div>
          <p>Gave 4 or 5 stars</p>
          <span className="theme-reviews-verified">
            <svg className="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" />
              <path d="m8 12 3 3 5-6" />
            </svg>
            Only people who bought the product can review it
          </span>
        </div>
      </section>

      <section className="dx-card vrList" aria-label="Reviews">
        <div className="dx-card__head vrList__head">
          <nav className="dx-seg" aria-label="Filter by rating">
            <button
              type="button"
              className={rating === null ? "is-active" : undefined}
              aria-pressed={rating === null}
              onClick={() => applyRating(null)}
            >
              All
            </button>
            {[5, 4, 3, 2, 1].map((n) => (
              <button
                type="button"
                key={n}
                className={rating === n ? "is-active" : undefined}
                aria-label={`${n} star${n === 1 ? "" : "s"}`}
                aria-pressed={rating === n}
                onClick={() => applyRating(n)}
              >
                {n} <StarIcon />
              </button>
            ))}
          </nav>
          <div className="vrList__selects">
            <label className="dx-select vrSelect">
              <select
                aria-label="Filter by product"
                value={product}
                onChange={(e) => {
                  setProduct(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Products</option>
                {reviewProductOptions.map((o) => (
                  <option key={o.value} value={o.label}>
                    {o.label} ({o.count})
                  </option>
                ))}
              </select>
            </label>
            <label className="dx-select vrSelect">
              <select
                aria-label="Sort reviews"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setPage(1);
                }}
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="dx-rows">
          {visible.map((r) => (
            <article className="vrReview" id={`vrReview${r.id}`} key={r.id}>
              <div className="vrReview__avatar">
                <span className="ipsUserPhoto ipsUserPhoto_tiny" title={`Go to ${r.name}'s profile`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarDataUri(r.name, r.color)}
                    alt={r.name}
                    loading="lazy"
                    width={40}
                    height={40}
                  />
                </span>
              </div>
              <div className="vrReview__main">
                <div className="vrReview__top">
                  <span className="vrReview__name">{r.name}</span>
                  {r.verified && (
                    <span className="vrReview__verified">
                      <DxIcon>
                        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                        <path d="m9 12 2 2 4-4" />
                      </DxIcon>{" "}
                      Verified Buyer
                    </span>
                  )}
                  <span className="vrReview__date">
                    <time dateTime={r.datetime} title={formatTitle(r.datetime)}>
                      {r.when}
                    </time>
                  </span>
                </div>
                <div className="vrReview__meta">
                  <DxStars value={r.stars} />
                  <Link
                    className="dx-badge dx-badge--info dx-badge--plain vrReview__product"
                    href={`/products/${slugFor(r.product)}`}
                  >
                    <DxIcon>
                      <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
                      <path d="M12 22V12" />
                      <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
                      <path d="m7.5 4.27 9 5.15" />
                    </DxIcon>{" "}
                    {r.product}
                  </Link>
                </div>
                <div className="vrReview__body">{r.text}</div>
                <div className="vrReview__foot">
                  <span className="dx-btn dx-btn--sm vrHelpful">
                    <DxIcon>
                      <path d="M7 10v12" />
                      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                    </DxIcon>
                    <span>Helpful</span>
                    <span className="vrHelpful__n dx-num" />
                  </span>
                </div>
              </div>
            </article>
          ))}

          {visible.length === 0 && (
            <div className="dx-empty">
              <span className="dx-empty__icon">
                <DxIcon>
                  <circle cx="10" cy="10" r="6" />
                  <path d="m15 15 6 6" />
                </DxIcon>
              </span>
              <div className="dx-empty__title">No reviews match these filters</div>
              <div className="dx-empty__text">Try another rating or product.</div>
            </div>
          )}
        </div>

        <div className="dx-pager">
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <div className="dx-pager__nav">
            {currentPage > 1 && (
              <button type="button" className="dx-btn dx-btn--sm" onClick={() => goPage(currentPage - 1)}>
                <DxIcon>
                  <path d="m15 18-6-6 6-6" />
                </DxIcon>{" "}
                Prev
              </button>
            )}
            {currentPage < totalPages && (
              <button type="button" className="dx-btn dx-btn--sm" onClick={() => goPage(currentPage + 1)}>
                Next{" "}
                <DxIcon>
                  <path d="m9 18 6-6-6-6" />
                </DxIcon>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
