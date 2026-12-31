"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon, RawIcon } from "@/components/Icon";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/components/CartProvider";
import type { FeatureGroup, Product, ProductMeta, ProductSlug } from "@/lib/products";

type Props = {
  product: Product;
  meta: ProductMeta;
  related: ProductSlug[];
};

function FeatureCard({ group }: { group: FeatureGroup }) {
  const [open, setOpen] = useState(false);
  const extras = group.items.filter((i) => i.extra);
  const [moreLabel, lessLabel] = useMemo(() => {
    if (group.more) return [group.more, "Show less"];
    return [`+${extras.length} more`, "Show less"];
  }, [group.more, extras.length]);

  return (
    <article className={`theme-fb-card${group.hero ? " is-hero" : ""}`}>
      <span className="theme-fb-beam" aria-hidden="true" />
      <header className="theme-fb-top">
        <span className="theme-tile-icon theme-fb-icon">
          <RawIcon html={group.icon} />
        </span>
        <div className="theme-fb-id">
          <span className="theme-fb-kicker">{group.kicker}</span>
          <h3>{group.title}</h3>
        </div>
        <span className="theme-fb-num">{group.num}</span>
      </header>
      <p className="theme-fb-desc">{group.desc}</p>
      <ul className={`theme-fb-list${group.cols ? " is-cols" : ""}`}>
        {group.items.map((item, i) => (
          <li key={i} className={item.extra ? "is-extra" : undefined} hidden={item.extra && !open}>
            <Icon name="check" />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
      {extras.length > 0 && (
        <button
          type="button"
          className="theme-fb-more"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? lessLabel : moreLabel}
        </button>
      )}
    </article>
  );
}

export default function ProductDetail({ product, meta, related }: Props) {
  const router = useRouter();
  const { addItem } = useCart();
  const [planId, setPlanId] = useState(product.plans[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [cartBusy, setCartBusy] = useState(false);

  // Hero video theater
  const heroRef = useRef<HTMLElement>(null);
  const theaterRef = useRef<HTMLDivElement>(null);
  const playBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  const openTheater = () => {
    if (!product.videoId || !theaterRef.current) return;
    const theater = theaterRef.current;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${product.videoId}?autoplay=1&rel=0`;
    iframe.title = `${product.title} video`;
    iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture");
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    theater.innerHTML = "";
    theater.appendChild(iframe);
    theater.setAttribute("aria-hidden", "false");
    setPlaying(true);
  };

  const closeTheater = () => {
    setPlaying(false);
    window.setTimeout(() => {
      const theater = theaterRef.current;
      if (theater) {
        theater.innerHTML = "";
        theater.setAttribute("aria-hidden", "true");
      }
    }, 650);
    playBtnRef.current?.focus();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const hero = heroRef.current;
      if (e.key === "Escape" && hero?.classList.contains("is-playing")) {
        setPlaying(false);
        playBtnRef.current?.focus();
        window.setTimeout(() => {
          const theater = theaterRef.current;
          if (theater) {
            theater.innerHTML = "";
            theater.setAttribute("aria-hidden", "true");
          }
        }, 650);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const selectedPlan = product.plans.find((p) => p.id === planId) ?? product.plans[0];

  // `checkout` true: "Purchase now" goes straight to the Litecoin checkout.
  const addToCart = (checkout: boolean) => {
    if (!selectedPlan) return;
    addItem(
      {
        slug: product.slug,
        title: product.title,
        label: selectedPlan.label,
        price: selectedPlan.priceNum,
        image: product.cardImage,
      },
      qty,
    );
    if (checkout) router.push("/checkout");
    else {
      setCartBusy(true);
      window.setTimeout(() => setCartBusy(false), 900);
    }
  };

  // Showcase slider
  const shotsTrackRef = useRef<HTMLDivElement>(null);
  const [shotsOverflow, setShotsOverflow] = useState(false);
  useEffect(() => {
    const el = shotsTrackRef.current;
    if (!el) return;
    const update = () => setShotsOverflow(el.scrollWidth > el.clientWidth + 4);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [product.shots.length]);
  const scrollShots = (dir: number) => {
    const el = shotsTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  // Lightbox
  const [lbOpen, setLbOpen] = useState(false);
  const [lbAt, setLbAt] = useState(0);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const showShot = (i: number) => {
    const n = product.shots.length;
    if (!n) return;
    setLbAt(((i % n) + n) % n);
  };
  useEffect(() => {
    if (!lbOpen) return;
    const active = thumbsRef.current?.children[lbAt] as HTMLElement | undefined;
    active?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLbOpen(false);
      if (e.key === "ArrowLeft") showShot(lbAt - 1);
      if (e.key === "ArrowRight") showShot(lbAt + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lbOpen, lbAt]);

  // Reviews slider
  const reviewsRef = useRef<HTMLDivElement>(null);
  const scrollReviews = (dir: number) => {
    const el = reviewsRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  const features = product.features ?? {};
  const groups = features.groups ?? [];
  const reviews = product.reviews;
  const hasFeatures = groups.length > 0;

  return (
    <div className="product-page">
      <section className={`product-hero has-hero${playing ? " is-playing" : ""}`} ref={heroRef}>
        <div className="product-hero-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.heroImage || product.cardImage}
            alt={product.title}
            fetchPriority="high"
            width={1920}
            height={1080}
          />
        </div>
        <div
          className="product-hero-theater"
          data-role="heroTheater"
          data-title={`${product.title} video`}
          aria-hidden="true"
          ref={theaterRef}
        />
        <button
          type="button"
          className="theme-play-close"
          aria-label="Close Video"
          tabIndex={playing ? 0 : -1}
          onClick={closeTheater}
          ref={closeBtnRef}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="wrap product-hero-inner">
          <div className="product-hero-copy">
            <span className={`badge status-badge tone-st-${meta.status}`}>
              <i />
              {meta.status === "undetected" ? "Undetected" : meta.status}
            </span>
            <h1>{product.title}</h1>

            <div className="product-hero-actions">
              {product.hasVideo && product.videoId && (
                <button
                  type="button"
                  className="theme-play"
                  aria-label="Watch gameplay"
                  onClick={openTheater}
                  ref={playBtnRef}
                >
                  <span className="theme-play-ring" aria-hidden="true" />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                  <em>Watch gameplay</em>
                </button>
              )}
            </div>

            <form
              className="plan-form product-hero-plans"
              id="buy"
              onSubmit={(e) => {
                e.preventDefault();
                addToCart(true);
              }}
            >
              <div className="plan-grid" role="radiogroup" aria-label="Choose your access">
                {product.plans.map((plan) => (
                  <label
                    key={plan.id}
                    className={`plan-card${plan.noted ? " noted" : ""}${planId === plan.id ? " is-selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="variant"
                      value={plan.id}
                      checked={planId === plan.id}
                      onChange={() => setPlanId(plan.id)}
                      required
                    />
                    <span className="plan-check" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    <span className="plan-head">
                      <span className="plan-name">{plan.label}</span>
                      {plan.note && <em className="plan-note">{plan.note}</em>}
                    </span>
                    <strong className="plan-price">{plan.price}</strong>
                    <span className="plan-sub">{plan.sub}</span>
                  </label>
                ))}
              </div>

              <div className="plan-actions">
                <button type="submit" className="btn plan-buy">
                  <Icon name="bolt" />
                  Purchase now
                </button>
                <button
                  type="button"
                  className="btn secondary plan-cart"
                  onClick={() => addToCart(false)}
                >
                  <Icon name="cart" />
                  {cartBusy ? "Added!" : "Add to cart"}
                </button>
                <span className="plan-sep" aria-hidden="true" />
                <div className="plan-qty">
                  <span className="plan-qty-label">Quantity</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Fewer"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                  <input
                    type="number"
                    name="quantity"
                    value={qty}
                    min={1}
                    max={99}
                    step={1}
                    inputMode="numeric"
                    aria-label="Quantity"
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      setQty(Number.isNaN(v) ? 1 : Math.max(1, Math.min(99, v)));
                    }}
                  />
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="More"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="wrap">
        {product.shots.length > 0 && (
          <section className="landing-section" id="showcase">
            <div className="showcase-slider">
              <button
                type="button"
                className="shots-nav prev"
                aria-label="Prev"
                hidden={!shotsOverflow}
                onClick={() => scrollShots(-1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <div
                className={`shots-track${shotsOverflow ? "" : " shots-static"}`}
                ref={shotsTrackRef}
              >
                {product.shots.map((shot, i) => (
                  <button
                    key={i}
                    type="button"
                    className="showcase-shot"
                    aria-label={`Image ${i + 1}`}
                    onClick={() => {
                      showShot(i);
                      setLbOpen(true);
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      alt={shot.alt || `${product.title} screenshot ${i + 1}`}
                      loading="lazy"
                      width={1280}
                      height={720}
                    />
                    <span>
                      <Icon name="search" />
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="shots-nav next"
                aria-label="Next"
                hidden={!shotsOverflow}
                onClick={() => scrollShots(1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </section>
        )}

        <div id="features">
          <div className="edition-panel">
            <section className="landing-section requirements-section" id="requirements">
              <div className="landing-head">
                <h2>Technical Details</h2>
                <p>A quick look at compatibility, setup, and requirements.</p>
              </div>
              <div className="info-tiles">
                {product.tech.map((t) => (
                  <article className="info-tile" key={t.title}>
                    <span className="info-tile-icon">
                      <RawIcon html={t.icon} />
                    </span>
                    <h3>{t.title}</h3>
                    {t.text && <p>{t.text}</p>}
                  </article>
                ))}
              </div>
            </section>

            {hasFeatures && (
              <section className="landing-section features-section theme-fb">
                <div className="theme-fb-head">
                  <div>
                    <div className="eyebrow">{features.eyebrow || "Included with your access"}</div>
                    <h2>
                      {features.headingMain}
                      <br />
                      <span>{features.headingSub}</span>
                    </h2>
                  </div>
                  <div className="theme-fb-stats">
                    <div>
                      <strong>{features.groupsCount}</strong>
                      <span>feature groups</span>
                    </div>
                    <i aria-hidden="true" />
                    <div>
                      <strong>{features.featuresTotal}</strong>
                      <span>features total</span>
                    </div>
                  </div>
                </div>
                <div className="theme-fb-grid">
                  {groups.map((g) => (
                    <FeatureCard key={g.num + g.title} group={g} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {reviews && reviews.items.length > 0 && (
          <section className="landing-section product-reviews" id="reviews">
            <div className="review-head">
              <div>
                <div className="eyebrow">From verified buyers</div>
                <h2>Reviews</h2>
              </div>
              <div className="review-side">
                <div className="review-summary">
                  <strong>{reviews.avg}</strong>
                  <div>
                    <span
                      className="vrStars vrStars--big"
                      role="img"
                      aria-label={`Rated ${reviews.avg} out of 5`}
                      title={reviews.avg}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <i
                          key={i}
                          className={`fa fa-star${i < Math.round(Number(reviews.avg)) ? " is-on" : ""}`}
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                    <span>{reviews.total} reviews</span>
                  </div>
                </div>
                <div className="review-nav">
                  <button type="button" className="theme-arrow" aria-label="Previous" onClick={() => scrollReviews(-1)}>
                    <Icon name="chevron-right" className="icon flip" />
                  </button>
                  <button type="button" className="theme-arrow" aria-label="Next" onClick={() => scrollReviews(1)}>
                    <Icon name="chevron-right" />
                  </button>
                </div>
              </div>
            </div>
            <div className="review-list is-slider">
              <div className="vrEmbed" ref={reviewsRef}>
                {reviews.items.map((r, i) => (
                  <article key={i} className="vrEmbed__item">
                    <header className="vrEmbed__head">
                      <span
                        className="vrStars vrStars--sm"
                        role="img"
                        aria-label={`Rated ${r.stars}.0 out of 5`}
                      >
                        {Array.from({ length: 5 }).map((_, k) => (
                          <i key={k} className={`fa fa-star${k < r.stars ? " is-on" : ""}`} aria-hidden="true" />
                        ))}
                      </span>
                      <span className="vrEmbed__product">{r.product}</span>
                    </header>
                    <p className="vrEmbed__text">{r.text}</p>
                    <footer className="vrEmbed__foot">
                      <span className="vrEmbed__avatar">
                        <span className="ipsUserPhoto">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={`data:image/svg+xml,${encodeURIComponent(
                              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#626fc4"/><text text-anchor="middle" dy=".35em" x="512" y="512" fill="#fff" font-size="700" font-family="Arial, sans-serif">${(r.author[0] || "?").toUpperCase()}</text></svg>`,
                            )}`}
                            alt={r.author}
                            loading="lazy"
                            width={28}
                            height={28}
                          />
                        </span>
                      </span>
                      <span className="vrEmbed__who">
                        <span className="vrEmbed__author">{r.author}</span>
                        <span className="vrEmbed__verified">
                          <Icon name="check" />
                          Verified Buyer
                        </span>
                      </span>
                      <time className="vrEmbed__date">{r.date}</time>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
            {reviews.note && <p className="review-note">{reviews.note}</p>}
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section className="theme-sec theme-related">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">More to explore</div>
                <h2>Find your next fit.</h2>
              </div>
              <Link href="/products" className="text-link">
                The full collection <Icon name="arrow-up-right" />
              </Link>
            </div>
            <div className="theme-store-cards theme-related-grid">
              {related.map((slug, i) => (
                <ProductCard key={slug} slug={slug} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="product-cta">
        <div className="product-cta-media" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.heroImage || product.cardImage} alt="" loading="lazy" width={1920} height={1080} />
        </div>
        <div className="wrap">
          <h2>{product.ctaTitle || `Get ${product.title} today.`}</h2>
          <p>{product.ctaText || "Choose your plan and you are set up in minutes."}</p>
          <a className="btn" href="#buy">
            <Icon name="bolt" />
            Purchase now
          </a>
        </div>
      </section>

      <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${product.title} screenshots`} hidden={!lbOpen}>
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close"
          onClick={() => setLbOpen(false)}
        >
          <Icon name="close" />
        </button>
        <button type="button" className="lightbox-nav prev" aria-label="Prev" onClick={() => showShot(lbAt - 1)}>
          <Icon name="chevron-right" />
        </button>
        {product.shots[lbAt] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.shots[lbAt].src} alt={product.shots[lbAt].alt || product.title} />
        )}
        <div className="lightbox-foot">
          <span className="lightbox-count">
            {lbAt + 1} / {product.shots.length}
          </span>
          <div className="lightbox-thumbs" ref={thumbsRef}>
            {product.shots.map((shot, i) => (
              <button
                key={i}
                type="button"
                className={`lightbox-thumb${i === lbAt ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  showShot(i);
                }}
                aria-label={`Image ${i + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="lightbox-nav next" aria-label="Next" onClick={() => showShot(lbAt + 1)}>
          <Icon name="chevron-right" />
        </button>
      </div>
    </div>
  );
}
