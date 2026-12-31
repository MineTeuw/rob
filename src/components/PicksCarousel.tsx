"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { ProductCard } from "./ProductCard";
import { productOrder } from "@/lib/products";

/** Home page "Featured Products" carousel (section head, track, progress bar). */
export default function PicksCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ width: 100, shift: 0 });
  const [fits, setFits] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const isFits = max <= 1;
    setFits(isFits);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
    setBar({
      width: isFits ? 100 : (el.clientWidth / Math.max(1, el.scrollWidth)) * 100,
      shift: isFits ? 0 : (el.scrollLeft / Math.max(1, el.clientWidth)) * 100,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const raf = requestAnimationFrame(update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, [update]);

  const scrollByCard = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".theme-pick");
    const gap = 24;
    const amount = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.6;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="theme-sec theme-picks" id="theme-collection">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Featured Products</div>
            <h2>
              Premium products. <span>Built for your game.</span>
            </h2>
          </div>
          <div className="theme-sec-tools">
            <Link className="text-link" href="/products">
              All products
            </Link>
            <button
              type="button"
              className="theme-arrow"
              aria-label="Previous"
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              style={fits ? { display: "none" } : undefined}
            >
              <Icon name="chevron-right" className="icon flip" />
            </button>
            <button
              type="button"
              className="theme-arrow"
              aria-label="Next"
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              style={fits ? { display: "none" } : undefined}
            >
              <Icon name="chevron-right" />
            </button>
          </div>
        </div>

        <div className="theme-picks-track" ref={trackRef}>
          {productOrder.map((slug, i) => (
            <ProductCard key={slug} slug={slug} index={i} priority={i < 3} />
          ))}
        </div>

        <div className="theme-picks-foot">
          <span className="theme-picks-note">
            <Icon name="shield" /> Check compatibility and status before purchasing.
          </span>
          <span className="theme-picks-progress">
            <span className="theme-picks-bar">
              <i
                style={{
                  width: `${bar.width}%`,
                  transform: `translateX(${bar.shift}%)`,
                }}
              />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
