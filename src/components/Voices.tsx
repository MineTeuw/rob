"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, Stars } from "./Icon";
import { avatarDataUri, homeQuotes } from "@/data/reviews";

/** Home page reviews carousel: "Don't take our word for it." */
export default function Voices() {
  const [at, setAt] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [back, setBack] = useState(false);
  const busy = useRef(false);
  const timer = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const n = homeQuotes.length;

  const showSlide = useCallback(
    (next: number, isBack: boolean) => {
      if (busy.current || n < 2) return;
      busy.current = true;
      setBack(isBack);
      setLeaving(at);
      setAt(((next % n) + n) % n);
      window.setTimeout(() => {
        setLeaving(null);
        busy.current = false;
      }, 520);
    },
    [at, n],
  );

  const move = (dir: number) => {
    const track = trackRef.current;
    if (track && window.matchMedia("(max-width: 760px)").matches) {
      const step = n > 1 ? track.children[1].getBoundingClientRect().left - track.children[0].getBoundingClientRect().left : track.clientWidth;
      track.scrollBy({ left: dir * step, behavior: "smooth" });
      return;
    }
    showSlide(at + dir, dir < 0);
  };

  // Auto-advance, paused while the pointer is over the card.
  useEffect(() => {
    timer.current = window.setInterval(() => {
      showSlide(at + 1, false);
    }, 8000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [at, showSlide]);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || !window.matchMedia("(max-width: 760px)").matches) return;
    const max = track.scrollWidth - track.clientWidth;
    const step = n > 1 ? track.children[1].getBoundingClientRect().left - track.children[0].getBoundingClientRect().left : track.clientWidth;
    const i = track.scrollLeft >= max - 2 ? n - 1 : Math.round(track.scrollLeft / step);
    setAt(Math.max(0, Math.min(n - 1, i)));
  };

  return (
    <section className="theme-sec theme-voices">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Their words. Not ours.</div>
            <h2>
              Don’t take our word for it.
              <br />
              <span>See what players think.</span>
            </h2>
          </div>
          <div className="theme-voices-score">
            <span className="theme-voices-avg">4.8</span>
            <div>
              <Stars count={5} label="4.8/5" />
              <Link href="/reviews">436 verified reviews</Link>
            </div>
          </div>
        </div>

        <div className="theme-voices-grid">
          <article className={`theme-tile theme-quote${back ? " is-back" : ""}`}>
            <span className="theme-quote-mark" aria-hidden="true">
              &#8220;
            </span>
            <div
              className="theme-quote-track"
              ref={trackRef}
              onScroll={onScroll}
              onTouchStart={(e) => {
                touchX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                touchX.current = null;
                if (Math.abs(dx) > 40) showSlide(at + (dx < 0 ? 1 : -1), dx > 0);
              }}
            >
              {homeQuotes.map((q, i) => (
                <div
                  key={q.name + q.product}
                  className={`theme-quote-slide${i === at ? " is-active" : ""}${i === leaving ? " is-leaving" : ""}`}
                >
                  <Stars count={q.stars} label={`${q.stars}/5`} />
                  <blockquote>{q.text}</blockquote>
                  <footer>
                    <span className="avatar is-photo">
                      <a
                        className="ipsUserPhoto ipsUserPhoto_tiny"
                        href="/reviews"
                        title={`Go to ${q.name}'s profile`}
                        onClick={(e) => e.preventDefault()}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={avatarDataUri(q.name, q.color)} alt={q.name} loading="lazy" width={28} height={28} />
                      </a>
                    </span>
                    <div>
                      <b>{q.name}</b>
                      <small>
                        {q.product} &middot; <span>{q.when}</span>
                      </small>
                    </div>
                  </footer>
                </div>
              ))}
            </div>
            <div className="theme-quote-nav">
              <span className="theme-quote-dashes">
                {homeQuotes.map((q, i) => (
                  <i key={i} className={i === at ? "is-active" : ""} />
                ))}
              </span>
              <span>
                <button type="button" className="theme-arrow is-small" aria-label="Previous" onClick={() => move(-1)}>
                  <Icon name="chevron-right" className="icon flip" />
                </button>
                <button type="button" className="theme-arrow is-small" aria-label="Next" onClick={() => move(1)}>
                  <Icon name="chevron-right" />
                </button>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
